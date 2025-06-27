"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useProductFilters } from "../../hooks/use-product-filters";

export const ProductSort = () => {
  const [filters, setFilters] = useProductFilters();

  return (
    <div className="flex items-center gap-2">
      <Button
        size="sm"
        className={cn(
          "rounded-full bg-white hover:bg-white border border-black shadow-none",
          filters.sort !== "novedades" &&
            "bg-transparent border-transparent hover:border-border hover:bg-transparent"
        )}
        variant="secondary"
        onClick={() => setFilters({ sort: "novedades" })}
      >
        Novedades
      </Button>

      <Button
        size="sm"
        className={cn(
          "rounded-full bg-white hover:bg-white border border-black shadow-none ",
          filters.sort !== "precio_max" &&
            "bg-transparent border-transparent hover:border-border hover:bg-transparent"
        )}
        variant="secondary"
        onClick={() => setFilters({ sort: "precio_max" })}
      >
        Precio más alto
      </Button>

      <Button
        size="sm"
        className={cn(
          "rounded-full bg-white hover:bg-white border border-black shadow-none",
          filters.sort !== "precio_min" &&
            "bg-transparent border-transparent hover:border-border hover:bg-transparent"
        )}
        variant="secondary"
        onClick={() => setFilters({ sort: "precio_min" })}
      >
        Precio más bajo
      </Button>
    </div>
  )
}