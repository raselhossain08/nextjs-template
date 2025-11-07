import { ReactNode } from 'react';
import { ThreeElements } from '@react-three/fiber';

// Three.js Basic Types
export interface Vector3 {
    x: number;
    y: number;
    z: number;
}

export interface Euler {
    x: number;
    y: number;
    z: number;
}

// Scene Props
export interface SceneProps {
    className?: string;
    children?: ReactNode;
    cameraPosition?: [number, number, number];
    backgroundColor?: string;
}

// Mesh Components Props
export interface AnimatedMeshProps {
    position?: [number, number, number];
    rotation?: [number, number, number];
    scale?: [number, number, number];
    color?: string;
    animationConfig?: AnimationConfig;
}

export interface AnimationConfig {
    duration?: number;
    delay?: number;
    ease?: string;
    repeat?: number;
    repeatType?: 'loop' | 'reverse' | 'mirror';
}

// Material Props
export interface MaterialProps {
    color?: string;
    roughness?: number;
    metalness?: number;
    transparent?: boolean;
    opacity?: number;
}

// Light Props
export interface LightProps {
    position?: [number, number, number];
    intensity?: number;
    color?: string;
    castShadow?: boolean;
}