import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Search, Loader2 } from 'lucide-react';

interface HeroSearchProps {
    className?: string;
    onSearch?: (query: string) => void;
    placeholder?: string;
}

export function HeroSearch({ 
    className, 
    onSearch,
    placeholder = 'Search for movies...'
}: HeroSearchProps) {
    const [query, setQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsLoading(true);
        
        try {
            onSearch?.(query);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form 
            onSubmit={handleSubmit}
            className={cn(
                'w-full max-w-2xl mx-auto px-4 mb-4',
                className
            )}
        >
            <div className="relative ">
                
                <Input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={placeholder}
                    className="w-full h-14 pl-12 pr-12 text-lg bg-black/10 backdrop-blur-sm text-white placeholder:text-gray-300 rounded-full transition-all not-focus:border-b-4 not-focus:border-b-white focus:bg-black/50"
                    disabled={isLoading}
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                {isLoading && (
                    <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white animate-spin" />
                )}
            </div>
        </form>
    );
}
