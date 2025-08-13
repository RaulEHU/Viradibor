"use client"

import { StarRating } from "@/components/star-rating";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatCurrency, generateTenantURL } from "@/lib/utils";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery, useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { LinkIcon, StarIcon } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useState, useEffect } from "react";
import { toast } from "sonner";

const CartButton = dynamic(
    //para que se renderice en el navegador y no de el error de hidratación
  () => import("../components/cart-button").then(
    (mod) => mod.CartButton,
  ),
  {
    ssr: false,
  }
)

interface ProductViewProps {
  productId: string;
  tenantSlug: string;
};

export const ProductView = ({ productId, tenantSlug }: ProductViewProps) => {
const trpc = useTRPC();
const queryClient = useQueryClient();
const { data } = useSuspenseQuery(trpc.products.getOne.queryOptions({ id: productId }));

// Estado para el rating interactivo
const [hoverRating, setHoverRating] = useState<number | undefined>(undefined);
const [selectedRating, setSelectedRating] = useState<number>(0);

// Obtener ratings del producto (siempre disponible)
const { data: ratingsData } = useSuspenseQuery(
  trpc.tenants.getProductRatings.queryOptions({ productId })
);

// Obtener rating del usuario (solo si está autenticado)
const { data: userRatingData, error: userRatingError } = useQuery(
  trpc.tenants.getUserRating.queryOptions({ productId })
);

// Mutación para añadir/actualizar rating
const addRatingMutation = useMutation(
  trpc.tenants.addRating.mutationOptions({
    onSuccess: () => {
      toast.success("Rating añadido correctamente");
      // Refrescar los datos de ratings
      queryClient.invalidateQueries(trpc.tenants.getProductRatings.queryFilter());
      queryClient.invalidateQueries(trpc.tenants.getUserRating.queryFilter());
    },
    onError: (error) => {
      toast.error("Error al añadir el rating");
      console.error("Error adding rating:", error);
    },
  })
);

// Actualizar el rating seleccionado cuando se carga el rating del usuario
useEffect(() => {
  if (userRatingData?.rating) {
    setSelectedRating(userRatingData.rating);
  }
}, [userRatingData?.rating]);

const handleRatingChange = (rating: number) => {
  // Solo permitir rating si el usuario está autenticado
  if (userRatingError) {
    toast.error("Debes iniciar sesión para valorar productos");
    return;
  }
  
  setSelectedRating(rating);
  addRatingMutation.mutate({ rating, productId });
};

const handleHover = (rating: number) => {
  setHoverRating(rating);
};

const handleMouseLeave = () => {
  setHoverRating(undefined);
};

// Calcular el rating promedio para mostrar
const averageRating = ratingsData?.averageRating || 0;
const totalRatings = ratingsData?.totalRatings || 0;
const ratingCounts = ratingsData?.ratingCounts || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

// Verificar si el usuario está autenticado
const isAuthenticated = !userRatingError;

return (
  <div className="px-4 lg:px-12 py-10">
    <div className="border rounded-sm bg-white overflow-hidden">
      <div className="relative aspect-[3.9] border-b">
        <Image
          src={data.image?.url || "/placeholder.png"}
          alt={data.name}
          fill
          className="object-cover"
          />
        </div> 
        <div className="grid grid-cols-1 lg:grid-cols-6">
            <div className="col-span-4">
                <div className="p-6">
                <h1 className="text-4xl font-medium">{data.name}</h1>
                </div>
                <div className="border-y flex">
                <div className="px-6 py-4 flex items-center justify-center border-r">
                    <div className="relative px-2 py-1 border bg-pink-400 w-fit">
                    <p className="text-base font-medium">{formatCurrency(data.price)}</p>
                    </div>
                </div>

                <div className="px-6 py-4 flex items-center justify-center lg:border-r">
                    <Link href={generateTenantURL(tenantSlug)} className="flex items-center gap-2">
                        {data.tenant.image?.url && (
                        <Image
                            src={data.tenant.image.url}
                            alt={data.tenant.name}
                            width={20}
                            height={20}
                            className="rounded-full border shrink-0 size-[20px]"
                        />
                        )}
                        <p className="text-base underline font-medium">
                            {data.tenant.name}
                        </p>
                    </Link>
                    </div>
                    <div className="hidden lg:flex px-6 py-4 items-center justify-center">
                        <div className="flex items-center gap-1">
                            <StarRating
                                rating={averageRating}
                                iconClassName="size-4"
                            />
                        </div>
                    </div>
                </div>

                <div className="block lg:hidden px-6 py-4 items-center justify-center border-b">
                    <div className="flex items-center gap-1">
                        <StarRating
                        rating={averageRating}
                        iconClassName="size-4"
                        />
                        <p className="text-base font-medium">
                        {totalRatings} ratings
                        </p>
                    </div>
                </div>  
                
                <div className="p-6">
                    {data.description ? (
                        <p>{data.description}</p>
                    ) : (
                        <p className="font-medium text-muted-foreground italic">
                        No hay descripción
                        </p>
                    )}
                </div>
            </div>
            </div>

            <div className="col-span-2">
                <div className="border-t lg:border-t-0 lg:border-l h-full">
                    <div className="flex flex-col gap-4 p-6 border-b">
                    <div className="flex flex-row items-center gap-2">
                        <CartButton
                            productId={productId}
                            tenantSlug={tenantSlug}
                        />
                        
                        <Button
                        className="size-12"
                        onClick={() => {}}
                        disabled = {false}
                        >
                            <LinkIcon/>
                        </Button>
                    </div>
                    <div className="p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-medium">Valoración</h3>
                            <div className="flex items-center gap-x-1 font-medium">
                            <StarIcon className="size-4 fill-black" />
                            <p>({averageRating.toFixed(1)})</p>
                            <p className="text-base">{totalRatings} Valoraciones</p>
                            </div>
                        </div>
                        
                        {/* Rating interactivo */}
                        <div className="mt-4">
                            {isAuthenticated ? (
                                <>
                                    <p className="text-sm text-muted-foreground mb-2">
                                        {selectedRating > 0 ? `Tu valoración: ${selectedRating} estrellas` : "Haz clic para valorar"}
                                    </p>
                                    <StarRating
                                        rating={selectedRating}
                                        interactive={true}
                                        onRatingChange={handleRatingChange}
                                        hoverRating={hoverRating}
                                        onHover={handleHover}
                                        onMouseLeave={handleMouseLeave}
                                        iconClassName="size-6"
                                    />
                                </>
                            ) : (
                                <>
                                    <p className="text-sm text-muted-foreground mb-2">
                                        Inicia sesión para valorar este producto
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <StarRating
                                            rating={0}
                                            interactive={false}
                                            iconClassName="size-6"
                                        />
                                        <Link 
                                            href="/sign-in" 
                                            className="text-sm text-blue-600 hover:text-blue-800 underline"
                                        >
                                            Iniciar sesión
                                        </Link>
                                    </div>
                                </>
                            )}
                        </div>
                        
                        <div
                            className="grid grid-cols-[auto_1fr_auto] gap-3 mt-4"
                        >
                            {[5, 4, 3, 2, 1].map((stars) => {
                                const count = ratingCounts[stars as keyof typeof ratingCounts] || 0;
                                const percentage = totalRatings > 0 ? (count / totalRatings) * 100 : 0;
                                
                                return (
                                <Fragment key={stars}>
                                <div className="font-medium">{stars} {stars === 1 ? "estrella" : "estrellas"}</div>
                                <Progress
                                    value={percentage}
                                    className="h-[1lh]"
                                />
                                <div className="font-medium">
                                    {count}
                                </div>
                                </Fragment>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}