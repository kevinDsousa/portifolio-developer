import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import type { AuthUser } from '@supabase/supabase-js'
import { useAuth } from '@/hooks/useAuth'
import { authApi } from '@/api/supabase/auth'
import { userRepository } from '@/repositories/user.repository'
import type { Database } from '@/lib/supabase'

type UserProfile = Database['public']['Tables']['user_profiles']['Row']

interface AuthContextType {
  user: AuthUser | null
  profile: UserProfile | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, name: string) => Promise<void>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  const loadProfile = async () => {
    if (!user) {
      setProfile(null)
      setLoading(false)
      return
    }

    try {
      const userProfile = await userRepository.findById(user.id)
      setProfile(userProfile)
    } catch (error) {
      console.error('Error loading profile:', error)
      setProfile(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!authLoading) {
      loadProfile()
    }
  }, [user, authLoading])

  const signIn = async (email: string, password: string) => {
    await authApi.signIn({ email, password })
    await loadProfile()
  }

  const signUp = async (email: string, password: string, name: string) => {
    await authApi.signUp({ email, password, name })
    await loadProfile()
  }

  const signOut = async () => {
    await authApi.signOut()
    setProfile(null)
  }

  const refreshProfile = async () => {
    await loadProfile()
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading: loading || authLoading,
        signIn,
        signUp,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}

