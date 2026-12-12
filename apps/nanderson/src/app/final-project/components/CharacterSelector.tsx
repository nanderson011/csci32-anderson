'use client'

import { useState, useEffect, useCallback } from 'react'
import { gqlClient } from '@/services/graphql-client'
import { useCharacter } from '../context/CharacterContext'
import type { CharacterData } from '../context/CharacterContext'

const MY_CHARACTERS = `
  query MyCharacters {
    myCharacters {
      character_id
      name
      level
    }
  }
`

const MY_CHARACTER_BY_ID = `
  query MyCharacterById($id: ID!) {
    myCharacterById(id: $id) {
      character_id
      name
      level
      sheetData
    }
  }
`

interface SavedCharacterSummary {
  character_id: string
  name: string
  level: number
}

interface SavedCharacter extends SavedCharacterSummary {
  sheetData: string
}

export default function CharacterSelector() {
  const { characterId, loadCharacter, resetCharacter, saveVersion } = useCharacter()

  const [characters, setCharacters] = useState<SavedCharacterSummary[]>([])

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const fetchCharacters = useCallback(async () => {
    setLoading(true)
    setMessage('')

    try {
      const result = await gqlClient.request<{
        myCharacters: SavedCharacterSummary[]
      }>(MY_CHARACTERS)

      setCharacters(result.myCharacters)
    } catch (error) {
      console.error('Error retrieving characters:', error)
      setMessage('Failed to retrieve characters.')
    } finally {
      setLoading(false)
    }
  }, [])
  useEffect(() => {
    void fetchCharacters()
  }, [saveVersion, fetchCharacters])

  const handleLoad = async (id: string) => {
    if (!id || id === characterId) {
      return
    }

    if (!window.confirm('Load this character? Any unsaved changes will be lost.')) {
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const result = await gqlClient.request<{
        myCharacterById: SavedCharacter | null
      }>(MY_CHARACTER_BY_ID, { id })

      const saved = result.myCharacterById

      if (!saved) {
        throw new Error('Character not found')
      }

      const data = JSON.parse(saved.sheetData) as Partial<CharacterData>

      loadCharacter(saved.character_id, {
        ...data,
        name: saved.name,
        level: saved.level,
      })

      setMessage('Character loaded!')
    } catch (error) {
      console.error('Error loading character:', error)
      setMessage('Failed to load character.')
    } finally {
      setLoading(false)
    }
  }

  const handleNew = () => {
    if (window.confirm('Start a new character? Any unsaved changes will be lost.')) {
      resetCharacter()
      setMessage('New character created.')
    }
  }

  return (
    <div className="flex items-center flex-wrap gap-3">
      <button
        type="button"
        onClick={fetchCharacters}
        disabled={loading}
        className="px-4 py-2 bg-stone-600 text-white rounded hover:bg-stone-500 disabled:opacity-50"
      >
        {loading ? 'Loading...' : 'My Characters'}
      </button>

      <select
        aria-label="Select saved character"
        value={characterId ?? ''}
        disabled={loading}
        onChange={(e) => handleLoad(e.target.value)}
        className="bg-stone-50 text-stone-900 border border-stone-500 rounded px-3 py-2"
      >
        <option value="">Select a character</option>

        {characters.map((saved) => (
          <option key={saved.character_id} value={saved.character_id}>
            {saved.name} — Level {saved.level}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={handleNew}
        disabled={loading}
        className="px-4 py-2 bg-stone-600 text-white rounded hover:bg-stone-500 disabled:opacity-50"
      >
        + New Character
      </button>

      {message && (
        <span role="status" className="text-sm text-stone-200">
          {message}
        </span>
      )}
    </div>
  )
}
