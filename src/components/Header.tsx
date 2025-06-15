import Link from "next/link";

export default function Header(){
  return (
    <header className="border-b p-4">
        <Link className="text-blue-600" href="/">
            Marketplace
        </Link> 
    </header>
  )
}
