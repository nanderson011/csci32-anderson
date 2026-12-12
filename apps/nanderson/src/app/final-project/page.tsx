'use client'

import { useCharacter } from './context/CharacterContext'
export default function FinalProjectPage() {
  const { character, updateCharacter } = useCharacter()
  const getModifier = (score: number) => {
    const modifier = Math.floor((score - 10) / 2)

    return modifier >= 0 ? `+${modifier}` : `${modifier}`
  }
  const proficiencyBonus = 2 + Math.floor((Math.min(20, Math.max(1, character.level)) - 1) / 4)
  const getBonus = (score: number, proficient: boolean) => {
    const modifier = Math.floor((score - 10) / 2)
    const bonus = modifier + (proficient ? proficiencyBonus : 0)

    return bonus >= 0 ? `+${bonus}` : `${bonus}`
  }

  const toggleSavingThrow = (ability: string) => {
    const current = character.savingThrowProficiencies

    updateCharacter({
      savingThrowProficiencies: current.includes(ability)
        ? current.filter((item) => item !== ability)
        : [...current, ability],
    })
  }

  const toggleSkill = (skill: string) => {
    const current = character.skillProficiencies

    updateCharacter({
      skillProficiencies: current.includes(skill) ? current.filter((item) => item !== skill) : [...current, skill],
    })
  }
  return (
    <>
      {/* Character Information */}
      <section className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
        {/* Character Name */}
        <div className="border-b-2 border-stone-700 pb-2 mb-6">
          <input
            type="text"
            aria-label="Character Name"
            placeholder="Character Name"
            value={character.name}
            onChange={(e) => updateCharacter({ name: e.target.value })}
            className="w-full bg-transparent text-3xl font-serif font-bold outline-none"
          />
        </div>

        {/* Character Details */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {(
            [
              { label: 'Class', key: 'characterClass', type: 'text' },
              { label: 'Level', key: 'level', type: 'number' },
              { label: 'Race', key: 'race', type: 'text' },
              { label: 'Background', key: 'background', type: 'text' },
              { label: 'Alignment', key: 'alignment', type: 'text' },
              { label: 'Experience Points', key: 'experience', type: 'number' },
            ] as const
          ).map((field) => (
            <label key={field.key} className="border border-stone-500 rounded p-3">
              <span className="text-xs uppercase font-bold text-stone-600">{field.label}</span>

              <input
                type={field.type}
                value={character[field.key]}
                placeholder="—"
                min={field.key === 'level' ? 1 : 0}
                max={field.key === 'level' ? 20 : undefined}
                onChange={(e) =>
                  updateCharacter({
                    [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value,
                  })
                }
                className="w-full bg-transparent text-xl mt-2 outline-none"
              />
            </label>
          ))}
        </div>
      </section>
      {/* Ability Scores */}
      <section className="mt-6 grid grid-cols-2 md:grid-cols-6 gap-4">
        {(
          [
            { label: 'Strength', key: 'strength' },
            { label: 'Dexterity', key: 'dexterity' },
            { label: 'Constitution', key: 'constitution' },
            { label: 'Intelligence', key: 'intelligence' },
            { label: 'Wisdom', key: 'wisdom' },
            { label: 'Charisma', key: 'charisma' },
          ] as const
        ).map((ability) => (
          <div key={ability.key} className="bg-stone-50 border-2 border-stone-700 rounded-lg p-4 text-center shadow-md">
            <h3 className="text-sm uppercase font-bold">{ability.label}</h3>

            <input
              type="number"
              min={1}
              max={30}
              aria-label={ability.label}
              value={character[ability.key]}
              onChange={(e) =>
                updateCharacter({
                  [ability.key]: Number(e.target.value),
                })
              }
              onBlur={(e) =>
                updateCharacter({
                  [ability.key]: Math.min(30, Math.max(1, Math.trunc(Number(e.target.value)))),
                })
              }
              className="w-full bg-transparent text-4xl font-serif font-bold text-center my-4 outline-none"
            />

            <div className="border-2 border-stone-700 rounded-full w-14 mx-auto py-1">
              <p className="text-lg font-bold">{getModifier(character[ability.key])}</p>
            </div>
          </div>
        ))}
      </section>
      {/* Combat Statistics */}
      <section className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Armor Class */}
        <div className="bg-stone-50 border-2 border-stone-700 rounded-lg p-4 text-center shadow-md">
          <h3 className="text-sm uppercase font-bold">Armor Class</h3>

          <input
            type="number"
            min={0}
            aria-label="Armor Class"
            value={character.armorClass}
            onChange={(e) =>
              updateCharacter({
                armorClass: Number(e.target.value),
              })
            }
            className="w-full bg-transparent text-3xl font-serif font-bold text-center mt-4 outline-none"
          />
        </div>

        {/* Initiative */}
        <div className="bg-stone-50 border-2 border-stone-700 rounded-lg p-4 text-center shadow-md">
          <h3 className="text-sm uppercase font-bold">Initiative</h3>

          <p className="text-3xl font-serif font-bold mt-4">{getModifier(character.dexterity)}</p>
        </div>

        {/* Speed */}
        <div className="bg-stone-50 border-2 border-stone-700 rounded-lg p-4 text-center shadow-md">
          <h3 className="text-sm uppercase font-bold">Speed (ft.)</h3>

          <input
            type="number"
            min={0}
            aria-label="Speed"
            value={character.speed}
            onChange={(e) =>
              updateCharacter({
                speed: Number(e.target.value),
              })
            }
            className="w-full bg-transparent text-3xl font-serif font-bold text-center mt-4 outline-none"
          />
        </div>

        {/* Proficiency Bonus */}
        <div className="bg-stone-50 border-2 border-stone-700 rounded-lg p-4 text-center shadow-md">
          <h3 className="text-sm uppercase font-bold">Proficiency Bonus</h3>

          <p className="text-3xl font-serif font-bold mt-4">+{proficiencyBonus}</p>
        </div>
      </section>

      {/* Hit Points */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {(
          [
            {
              label: 'Current Hit Points',
              key: 'currentHitPoints',
            },
            {
              label: 'Maximum Hit Points',
              key: 'maxHitPoints',
            },
            {
              label: 'Temporary Hit Points',
              key: 'temporaryHitPoints',
            },
          ] as const
        ).map((field) => (
          <div key={field.key} className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 text-center shadow-md">
            <h3 className="text-sm uppercase font-bold">{field.label}</h3>

            <input
              type="number"
              min={0}
              aria-label={field.label}
              value={character[field.key]}
              onChange={(e) =>
                updateCharacter({
                  [field.key]: Number(e.target.value),
                })
              }
              className="w-full bg-transparent text-4xl font-serif font-bold text-center my-4 outline-none"
            />
          </div>
        ))}
      </section>

      {/* Saving Throws and Skills */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Saving Throws */}
        <div className="bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-serif font-bold border-b-2 border-stone-700 pb-2 mb-4">Saving Throws</h2>

          <div className="space-y-3">
            {(
              [
                { label: 'Strength', key: 'strength' },
                { label: 'Dexterity', key: 'dexterity' },
                { label: 'Constitution', key: 'constitution' },
                { label: 'Intelligence', key: 'intelligence' },
                { label: 'Wisdom', key: 'wisdom' },
                { label: 'Charisma', key: 'charisma' },
              ] as const
            ).map((ability) => {
              const proficient = character.savingThrowProficiencies.includes(ability.key)

              return (
                <div key={ability.key} className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label={`${ability.label} saving throw proficiency`}
                    aria-pressed={proficient}
                    onClick={() => toggleSavingThrow(ability.key)}
                    className={`w-4 h-4 rounded-full border-2 border-stone-700 shrink-0 cursor-pointer ${
                      proficient ? 'bg-stone-700' : 'bg-transparent'
                    }`}
                  />

                  <span className="font-bold w-8">{getBonus(character[ability.key], proficient)}</span>

                  <span>{ability.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Skills */}
        <div className="md:col-span-2 bg-stone-50 border-2 border-stone-700 rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-serif font-bold border-b-2 border-stone-700 pb-2 mb-4">Skills</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {(
              [
                ['Acrobatics', 'dexterity', 'DEX'],
                ['Animal Handling', 'wisdom', 'WIS'],
                ['Arcana', 'intelligence', 'INT'],
                ['Athletics', 'strength', 'STR'],
                ['Deception', 'charisma', 'CHA'],
                ['History', 'intelligence', 'INT'],
                ['Insight', 'wisdom', 'WIS'],
                ['Intimidation', 'charisma', 'CHA'],
                ['Investigation', 'intelligence', 'INT'],
                ['Medicine', 'wisdom', 'WIS'],
                ['Nature', 'intelligence', 'INT'],
                ['Perception', 'wisdom', 'WIS'],
                ['Performance', 'charisma', 'CHA'],
                ['Persuasion', 'charisma', 'CHA'],
                ['Religion', 'intelligence', 'INT'],
                ['Sleight of Hand', 'dexterity', 'DEX'],
                ['Stealth', 'dexterity', 'DEX'],
                ['Survival', 'wisdom', 'WIS'],
              ] as const
            ).map(([skill, ability, abbreviation]) => {
              const proficient = character.skillProficiencies.includes(skill)

              return (
                <div key={skill} className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label={`${skill} proficiency`}
                    aria-pressed={proficient}
                    onClick={() => toggleSkill(skill)}
                    className={`w-4 h-4 rounded-full border-2 border-stone-700 shrink-0 cursor-pointer ${
                      proficient ? 'bg-stone-700' : 'bg-transparent'
                    }`}
                  />

                  <span className="font-bold w-8">{getBonus(character[ability], proficient)}</span>

                  <span>
                    {skill}
                    <span className="text-xs text-stone-500 ml-1">({abbreviation})</span>
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
