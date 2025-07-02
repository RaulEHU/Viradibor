import { getPayload } from "payload"
import config from "@payload-config"

export const categories = [
  {
    name: "Todos los Productos",
    slug: "todos",
  },
  {
    name: "Carnes y Aves",
    color: "#C97C5D", // Un color tierra, rústico
    slug: "carnes-y-aves",
    subcategories: [
      { name: "Carne de Vacuno", slug: "carne-vacuno" },
      { name: "Carne de Cerdo", slug: "carne-cerdo" },
      { name: "Carne de Cordero y Oveja", slug: "carne-cordero-oveja" },
      { name: "Aves de Corral (Pollo, Pavo...)", slug: "aves-corral" },
      { name: "Embutidos y Curados", slug: "embutidos-curados" },
    ],
  },
  {
    name: "Lácteos y Huevos",
    color: "#FDEEAA", // Un color crema/amarillo pálido
    slug: "lacteos-y-huevos",
    subcategories: [
      { name: "Quesos", slug: "quesos" },
      { name: "Leche Fresca", slug: "leche-fresca" },
      { name: "Yogures y Kéfir", slug: "yogures-kefir" },
      { name: "Mantequilla", slug: "mantequilla" },
      { name: "Huevos Ecológicos", slug: "huevos-ecologicos" },
    ],
  },
  {
    name: "Frutas y Verduras",
    color: "#8BC34A", // Un verde fresco y natural
    slug: "frutas-y-verduras",
    subcategories: [
      { name: "Fruta de Temporada", slug: "fruta-temporada" },
      { name: "Verduras y Hortalizas", slug: "verduras-hortalizas" },
      { name: "Setas y Hongos", slug: "setas-hongos" },
      { name: "Legumbres Frescas", slug: "legumbres-frescas" },
    ],
  },
  {
    name: "Pescados y Mariscos",
    color: "#66CCCC", // Un azul verdoso que recuerda al mar
    slug: "pescados-y-mariscos",
    subcategories: [
      { name: "Pescado Fresco Sostenible", slug: "pescado-fresco-sostenible" },
      { name: "Marisco", slug: "marisco" },
      { name: "Conservas del Mar", slug: "conservas-del-mar" },
    ],
  },
  {
    name: "Despensa Ecológica",
    color: "#E6B325", // Un color dorado como la miel o el aceite
    slug: "despensa-ecologica",
    subcategories: [
      { name: "Aceites de Oliva", slug: "aceites-oliva" },
      { name: "Miel y Mermeladas", slug: "miel-y-mermeladas" },
      { name: "Harinas y Cereales", slug: "harinas-y-cereales" },
      { name: "Conservas Vegetales", slug: "conservas-vegetales" },
      { name: "Frutos Secos", slug: "frutos-secos" },
    ],
  },
  {
    name: "Vinos y Bebidas",
    color: "#8E44AD", // Un color morado oscuro para los vinos
    slug: "vinos-y-bebidas",
    subcategories: [
      { name: "Vinos Ecológicos", slug: "vinos-ecologicos" },
      { name: "Cervezas Artesanales", slug: "cervezas-artesanales" },
      { name: "Zumos y Mostos", slug: "zumos-y-mostos" },
      { name: "Sidras", slug: "sidras" },
    ],
  },
  {
    name: "Otros",
    slug: "otros",
  },
];

const seed = async () => {
  const payload = await getPayload({ config });

  // Create admin tenant
const adminTenant = await payload.create({
  collection: "tenants",
  data: {
    name: "admin",
    slug: "admin",
    stripeAccountId: "admin",
  },
});

  //create un super-admin
  await payload.create({
  collection: "users",
  data: {
    email: "admin@demo.com",
    password: "demo",
    roles: ["super-admin"],
    username: "admin",
    tenants: [
      {
        tenant: adminTenant.id,
      }
    ]
  },
});

  for (const category of categories) {
    const parentCategory = await payload.create({
      collection: "categories",
      data: {
        name: category.name,
        slug: category.slug,
        color: category.color,
        parent: null,
      },
    });

    for (const subCategory of category.subcategories || []) {
        await payload.create({
            collection: "categories",
            data: {
            name: subCategory.name,
            slug: subCategory.slug,
            parent: parentCategory.id,
            },
        });
    }

  }
}

await seed();

process.exit(0)