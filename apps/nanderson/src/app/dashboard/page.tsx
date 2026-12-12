'use client'

import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const { signOut, user, isHydrated } = useAuth()
  const router = useRouter()

  const handleSignOut = () => {
    signOut()
    router.push('/welcome')
  }

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow">
          <div className="container mx-auto px-4 py-6 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            </div>

            <button
              onClick={handleSignOut}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </header>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

            {user && <p className="text-sm text-gray-600 mt-1">{user.name || user.email}</p>}
          </div>

          <button
            onClick={handleSignOut}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome back{user?.name ? `, ${user.name}` : ''}!</h2>

            <div className="space-y-2 text-gray-600">
              <p>
                You've successfully signed in. Your authentication token is stored securely and will be used for all API
                requests.
              </p>

              {user && (
                <div className="mt-4 p-4 bg-gray-50 rounded-md">
                  <h3 className="font-semibold text-gray-900 mb-2">Your Account Details:</h3>

                  <div className="space-y-1 text-sm">
                    {user.name && (
                      <p>
                        <span className="font-medium">Name:</span> {user.name}
                      </p>
                    )}

                    {user.email && (
                      <p>
                        <span className="font-medium">Email:</span> {user.email}
                      </p>
                    )}

                    <p>
                      <span className="font-medium">User ID:</span> {user.user_id}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Secure</h3>
              <p className="text-gray-600 text-sm">JWT authentication active</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Authenticated</h3>
              <p className="text-gray-600 text-sm">You're logged in</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Ready</h3>
              <p className="text-gray-600 text-sm">Start using the app</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Final Project</h3>

              <p className="text-gray-600 text-sm mb-4">D&D Character Sheet</p>

              <button
                onClick={() => router.push('/final-project')}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Final Project
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
