import { HeroImage } from './hero-image';
import { HeroNavbar } from './hero-navbar';
import { HeroOverlay } from './hero-overlay';
import { HeroSearch } from './hero-search';
import { cn } from '@/lib/utils';

interface HeroSectionProps {
    className?: string;
    overlayOpacity?: number;
    fallbackImage?: string;
    onSearch?: (query: string) => void;
    title?: string;
    subtitle?: string;
}

export function HeroSection({
    className,
    overlayOpacity = 50,
    fallbackImage,
    onSearch,
    title = 'Welcome to OneMovie',
    subtitle = 'Discover and explore thousands of movies',
}: HeroSectionProps) {
    return (
        <section 
            className={cn(
                'relative w-full h-[60vh] min-h-[400px] max-h-[800px] overflow-hidden',
                className
            )}
            
        >
            <HeroNavbar />

            <HeroImage 
                fallbackImage={fallbackImage}
                className="absolute inset-0"
            />
            
            <HeroOverlay opacity={overlayOpacity} />
            
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 animate-slide-in">
                <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                        {title}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 drop-shadow-md max-w-xl mx-auto animation-delay-400">
                        {subtitle}
                    </p>
                </div>
                
                <HeroSearch 
                    onSearch={onSearch}
                    placeholder="Search for movies..."
                />
            </div>
        </section>
    );
}
