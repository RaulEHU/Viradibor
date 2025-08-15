import { CreateProductForm } from "@/modules/productores/ui/components/add-product-form";
import { caller } from '@/trpc/server';
import { redirect } from 'next/navigation';
export const dynamic = 'force-dynamic';

export default async function NewProductPage() {
  const session = await caller.auth.session();

  if (!session.user) {
    redirect("/sign-in");
  }



  return (
    <div className="container py-10">
      <CreateProductForm />
    </div>
  );
}