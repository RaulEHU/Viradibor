import { DEFAULT_LIMIT } from "@/constants";
import { Media, Tenant } from "@/payload-types";
import { baseProcedure, createTRPCRouter, protectedProcedure } from "@/trpc/init";
import { TRPCError } from "@trpc/server";
import z from "zod";


export const tenantsRouter = createTRPCRouter({

    getOne: baseProcedure.input(
      z.object({
        slug: z.string(),  

   })
  ).query(async ({ctx, input}) => {

    const tenantsData = await ctx.db.find({
    collection: "tenants",
    depth: 1,
    where: {
      slug: {
        equals: input.slug,
      }
    }, 
    limit:1,
    pagination: false,
  });
  
    const tenant = tenantsData.docs[0];

    if (!tenant) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Tenant not found" });
    }

    return tenant as Tenant & { image: Media | null};
    
  }),

  addRating: protectedProcedure
    .input(
      z.object({
        rating: z.number().min(1).max(5),
        productId: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Buscar el producto por ID
      const product = await ctx.db.findByID({
        collection: "products",
        id: input.productId,
        depth: 1,
      });

      if (!product) {
        throw new TRPCError({ 
          code: "NOT_FOUND", 
          message: "Producto no encontrado" 
        });
      }

      // Verificar si el usuario ya ha calificado este producto
      const existingRating = await ctx.db.find({
        collection: "ratings",
        depth: 1,
        where: {
          and: [
            {
              product: {
                equals: product.id,
              }
            },
            {
              user: {
                equals: ctx.session.user.id,
              }
            }
          ]
        },
        limit: 1,
        pagination: false,
      });

      if (existingRating.docs.length > 0) {
        // Actualizar rating existente
        const ratingToUpdate = existingRating.docs[0];
        if (!ratingToUpdate) {
          throw new TRPCError({ 
            code: "INTERNAL_SERVER_ERROR", 
            message: "Error al actualizar el rating" 
          });
        }
        
        const updatedRating = await ctx.db.update({
          collection: "ratings",
          id: ratingToUpdate.id,
          data: {
            value: input.rating.toString() as "1" | "2" | "3" | "4" | "5",
          },
        });

        return {
          success: true,
          message: "Rating actualizado correctamente",
          rating: updatedRating,
        };
      } else {
        // Crear nuevo rating
        const newRating = await ctx.db.create({
          collection: "ratings",
          data: {
            value: input.rating.toString() as "1" | "2" | "3" | "4" | "5",
            product: product.id,
            user: ctx.session.user.id,
          },
        });

        return {
          success: true,
          message: "Rating añadido correctamente",
          rating: newRating,
        };
      }
    }),

  getProductRatings: baseProcedure
    .input(
      z.object({
        productId: z.string(),
      })
    )
    .query(async ({ ctx, input }) => {
      // Buscar el producto por ID
      const product = await ctx.db.findByID({
        collection: "products",
        id: input.productId,
        depth: 1,
      });

      if (!product) {
        throw new TRPCError({ 
          code: "NOT_FOUND", 
          message: "Producto no encontrado" 
        });
      }

      // Obtener todos los ratings del producto
      const ratingsData = await ctx.db.find({
        collection: "ratings",
        depth: 1,
        where: {
          product: {
            equals: product.id,
          }
        },
        limit: 1000,
        pagination: false,
      });

      const ratings = ratingsData.docs;
      
      // Calcular promedio
      const totalRating = ratings.reduce((sum, rating) => {
        return sum + parseInt(rating.value || "0");
      }, 0);
      
      const averageRating = ratings.length > 0 ? totalRating / ratings.length : 0;
      
      // Contar ratings por estrella
      const ratingCounts = {
        1: 0, 2: 0, 3: 0, 4: 0, 5: 0
      };
      
      ratings.forEach(rating => {
        const value = parseInt(rating.value || "0");
        if (value >= 1 && value <= 5) {
          ratingCounts[value as keyof typeof ratingCounts]++;
        }
      });

      return {
        averageRating: Math.round(averageRating * 10) / 10, // Redondear a 1 decimal
        totalRatings: ratings.length,
        ratingCounts,
      };
    }),

  getUserRating: protectedProcedure
    .input(
      z.object({
        productId: z.string(),
      })
    )
    .query(async ({ ctx, input }) => {
      // Buscar el producto por ID
      const product = await ctx.db.findByID({
        collection: "products",
        id: input.productId,
        depth: 1,
      });

      if (!product) {
        throw new TRPCError({ 
          code: "NOT_FOUND", 
          message: "Producto no encontrado" 
        });
      }

      // Obtener rating del usuario actual
      const userRatingData = await ctx.db.find({
        collection: "ratings",
        depth: 1,
        where: {
          and: [
            {
              product: {
                equals: product.id,
              }
            },
            {
              user: {
                equals: ctx.session.user.id,
              }
            }
          ]
        },
        limit: 1,
        pagination: false,
      });

      if (userRatingData.docs.length > 0 && userRatingData.docs[0]) {
        return {
          rating: parseInt(userRatingData.docs[0].value || "0"),
        };
      }

      return {
        rating: null,
      };
    }),
});