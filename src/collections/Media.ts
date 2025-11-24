import type { CollectionConfig } from 'payload'
import { isAdminOrCreator } from './Posts'

export const Media: CollectionConfig = {
  slug: 'media',
  upload: true,

  access: {
    read: () => true,
    create: isAdminOrCreator,
    update: isAdminOrCreator,
    delete: isAdminOrCreator,
  },

  fields: [
    {
      name: 'alt',
      type: 'text',
    },

    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'users',
      access: {
        update: () => false,
      },
      admin: {
        readOnly: true,
        position: 'sidebar',
        condition: (data) => Boolean(data?.createdBy),
      },
    },
  ],

  hooks: {
    beforeChange: [
      ({ req, operation, data }) => {
        if (operation === 'create') {
          if (req.user) {
            data.createdBy = req.user.id
            return data
          }
        }
      },
    ],
  },
}
