'use client'

import { useState } from 'react'
import { gqlClient } from '@/services/graphql-client'
import { useCharacter } from '../context/CharacterContext'

const SAVE_CHARACTER = `
  mutation SaveCharacter($input: SaveCharacterInput!) {
    saveCharacter(input: $input)
  }
`

export default function SaveCharacterButton() {
  const { character, characterId, setCharacterId, notifyCharacterSaved } = useCharacter()

  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const handleSave = async () => {
    if (!character.name.trim()) {
      setMessage('Please enter a character name.')
      return
    }

    setSaving(true)
    setMessage('')

    try {
      const result = await gqlClient.request<{
        saveCharacter: string
      }>(SAVE_CHARACTER, {
        input: {
          characterId: characterId,
          name: character.name,
          level: character.level,
          sheetData: JSON.stringify(character),
        },
      })

      setCharacterId(result.saveCharacter)
      notifyCharacterSaved()
      setMessage('Character saved!')
    } catch (error) {
      console.error('Error saving character:', error)
      setMessage('Failed to save character.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex items-center gap-3">
      {message && (
        <span role="status" className="text-sm text-stone-200">
          {message}
        </span>
      )}

      <button
        type="button"
        onClick={handleSave}
        disabled={saving}
        className="px-4 py-2 bg-green-800 text-white rounded hover:bg-green-700 disabled:opacity-50 transition-colors"
      >
        {saving ? 'Saving...' : 'Save Character'}
      </button>
    </div>
  )
}
