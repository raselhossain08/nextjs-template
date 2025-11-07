'use client';

import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useThree } from '@react-three/fiber';
import type { Mesh } from 'three';
import type { Vector3, Euler } from '@/types/three-animations';

interface UseAnimationProps {
    animationType?: 'rotate' | 'float' | 'pulse';
    speed?: number;
    intensity?: number;
}

export const useAnimation = (props: UseAnimationProps = {}) => {
    const { animationType = 'rotate', speed = 1, intensity = 1 } = props;
    const meshRef = useRef<Mesh>(null);
    const timeRef = useRef<number>(0);

    useFrame((state, delta) => {
        if (!meshRef.current) return;

        timeRef.current += delta;

        switch (animationType) {
            case 'rotate':
                meshRef.current.rotation.x += delta * 0.5 * speed;
                meshRef.current.rotation.y += delta * 0.3 * speed;
                break;

            case 'float':
                meshRef.current.position.y = Math.sin(timeRef.current * speed) * 0.5 * intensity;
                break;

            case 'pulse':
                const scale = 1 + Math.sin(timeRef.current * speed) * 0.1 * intensity;
                meshRef.current.scale.set(scale, scale, scale);
                break;

            default:
                break;
        }
    });

    return meshRef;
};