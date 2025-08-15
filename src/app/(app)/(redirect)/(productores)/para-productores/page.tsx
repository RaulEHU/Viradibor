import type { SearchParams } from "nuqs/server";

import { DEFAULT_LIMIT } from "@/constants";
import { getQueryClient, trpc } from "@/trpc/server";

import { loadProductFilters } from "@/modules/products/search-params";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ProductListView } from "@/modules/productores/ui/views/product-list-view";

import { caller } from '@/trpc/server';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';


interface Props {
  searchParams: Promise<SearchParams>;
};

const Page = async ({ searchParams }: Props) => {

  const session = await caller.auth.session();

  if (!session.user) {
    redirect("/sign-in");
  }

  const slug = session.user.username;
  const filters = await loadProductFilters(searchParams);

  const queryClientProducts = getQueryClient();
  void queryClientProducts.prefetchInfiniteQuery(trpc.products.getMany.infiniteQueryOptions({
    ...filters,
    tenantSlug: slug,
    limit: DEFAULT_LIMIT,
  }));

 

  return (
    <HydrationBoundary state={dehydrate(queryClientProducts) }>
      <ProductListView tenantSlug={slug} narrowView/>
    </HydrationBoundary>
  );
}

export default Page;
