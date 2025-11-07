'use client';

import React, { useEffect, ReactNode } from 'react';
import { usePathname } from 'next/navigation';

interface LenisProviderProps {
    children: ReactNode;
}

export default function LenisProvider({ children }: LenisProviderProps): React.ReactElement {
    const pathname = usePathname();

    useEffect(() => {
        let lenis: any;
        let rafId: number;

        const initLenis = async (): Promise<void> => {
            const Lenis = (await import('lenis')).default;

            lenis = new Lenis({
                duration: 1.2,
                easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                direction: 'vertical' as const,
                gestureDirection: 'vertical' as const,
                smooth: true,
                smoothTouch: false,
                touchMultiplier: 2,
            });

            const raf = (time: number): void => {
                lenis.raf(time);
                rafId = requestAnimationFrame(raf);
            };

            rafId = requestAnimationFrame(raf);
        };

        initLenis();

        return (): void => {
            if (lenis) {
                lenis.destroy();
            }
            if (rafId) {
                cancelAnimationFrame(rafId);
            }
        };
    }, [pathname]);

    return <>{children}</>;
}