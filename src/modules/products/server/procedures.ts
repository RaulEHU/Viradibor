import { Category, Media, Tenant } from "@/payload-types";
import { baseProcedure, createTRPCRouter, protectedProcedure } from "@/trpc/init";
import { Sort, Where } from "payload";
import z from "zod";
import { sortValues } from "../search-params";
import { DEFAULT_LIMIT } from "@/constants";
import { headers as getHeaders } from "next/headers";
import { TRPCError } from "@trpc/server";
import { createProductFormSchema } from "@/modules/productores/server/create-product-form-schema";



export const productsRouter = createTRPCRouter({

  getOne: baseProcedure
    .input(
      z.object({
        id: z.string(),
      })
    )
    .query(async ({ ctx, input }) => {
      const product = await ctx.db.findByID({
        collection: "products",
        id: input.id,
        depth: 2,
      });

      return {
        ...product,
      image: product.image as Media | null,
      tenant: product.tenant as Tenant & {image: Media | null },
    };
    }),

    getMany: baseProcedure.input(
      z.object({
        cursor: z.number().default(1),
        limit: z.number().default(DEFAULT_LIMIT),
        category: z.string().nullable().optional(),      
        minPrice: z.string().nullable().optional(),      
        maxPrice: z.string().nullable().optional(),      
        tags: z.array(z.string()).nullable().optional(),
        sort: z.enum(sortValues).nullable().optional(),
        tenantSlug: z.string().nullable().optional(),
   })
  ).query(async ({ctx, input}) => {

    const where: Where = {};
    let sort: Sort = "-updatedAt";

    if (input.sort === "novedades"){
      sort = "-updatedAt";
    }
    
    if (input.sort === "precio_max"){
      sort = "-price";
    }

    if (input.sort === "precio_min"){
      sort = "price";
    }

    if (input.minPrice && input.maxPrice) {
        where.price = {
          greater_than_equal: input.minPrice,
          less_than_equal: input.maxPrice,
        }
      } else if (input.minPrice) {
        where.price = {
          greater_than_equal: input.minPrice
        }
      } else if (input.maxPrice) {
        where.price = {
          less_than_equal: input.maxPrice
        }
      }
    
      if (input.tenantSlug) {
        where["tenant.slug"] = {
          equals: input.tenantSlug,
        };
      }

    if (input.category) {
      const categoriesData = await ctx.db.find({
        collection: "categories",
        limit: 1,
        depth: 1,
        pagination: false,
        where: {
          slug: {
            equals: input.category,
          }
        }
      });

      const formattedData = categoriesData.docs.map((doc) => ({
        ...doc,
        subcategories: (doc.subcategories?.docs ?? []).map((doc) => ({
        ...(doc as Category),
        subcategories: undefined,
        }))
      }))

      const subcategoriesSlugs = []
      const parentCategory = formattedData[0]
      if (parentCategory) {
        subcategoriesSlugs.push(...parentCategory.subcategories.map((subcategory) => subcategory.slug))

        where["category.slug"] = {
          in: [parentCategory.slug, ...subcategoriesSlugs]
        } 
      }           
    }

    if (input.tags && input.tags.length > 0) {
      where["tags.name"] = {
        in: input.tags,
      }
    }

    const data = await ctx.db.find({
      
    collection: "products",
    depth: 2,
    where,
    sort,
    page:input.cursor,
    limit: input.limit,

  });
    
    return {
      ...data, 
      docs: data.docs.map((doc) => ({
        ...doc,
        image: doc.image as Media | null,
        tenant: doc.tenant as Tenant & {image: Media | null},
      }))
    };
  }),

    

    // --- NUEVA MUTACIÓN PARA CREAR PRODUCTOS ---
  create: protectedProcedure // Usamos el procedimiento protegido
    .input(createProductFormSchema)
    .mutation(async ({ ctx, input }) => {
      // El usuario autenticado está en ctx.user
      // Suponemos que el 'tenant' es el propio usuario logueado.
      const headers = await getHeaders();
      
      const sessions = await ctx.db.auth({headers});

      const userSlug = sessions.user?.username;

      const tenant = await ctx.db.find({
        collection: "tenants",
        depth: 1,
        where: {
          slug: {
            equals: userSlug,
          }
        },
        sort: "name"
      });



      if (!tenant) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "No se pudo identificar al tenant.",
        });
          
      }

      const tenantId = tenant.docs[0]


      // Usamos la API local de Payload para crear el documento
      const newProduct = await ctx.db.create({
        collection: "products",
        data: {
          ...input,
          tenant: tenantId, // Asignamos el tenant automáticamente
        },
      });

      return { success: true, product: newProduct };
    }),

});