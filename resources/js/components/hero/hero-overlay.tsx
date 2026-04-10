import { cn } from '@/lib/utils';

interface HeroOverlayProps {
    className?: string;
    opacity?: number;
}

export function HeroOverlay({ 
    className, 
    opacity = 50 
}: HeroOverlayProps) {
    return (
        <div 
            className={cn(
                'absolute inset-0 bg-black pointer-events-none',
                className
            )}
            style={{ opacity: opacity / 100 }}
            aria-hidden="true"
        />
    );
}
