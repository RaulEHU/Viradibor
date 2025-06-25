import z from "zod";

export const loginSchema = z.object({
      email: z.string().email(),
      password: z.string(),      
    })

export const registerSchema = z.object({
      email: z.string().email(),
      password: z.string().min(3),
      username: z.string()
        .min(3, "El nombre de usuario debe tener al menos 3 caracteres")
        .max(63, "El nombre de usuario debe tener menos de 63 caracteres")
        .regex(
          /^[a-z0-9][a-z0-9-]*[a-z0-9]$/,
          "El nombre de usuario solo puede contener letras minúsculas, números y guiones. Debe empezar y terminar con una letra o un número"
        )
        .refine(
          (val) => !val.includes("--"),
          "El nombre de usuario no puede contener guiones consecutivos"
        )
        .transform((val) => val.toLowerCase()),
});

