import { Button } from "@/components/ui/button";
import { cn, generateTenantURL } from "@/lib/utils";
import { useCart } from "../../hooks/use-cart";
import Link from "next/link";
import { ShoppingCartIcon } from "lucide-react";

interface CheckoutButtonProps {
  className?: string;
  tenantSlug: string;
}

export const CheckoutButton = ({
  className,
  tenantSlug,
}: CheckoutButtonProps) => {
  const { totalItems } = useCart(tenantSlug);


  return (
    <Button asChild className={cn("bg-amber-700", className)}>
      <Link href={`${generateTenantURL(tenantSlug)}/carrito`}>
        <ShoppingCartIcon /> {totalItems > 0 ? totalItems : ""}
      </Link>
    </Button>
  );
};
