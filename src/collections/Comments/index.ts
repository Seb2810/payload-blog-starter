import type { CollectionConfig } from 'payload'

export const Comments: CollectionConfig = {
  slug: 'comments',
  labels: {
    singular: 'Commentaire',
    plural: 'Commentaires',
  },
  access: {
    create: ({ req }) => !!req.user, // seuls les utilisateurs connectés peuvent commenter
    read: () => true, // les commentaires sont publics
    update: ({ req }) => !!req.user, // seuls les admins peuvent modifier
    delete: ({ req }) => !!req.user, // idem pour supprimer
  },
  fields: [
    {
      name: 'text',
      type: 'textarea',
      label: 'Texte du commentaire',
      required: true,
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      label: 'Auteur',
      required: true,
      admin: { readOnly: true }, // rempli automatiquement
    },
    {
      name: 'relatedTo',
      type: 'relationship',
      relationTo: ['posts', 'pages'], // un commentaire peut viser un post ou une page
      label: 'Cible (Post ou Page)',
      required: true,
    },
    {
      name: 'postId',
      type: 'text',
      admin: { hidden: true }, // champ caché, juste pour les requêtes
    },
  ],
  hooks: {
    beforeChange: [
      ({ req, data }) => {
        if (req.user) {
          data.author = req.user.id // associe automatiquement l’auteur
        }

        // si on commente un "post", on copie son ID dans postId
        if (data.relatedTo && typeof data.relatedTo === 'object' && 'relationTo' in data.relatedTo) {
          if (data.relatedTo.relationTo === 'posts') {
            data.postId = data.relatedTo.value as string
          } else {
            data.postId = null
          }
        }

        return data
      },
    ],
  },
  timestamps: true, // ajoute createdAt et updatedAt
}
