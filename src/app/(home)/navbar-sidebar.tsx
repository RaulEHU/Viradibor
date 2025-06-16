import {Sheet,SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import {ScrollArea } from "@/components/ui/scroll-area"
import Link from 'next/link'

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
                </div>
                </ScrollArea>
            </SheetContent>

        </Sheet>
    )
}
