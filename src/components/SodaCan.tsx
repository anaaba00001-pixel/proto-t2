"use client";

import { useGLTF } from "@react-three/drei";
import type { Mesh } from "three";

const url = "/object_0.glb";
useGLTF.preload(url);

export type SodaCanProps = {
    flavor?: "lemonLime" | "grape" | "blackCherry" | "strawberryLemonade" | "watermelon";
    scale?: number;
};

export function SodaCan({ scale = 2 }: SodaCanProps) {
    const { nodes } = useGLTF(url);
    const pack = nodes.geometry_0 as Mesh;

    return (
        <group dispose={null} scale={scale}>
            <mesh castShadow receiveShadow scale={0.7}
                geometry={pack.geometry} material={pack.material} />
        </group>
    );
}
