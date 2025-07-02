import { cn } from "@/lib/utils"; // 'cn' is defined but never used.
import { Button } from "@/components/ui/button";

import { useCart } from "@/modules/checkout/hooks/use-cart";

interface Props {
  tenantSlug: string;
  productId: string;
}

export const CartButton = ({ tenantSlug, productId }: Props) => {
  const cart = useCart(tenantSlug);

  return (
    <Button
        className={cn("flex-1 bg-green-400", cart.isProductInCart(productId) && "bg-white text-black hover:text-white ")}
        onClick={() => cart.toggleProduct(productId)}
    >
        {cart.isProductInCart(productId)
        ? "Eliminar del carrito"
        : "Añadir al carrito"
        }
    </Button>
    );
}