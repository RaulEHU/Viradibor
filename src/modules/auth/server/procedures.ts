import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { headers as getHeaders } from "next/headers";
import { TRPCError } from "@trpc/server";
import { loginSchema, registerSchema } from "../schemas";
import { generateAuthCookie, removeAuthCookie } from "../utils";
import { te } from "date-fns/locale";


export const authRouter = createTRPCRouter({

  session: baseProcedure.query(async ({ctx}) => {
    const headers = await getHeaders();
    
    const sessions = await ctx.db.auth({headers});

    return sessions;
  }),
  register: baseProcedure
  .input(registerSchema)
  .mutation(async ({ input, ctx }) => {

      const existingData = await ctx.db.find({
      collection: "users",
      limit: 1,
      where: {
        username: {
          equals: input.username,
        },
      },
    });

    const existingUser = existingData.docs[0];

    if (existingUser) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Este Usuario ya existe",
      });
    }

    const tenant = await ctx.db.create({
      collection: "tenants",
      data: {
        name: input.username,
        slug: input.username,
        stripeAccountId: "test"
      }
    })

    await ctx.db.create({
      collection: "users",
      data: {
        email: input.email,
        username: input.username,
        password: input.password, //Payload lo transformará en hash
        tenants: [
          {
            tenant: tenant.id,
          }
        ]
      },
    });

    const data = await ctx.db.login({
      collection: "users",
      data: {
        email: input.email,
        password: input.password, //Payload lo transformará en hash
      },
    });

    if (!data.token){
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "Fallo al iniciar sesión"
      })
    }

    await generateAuthCookie({
      prefix: ctx.db.config.cookiePrefix,
      value: data.token,
    })
  }),
  login: baseProcedure
  .input(loginSchema)
  .mutation(async ({ input, ctx }) => {
    const data = await ctx.db.login({
      collection: "users",
      data: {
        email: input.email,
        password: input.password, //Payload lo transformará en hash
      },
    });

    if (!data.token){
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "Fallo al iniciar sesión"
      })
    }

    await generateAuthCookie({
      prefix: ctx.db.config.cookiePrefix,
      value: data.token,
    })

    return data;
  }),

  logout: baseProcedure.mutation(async ({ ctx }) => {
    await removeAuthCookie({
      prefix: ctx.db.config.cookiePrefix,
    });
    
    return { success: true };
  }),

});