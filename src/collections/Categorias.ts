import type { CollectionConfig } from "payload";

export const Categorias: CollectionConfig = {
    slug: "categories",
    fields: [
        {
            name: "name",
            type: "text",
            required: true,
        },
    ],
};