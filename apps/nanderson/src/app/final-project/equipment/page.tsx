'use client'

import { useCharacter } from '../context/CharacterContext'
import type { InventoryItem, Armor } from '../context/CharacterContext'
export default function EquipmentPage() {
  const { character, updateCharacter } = useCharacter()

  const addItem = () => {
    const newItem: InventoryItem = {
      id: crypto.randomUUID(),
      name: '',
      quantity: 1,
      weight: 0,
      description: '',
    }

    updateCharacter({
      inventory: [...character.inventory, newItem],
    })
  }

  const updateItem = (id: string, updates: Partial<InventoryItem>) => {
    updateCharacter({
      inventory: character.inventory.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    })
  }

  const removeItem = (id: string) => {
    updateCharacter({
      inventory: character.inventory.filter((item) => item.id !== id),
    })
  }

  const totalWeight = character.inventory.reduce((total, item) => total + item.quantity * item.weight, 0)
  const addArmor = () => {
    const newArmor: Armor = {
      id: crypto.randomUUID(),
      name: '',
      armorClass: '',
      equipped: false,
    }

    updateCharacter({
      armor: [...character.armor, newArmor],
    })
  }

  const updateArmor = (id: string, updates: Partial<Armor>) => {
    updateCharacter({
      armor: character.armor.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    })
  }

  const removeArmor = (id: string) => {
    updateCharacter({
      armor: character.armor.filter((item) => item.id !== id),
    })
  }
  return (
    <div className="space-y-6">
      {/* Currency */}
      <section className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
        <h2 className="text-2xl font-serif font-bold border-b-2 border-stone-700 pb-2 mb-4">Currency</h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {(
            [
              { name: 'Copper', key: 'copper', abbreviation: 'CP' },
              { name: 'Silver', key: 'silver', abbreviation: 'SP' },
              { name: 'Electrum', key: 'electrum', abbreviation: 'EP' },
              { name: 'Gold', key: 'gold', abbreviation: 'GP' },
              { name: 'Platinum', key: 'platinum', abbreviation: 'PP' },
            ] as const
          ).map((coin) => (
            <div key={coin.key} className="border-2 border-stone-500 rounded-lg p-4 text-center">
              <h3 className="text-sm font-bold uppercase">{coin.name}</h3>

              <input
                type="number"
                min={0}
                aria-label={coin.name}
                value={character.currency[coin.key]}
                onChange={(e) =>
                  updateCharacter({
                    currency: {
                      ...character.currency,
                      [coin.key]: Math.max(0, Math.trunc(Number(e.target.value))),
                    },
                  })
                }
                className="w-full bg-transparent text-3xl font-serif font-bold text-center my-3 outline-none"
              />

              <p className="text-sm text-stone-500">{coin.abbreviation}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Inventory */}
      <section className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
        <div className="flex justify-between items-center border-b-2 border-stone-700 pb-2 mb-4">
          <h2 className="text-2xl font-serif font-bold">Inventory</h2>

          <button
            type="button"
            onClick={addItem}
            className="px-4 py-2 bg-stone-700 text-white rounded hover:bg-stone-600 transition-colors"
          >
            + Add Item
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-stone-500">
                <th className="p-3">Item Name</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Weight (lb.)</th>
                <th className="p-3">Description</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {character.inventory.map((item) => (
                <tr key={item.id} className="border-b border-stone-300 align-top">
                  <td className="p-3">
                    <input
                      type="text"
                      aria-label="Item Name"
                      placeholder="Item name"
                      value={item.name}
                      onChange={(e) =>
                        updateItem(item.id, {
                          name: e.target.value,
                        })
                      }
                      className="w-full min-w-32 bg-transparent border border-stone-400 rounded p-2"
                    />
                  </td>

                  <td className="p-3">
                    <input
                      type="number"
                      min={0}
                      aria-label="Quantity"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(item.id, {
                          quantity: Math.max(0, Math.trunc(Number(e.target.value))),
                        })
                      }
                      className="w-20 bg-transparent border border-stone-400 rounded p-2"
                    />
                  </td>

                  <td className="p-3">
                    <input
                      type="number"
                      min={0}
                      step="any"
                      aria-label="Weight per item"
                      value={item.weight}
                      onChange={(e) =>
                        updateItem(item.id, {
                          weight: Math.max(0, Number(e.target.value)),
                        })
                      }
                      className="w-24 bg-transparent border border-stone-400 rounded p-2"
                    />
                  </td>

                  <td className="p-3">
                    <textarea
                      aria-label="Item Description"
                      placeholder="Enter item details..."
                      value={item.description}
                      onChange={(e) =>
                        updateItem(item.id, {
                          description: e.target.value,
                        })
                      }
                      rows={2}
                      className="w-full min-w-40 bg-transparent border border-stone-400 rounded p-2 resize-y"
                    />
                  </td>

                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="px-3 py-2 bg-red-800 text-white rounded hover:bg-red-700 transition-colors"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}

              {character.inventory.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-stone-500">
                    No items added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 text-right font-bold">Total Weight: {Number(totalWeight.toFixed(2))} lb.</div>
      </section>

      {/* Armor and Shields */}
      <section className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
        <div className="flex justify-between items-center border-b-2 border-stone-700 pb-2 mb-4">
          <h2 className="text-2xl font-serif font-bold">Armor & Shields</h2>

          <button
            type="button"
            onClick={addArmor}
            className="px-4 py-2 bg-stone-700 text-white rounded hover:bg-stone-600 transition-colors"
          >
            + Add Armor
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-stone-500">
                <th className="p-3">Name</th>
                <th className="p-3">Armor Class / Bonus</th>
                <th className="p-3">Equipped</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {character.armor.map((item) => (
                <tr key={item.id} className="border-b border-stone-300">
                  <td className="p-3">
                    <input
                      type="text"
                      aria-label="Armor Name"
                      placeholder="Chain Mail"
                      value={item.name}
                      onChange={(e) =>
                        updateArmor(item.id, {
                          name: e.target.value,
                        })
                      }
                      className="w-full min-w-32 bg-transparent border border-stone-400 rounded p-2"
                    />
                  </td>

                  <td className="p-3">
                    <input
                      type="text"
                      aria-label="Armor Class or Bonus"
                      placeholder="16 or +2"
                      value={item.armorClass}
                      onChange={(e) =>
                        updateArmor(item.id, {
                          armorClass: e.target.value,
                        })
                      }
                      className="w-full bg-transparent border border-stone-400 rounded p-2"
                    />
                  </td>

                  <td className="p-3">
                    <input
                      type="checkbox"
                      aria-label={`Equip ${item.name || 'armor'}`}
                      checked={item.equipped}
                      onChange={(e) =>
                        updateArmor(item.id, {
                          equipped: e.target.checked,
                        })
                      }
                      className="w-5 h-5 accent-stone-700 cursor-pointer"
                    />
                  </td>

                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => removeArmor(item.id)}
                      className="px-3 py-2 bg-red-800 text-white rounded hover:bg-red-700 transition-colors"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}

              {character.armor.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-stone-500">
                    No armor or shields added yet.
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
