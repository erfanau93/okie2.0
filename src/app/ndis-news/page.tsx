import { MOCK_NEWS } from "@/lib/mock-data";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";

export default function NewsIndexPage() {
    return (
        <div className="bg-background min-h-screen pb-20">
            <div className="bg-muted py-16 text-center">
                <h1 className="text-4xl font-bold tracking-tight mb-4">Latest NDIS Housing News</h1>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    Stay updated with the latest trends, regulatory changes, and success stories in the disability housing sector.
                </p>
            </div>

            <div className="container py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {MOCK_NEWS.map((article) => (
                        <Link key={article.id} href={`/ndis-news/${article.slug}`} className="group flex flex-col bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                            <div className="relative h-56 w-full">
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex items-center text-sm text-muted-foreground mb-3">
                                    <Calendar className="h-4 w-4 mr-2" />
                                    {article.publishedAt}
                                </div>
                                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                    {article.title}
                                </h2>
                                <p className="text-muted-foreground line-clamp-3 mb-4 flex-1">
                                    {article.excerpt}
                                </p>
                                <span className="flex items-center text-primary font-medium mt-auto group-hover:underline">
                                    Read Article <ArrowRight className="h-4 w-4 ml-1" />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
