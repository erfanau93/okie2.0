import Link from "next/link";
import { Home } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container py-10 md:py-16">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="flex flex-col gap-2">
                        <Link href="/" className="flex items-center space-x-2">
                            <Home className="h-6 w-6 text-primary" />
                            <span className="font-bold">NdisHousing</span>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Helping you find the perfect accessible home.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold">Marketplace</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/ndis-accommodation/sydney">Sydney</Link></li>
                            <li><Link href="/ndis-accommodation/melbourne">Melbourne</Link></li>
                            <li><Link href="/ndis-accommodation/brisbane">Brisbane</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold">Company</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                            <li><Link href="/privacy">Privacy Policy</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold">Stay Updated</h3>
                        <p className="mb-4 text-sm text-muted-foreground">
                            Subscribe to our newsletter for the latest NDIS housing news.
                        </p>
                        {/* Newsletter input placeholder */}
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            />
                            <button className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
                    © 2024 NdisHousing Marketplace. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
