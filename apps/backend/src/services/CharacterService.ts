import type { PrismaClient, Prisma } from 'csci32-database'

export interface ServiceDeps {
  prisma: PrismaClient
}

export type CreateCharacterInput = {
  name: string
  level?: number
  classId: string
}

// NEW: options for listing characters
export type ListCharactersOptions = {
  search?: string
  skip?: number
  take?: number
  sortField?: 'name' | 'level'
  sortDirection?: 'asc' | 'desc'
}
export type SaveCharacterOptions = {
  characterId?: string
  name: string
  level: number
  sheetData: string
}
export class CharacterService {
  constructor(private deps: ServiceDeps) {}

  async createForUser(input: CreateCharacterInput, ownerUserId: string) {
    const { prisma } = this.deps
    const { name, level = 1, classId } = input

    return prisma.character.create({
      data: {
        name,
        level,

        user: {
          connect: {
            user_id: ownerUserId,
          },
        },

        class: {
          connect: {
            class_id: classId,
          },
        },
      },

      include: {
        user: true,
        class: true,
      },
    })
  }

  // NEW: find one character by ID
  async findOneById(id: string) {
    const { prisma } = this.deps

    return prisma.character.findUnique({
      where: {
        character_id: id,
      },
    })
  }

  // NEW: find many characters with search + pagination + sorting
  async findMany(options: ListCharactersOptions = {}) {
    const { prisma } = this.deps

    const { search, skip = 0, take = 10, sortField = 'name', sortDirection = 'asc' } = options

    const where: Prisma.CharacterWhereInput = search
      ? {
          name: {
            contains: search,
            mode: 'insensitive',
          },
        }
      : {}

    const orderBy: Prisma.CharacterOrderByWithRelationInput = {
      [sortField]: sortDirection,
    }

    return prisma.character.findMany({
      where,
      orderBy,
      skip,
      take,
    })
  }
  async saveCharacter(input: SaveCharacterOptions, ownerUserId: string): Promise<string> {
    const { prisma } = this.deps

    const { characterId, name, level, sheetData } = input

    if (!name.trim()) {
      throw new Error('Character name is required')
    }

    if (!Number.isInteger(level) || level < 1 || level > 20) {
      throw new Error('Character level must be between 1 and 20')
    }

    let parsedData: unknown

    try {
      parsedData = JSON.parse(sheetData)
    } catch {
      throw new Error('Invalid character sheet data')
    }

    if (typeof parsedData !== 'object' || parsedData === null || Array.isArray(parsedData)) {
      throw new Error('Invalid character sheet data')
    }

    const data = {
      name: name.trim(),
      level,
      sheet_data: parsedData as Prisma.InputJsonObject,
    }

    // Update an existing character
    if (characterId != null) {
      const result = await prisma.character.updateMany({
        where: {
          character_id: characterId,
          user_id: ownerUserId,
        },
        data,
      })

      if (result.count === 0) {
        throw new Error('Character not found or access denied')
      }

      return characterId
    }

    // Create a new character
    const character = await prisma.character.create({
      data: {
        ...data,
        user_id: ownerUserId,
      },
    })

    return character.character_id
  }
  async findManyForUser(ownerUserId: string) {
    const { prisma } = this.deps

    return prisma.character.findMany({
      where: {
        user_id: ownerUserId,
      },
      orderBy: [{ name: 'asc' }, { character_id: 'asc' }],
    })
  }

  async findOneForUser(characterId: string, ownerUserId: string) {
    const { prisma } = this.deps

    return prisma.character.findFirst({
      where: {
        character_id: characterId,
        user_id: ownerUserId,
      },
    })
  }
}
