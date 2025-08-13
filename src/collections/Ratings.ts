import type { CollectionConfig } from "payload";

export const Ratings: CollectionConfig = {
  slug: "ratings",
  timestamps: true,
  fields: [
    {
      name: "value",
      type: "select",
      defaultValue: ["3"],
      hasMany: false,
      options: ["1", "2", "3", "4", "5"],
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