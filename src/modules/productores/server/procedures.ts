import { Category, Media, Tenant } from "@/payload-types";
import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { Sort, Where } from "payload";
import z from "zod";
import { DEFAULT_LIMIT } from "@/constants";


export const productoresRouter = createTRPCRouter({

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
   })
  ).query(async ({ctx, input}) => {

    const where: Where = {};
    let sort: Sort = "-updatedAt";

    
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

  getTenantPendingOrders: baseProcedure
    .input(
      z.object({
        productIds: z.array(z.string()).min(1),
        tenantSlug: z.boolean().default(false),
      })
    )
    .mutation(async ({ ctx, input }) => {

      const orders = await ctx.db.find({
        collection: "orders",
        depth: 2,
        where: {          
          id: {
            in: input.productIds,
          }             
        }
      })        
      
        return {orders}
    }),

  deleteProduct: baseProcedure
    .input(
      z.object({
        id: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const deletedProduct = await ctx.db.delete({
        collection: "products",
        id: input.id,
      });

      return { success: true, deletedProduct };
    }),


});