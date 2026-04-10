import { useEffect, useState } from 'react';
import { fetchTrendingMovie, getTmdbImageUrl } from '@/lib/tmdb';
import { cn } from '@/lib/utils';

interface HeroImageProps {
    className?: string;
    fallbackImage?: string;
}

interface MovieData {
    backdrop_path: string | null;
    id: number;
    title: string;
}

export function HeroImage({ className, fallbackImage }: HeroImageProps) {
    const [movie, setMovie] = useState<MovieData | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        async function loadMovie() {
            const data = await fetchTrendingMovie();

            if (data) {
                setMovie(data);
            }
        }
        loadMovie();
    }, []);

    const imageUrl = movie?.backdrop_path 
        ? getTmdbImageUrl(movie.backdrop_path)
        : fallbackImage;

    if (!imageUrl) {
        return (
            <div className={cn('w-full h-full bg-gray-800', className)}>
                <div className="flex items-center justify-center w-full h-full">
                    <span className="text-gray-400">No Image Available</span>
                </div>
            </div>
        );
    }

    return (
        <div className={cn('w-full h-full relative overflow-hidden', className)}>
            <img
                src={imageUrl}
                alt={movie?.title || 'Movie backdrop'}
                className={cn(
                    'w-full h-full object-cover transition-opacity duration-500',
                    isLoaded ? 'opacity-100' : 'opacity-0'
                )}
                onLoad={() => setIsLoaded(true)}
            />
            {!isLoaded && (
                <div className="absolute inset-0 bg-gray-800 animate-pulse" />
            )}
        </div>
    );
}
