import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'



export const Users: CollectionConfig = {
  slug: 'users',
   auth: {
    cookies: {
      secure: false, // ⚠️ en local => false (sinon nécessite HTTPS)
      sameSite: 'Lax', // ou 'strict', selon tes besoins
      domain: undefined, // undefined => cookie valable pour localhost
    },
  }, // ⚡ Active l’authentification intégrée (email + mot de passe)
  labels: {
    singular: 'Utilisateur',
    plural: 'Utilisateurs',
  },
  admin: {
    defaultColumns: ['name', 'email', 'role'],
    useAsTitle: 'name',
  },
  access: {
   create: () => true, // ✅ autorise tout le monde à s’inscrire
    read: () => true, // lecture publique (optionnel, tu peux restreindre si besoin)
    update: ({ req, id }) => {
      // un utilisateur peut modifier son propre profil
      if (req.user?.id === id) return true
      // seuls les admins peuvent modifier d'autres utilisateurs
      return req.user?.role === 'admin'
    },
    delete: ({ req }) => req.user?.role === 'admin', // seuls les admins peuvent supprimer
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nom',
    },
    {
      name: 'role',
      type: 'select',
      label: 'Rôle',
      options: [
        { label: 'Membre', value: 'member' },
        { label: 'Admin', value: 'admin' },
      ],
      defaultValue: 'member',
      required: true,
    },
  ],
  timestamps: true,
}

/*
export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: authenticated,
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['name', 'email'],
    useAsTitle: 'name',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
  ],
  timestamps: true,
}
*/
