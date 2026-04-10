const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

interface TmdbTrendingResponse {
    results: Array<{
        id: number;
        backdrop_path: string | null;
        title?: string;
        name?: string;
    }>;
}

export async function fetchTrendingMovie(): Promise<{ backdrop_path: string | null; id: number; title: string } | null> {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    
    if (!apiKey || apiKey === 'your_tmdb_api_key_here') {
        console.warn('TMDB API key not configured. Using fallback image.');
        return null;
    }

    try {
        const response = await fetch(
            `${TMDB_BASE_URL}/movie/popular?api_key=${apiKey}&language=en-US`
        );

        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
        }

        const data: TmdbTrendingResponse = await response.json();
        
        if (data.results && data.results.length > 0) {
            const randomIndex = Math.floor(Math.random() * data.results.length);
            const movie = data.results[randomIndex];
            return {
                backdrop_path: movie.backdrop_path,
                id: movie.id,
                title: movie.title || movie.name || 'Untitled',
                
            };
        }
        
        return null;
    } catch (error) {
        console.error('Failed to fetch trending movie:', error);
        return null;
    }
}

export function getTmdbImageUrl(path: string | null): string | null {
    if (!path) return null;
    return `${TMDB_IMAGE_BASE_URL}${path}`;
}

export const TMDB_IMAGE_BASE = TMDB_IMAGE_BASE_URL;
