// src/lib/schemas/product.ts (o donde prefieras)

import { z } from "zod";

export const createProductFormSchema = z.object({
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres."),
  description: z.string().optional(),
  // Ojo: los inputs de HTML devuelven strings. Usamos coerce para convertirlo a número.
  price: z.coerce.number({
    required_error: "El precio es obligatorio.",
    invalid_type_error: "El precio debe ser un número."
  }).positive("El precio debe ser mayor que cero."),
  category: z.string().min(1, "Debes seleccionar una categoría."),
  tags: z.string().optional(),
  image: z.string().min(1, "Debes seleccionar una imagen."),
});

export type CreateProductFormValues = z.infer<typeof createProductFormSchema>;