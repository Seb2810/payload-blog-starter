/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState, useEffect } from 'react'

export default function UpdateProfileForm() {
  const [user, setUser] = useState<any>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Charger le user connecté
  useEffect(() => {
    fetch('/api/users/me')
      .then(res => res.json())
      .then(data => {
        setUser(data.user)
        setName(data.user?.name || '')
        setEmail(data.user?.email || '')
      })
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!user) return

    const res = await fetch(`/api/users/${user.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        ...(password ? { password } : {}) // mettre à jour le mot de passe seulement si rempli
      }),
    })

    if (res.ok) {
      alert('Profil mis à jour ✅')
    } else {
      alert('Erreur lors de la mise à jour ❌')
    }
  }

  if (!user) return <p>Chargement...</p>

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg">
      <h2 className="text-lg font-bold">Modifier mon profil</h2>

      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Nom"
        className="border p-2 w-full rounded"
      />

      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
        className="border p-2 w-full rounded"
      />

      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="Nouveau mot de passe (optionnel)"
        className="border p-2 w-full rounded"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Sauvegarder
      </button>
    </form>
  )
}
