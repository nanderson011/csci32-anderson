'use client'

import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

export interface Attack {
  id: string
  name: string
  attackBonus: string
  damage: string
  damageType: string
}
export interface SpellSlot {
  level: number
  total: number
  used: number
}
export interface Spell {
  id: string
  name: string
  level: number
  description: string
}
export interface Currency {
  copper: number
  silver: number
  electrum: number
  gold: number
  platinum: number
}

export interface InventoryItem {
  id: string
  name: string
  quantity: number
  weight: number
  description: string
}

export interface Armor {
  id: string
  name: string
  armorClass: string
  equipped: boolean
}
export interface CharacterData {
  name: string
  characterClass: string
  level: number
  race: string
  background: string
  alignment: string
  experience: number

  strength: number
  dexterity: number
  constitution: number
  intelligence: number
  wisdom: number
  charisma: number
  armorClass: number
  speed: number

  currentHitPoints: number
  maxHitPoints: number
  temporaryHitPoints: number

  savingThrowProficiencies: string[]
  skillProficiencies: string[]
  attacks: Attack[]

  spellcastingAbility: '' | 'intelligence' | 'wisdom' | 'charisma'

  spellSlots: SpellSlot[]
  spells: Spell[]

  currency: Currency
  inventory: InventoryItem[]
  armor: Armor[]
  classFeatures: string
  racialTraits: string
  feats: string
  otherAbilities: string
  otherProficiencies: string
  languages: string

  personalityTraits: string
  ideals: string
  bonds: string
  flaws: string

  backstory: string
  notes: string
}

const defaultCharacter: CharacterData = {
  name: '',
  characterClass: '',
  level: 1,
  race: '',
  background: '',
  alignment: '',
  experience: 0,

  strength: 10,
  dexterity: 10,
  constitution: 10,
  intelligence: 10,
  wisdom: 10,
  charisma: 10,
  armorClass: 10,
  speed: 30,

  currentHitPoints: 0,
  maxHitPoints: 0,
  temporaryHitPoints: 0,

  savingThrowProficiencies: [],
  skillProficiencies: [],
  attacks: [],

  spellcastingAbility: '',

  spellSlots: Array.from({ length: 9 }, (_, index) => ({
    level: index + 1,
    total: 0,
    used: 0,
  })),
  spells: [],

  currency: {
    copper: 0,
    silver: 0,
    electrum: 0,
    gold: 0,
    platinum: 0,
  },

  inventory: [],
  armor: [],
  classFeatures: '',
  racialTraits: '',
  feats: '',
  otherAbilities: '',
  otherProficiencies: '',
  languages: '',

  personalityTraits: '',
  ideals: '',
  bonds: '',
  flaws: '',

  backstory: '',
  notes: '',
}

interface CharacterContextType {
  character: CharacterData
  updateCharacter: (updates: Partial<CharacterData>) => void

  characterId: string | null
  setCharacterId: (id: string | null) => void

  loadCharacter: (id: string, data: Partial<CharacterData>) => void

  resetCharacter: () => void
  saveVersion: number
  notifyCharacterSaved: () => void
}

const CharacterContext = createContext<CharacterContextType | undefined>(undefined)

export function CharacterProvider({ children }: { children: ReactNode }) {
  const [character, setCharacter] = useState<CharacterData>(defaultCharacter)

  const [characterId, setCharacterId] = useState<string | null>(null)
  const [saveVersion, setSaveVersion] = useState(0)

  const notifyCharacterSaved = () => {
    setSaveVersion((previous) => previous + 1)
  }
  const updateCharacter = (updates: Partial<CharacterData>) => {
    setCharacter((previous) => ({
      ...previous,
      ...updates,
    }))
  }

  const loadCharacter = (id: string, data: Partial<CharacterData>) => {
    setCharacter({
      ...defaultCharacter,
      ...data,
      currency: {
        ...defaultCharacter.currency,
        ...data.currency,
      },
    })

    setCharacterId(id)
  }

  const resetCharacter = () => {
    setCharacter(defaultCharacter)
    setCharacterId(null)
  }

  return (
    <CharacterContext.Provider
      value={{
        character,
        updateCharacter,
        characterId,
        setCharacterId,
        loadCharacter,
        resetCharacter,
        saveVersion,
        notifyCharacterSaved,
      }}
    >
      {children}
    </CharacterContext.Provider>
  )
}

export function useCharacter() {
  const context = useContext(CharacterContext)

  if (!context) {
    throw new Error('useCharacter must be used within a CharacterProvider')
  }

  return context
}
