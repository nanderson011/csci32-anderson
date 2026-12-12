'use client'

import { useAuth } from '@/hooks/useAuth'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { CharacterProvider } from './context/CharacterContext'
import SaveCharacterButton from './components/SaveCharacterButton'
import CharacterSelector from './components/CharacterSelector'

const navigation = [
  {
    name: 'Character Sheet',
    href: '/final-project',
  },
  {
    name: 'Attacks & Spellcasting',
    href: '/final-project/attacks',
  },
  {
    name: 'Equipment',
    href: '/final-project/equipment',
  },
  {
    name: 'Features, Traits & Notes',
    href: '/final-project/features',
  },
]

export default function FinalProjectLayout({ children }: { children: ReactNode }) {
  const { user, signOut, isHydrated } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (isHydrated && !user) {
      router.replace('/welcome')
    }
  }, [user, isHydrated, router])

  const handleSignOut = () => {
    signOut()
    router.push('/welcome')
  }

  if (!isHydrated || !user) {
    return <div>Loading...</div>
  }

  return (
    <CharacterProvider key={user.user_id}>
      <div className="min-h-screen bg-stone-200 text-stone-900">
        {/* Header */}
        <header className="bg-stone-900 text-white px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-serif font-bold">D&D Character Sheet</h1>

            <p className="text-sm text-stone-400">{user.name || user.email}</p>
          </div>

          <div className="flex items-center flex-wrap gap-3">
            <CharacterSelector />

            <SaveCharacterButton />

            <button onClick={handleSignOut} className="px-4 py-2 bg-red-800 rounded hover:bg-red-700 transition-colors">
              Sign Out
            </button>
          </div>
        </header>

        {/* Navigation */}
        <nav className="bg-stone-700 px-6 py-3 flex flex-wrap gap-2">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-2 rounded font-semibold transition-colors ${
                pathname === item.href ? 'bg-stone-50 text-stone-900' : 'text-stone-200 hover:bg-stone-600'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Current Page */}
        <main className="max-w-7xl mx-auto p-6">{children}</main>
      </div>
    </CharacterProvider>
  )
}
