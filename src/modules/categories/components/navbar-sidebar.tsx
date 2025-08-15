"use client";

import {Sheet,SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import {ScrollArea } from "@/components/ui/scroll-area"
import Link from 'next/link'
import { useTRPC } from '@/trpc/client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

interface NavbarItem {
    href:string;
    children: React.ReactNode
}

interface NavbarSidebarProps {
    items: NavbarItem[];
    open: boolean;
    onOpenChange: (open : boolean)=> void;
}

export const NavbarSidebar = ({items, open, onOpenChange}:NavbarSidebarProps) => {
    const router = useRouter();
    const trpc = useTRPC();
    const queryClient = useQueryClient();
    const session = useQuery(trpc.auth.session.queryOptions());
    
    const logout = useMutation(trpc.auth.logout.mutationOptions({
        onSuccess: async () => {
            await queryClient.invalidateQueries(trpc.auth.session.queryFilter());
            router.push("/");
            onOpenChange(false);
        },
    }));

    const handleLogout = () => {
        logout.mutate();
    };
    
    //Arriba está el título (menu) y abajo las diferentes opciones de navegacion

    return(
        <Sheet open={open} onOpenChange={onOpenChange}> 
            <SheetContent side = "left" className= "p-4 border-b">
                <SheetHeader className= "p-4">
                    <div className="flex items-center">
                        <SheetTitle>
                            Menu
                        </SheetTitle>
                    </div>
                </SheetHeader>
                <ScrollArea className="flex flex-col overflow-y-auto h-full pb-2">
                    {items.map((item)=>(
                        <Link 
                            key={item.href} 
                            href={item.href}
                            className="w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium"
                            onClick={()=> onOpenChange(false)}
                        >
                            {item.children}
                        </Link>
                    ))}
                <div className="border-t">
                    {session.data?.user ? (
                        <Button
                            onClick={handleLogout}
                            disabled={logout.isPending}
                            variant="ghost"
                            className="w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium h-auto rounded-none"
                        >
                            {logout.isPending ? "Cerrando..." : "Cerrar sesión"}
                        </Button>
                    ) : (
                        <>
                            <Link href="/sign-in"
                                className="w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium"
                                onClick={()=> onOpenChange(false)}
                            >
                                Log in
                            </Link>
                            <Link href="/sign-up"
                                className="w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium"
                                onClick={()=> onOpenChange(false)}
                            >
                                Start selling
                            </Link>
                        </>
                    )}
                </div>
                </ScrollArea>
            </SheetContent>

        </Sheet>
    )
}
