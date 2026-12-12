'use client'

import { useCharacter } from '../context/CharacterContext'

export default function FeaturesPage() {
  const { character, updateCharacter } = useCharacter()

  return (
    <div className="space-y-6">
      {/* Features and Traits */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(
          [
            { label: 'Class Features', key: 'classFeatures' },
            { label: 'Racial Traits', key: 'racialTraits' },
            { label: 'Feats', key: 'feats' },
            { label: 'Other Abilities', key: 'otherAbilities' },
            { label: 'Other Proficiencies', key: 'otherProficiencies' },
            { label: 'Languages', key: 'languages' },
          ] as const
        ).map((field) => (
          <div key={field.key} className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
            <h2 className="text-xl font-serif font-bold border-b-2 border-stone-700 pb-2 mb-4">{field.label}</h2>

            <textarea
              aria-label={field.label}
              placeholder={`Enter ${field.label.toLowerCase()}...`}
              value={character[field.key]}
              onChange={(e) =>
                updateCharacter({
                  [field.key]: e.target.value,
                })
              }
              className="w-full min-h-32 bg-transparent border border-stone-400 rounded p-3 outline-none focus:border-stone-800 resize-y"
            />
          </div>
        ))}
      </section>

      {/* Personality */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(
          [
            { label: 'Personality Traits', key: 'personalityTraits' },
            { label: 'Ideals', key: 'ideals' },
            { label: 'Bonds', key: 'bonds' },
            { label: 'Flaws', key: 'flaws' },
          ] as const
        ).map((field) => (
          <div key={field.key} className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
            <h2 className="text-xl font-serif font-bold border-b-2 border-stone-700 pb-2 mb-4">{field.label}</h2>

            <textarea
              aria-label={field.label}
              placeholder={`Enter ${field.label.toLowerCase()}...`}
              value={character[field.key]}
              onChange={(e) =>
                updateCharacter({
                  [field.key]: e.target.value,
                })
              }
              className="w-full min-h-24 bg-transparent border border-stone-400 rounded p-3 outline-none focus:border-stone-800 resize-y"
            />
          </div>
        ))}
      </section>

      {/* Backstory and Notes */}
      {(
        [
          { label: 'Character Backstory', key: 'backstory' },
          { label: 'Additional Notes', key: 'notes' },
        ] as const
      ).map((field) => (
        <section key={field.key} className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
          <h2 className="text-2xl font-serif font-bold border-b-2 border-stone-700 pb-2 mb-4">{field.label}</h2>

          <textarea
            aria-label={field.label}
            placeholder={`Enter ${field.label.toLowerCase()}...`}
            value={character[field.key]}
            onChange={(e) =>
              updateCharacter({
                [field.key]: e.target.value,
              })
            }
            className="w-full min-h-48 bg-transparent border border-stone-400 rounded p-3 outline-none focus:border-stone-800 resize-y"
          />
        </section>
      ))}
    </div>
  )
}
