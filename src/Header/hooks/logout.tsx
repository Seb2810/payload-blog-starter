'use client'

import { useAuth } from '@/myproviders'// adapte le chemin
import { useRouter } from 'next/navigation'

export function useLogout() {
  const { setUser } = useAuth()
  const router = useRouter()

  const logout = async () => {
    try {
      const res = await fetch('/api/users/logout', {
        method: 'POST',
        credentials: 'include', // indispensable pour les cookies
      })

      // On log la réponse complète
      console.log('Logout status:', res.status)
      console.log('Logout headers:', Array.from(res.headers.entries()))

 if (!res.ok && res.status !== 400) {
      // on ne lève l’erreur que si ce n’est pas juste "pas d’utilisateur"
      throw new Error('Échec de la déconnexion')
    }

    // Dans tous les cas, on remet le contexte à null
    setUser(null)
  } catch (err) {
    console.error('Erreur lors du logout', err)
  }

     /* if (!res.ok) {
        throw new Error('Échec de la déconnexion')
      }*/

      // ⚡ Nettoyer le contexte
     // setUser(null)

      // ⚡ Redirection optionnelle (ex: page d’accueil)
    //  router.push('/')
    //} catch (err) {
     // console.error('Erreur pendant le logout:', err)
   // }
  }

  return logout
}
