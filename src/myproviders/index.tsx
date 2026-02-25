// src/contexts/AuthContext.tsx
'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type User = {
  id: string
  name?: string
  email: string
  role: string
} | null

type AuthContextType = {
  user: User
  setUser: (user: User) => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  loading: true,
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {

        const res = await fetch('/api/users/me', {
  credentials: 'include',
  cache: 'no-store',
})


        if (!res.ok) {
          console.log('res nok' ,res)
          console.warn('❌ /api/users/me returned', res.status)
          setUser(null)
          return
        }

        const data = await res.json()
        console.log('👉 /api/users/me returned:', data)

        if (!data) {
          setUser(null)
          return
        }

   console.log('res ok' ,res)
   console.log('res data' ,data)
setUser(data.user ?? null)
       // setUser(data)

      } catch (err) {
        console.error('Erreur AuthProvider.fetchUser:', err)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

// ✅ nouveau nom pour éviter les conflits
//useAuth est juste un hook utilitaire qui appelle useContext(AuthContext).
//Il sert à simplifier l’accès au contexte
export function useAuth() {
  return useContext(AuthContext)
}
 //résumé
 //AuthProvider fournit la donnée.
//useAuth lit la donnée.
//AuthContext c'est Le lien entre les deux
