"use client";

import { cn } from "@/lib/utils";
import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";
import { useState } from "react";
import { PriceFilter } from "./ui/components/price-filter";
import { useProductFilters } from "./hooks/use-product-filters";
import { TagsFilter } from "./ui/components/tags-filter";

interface ProductFilterProps {
  title: string;
  className?: string;
  children: React.ReactNode;
}

const ProductFilter = ({ title, className, children }: ProductFilterProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const Icon = isOpen ? ChevronDownIcon : ChevronRightIcon;

  return (
    <div className={cn(
      "p-4 border-b flex flex-col gap-2",
      className
    )}>
        <div
            onClick={() => setIsOpen((current) => !current)}
            className="flex items-center justify-between cursor-pointer"
        >
            <p className="font-medium">{title}</p>
            <Icon className="size-5" />
        </div>
        {isOpen && children}
    </div>
  )
}

export const ProductFilters = () => {

    const [filters, setFilters] = useProductFilters();

    //para esconder el boton de eliminar si no hay nada que eliminar
    const hasAnyFilters = Object.entries(filters).some(([key, value]) => {
      if (key =="sort") return false;

      if (Array.isArray(value)){
        return value.length > 0;
      }

      if (typeof value === "string") {
        return value !== "";
      }

      return value !== null;
    });

    const onClear = () => {
      setFilters({
        minPrice: "",
        maxPrice: "",
        tags: [],
      });
    };

    const onChange = (key: keyof typeof filters, value: unknown) => {
    setFilters({ ...filters, [key]: value });
    };

  return (
    <aside className="sticky top-0 h-screen w-64 min-w-60 max-w-xs bg-white border-r flex flex-col">
      <div className="p-4  flex items-center justify-between">
        <p className="font-medium">Filtros</p>
        {hasAnyFilters && (
          <button className="underline cursor-pointer" onClick={() => onClear()} type="button">
            Eliminar
          </button>
        )} 
      </div>
      <div className="flex-1 overflow-y-auto">
        <ProductFilter title="Precio" className="border-b-0">
          <PriceFilter
              minPrice={filters.minPrice}
              maxPrice={filters.maxPrice}
              onMinPriceChange={(value) => onChange("minPrice", value)}
              onMaxPriceChange={(value) => onChange("maxPrice", value)}
          />
        </ProductFilter>

        <ProductFilter title="Etiquetas" className="border-b-0">
          <TagsFilter
            value={filters.tags}
            onChange={(value) => onChange("tags", value)}
          />
        </ProductFilter>
      </div>
    </aside>
  );
};