import type { CollectionConfig } from "payload";

export const Reviews: CollectionConfig = {
  slug: "reviews",
  timestamps: true,
  fields: [    
    {
      name: "description",
      type: "text",
    },
    {
      name: "product",
      type: "relationship",
      relationTo: "products",
      hasMany: false,
    },
    {
      name: "user",
      type: "relationship",
      relationTo: "users",
      hasMany: false,
    },   
    ],
};