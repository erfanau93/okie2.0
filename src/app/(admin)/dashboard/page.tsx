import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card"; // unused
import { Home, Users, Activity } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back to your overview.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-card border rounded-xl shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">Total Views</span>
                        <Activity className="h-4 w-4 text-primary" />
                    </div>
                    <div className="text-2xl font-bold">1,245</div>
                    <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
                </div>

                <div className="p-6 bg-card border rounded-xl shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">Active Listings</span>
                        <Home className="h-4 w-4 text-primary" />
                    </div>
                    <div className="text-2xl font-bold">2</div>
                    <p className="text-xs text-muted-foreground mt-1">1 Pending Approval</p>
                </div>

                <div className="p-6 bg-card border rounded-xl shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">Enquiries</span>
                        <Users className="h-4 w-4 text-primary" />
                    </div>
                    <div className="text-2xl font-bold">8</div>
                    <p className="text-xs text-muted-foreground mt-1">3 New today</p>
                </div>
            </div>

            {/* Recent Activity / Listings */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">Your Listings</h2>
                    <Button size="sm" variant="outline">View All</Button>
                </div>

                <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
                    <div className="p-4 grid grid-cols-12 gap-4 border-b bg-muted/40 font-medium text-sm text-muted-foreground">
                        <div className="col-span-6">Property</div>
                        <div className="col-span-2">Status</div>
                        <div className="col-span-2">Price</div>
                        <div className="col-span-2 text-right">Action</div>
                    </div>

                    {/* Mock Rows */}
                    <div className="p-4 grid grid-cols-12 gap-4 items-center border-b last:border-0 hover:bg-muted/10 transition-colors">
                        <div className="col-span-6 font-medium">Sunny Garden Villa</div>
                        <div className="col-span-2"><span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">Active</span></div>
                        <div className="col-span-2">$450/wk</div>
                        <div className="col-span-2 text-right">
                            <Button size="sm" variant="ghost">Edit</Button>
                        </div>
                    </div>
                    <div className="p-4 grid grid-cols-12 gap-4 items-center border-b last:border-0 hover:bg-muted/10 transition-colors">
                        <div className="col-span-6 font-medium">City View Apartment</div>
                        <div className="col-span-2"><span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">Pending</span></div>
                        <div className="col-span-2">$600/wk</div>
                        <div className="col-span-2 text-right">
                            <Button size="sm" variant="ghost">Edit</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
