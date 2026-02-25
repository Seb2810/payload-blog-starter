import type { Block } from 'payload'

export const CardGalleryBlock: Block = {
  slug: 'cardGallery',
  interfaceName: 'CardGalleryBlock',
  labels: {
    singular: 'Card-Gallery',
    plural: 'Card-Galleries',
  },
  fields: [
    {
      name: 'images',
      type: 'array',
      label: 'Images',
      maxRows: 12,
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Titre de la card',
        },
        {
          name: 'content',
          type: 'textarea',
          label: 'Contenu de la card',
          required: true,
        },
        {
          name: 'media',
          type: 'group',
          label: 'Visuel (Image ou SVG)',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Image',
            },
            {
              name: 'svgCode',
              type: 'textarea',
              label: 'SVG (inline)',
                  admin: {
              description: 'Collez ici le code complet du <svg>…</svg>',
                  }
            },
          ],

            // Validation : soit image, soit SVG
 validate: (value: unknown) => {
    if (!value || typeof value !== 'object') return 'Vous devez choisir une image ou un SVG.'

    const val = value as { image?: any; svgCode?: string }
    const hasImage = !!val.image
    const hasSVG = !!val.svgCode

    if (hasImage && hasSVG)
      return 'Choisissez soit une image, soit un SVG, pas les deux.'
    if (!hasImage && !hasSVG)
      return 'Vous devez choisir une image ou un SVG.'

    return true
  },
          admin: {
            description: 'Choisissez soit une image soit un SVG',
          },
        },
        {
          name: 'label',
          type: 'text',
          label: 'Texte du lien',
        },
        {
          name: 'slug',
          type: 'text',
          label: 'Slug',
          required: true,
          admin: {
            description: 'Généré depuis le label si besoin',
          },
        },
      ],
    },
  ],

}
