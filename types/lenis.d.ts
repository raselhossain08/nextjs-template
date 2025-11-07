declare module 'lenis' {
    export interface LenisOptions {
        wrapper?: HTMLElement | Window;
        content?: HTMLElement;
        duration?: number;
        easing?: (t: number) => number;
        direction?: 'vertical' | 'horizontal';
        gestureDirection?: 'vertical' | 'horizontal';
        smooth?: boolean;
        smoothTouch?: boolean;
        smoothWheel?: boolean;
        touchMultiplier?: number;
        wheelMultiplier?: number;
    }

    export default class Lenis {
        constructor(options?: LenisOptions);
        raf(time: number): void;
        destroy(): void;
    }
}