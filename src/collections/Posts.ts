import type { Access, CollectionConfig } from 'payload'

export const isAdminOrCreator: Access = ({ req: { user } }) => {
  if (!user) return false

  if (user.role === 'admin') return true

  return {
    createdBy: {
      equals: user.id,
    },
  }
}

export const Posts: CollectionConfig = {
  slug: 'posts',

  admin: {
    useAsTitle: 'title',
  },

  access: {
    read: () => true,
    create: isAdminOrCreator,
    update: isAdminOrCreator,
    delete: isAdminOrCreator,
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },

    {
      name: 'isPublic',
      type: 'checkbox',
      defaultValue: false,
    },

    {
      name: 'content',
      type: 'richText',
      required: true,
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
