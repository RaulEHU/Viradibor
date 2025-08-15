"use client";

import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";

interface Props {
  slug: string;
}

export const TenantDescription = ({ slug }: Props) => {
  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.tenants.getOne.queryOptions({ slug }));

  // Si no hay descripción, no mostrar nada
  if (!data.description || data.description.trim() === '') {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-3">Sobre {data.name}</h2>
      <p className="text-gray-700 leading-relaxed">{data.description}</p>
    </div>
  );
};
