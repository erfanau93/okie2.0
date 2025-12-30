import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, Search, Home } from "lucide-react";

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center space-x-2">
                        <Home className="h-6 w-6 text-primary" />
                        <span className="hidden font-bold sm:inline-block text-xl">
                            NdisHousing
                        </span>
                    </Link>
                </div>

                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        Home
                    </Link>
                    <Link href="/ndis-accommodation/sydney" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        Locations
                    </Link>
                    <Link href="/ndis-news" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        News
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Search className="h-5 w-5" />
                    </Button>
                    <div className="hidden md:flex gap-2">
                        <Link href="/login">
                            <Button variant="ghost">Log in</Button>
                        </Link>
                        <Link href="/dashboard/add-listing">
                            <Button>List your home</Button>
                        </Link>
                    </div>
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </header>
    );
}
