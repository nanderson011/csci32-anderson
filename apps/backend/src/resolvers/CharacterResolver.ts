import { Arg, Ctx, ID, Mutation, Query, Resolver } from 'type-graphql'

import type { Context } from '@/utils/graphql'
import { CreateCharacterInput } from '@/resolvers/types/CreateCharacterInput'
import { CharacterSortField, ListCharactersInput, SortDirection } from '@/resolvers/types/ListCharactersInput'
import { Character } from '@/resolvers/types/Character'
import { getDecodedToken } from '@/utils/authHelpers'
import { SaveCharacterInput } from '@/resolvers/types/SaveCharacterInput'
import { SavedCharacter } from '@/resolvers/types/SavedCharacter'

@Resolver()
export class CharacterResolver {
  @Mutation(() => String)
  async createCharacter(
    @Ctx() ctx: Context,
    @Arg('input', () => CreateCharacterInput)
    input: CreateCharacterInput,
  ): Promise<string> {
    const ownerUserId = getDecodedToken(ctx).sub

    const character = await ctx.characterService.createForUser(input, ownerUserId)

    return character.character_id
  }
  @Mutation(() => String)
  async saveCharacter(
    @Ctx() ctx: Context,
    @Arg('input', () => SaveCharacterInput)
    input: SaveCharacterInput,
  ): Promise<string> {
    const ownerUserId = getDecodedToken(ctx).sub

    return ctx.characterService.saveCharacter(input, ownerUserId)
  }
  // NEW: public find one by ID
  @Query(() => Character, { nullable: true })
  async findCharacterById(@Ctx() ctx: Context, @Arg('id', () => ID) id: string): Promise<Character | null> {
    return ctx.characterService.findOneById(id)
  }

  // NEW: public find many with search + pagination + sorting
  @Query(() => [Character])
  async findManyCharacters(
    @Ctx() ctx: Context,
    @Arg('input', () => ListCharactersInput, {
      nullable: true,
    })
    input?: ListCharactersInput,
  ): Promise<Character[]> {
    return ctx.characterService.findMany({
      search: input?.search ?? '',
      skip: input?.skip ?? 0,
      take: input?.take ?? 10,
      sortField: input?.sortField ?? CharacterSortField.Name,
      sortDirection: input?.sortDirection ?? SortDirection.Asc,
    })
  }
  @Query(() => [Character])
  async myCharacters(@Ctx() ctx: Context): Promise<Character[]> {
    const ownerUserId = getDecodedToken(ctx).sub

    return ctx.characterService.findManyForUser(ownerUserId)
  }

  @Query(() => SavedCharacter, { nullable: true })
  async myCharacterById(@Ctx() ctx: Context, @Arg('id', () => ID) id: string): Promise<SavedCharacter | null> {
    const ownerUserId = getDecodedToken(ctx).sub

    const character = await ctx.characterService.findOneForUser(id, ownerUserId)

    if (!character) {
      return null
    }

    return {
      character_id: character.character_id,
      name: character.name,
      level: character.level,
      sheetData: JSON.stringify(character.sheet_data),
    }
  }
}
