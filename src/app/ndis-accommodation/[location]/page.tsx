import { MOCK_HOMES, MOCK_LOCATIONS } from "@/lib/mock-data";
import { MapView } from "@/components/map/map-view";
import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { notFound } from "next/navigation";

// Define PageProps properly for Next.js 15+ (async params)
// But since we are likely on Next 14/15, we should treat params as a Promise if on 15, or just params object on 14.
// To be safe and forward compatible, I'll assume standard 14 conventions or await it if strict.
// For now, simple props.
interface PageProps {
    params: Promise<{
        location: string;
    }>;
}

export default async function LocationPage({ params }: PageProps) {
    const { location: slug } = await params;

    // Find location meta
    const locationMeta = MOCK_LOCATIONS.find(l => l.slug === slug);

    if (!locationMeta && slug !== "all") {
        // Ideally handle this better, but for now fallback to Sydney if not found or 404
        // simplified for MVP: if city not in mock, show generic or 404
        // notFound(); 
    }

    // Filter homes (fuzzy match or exact slug match)
    // In a real app this would query DB. Here we just filter mock.
    const homes = MOCK_HOMES.filter(h =>
        h.location.toLowerCase().includes(slug?.toLowerCase() || "") ||
        slug === "all" ||
        (slug === "sydney" && h.location.includes("Sydney")) ||
        (slug === "melbourne" && h.location.includes("Melbourne")) ||
        (slug === "brisbane" && h.location.includes("Brisbane"))
    );

    const center = locationMeta?.center || { lat: -33.8688, lng: 151.2093 };

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden">
            {/* Mobile Header (visible on small screens) */}
            <div className="md:hidden p-4 border-b">
                <h1 className="text-2xl font-bold capitalize">{slug} Accommodation</h1>
            </div>

            <div className="flex flex-1 flex-col-reverse md:flex-row">
                {/* Homes List */}
                <div className="w-full md:w-1/2 lg:w-[45%] xl:w-[40%] overflow-y-auto p-4 md:p-6 bg-muted/10 border-r">
                    <div className="hidden md:block mb-6">
                        <h1 className="text-3xl font-bold capitalize mb-2">{locationMeta?.name || slug} Accommodation</h1>
                        <p className="text-muted-foreground">{homes.length} accessible homes found</p>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        {homes.map((home) => (
                            <Link key={home.id} href={`/homes/${home.slug}`} className="group block bg-background border rounded-lg overflow-hidden hover:shadow-lg transition-all">
                                <div className="relative h-48 w-full">
                                    <Image
                                        src={home.images[0]}
                                        alt={home.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 text-sm font-medium rounded-full">
                                        {home.price}
                                    </div>
                                </div>
                                <div className="p-4 space-y-3">
                                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{home.name}</h3>
                                    <div className="flex items-center text-muted-foreground text-sm">
                                        <MapPin className="h-4 w-4 mr-1" />
                                        {home.location}
                                    </div>
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {home.features.slice(0, 3).map((feature, i) => (
                                            <span key={i} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md">
                                                {feature}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Link>
                        ))}

                        {homes.length === 0 && (
                            <div className="text-center py-20 text-muted-foreground">
                                <p>No homes found in this location.</p>
                                <Link href="/" className="text-primary hover:underline mt-2 inline-block">Go back home</Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Map View */}
                <div className="w-full md:w-1/2 lg:w-[55%] xl:w-[60%] relative h-[400px] md:h-full">
                    <MapView homes={homes} center={center} />
                </div>
            </div>
        </div>
    );
}
