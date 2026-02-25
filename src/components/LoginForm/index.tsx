/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'


import { useRouter } from 'next/navigation'
import { useAuth } from '@/myproviders'
import { useState } from 'react'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
 const router = useRouter()
  const {  setUser } = useAuth()
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
         credentials: 'include', // ✅ indispensable pour recevoir le cookie
      })

      if (!res.ok) throw new Error('Email ou mot de passe incorrect')

      alert('Connecté ✅')

      const meRes = await fetch('/api/users/me', {
    credentials: 'include',
    cache: 'no-store',
  })
  const me = meRes.ok ? await meRes.json() : null
console.log('me ' ,me)
  setUser(me || null)


      // ⚡ récupère l'utilisateur directement après login
      //const meRes = await fetch('/api/users/me')
     // const me = await meRes.json()

      //setUser(me) // ✅ met à jour ton contexte
      /*document.referrer
C’est une propriété du navigateur (donc dispo uniquement côté client)
qui contient l’URL de la page précédente (celle depuis laquelle l’utilisateur est arrivé)
Attention : si l’utilisateur tape l’URL directement ou vient d’un bookmark → document.referrer sera vide ("").
URL est une classe native en JavaScript qui permet de parser une URL et d’accéder facilement à ses parties.
plusieurs methods sont disponibles origin(url de base), hostname, pathname, search, hash
document.referrer --> "https://mon-site.com/article/42"
window.location.origin --> "https://mon-site.com"
document.referrer.replace(window.location.origin, '')  --→ "/article/42"

      */
      // récupère l'URL précédente sinon fallback "/"
      const previous = document.referrer && new URL(document.referrer).origin === window.location.origin
        ? document.referrer.replace(window.location.origin, '')
        : '/'

      router.push(previous)
    } catch (err: any) {
      setError(err.message)
    }
  }

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="w-full border p-2 rounded"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Mot de passe"
        className="w-full border p-2 rounded"
        required
      />
      {error && <p className="text-red-500">{error}</p>}
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Se connecter
      </button>
    </form>
  )
}
