import { formatCurrency, generateTenantURL } from "@/lib/utils";
import { StarIcon, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useTRPC } from "@/trpc/client";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { TRPCClientErrorBase } from "@trpc/client";
import { DefaultErrorShape } from "@trpc/server/unstable-core-do-not-import";

interface ProductCardProps {
  id: string;
  name: string;
  imageUrl?: string | null;
  tenantSlug: string;
  tenantName?: string;
  tenantImageUrl?: string | null;
  reviewRating: number;
  reviewCount: number;
  price: number;
}

export const ProductCard = ({
  id,
  name,
  imageUrl,
  tenantSlug,
  tenantImageUrl,
  reviewRating,
  reviewCount,
  price,
}: ProductCardProps) => {

  const router = useRouter();
  const trpc = useTRPC();
  const [isDeleting, setIsDeleting] = useState(false);

  const deleteProductMutation = useMutation(trpc.productores.deleteProduct.mutationOptions({
    onSuccess: () => {
      // Recargar la página para actualizar la lista
      window.location.reload();
    },
    onError: (error: TRPCClientErrorBase<DefaultErrorShape>) => {
      console.error("Error al eliminar el producto:", error);
      setIsDeleting(false);
    },
  }));

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (confirm("¿Estás seguro de que quieres eliminar este producto?")) {
      setIsDeleting(true);
      deleteProductMutation.mutate({ id });
    }
  };

  const handleUserClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    router.push(generateTenantURL(tenantSlug));
  };

  return (
    <Link href={`${generateTenantURL(tenantSlug)}/products/${id}`} >
      <div className="hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow border rounded-md bg-white overflow-hidden h-full flex flex-col hover:bg-green-300">
        <div className="relative aspect-square">
        <Image
            alt={name}
            fill
            src={imageUrl || '/alitasdepoyo.png'}
            className="object-cover"
        />
        </div>

        <div className="p-4 border-y flex flex-col gap-3 flex-1">
            <h2 className="text-lg font-medium line-clamp-4">{name}</h2>
            <div className="flex items-center gap-2" onClick={handleUserClick}>
                {tenantImageUrl && (
                <Image
                    alt={tenantSlug}
                    src={tenantImageUrl}
                    width={16}
                    height={16}
                    className="rounded-full border shrink-0 size-[16px]"
                />
                )}
                <p className="text-sm underline font-medium">{tenantSlug}</p>
            </div>
            {reviewCount > 0 && (
                <div className="flex items-center gap-1">
                    <StarIcon className="size-3.5 fill-black" />
                    <p className="text-sm font-medium">
                    {reviewRating} ({reviewCount})
                    </p>
                </div>
            )}
        </div>
        <div className="p-4">
            <div className="flex items-center justify-between">
                <div className="relative px-2 py-1 border bg-pink-400 w-fit">
                    <p className="text-sm font-medium">
                        {formatCurrency(price)}
                    </p>
                </div>
                <Button
                    size="sm"
                    variant="destructive"
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="h-8 w-8 p-0"
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        </div>
      </div>
    </Link>
  );
};

export const ProductCardSkeleton = () => {
  return (
    <div className="w-full aspect-3/4 bg-neutral-200 rounded-lg animate-pulse" />
  );
};
