"use client";

import { useTRPC } from "@/trpc/client";
import { useSuspenseInfiniteQuery, useQueries } from "@tanstack/react-query";
import { useProductFilters } from "../../hooks/use-product-filters";
import { ProductCard, ProductCardSkeleton } from "./product-card";
import { DEFAULT_LIMIT } from "@/constants";
import { Button } from "@/components/ui/button";
import { InboxIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  category?: string;
  tenantSlug?: string;
  narrowView?: boolean,
};

export const ProductList = ({ category, tenantSlug, narrowView }: Props) => {
  const [filters] = useProductFilters();

  const trpc = useTRPC();
  const { data, hasNextPage, isFetchingNextPage, fetchNextPage } = useSuspenseInfiniteQuery(trpc.products.getMany.infiniteQueryOptions({
     ...filters, 
     category,
     tenantSlug,
     limit: DEFAULT_LIMIT,
    },
    {
      getNextPageParam: (lastPage) => {
        return lastPage.docs.length > 0 ? lastPage.nextPage : undefined;
      },
    },
      
  ));

  // Obtener ratings para todos los productos
  const products = data?.pages.flatMap((page) => page.docs) || [];
  
  // Nuevo implementation de ratingQueries
  const ratingQueries = useQueries({
    queries: products.map((product) => ({
      ...trpc.tenants.getProductRatings.queryOptions({ productId: product.id }),
      enabled: !!product.id,
    })),
  });

  // Crear mapa de ratings
  const ratingsMap = new Map();
  ratingQueries.forEach((query, index) => {
    const product = products[index];
    if (product && query.data) {
      ratingsMap.set(product.id, {
        averageRating: query.data.averageRating || 0,
        totalRatings: query.data.totalRatings || 0,
        ratingCounts: query.data.ratingCounts || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      });
    }
  });

  // Verificar si todas las consultas han terminado
  const allRatingsLoaded = ratingQueries.every(query => 
    query.isSuccess || query.isError || !query.isLoading
  );
  
  if (data.pages?.[0]?.docs.length === 0) {
  return (
      <div className="border border-black border-dashed flex items-center justify-center p-8 flex-col gap-y-4 bg-white w-full rounded-lg">
        <InboxIcon />
        <p className="text-base font-medium">No se ha encontrado ningún producto</p>
      </div>
    )
  }
  
  return (
    <>
      <div className= {cn("grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4",
        narrowView && "lg:grid-cols-2, xl:grid-cols-3 2xl:grid-cols-3")
      }>
        {products.map((product) => {
          const ratings = ratingsMap.get(product.id);
          
          // Solo mostrar datos de rating si todas las consultas han terminado
          const finalRatings = allRatingsLoaded ? ratings : null;
          
          return (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              imageUrl={product.image?.url}
              tenantSlug={product.tenant?.slug}
              tenantName={product.tenant?.name || 'Productor'}
              tenantImageUrl={product.tenant?.image?.url}
              reviewRating={finalRatings?.averageRating || 0}
              reviewCount={finalRatings?.totalRatings || 0}
              price={product.price}
            />
          );
        })}
      </div>

      <div className="flex justify-center pt-8">
        {hasNextPage && (
          <Button
            disabled={isFetchingNextPage}
            onClick={() => fetchNextPage()}
            className="font-medium disabled:opacity-50 text-black bg-white hover:text-white"
          >
            Cargar más
          </Button>
        )}
      </div>
    </>
  );
};

export const ProductListSkeleton = ({ narrowView }: Props) => {
  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4",
        narrowView && "lg:grid-cols-2, xl:grid-cols-3 2xl:grid-cols-3")
      }>
      {Array.from({ length: DEFAULT_LIMIT }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
};