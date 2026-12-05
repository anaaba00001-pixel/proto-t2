"use client";

import { Content } from "@prismicio/client";
import { Cloud, Clouds, Environment } from "@react-three/drei";
import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import FloatingCan from "@/components/FloatingCan";
import { useMediaQuery } from "@/hooks/useMediaQuery";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type SkyDiveProps = {
    sentence: string | null;
    flavor: Content.SkyDiveSliceDefaultPrimary["flavor"];
};

export default function Scene({ sentence, flavor }: SkyDiveProps) {
    const narrow = useMediaQuery("(max-width: 767px) and (orientation: portrait)", false);
    const groupRef = useRef<THREE.Group>(null);
    const canRef = useRef<THREE.Group>(null);
    const cloud1Ref = useRef<THREE.Group>(null);
    const cloud2Ref = useRef<THREE.Group>(null);
    const cloudsRef = useRef<THREE.Group>(null);
    const wordsRef = useRef<THREE.Group>(null);

    const ANGLE = 75 * (Math.PI / 180);

    const getXPosition = (distance: number) => distance * Math.cos(ANGLE);
    const getYPosition = (distance: number) => distance * Math.sin(ANGLE);

    const getXYPositions = (distance: number) => ({
        x: getXPosition(distance),
        y: getYPosition(-1 * distance),
    });

    useGSAP(() => {
        if (
            !cloudsRef.current ||
            !canRef.current ||
            !wordsRef.current ||
            !cloud1Ref.current ||
            !cloud2Ref.current
        )
            return;

        // Set initial positions
        gsap.set(cloudsRef.current.position, { z: 10 });
        gsap.set(canRef.current.position, {
            ...getXYPositions(-4),
        });

        gsap.set(
            wordsRef.current.children.map((word) => word.position),
            { ...getXYPositions(7), z: 2 },
        );

        // Spinning can
        gsap.to(canRef.current.rotation, {
            y: Math.PI * 2,
            duration: 1.7,
            repeat: -1,
            ease: "none",
        });

        // Infinite cloud movement
        const DISTANCE = 15;
        const DURATION = 6;

        gsap.set([cloud2Ref.current.position, cloud1Ref.current.position], {
            ...getXYPositions(DISTANCE),
        });

        gsap.to(cloud1Ref.current.position, {
            y: `+=${getYPosition(DISTANCE * 2)}`,
            x: `+=${getXPosition(DISTANCE * -2)}`,
            ease: "none",
            repeat: -1,
            duration: DURATION,
        });

        gsap.to(cloud2Ref.current.position, {
            y: `+=${getYPosition(DISTANCE * 2)}`,
            x: `+=${getXPosition(DISTANCE * -2)}`,
            ease: "none",
            repeat: -1,
            delay: DURATION / 2,
            duration: DURATION,
        });

        const scrollTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".skydive",
                pin: true,
                start: "top top",
                end: "+=2000",
                scrub: 1.5,
            },
        });

        scrollTl
            .to("body", {
                backgroundColor: "#77C7D0",
                overwrite: "auto",
                duration: 0.1,
            })
            .to(cloudsRef.current.position, { z: 0, duration: 0.3 }, 0)
            .to(canRef.current.position, {
                x: 0,
                y: 0,
                duration: 0.3,
                ease: "back.out(1.7)",
            })
            .to(
                wordsRef.current.children.map((word) => word.position),
                {
                    keyframes: [
                        { x: 0, y: 0, z: -1 },
                        { ...getXYPositions(-7), z: -7 },
                    ],
                    stagger: 0.3,
                },
                0,
            )
            .to(canRef.current.position, {
                ...getXYPositions(4),
                duration: 0.5,
                ease: "back.in(1.7)",
            })
            .to(cloudsRef.current.position, { z: 7, duration: 0.5 });
    });

    return (
        <group ref={groupRef}>
            {/* Can */}
            <group scale={narrow ? 0.68 : 1} rotation={[0, 0, 0.5]}>
                <FloatingCan
                    ref={canRef}
                    flavor={flavor}
                    rotationIntensity={0}
                    floatIntensity={3}
                    floatSpeed={3}
                >
                    <pointLight intensity={30} color="#018790" decay={0.6} />
                </FloatingCan>
            </group>

            {/* Clouds */}
            <Clouds material={THREE.MeshBasicMaterial} ref={cloudsRef}>
                <Cloud ref={cloud1Ref} color="white" bounds={[9, 9, 2]} />
                <Cloud ref={cloud2Ref} color="white" bounds={[9, 9, 2]} />
            </Clouds>

            {/* Text */}
            <group ref={wordsRef}>
                {sentence && <ThreeText sentence={sentence} color="#005461" />}
            </group>

            {/* Lights */}
            <ambientLight intensity={2} color="#D8F5F3" />
            <Environment files="/hdr/field.hdr" environmentIntensity={1.5} />
        </group>
    );
}

function ThreeText({
    sentence,
    color = "white",
}: {
    sentence: string;
    color?: string;
}) {
    const desktop = useMediaQuery("(min-width: 950px)", true);
    const textures = useMemo(() => sentence.split(" ").map(word => {
        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 384;
        const ctx = canvas.getContext("2d")!;
        ctx.font = "bold 240px Arial";
        ctx.textAlign = "center";
        ctx.direction = "rtl";
        ctx.fillStyle = color;
        ctx.fillText(word,512,250,960);
        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
    }), [sentence,color]);
    useEffect(()=>()=>textures.forEach(t=>t.dispose()),[textures]);
    return textures.map((map,i)=><mesh key={i} scale={desktop ? 1 : 0.5}>
        <planeGeometry args={[4,1.5]}/>
        <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false}/>
    </mesh>);
}
