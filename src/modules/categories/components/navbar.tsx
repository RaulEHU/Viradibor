"use client";

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Poppins } from 'next/font/google'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { Children, use, useState } from 'react'
import { NavbarSidebar } from './navbar-sidebar';
import { MenuIcon } from 'lucide-react';
import { useTRPC } from '@/trpc/client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CheckoutButton } from '@/modules/checkout/ui/components/checkout-button';
import { useRouter } from 'next/navigation';

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["700"]
}) 

interface NavbarItemProps{
    href: string;
    children: React.ReactNode;
    isActive?: boolean;
}

const NavbarItem = ({href, children, isActive}: NavbarItemProps) =>{
    return(
        <Button 
        asChild
        variant= "outline" 
        className={cn(
            "bg-transparent hover:bg-transparent rounded-full hover:border-primary border-transparent px-3.5 text-lg shadow-none",
            isActive && "bg-black text-white hover:bg-black hover:text-white",
        )}>
            <Link href={href}>
                {children}
            </Link>
            
        </Button>
    )
}

const navbarItems = [
    {href:"/", children: "Inicio"},
    {href:"/sobre_nosotros", children: "Sobre nosotros"},
    {href:"/para-productores", children: "¿Eres productor?"},
    {href:"/tarifas", children: "Tarifas"},
    {href:"/contacto", children: "Contacto"},
]

export const Navbar = () => {
    const pathname = usePathname();
    const [isSidebarOpen, setisSidebarOpen] =useState(false);
    const router = useRouter();

    const trpc = useTRPC();
    const queryClient = useQueryClient();
    const session = useQuery(trpc.auth.session.queryOptions());
    
    const logout = useMutation(trpc.auth.logout.mutationOptions({
        onSuccess: async () => {
            await queryClient.invalidateQueries(trpc.auth.session.queryFilter());
            router.push("/");
        },
    }));

    const handleLogout = () => {
        logout.mutate();
    };

  return (
    <nav className='mt-8 pb-8 flex justify-between font-medium bg-transparent'>
        <Link href="/" className="pl-6 flex items-center">
            <span className={cn("text-5xl font semibold", poppins.className)}>
                Viradibor
            </span>
        </Link>

        <NavbarSidebar 
            items={navbarItems}
            open= {isSidebarOpen}
            onOpenChange={setisSidebarOpen}
        />

        <div className="items-center gap-4 hidden lg:flex">
            {navbarItems.map((item)=>(
                <NavbarItem 
                key={item.href} 
                href={item.href}
                isActive={pathname === item.href}
                >
                    {item.children}
                </NavbarItem>
            ))}
        </div>

        
        
        {session.data?.user ? (
            <div className="hidden lg:flex">
                <Button
                    onClick={handleLogout}
                    disabled={logout.isPending}
                    className="border-l border-t-0 border-b-0 border-r-0 px-12 h-full rounded-none bg-black text-white hover:bg-pink-400 hover:text-black transition-colors text-lg"
                >
                    {logout.isPending ? "Cerrando..." : "Cerrar sesión"}
                </Button>
            </div>
        ): (
            <div className="hidden lg:flex">
                <Button
                    asChild
                    variant="secondary"
                    className="border-l-0 border-t-0 border-b-0 border-r-0 border px-12 h-full rounded-none bg-gray-100 hover:bg-green-400 transition-colors text-lg"
                >
                    <Link href="/sign-in">
                        Iniciar sesión
                    </Link>
                </Button>
                <Button
                    asChild
                    className="border-l border-t-0 border-b-0 border-r-0 px-12 h-full rounded-none bg-black text-white hover:bg-green-400 hover:text-black transition-colors text-lg"
                >
                    <Link href="/sign-up">
                        Registrarse
                    </Link>
                </Button>
            </div>
        )}


        <div className="flex lg:hidden items-center justify-center">
            <Button
                variant="ghost"
                className='size-12 border-transparent bg-white'
                onClick={()=> setisSidebarOpen(true)}
            >
                <MenuIcon />
            </Button>
        </div>

    </nav> 
  )
}

