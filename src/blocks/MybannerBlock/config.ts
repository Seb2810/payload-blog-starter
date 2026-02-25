import type { Block } from 'payload'

export const MybannerBlock: Block = {
  slug: 'mybanner',
  interfaceName: 'MybannerBlock',
  labels: {
    singular: 'mybanner',
    plural: 'mybanners',
  },
   fields: [
    {
      name: 'bigtext',
      type: 'text',
      label: 'Big-text',
      required: true,
    },
      {
      name: 'pricetext',
      type: 'text',
      label: 'Price-text',
      required: true,
    },
    {
      name: 'smalltext',
      type: 'text',
      label: 'Small-text',
      required: true,
    },
      {
      name: 'buttontext',
      type: 'text',
      label: 'Button-text',
      required: true,
    },

       {
      name: 'verysmalltext',
      type: 'text',
      label: 'Very-Small-text',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
    },
   {
      name: 'link',
      type: 'group',
      label: 'Lien interne',
      fields: [
        {
          name: 'reference',
          type: 'relationship',
          relationTo: 'pages', // <- relation vers la collection `pages`
          label: 'Page interne',
          required: true,
        },
        {
          name: 'newTab',
          type: 'checkbox',
          label: 'Ouvrir dans un nouvel onglet',
          defaultValue: false,
        },
      ],
    },

  ],
}
