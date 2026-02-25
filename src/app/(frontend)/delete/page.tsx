/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState, useEffect } from 'react'

export default function DeleteAccountButton() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    fetch('/api/users/me')
      .then(res => res.json())
      .then(data => setUser(data.user))
  }, [])

  async function handleDelete() {
    if (!user) return
    if (!confirm('Es-tu sûr de vouloir supprimer ton compte ?')) return

    const res = await fetch(`/api/users/${user.id}`, {
      method: 'DELETE',
    })

    if (res.ok) {
      alert('Compte supprimé ✅')
      window.location.href = '/' // redirection après suppression
    } else {
      alert('Erreur lors de la suppression ❌')
    }
  }

  if (!user) return null

  return (
    <button
      onClick={handleDelete}
      className="bg-red-600 text-white px-4 py-2 rounded mt-4"
    >
      Supprimer mon compte
    </button>
  )
}
