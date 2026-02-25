'use client'

import { useState } from 'react'

export default function CommentForm({ postId }: { postId: string }) {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          relatedTo: {
            relationTo: 'posts', // ⚡ ici on précise la collection
            value: postId,       // ⚡ et l'ID du post concerné
          },
        }),
        credentials: 'include', // important si login avec cookie
      })

      if (!res.ok) {
        throw new Error('Erreur lors de l’envoi du commentaire')
      }

      setText('') // reset du champ
    } catch (err: any) {
      setError(err.message || 'Erreur inconnue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-6">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Votre commentaire..."
        className="w-full border rounded p-2"
        rows={4}
        required
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? 'Envoi...' : 'Publier'}
      </button>
    </form>
  )
}
