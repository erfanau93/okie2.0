import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    LayoutDashboard,
    Home,
    Heart,
    Settings,
    LogOut,
    PlusCircle,
    FileText
} from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex bg-muted/20">
            {/* Sidebar */}
            <aside className="w-64 bg-background border-r hidden md:flex flex-col">
                <div className="p-6 h-16 flex items-center border-b">
                    <Link href="/" className="flex items-center space-x-2 font-bold text-xl">
                        <Home className="h-6 w-6 text-primary" />
                        <span>NdisHousing</span>
                    </Link>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <div className="px-2 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Overview
                    </div>

                    <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md bg-secondary text-secondary-foreground">
                        <LayoutDashboard className="h-4 w-4" />
                        Dashboard
                    </Link>

                    <div className="mt-6 px-2 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Management
                    </div>

                    <Link href="/dashboard/listings" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors">
                        <Home className="h-4 w-4" />
                        My Listings
                    </Link>
                    <Link href="/dashboard/claims" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors">
                        <FileText className="h-4 w-4" />
                        Claim Requests
                    </Link>
                    <Link href="/dashboard/add-listing" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors text-primary">
                        <PlusCircle className="h-4 w-4" />
                        Add New Home
                    </Link>

                    <div className="mt-6 px-2 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Personal
                    </div>

                    <Link href="/dashboard/favorites" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors">
                        <Heart className="h-4 w-4" />
                        Favorites
                    </Link>
                    <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors">
                        <Settings className="h-4 w-4" />
                        Settings
                    </Link>
                </nav>

                <div className="p-4 border-t">
                    <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50">
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                {/* Mobile Header would go here */}
                <div className="flex-1 p-8 overflow-y-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
