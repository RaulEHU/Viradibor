// src/components/forms/CreateProductForm.tsx

"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea"; // Para la descripción

import { useTRPC } from "@/trpc/client";
import { createProductFormSchema, CreateProductFormValues } from "../../server/create-product-form-schema";
import { ImageUploadDragDrop } from "./image-upload-drag-drop";
import { useImageUpload } from "../../hooks/use-image-upload";

export const CreateProductForm = () => {
  const router = useRouter();
  const trpc = useTRPC();
  const [selectedImageId, setSelectedImageId] = useState<string>("");
  const { uploadImage, isUploading: isImageUploading } = useImageUpload();

  // Queries para poblar los desplegables
  const {data} = useSuspenseQuery(trpc.categories.getMany.queryOptions());
  const categories = data;

 // Usamos el hook directamente desde el procedimiento de tRPC.
  // Esto elimina la necesidad de `mutationFn` y soluciona los problemas de tipos.
  const createProduct = useMutation(
    trpc.products.create.mutationOptions({
      onError: (error) => {
        toast.error("Error al crear el producto", {
          description: error.message,
        });
      },
      onSuccess: ({ product }) => {
        toast.success(`¡Producto "${product.name}" creado con éxito!`);

        // Invalidamos la query para que la lista de productos se actualice
        /*queryClient.invalidateQueries({
          queryKey: trpc.products.getMany.queryKey,
        });*/

        router.push(`/dashboard/products`);
      },
    })
  );

  const form = useForm<CreateProductFormValues>({
    resolver: zodResolver(createProductFormSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      category: "",
      tags: "",
      image: "",
    },
  });

  // Función para manejar la subida de imagen
  const handleImageUpload = async (file: File) => {
    const imageId = await uploadImage(file);
    if (imageId) {
      setSelectedImageId(imageId);
      form.setValue("image", imageId);
    }
  };

  // Función para remover la imagen
  const handleImageRemove = () => {
    setSelectedImageId("");
    form.setValue("image", "");
  };

  // La función onSubmit ahora llama a `createProduct.mutate`, que está
  // correctamente tipada y lista para usarse.
  const onSubmit = (values: CreateProductFormValues) => {
    if (!selectedImageId) {
      toast.error("Debes seleccionar una imagen para el producto");
      return;
    }
    
    createProduct.mutate(values);
  };

  return (
    <Form {...form}>
      {/* El resto de tu JSX del formulario no necesita cambios */}
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-2xl mx-auto p-4">
        <h1 className="text-2xl font-bold">Crear Nuevo Producto</h1>
        
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre del Producto</FormLabel>
              <FormControl><Input placeholder="Ej: Tomates de la huerta" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descripción</FormLabel>
              <FormControl><Textarea placeholder="Describe tu producto..." {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Precio (€)</FormLabel>
              <FormControl><Input type="number" step="0.01" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Categoría</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una categoría" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {categories?.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Imagen del Producto</FormLabel>
              <FormControl>
                <ImageUploadDragDrop
                  onImageUpload={handleImageUpload}
                  onImageRemove={handleImageRemove}
                  currentImage={selectedImageId}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button 
          type="submit" 
          disabled={createProduct.isPending || isImageUploading}
          className="w-full"
        >
          {createProduct.isPending || isImageUploading 
            ? "Procesando..." 
            : "Crear Producto"
          }
        </Button>
      </form>
    </Form>
  );
};