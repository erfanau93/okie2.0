import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function RegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <Link href="/" className="absolute top-8 left-8 flex items-center text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
            </Link>

            <div className="w-full max-w-md space-y-8 text-center">
                <div>
                    <h1 className="text-3xl font-bold">Create an account</h1>
                    <p className="text-muted-foreground mt-2">Join NdisHousing to list or find homes</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <button className="border-2 border-primary bg-primary/5 p-4 rounded-xl text-center hover:bg-secondary transition-colors ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                        <span className="block font-bold text-lg">I&apos;m a Seeker</span>
                        <span className="text-xs text-muted-foreground">Looking for a home</span>
                    </button>
                    <button className="border border-input p-4 rounded-xl text-center hover:bg-secondary transition-colors ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                        <span className="block font-bold text-lg">I&apos;m an Owner</span>
                        <span className="text-xs text-muted-foreground">Have a home to list</span>
                    </button>
                </div>

                <div className="space-y-4 text-left">
                    <div>
                        <label className="text-sm font-medium" htmlFor="email">Email</label>
                        <input id="email" type="email" className="mt-1 w-full p-2 border rounded-md" placeholder="name@example.com" />
                    </div>
                    <div>
                        <label className="text-sm font-medium" htmlFor="password">Password</label>
                        <input id="password" type="password" className="mt-1 w-full p-2 border rounded-md" />
                    </div>
                    <Button className="w-full">Sign Up</Button>
                </div>

                <p className="text-sm text-muted-foreground">
                    Already have an account? <Link href="/login" className="text-primary hover:underline">Log in</Link>
                </p>
            </div>
        </div>
    );
}
