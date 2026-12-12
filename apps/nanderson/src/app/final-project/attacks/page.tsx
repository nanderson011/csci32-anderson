'use client'

import { useCharacter } from '../context/CharacterContext'
import type { Attack, CharacterData, Spell } from '../context/CharacterContext'
export default function AttacksPage() {
  const { character, updateCharacter } = useCharacter()

  const addAttack = () => {
    const newAttack: Attack = {
      id: crypto.randomUUID(),
      name: '',
      attackBonus: '',
      damage: '',
      damageType: '',
    }

    updateCharacter({
      attacks: [...character.attacks, newAttack],
    })
  }

  const updateAttack = (id: string, updates: Partial<Attack>) => {
    updateCharacter({
      attacks: character.attacks.map((attack) => (attack.id === id ? { ...attack, ...updates } : attack)),
    })
  }

  const removeAttack = (id: string) => {
    updateCharacter({
      attacks: character.attacks.filter((attack) => attack.id !== id),
    })
  }
  const proficiencyBonus = 2 + Math.floor((Math.min(20, Math.max(1, character.level)) - 1) / 4)

  const spellcastingModifier = character.spellcastingAbility
    ? Math.floor((character[character.spellcastingAbility] - 10) / 2)
    : 0

  const spellSaveDC = 8 + spellcastingModifier + proficiencyBonus

  const spellAttackBonus = spellcastingModifier + proficiencyBonus

  const updateSpellSlot = (level: number, field: 'total' | 'used', value: number) => {
    updateCharacter({
      spellSlots: character.spellSlots.map((slot) => {
        if (slot.level !== level) {
          return slot
        }

        const updated = {
          ...slot,
          [field]: Math.max(0, Math.trunc(value)),
        }

        return {
          ...updated,
          used: Math.min(updated.used, updated.total),
        }
      }),
    })
  }
  const addSpell = () => {
    const newSpell: Spell = {
      id: crypto.randomUUID(),
      name: '',
      level: 0,
      description: '',
    }

    updateCharacter({
      spells: [...character.spells, newSpell],
    })
  }

  const updateSpell = (id: string, updates: Partial<Spell>) => {
    updateCharacter({
      spells: character.spells.map((spell) => (spell.id === id ? { ...spell, ...updates } : spell)),
    })
  }

  const removeSpell = (id: string) => {
    updateCharacter({
      spells: character.spells.filter((spell) => spell.id !== id),
    })
  }
  return (
    <div className="space-y-6">
      {/* Attacks */}
      <section className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
        <div className="flex justify-between items-center border-b-2 border-stone-700 pb-2 mb-4">
          <h2 className="text-2xl font-serif font-bold">Attacks</h2>

          <button
            type="button"
            onClick={addAttack}
            className="px-4 py-2 bg-stone-700 text-white rounded hover:bg-stone-600 transition-colors"
          >
            + Add Attack
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-stone-500">
                <th className="p-3">Weapon</th>
                <th className="p-3">Attack Bonus</th>
                <th className="p-3">Damage</th>
                <th className="p-3">Damage Type</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {character.attacks.map((attack) => (
                <tr key={attack.id} className="border-b border-stone-300">
                  {(
                    [
                      { key: 'name', placeholder: 'Longsword' },
                      { key: 'attackBonus', placeholder: '+5' },
                      { key: 'damage', placeholder: '1d8+3' },
                      { key: 'damageType', placeholder: 'Slashing' },
                    ] as const
                  ).map((field) => (
                    <td key={field.key} className="p-3">
                      <input
                        type="text"
                        aria-label={field.key}
                        placeholder={field.placeholder}
                        value={attack[field.key]}
                        onChange={(e) =>
                          updateAttack(attack.id, {
                            [field.key]: e.target.value,
                          })
                        }
                        className="w-full min-w-24 bg-transparent border border-stone-400 rounded p-2 outline-none focus:border-stone-800"
                      />
                    </td>
                  ))}

                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => removeAttack(attack.id)}
                      className="px-3 py-2 bg-red-800 text-white rounded hover:bg-red-700 transition-colors"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}

              {character.attacks.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-stone-500">
                    No attacks added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Spellcasting Statistics */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Spellcasting Ability */}
        <div className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 text-center shadow-md">
          <h3 className="text-sm uppercase font-bold">Spellcasting Ability</h3>

          <select
            aria-label="Spellcasting Ability"
            value={character.spellcastingAbility}
            onChange={(e) =>
              updateCharacter({
                spellcastingAbility: e.target.value as CharacterData['spellcastingAbility'],
              })
            }
            className="w-full bg-stone-50 border border-stone-500 rounded p-2 mt-4 text-xl font-serif"
          >
            <option value="">None</option>
            <option value="intelligence">Intelligence</option>
            <option value="wisdom">Wisdom</option>
            <option value="charisma">Charisma</option>
          </select>
        </div>

        {/* Spell Save DC */}
        <div className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 text-center shadow-md">
          <h3 className="text-sm uppercase font-bold">Spell Save DC</h3>

          <p className="text-3xl font-serif font-bold mt-4">{character.spellcastingAbility ? spellSaveDC : '—'}</p>
        </div>

        {/* Spell Attack Bonus */}
        <div className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 text-center shadow-md">
          <h3 className="text-sm uppercase font-bold">Spell Attack Bonus</h3>

          <p className="text-3xl font-serif font-bold mt-4">
            {character.spellcastingAbility ? `${spellAttackBonus >= 0 ? '+' : ''}${spellAttackBonus}` : '—'}
          </p>
        </div>
      </section>

      {/* Spell Slots */}
      <section className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
        <h2 className="text-2xl font-serif font-bold border-b-2 border-stone-700 pb-2 mb-4">Spell Slots</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-9 gap-3">
          {character.spellSlots.map((slot) => (
            <div key={slot.level} className="border border-stone-500 rounded-lg p-3 text-center">
              <h3 className="text-sm font-bold mb-3">Level {slot.level}</h3>

              <label className="block text-xs text-stone-600">
                Total
                <input
                  type="number"
                  min={0}
                  value={slot.total}
                  onChange={(e) => updateSpellSlot(slot.level, 'total', Number(e.target.value))}
                  className="w-full bg-transparent border border-stone-400 rounded text-center text-xl font-bold p-1 mb-3"
                />
              </label>

              <label className="block text-xs text-stone-600">
                Used
                <input
                  type="number"
                  min={0}
                  max={slot.total}
                  value={slot.used}
                  onChange={(e) => updateSpellSlot(slot.level, 'used', Number(e.target.value))}
                  className="w-full bg-transparent border border-stone-400 rounded text-center text-xl font-bold p-1"
                />
              </label>

              <div className="border-t border-stone-400 mt-3 pt-2">
                <p className="text-xs text-stone-600">Available</p>

                <p className="text-2xl font-serif font-bold">{slot.total - slot.used}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Spell List */}
      <section className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
        <div className="flex justify-between items-center border-b-2 border-stone-700 pb-2 mb-4">
          <h2 className="text-2xl font-serif font-bold">Spell List</h2>

          <button
            type="button"
            onClick={addSpell}
            className="px-4 py-2 bg-stone-700 text-white rounded hover:bg-stone-600 transition-colors"
          >
            + Add Spell
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-stone-500">
                <th className="p-3">Spell Name</th>
                <th className="p-3">Level</th>
                <th className="p-3">Description</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {character.spells.map((spell) => (
                <tr key={spell.id} className="border-b border-stone-300 align-top">
                  <td className="p-3">
                    <input
                      type="text"
                      aria-label="Spell Name"
                      placeholder="Fireball"
                      value={spell.name}
                      onChange={(e) =>
                        updateSpell(spell.id, {
                          name: e.target.value,
                        })
                      }
                      className="w-full min-w-32 bg-transparent border border-stone-400 rounded p-2 outline-none focus:border-stone-800"
                    />
                  </td>

                  <td className="p-3">
                    <select
                      aria-label="Spell Level"
                      value={spell.level}
                      onChange={(e) =>
                        updateSpell(spell.id, {
                          level: Number(e.target.value),
                        })
                      }
                      className="w-full bg-stone-50 border border-stone-400 rounded p-2"
                    >
                      <option value={0}>Cantrip</option>

                      {Array.from({ length: 9 }, (_, index) => (
                        <option key={index + 1} value={index + 1}>
                          Level {index + 1}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="p-3">
                    <textarea
                      aria-label="Spell Description"
                      placeholder="Enter spell details..."
                      value={spell.description}
                      onChange={(e) =>
                        updateSpell(spell.id, {
                          description: e.target.value,
                        })
                      }
                      rows={3}
                      className="w-full min-w-48 bg-transparent border border-stone-400 rounded p-2 outline-none focus:border-stone-800 resize-y"
                    />
                  </td>

                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => removeSpell(spell.id)}
                      className="px-3 py-2 bg-red-800 text-white rounded hover:bg-red-700 transition-colors"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}

              {character.spells.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-stone-500">
                    No spells added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
