'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type Lenis from 'lenis';

interface UseLenisOptions {
    duration?: number;
    smoothWheel?: boolean;
}

export function useLenis(options?: UseLenisOptions): void {
    const pathname = usePathname();
    const lenisRef = useRef<Lenis | null>(null);

    useEffect(() => {
        const initLenis = async (): Promise<void> => {
            const LenisModule = await import('lenis');
            const Lenis = LenisModule.default;

            lenisRef.current = new Lenis({
                duration: options?.duration || 1.2,
                easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: options?.smoothWheel ?? true,
            });

            const raf = (time: number): void => {
                lenisRef.current?.raf(time);
                requestAnimationFrame(raf);
            };

            requestAnimationFrame(raf);
        };

        initLenis();

        return (): void => {
            if (lenisRef.current) {
                lenisRef.current.destroy();
                lenisRef.current = null;
            }
        };
    }, [pathname, options?.duration, options?.smoothWheel]);
}