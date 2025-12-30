import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Check, Share2, Heart } from "lucide-react";
import MapboxMap from "@/components/MapboxMap";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { MOCK_LOCATIONS } from "@/lib/mock-data";

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

interface HomeData {
    Title: string;
    Slug: string;
    Content: string;
    Featured: string;
    Location: string;
    "SDA Amount": number;
    "House Features": string;
    "Accessibility and Safety Features": string;
    beds: number;
    bathrooms: number;
    parking: number;
    _property_id: string;
    "SDA Design Category": string;
    "Support Provided": string;
    "SDA Building Type": string;
    Vacancy: number;
    "Short Description": string;
    coordinates?: { lat?: number | string; lng?: number | string };
    latitude?: number | string;
    longitude?: number | string;
    lat?: number | string;
    long?: number | string;
    [key: string]: any;
}

export default async function HomeDetailsPage({ params }: PageProps) {
    const { slug } = await params;

    // Fetch current home
    const { data: homeData, error } = await supabase
        .from('Homes')
        .select('*')
        .eq('Slug', slug)
        .single();

    if (error || !homeData) {
        console.error('Error fetching home:', error);
        // Fallback for dev or 404
        return (
            <div className="container py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Home Not Found</h1>
                <p className="text-muted-foreground mb-4">Could not find home with slug: {slug}</p>
                <Link href="/"><Button>Go Home</Button></Link>
            </div>
        );
    }

    const home = homeData as HomeData;
    const isValidValue = (value: any) => value !== undefined && value !== null && value !== 'NA' && value !== '';

    const getCoordinates = (home: HomeData) => {
        const possibleLat = home.coordinates?.lat ?? home.latitude ?? home.lat;
        const possibleLng = home.coordinates?.lng ?? home.longitude ?? home.lng ?? home.long;

        const latNum = typeof possibleLat === 'string' ? parseFloat(possibleLat) : Number(possibleLat);
        const lngNum = typeof possibleLng === 'string' ? parseFloat(possibleLng) : Number(possibleLng);

        return {
            lat: Number.isFinite(latNum) ? latNum : 0,
            lng: Number.isFinite(lngNum) ? lngNum : 0
        };
    };

    const { lat: mapLat, lng: mapLng } = getCoordinates(home);


    // Parse features
    const features = [
        ...(home["House Features"]?.split('|') || []),
        ...(home["Accessibility and Safety Features"]?.split('|') || [])
    ].filter(Boolean);

    // Fetch similar homes (random 3) - For now just ensuring we don't pick the same one
    // Since we can't easily do random in SQL without RPC, we'll fetch a few and slice
    const { data: relatedData } = await supabase
        .from('Homes')
        .select('Title, Slug, Featured, Location, "SDA Amount"')
        .neq('Slug', slug)
        .limit(3);

    const otherFeatured = relatedData || [];

    // Format price
    const priceFormatted = home["SDA Amount"]
        ? new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(home["SDA Amount"])
        : 'Contact for Price';

    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Image Gallery */}
            <div className="h-[50vh] md:h-[60vh] relative grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-2">
                <div className="relative h-full w-full">
                    <Image
                        src={home.Featured || '/placeholder-home.jpg'}
                        alt={home.Title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="hidden md:grid grid-cols-2 gap-2 h-full">
                    {/* Since we only have one main image mapped currently, we use placeholders or repeats if desired, 
                        but effectively we hide this section if no other images. 
                        For now, let's just show a designated placeholder or nothing. */}
                    <div className="relative h-full w-full bg-muted flex items-center justify-center text-muted-foreground col-span-2">
                        <span>More photos coming soon</span>
                    </div>
                </div>

                <div className="absolute bottom-4 right-4 flex gap-2">
                    <Button variant="secondary" size="sm" className="shadow-lg">
                        View All Photos
                    </Button>
                </div>
            </div>

            <div className="container mt-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <div>
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-bold mb-2">{home.Title}</h1>
                                <div className="flex items-center text-muted-foreground">
                                    <MapPin className="h-5 w-5 mr-1" />
                                    {home.Location}
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-xl md:text-2xl font-bold text-primary">{priceFormatted}</p>
                                <p className="text-sm text-muted-foreground">per year</p>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-b py-6 flex justify-between items-center">
                        <div className="flex gap-4">
                            <div className="text-center px-4 border-r">
                                <span className="block font-bold">{home.beds || 0}</span>
                                <span className="text-xs text-muted-foreground">Bed</span>
                            </div>
                            <div className="text-center px-4 border-r">
                                <span className="block font-bold">{home.bathrooms || 0}</span>
                                <span className="text-xs text-muted-foreground">Bath</span>
                            </div>
                            <div className="text-center px-4">
                                <span className="block font-bold">{home.parking || 0}</span>
                                <span className="text-xs text-muted-foreground">Car</span>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="icon">
                                <Share2 className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="icon">
                                <Heart className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {/* New Details Section */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/20 rounded-lg">
                        <div>
                            <span className="text-xs text-muted-foreground uppercase font-bold">Vacancy</span>
                            <p>{home.Vacancy ?? 'N/A'}</p>
                        </div>
                        <div>
                            <span className="text-xs text-muted-foreground uppercase font-bold">Building Type</span>
                            <p>{home["SDA Building Type"] || 'N/A'}</p>
                        </div>
                        <div>
                            <span className="text-xs text-muted-foreground uppercase font-bold">Design Category</span>
                            <p>{home["SDA Design Category"] || 'N/A'}</p>
                        </div>
                        <div>
                            <span className="text-xs text-muted-foreground uppercase font-bold">Support</span>
                            <p>{home["Support Provided"] || 'N/A'}</p>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold mb-4">Description</h2>
                        <div className="prose max-w-none text-muted-foreground leading-relaxed whitespace-pre-line" dangerouslySetInnerHTML={{ __html: home.Content || home["Short Description"] }} />
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold mb-4">Features & Amenities</h2>
                        <div className="grid grid-cols-2 text-sm gap-y-3">
                            {features.map((feature, idx) => (
                                <div key={idx} className="flex items-center text-muted-foreground">
                                    <Check className="h-4 w-4 mr-2 text-primary" />
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-card border rounded-xl p-6 shadow-sm sticky top-24">
                        <h3 className="font-semibold text-lg mb-4">Interested in this home?</h3>
                        <div className="space-y-3">
                            <Button className="w-full text-lg py-6">Enquire Now</Button>
                            <Button variant="outline" className="w-full">Book Inspection</Button>
                        </div>
                        <p className="text-xs text-muted-foreground text-center mt-4">
                            You'll be contacted by the housing provider directly.
                        </p>
                    </div>
                    
                    <div className="bg-card border rounded-xl p-6 shadow-sm sticky top-24">
                        <h3 className="font-semibold text-lg mb-4">Location</h3>
                        <MapboxMap latitude={mapLat} longitude={mapLng} accessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN || ''} />
                    </div>
                </div>
            </div>

            {/* Featured Homes */}
            <section className="container py-16 border-t mt-16">
                <h2 className="text-2xl font-bold mb-8">Similar Homes You Might Like</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {otherFeatured.map((h: any) => (
                        <Link key={h.Slug} href={`/homes/${h.Slug}`} className="group block border rounded-lg overflow-hidden hover:shadow-lg transition-all">
                            <div className="relative h-48 w-full">
                                <Image
                                    src={h.Featured || '/placeholder-home.jpg'}
                                    alt={h.Title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="font-semibold group-hover:text-primary truncate">{h.Title}</h3>
                                <div className="flex justify-between items-center mt-2">
                                    <span className="text-muted-foreground text-sm">{h.Location}</span>
                                    <span className="font-medium text-primary">
                                        {h["SDA Amount"]
                                            ? new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 }).format(h["SDA Amount"])
                                            : 'Contact'}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                    {otherFeatured.length === 0 && <p className="text-muted-foreground">No other featured homes available.</p>}
                </div>
            </section>

            {/* Main Locations */}
            <section className="container py-8">
                <h2 className="text-2xl font-bold mb-8">Explore Other Locations</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {MOCK_LOCATIONS.map((loc) => (
                        <Link key={loc.slug} href={`/ndis-accommodation/${loc.slug}`} className="relative h-40 rounded-lg overflow-hidden group">
                            <Image
                                src={loc.image}
                                alt={loc.name}
                                fill
                                className="object-cover group-hover:brightness-110 transition-all brightness-75"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-white font-bold text-xl drop-shadow-md">{loc.name}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
