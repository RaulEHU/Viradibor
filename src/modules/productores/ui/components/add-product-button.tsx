"use client"
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";


interface Props {
  tenantSlug: string;

}

export const AddProductButton = ({ tenantSlug,}: Props) => {
  const router = useRouter();

  return (
    <Button
        className={"flex-1 bg-green-400"}
        onClick={() => router.push("/para-productores/anadir-producto")}
    >
        Añadir producto
        
    </Button>
    );
}