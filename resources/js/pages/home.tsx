import { Head, router } from '@inertiajs/react';
import { HeroSection } from '@/components/hero';

export default function Home() {
    const handleSearch = (query: string) => {
        if (query.trim()) {
            router.visit(`/search?q=${encodeURIComponent(query)}`);
        }
    };

    return (
        <>
            <Head title="OneMovie - Discover Movies" />
            <div className="min-h-screen bg-[#FDFDFC] dark:bg-[#0a0a0a]">
                <HeroSection
                    title="Welcome to OneMovie"
                    subtitle="Discover and explore thousands of movies"
                    overlayOpacity={50}
                    onSearch={handleSearch}
                />
                <main className="container mx-auto px-4 py-12">
                    <section className="text-center">
                        <h2 className="text-2xl font-semibold mb-4 text-[#1b1b18] dark:text-[#EDEDEC]">
                            Featured Content
                        </h2>
                        <p className="text-[#706f6c] dark:text-[#A1A09A]">
                            Start exploring by searching for your favorite movies above.
                        </p>
                    </section>
                </main>
            </div>
        </>
    );
}
