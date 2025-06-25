"use client";

import { useTRPC } from "@/trpc/client";
//import { getQueryClient, trpc } from "@/trpc/server";
import { useQuery } from "@tanstack/react-query";
//import { use } from "react";

export default function Home() {
  const trcp = useTRPC();
  const {data} = useQuery(trcp.auth.session.queryOptions())

  return (
    <div>
        {JSON.stringify(data?.user, null, 2)}
    </div>
    
  );
}
