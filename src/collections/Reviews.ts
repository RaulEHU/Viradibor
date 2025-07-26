import type { CollectionConfig } from "payload";

export const Reviews: CollectionConfig = {
  slug: "reviews",
  timestamps: true,
  fields: [
    {
      name: "rating",
      type: "select",
      defaultValue: ["3"],
      hasMany: false,
      options: ["1", "2", "3", "4", "5"],
    },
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