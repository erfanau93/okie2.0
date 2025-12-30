import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { MOCK_LOCATIONS, MOCK_NEWS } from "@/lib/mock-data";
import { MapPin, ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  // Fetch featured homes from Supabase
  const { data: homesData } = await supabase
    .from('Homes')
    .select('Title, Slug, Featured, Location, "SDA Amount", "House Features", "Accessibility and Safety Features"')
    .limit(6);

  const featuredHomes = homesData || [];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-gray-900 text-white">
        <div className="absolute inset-0 z-0 opacity-60">
          <Image
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 container text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Find Your Perfect <span className="text-primary">NDIS</span> Home
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
            Discover accessible, supported living options tailored to your needs.
          </p>

          {/* Search Bar Placeholder */}
          <div className="max-w-xl mx-auto bg-white p-2 rounded-lg flex items-center gap-2 shadow-lg">
            <div className="flex-1 flex items-center px-3 gap-2 text-gray-500">
              <MapPin className="h-5 w-5" />
              <input
                type="text"
                placeholder="Where do you want to live?"
                className="w-full outline-none text-gray-900 placeholder:text-gray-400"
              />
            </div>
            <Button size="lg" className="rounded-md">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Homes Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold tracking-tight">Featured Homes</h2>
            <Link href="/ndis-accommodation/sydney" className="text-primary font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredHomes.map((home: any) => {
              // Parse features from pipe-separated strings
              const features = [
                ...(home["House Features"]?.split('|') || []),
                ...(home["Accessibility and Safety Features"]?.split('|') || [])
              ].filter(Boolean).slice(0, 3);

              const priceFormatted = home["SDA Amount"]
                ? new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 }).format(home["SDA Amount"])
                : 'Contact';

              return (
                <Link key={home.Slug} href={`/homes/${home.Slug}`} className="group block border rounded-lg overflow-hidden hover:shadow-lg transition-all">
                  <div className="relative h-64 w-full">
                    <Image
                      src={home.Featured || '/placeholder-home.jpg'}
                      alt={home.Title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 text-sm font-medium rounded-full">
                      {priceFormatted}
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{home.Title}</h3>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <MapPin className="h-4 w-4 mr-1" />
                      {home.Location}
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {features.map((feature, i) => (
                        <span key={i} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Locations */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight mb-8">Popular Locations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_LOCATIONS.map((loc) => (
              <Link key={loc.slug} href={`/ndis-accommodation/${loc.slug}`} className="relative h-80 rounded-xl overflow-hidden group">
                <Image
                  src={loc.image}
                  alt={loc.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500 brightness-75 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{loc.name}</h3>
                  <p className="text-gray-200 text-sm line-clamp-2">{loc.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold tracking-tight">Latest News</h2>
            <Link href="/ndis-news" className="text-primary font-medium hover:underline flex items-center gap-1">
              Read more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MOCK_NEWS.map((news) => (
              <Link key={news.id} href={`/ndis-news/${news.slug}`} className="flex flex-col md:flex-row gap-6 group hover:bg-muted/50 p-4 rounded-xl transition-colors">
                <div className="relative h-48 w-full md:w-64 flex-shrink-0 rounded-lg overflow-hidden">
                  <Image
                    src={news.image}
                    alt={news.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-sm text-primary font-medium mb-2">{news.publishedAt}</span>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{news.title}</h3>
                  <p className="text-muted-foreground line-clamp-3">{news.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
