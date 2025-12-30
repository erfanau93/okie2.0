import { MOCK_NEWS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, User } from "lucide-react";
// import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function NewsArticlePage({ params }: PageProps) {
    const { slug } = await params;
    const article = MOCK_NEWS.find((n) => n.slug === slug);

    if (!article) {
        // notFound();
        return (
            <div className="container py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
                <Link href="/ndis-news"><Button>Back to News</Button></Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background pb-20">
            <div className="relative h-[400px] w-full">
                <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover brightness-50"
                />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                    <div className="container text-center text-white space-y-4">
                        <span className="inline-flex items-center bg-primary/20 backdrop-blur-sm border border-primary/30 px-3 py-1 rounded-full text-sm font-medium">
                            News & Update
                        </span>
                        <h1 className="text-3xl md:text-5xl font-bold leading-tight max-w-4xl mx-auto">
                            {article.title}
                        </h1>
                        <div className="flex items-center justify-center gap-6 text-sm md:text-base text-gray-200">
                            <span className="flex items-center">
                                <User className="h-4 w-4 mr-2" /> {article.author}
                            </span>
                            <span className="flex items-center">
                                <Calendar className="h-4 w-4 mr-2" /> {article.publishedAt}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container max-w-4xl py-12">
                <Link href="/ndis-news" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to News
                </Link>

                <article className="prose prose-lg dark:prose-invert max-w-none">
                    <p className="lead text-xl text-muted-foreground font-medium mb-8">
                        {article.excerpt}
                    </p>

                    <div className="space-y-6">
                        {/* Mock body content */}
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                        <p>
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                        <h2 className="text-2xl font-bold mt-8 mb-4">Why this matters</h2>
                        <p>
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                        </p>
                        <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground my-8">
                            &quot;This is a game changer for the disability housing sector in Australia.&quot;
                        </blockquote>
                        <p>
                            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
                        </p>
                    </div>
                </article>

                <div className="border-t mt-16 pt-8">
                    <h3 className="font-bold text-xl mb-6">Related Articles</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 leading-none">
                        {MOCK_NEWS.filter(n => n.id !== article.id).slice(0, 2).map((rel) => (
                            <Link key={rel.id} href={`/ndis-news/${rel.slug}`} className="group block bg-muted/30 p-4 rounded-lg hover:bg-muted transition-colors">
                                <h4 className="font-semibold group-hover:text-primary mb-2">{rel.title}</h4>
                                <span className="text-sm text-muted-foreground">{rel.publishedAt}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
