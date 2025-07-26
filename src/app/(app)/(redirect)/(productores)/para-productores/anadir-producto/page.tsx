import { CreateProductForm } from "@/modules/productores/ui/components/add-product-form";
import { caller } from '@/trpc/server';
import { redirect } from 'next/navigation';

export default async function NewProductPage() {
  const session = await caller.auth.session();

  if (!session.user) {
    redirect("/sign-in");
  }

  // Obtener el slug del usuario autenticado
  const userSlug = session.user.username;

  return (
    <div className="container py-10">
      <CreateProductForm />
    </div>
  );
}