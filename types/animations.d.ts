import { RefObject } from 'react';
import { gsap } from 'gsap';

// GSAP Types
export interface GSAPHookOptions {
    dependencies?: any[];
    autoCleanup?: boolean;
}

export interface GSAPUtils {
    scope: RefObject<HTMLElement | null>;
    gsap: typeof gsap;
}

export type GSAPCallback = (utils: GSAPUtils) => void;

export interface AnimationConfig {
    duration?: number;
    delay?: number;
    ease?: string;
    stagger?: number;
}

export interface ScrollTriggerConfig {
    trigger: string | HTMLElement;
    start?: string;
    end?: string;
    scrub?: boolean | number;
    markers?: boolean;
}

// Three.js Types
export interface ThreeSceneProps {
    className?: string;
    cameraPosition?: [number, number, number];
    backgroundColor?: string;
}

export interface MeshAnimationProps {
    rotationSpeed?: number;
    hoverScale?: number;
    initialScale?: number;
}