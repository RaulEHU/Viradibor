import type { CollectionConfig } from 'payload'

export const Tenants: CollectionConfig = {
  slug: 'tenants',
  admin: {
    useAsTitle: 'slug',
  },
  fields: [
    {
      name: "name",
      required: true,
      type: "text",
      label: "Store Name",
      admin: {
        description: "Este es el nombre de la tienda (p.e. Tienda de Juan)",
      },
    },
    {
        name: "slug",
        type: "text",
        index: true,
        required: true,
        unique: true,
        admin: {
            description: "Este es el subdominio de la tienda (p.e. antonio.viradibor.com)",
        },
    },
    {
      name: "description",
      type: "text",
      required: false,
      unique: false,
      admin: {
          description: "Esta es la descripción de la tienda",
      },
    },
    {
        name: "image",
        type: "upload",
        relationTo: "media",
    },
    {
        name: "stripeAccountId",
        type: "text",
        required: true,
        admin: {
            readOnly: true,
        },
    },
    {
        name: "stripeDetailsSubmitted",
        type: "checkbox",
        admin: {
            readOnly: true,
            description: "No puedes crear productos hasta que no envíes tus detalles de Stripe",
        },
    },
  ]
}