'use client';

import { useRef, useEffect, RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { GSAPHookOptions, GSAPUtils, GSAPCallback } from '@/types/animations';

// Register GSAP plugins
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export const useGSAP = (
    callback: GSAPCallback,
    options: GSAPHookOptions = {}
): RefObject<HTMLElement | null> => {
    const scope = useRef<HTMLElement | null>(null);
    const { dependencies = [], autoCleanup = true } = options;

    useEffect(() => {
        const ctx = gsap.context(() => {
            callback({ scope, gsap });
        }, scope);

        return (): void => {
            if (autoCleanup) {
                ctx.revert();
            }
        };
    }, dependencies);

    return scope;
};