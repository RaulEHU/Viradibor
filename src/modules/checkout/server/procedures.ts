import { Media, Tenant } from "@/payload-types";
import { baseProcedure, createTRPCRouter, protectedProcedure } from "@/trpc/init";
import z from "zod";
import { TRPCError } from "@trpc/server";
import Stripe from "stripe";
import { CheckoutMetadata, ProductMetadata } from "../type";
import { stripe } from "@/lib/stripe";


export const checkoutRouter = createTRPCRouter({

  purchase: protectedProcedure
  .input(
    z.object({
      productIds: z.array(z.string()).min(1),
      tenantSlug: z.string().min(1),
    })
  )
  .mutation(async ({ ctx, input }) => {
    const products = await ctx.db.find({
      collection: "products",
      depth: 2,
      where: {
        and: [
          {
            id: {
              in: input.productIds,
            }
          },
          {
            "tenant.slug": {
              equals: input.tenantSlug
            }
          }
        ]
      }
    })
    if (products.totalDocs !== input.productIds.length) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Productos no encontrados" })
    }

    const tenantsData = await ctx.db.find({
      collection: "tenants",
      limit: 1,
      pagination: false,
      where: {
        slug: {
          equals: input.tenantSlug,
        },
      },
    });

    const tenant = tenantsData.docs[0];

    if (!tenant) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Productor no encontrado",
      })
    }

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = 
      products.docs.map((product) => ({
        quantity: 1,
        price_data: {
          unit_amount: product.price * 100, // Stripe los toma como centimos
          currency: "EUR",
          product_data: {
            name: product.name,
            metadata: {
              stripeAccountId: tenant.stripeAccountId,
              id: product.id,
              name: product.name,
              price: product.price,
            } as ProductMetadata
          }
        }
    }));

    const checkout = await stripe.checkout.sessions.create({
      customer_email: ctx.session.user.email,
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/tenants/${input.tenantSlug}/carrito?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/tenants/${input.tenantSlug}/carrito?cancel=true`,
      mode: "payment",
      line_items: lineItems,
      invoice_creation: {
        enabled: true,
      }, 
      metadata: {
        userId: ctx.session.user.id,
      } as CheckoutMetadata
      });

      if (!checkout.url) {
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Error al crear la sesión de pago" })
      }
      
      return {url: checkout.url}
  }),

  getProducts: baseProcedure
  .input(
      z.object({
        ids: z.array(z.string()),
      }),
  ).query(async ({ctx, input}) => {

    const data = await ctx.db.find({
      
    collection: "products",
    depth: 2,
    where: {
      id: {
        in: input.ids,
      }
    },
   });
   
   if (data.totalDocs !== input.ids.length) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Productos no encontrados" })
    }


    return {
      ...data, 
      totalPrice: data.docs.reduce((acc, product) => acc + product.price, 0),
      docs: data.docs.map((doc) => ({
        ...doc,
        image: doc.image as Media | null,
        tenant: doc.tenant as Tenant & {image: Media | null},
      }))
    };
  }),
});