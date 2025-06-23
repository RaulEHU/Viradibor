"use client";

import { useTRPC } from "@/trpc/client";
//import { getQueryClient, trpc } from "@/trpc/server";
import { useQuery } from "@tanstack/react-query";
//import { use } from "react";

export default function Home() {
  const trcp = useTRPC();
  const categories = useQuery(trcp.categories.getMany.queryOptions())

  return (
    <div>
        {/*JSON.stringify(categories.data, null, 2)*/}
    </div>
    
  );
}
