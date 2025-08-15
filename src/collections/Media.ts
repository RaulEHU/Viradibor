import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    create: ({ req: { user } }) => {
      // Permitir crear media solo si el usuario está autenticado
      return Boolean(user);
    },
    update: ({ req: { user } }) => {
      // Permitir actualizar media solo si el usuario está autenticado
      return Boolean(user);
    },
    delete: ({ req: { user } }) => {
      // Permitir eliminar media solo si el usuario está autenticado
      return Boolean(user);
    },
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: false, // Hacer opcional
      defaultValue: 'Imagen del producto', // Valor por defecto
    },
  ],
  upload: {
    // Configuración adicional para uploads
    staticDir: 'media',
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 300,
        position: 'centre',
      },
      {
        name: 'card',
        width: 768,
        height: 1024,
        position: 'centre',
      },
      {
        name: 'tablet',
        width: 1024,
        height: undefined,
        position: 'centre',
      },
    ],
    adminThumbnail: 'thumbnail',
    mimeTypes: ['image/*'],
  },
}
