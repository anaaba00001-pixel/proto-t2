"use client";

import { Content } from "@prismicio/client";
import {
  PrismicRichText,
  PrismicText,
  SliceComponentProps,
} from "@prismicio/react";
import { Environment, View, Float, useGLTF } from "@react-three/drei";
import { JSX, useRef, useState } from "react";
import clsx from "clsx";
import { Group, Mesh, MeshStandardMaterial } from "three";

import { Suspense, useLayoutEffect } from "react";
import gsap from "gsap";

import FloatingCan from "@/components/FloatingCan";
import { SodaCanProps } from "@/components/SodaCan";
import { ArrowIcon } from "@/slices/Carousel/ArrowIcon";
import { WavyCircles } from "@/slices/Carousel/WavyCircles";

const SPINS_ON_CHANGE = 8;
const FLAVORS: {
  flavor: SodaCanProps["flavor"];
  color: string;
  name: string;
}[] = [
    { flavor: "blackCherry", color: "#005461", name: "قمم الجبال" },
    { flavor: "grape", color: "#006B70", name: "بطون الأودية" },
    { flavor: "lemonLime", color: "#124957", name: "الكهوف والصخور" },
    {
      flavor: "strawberryLemonade",
      color: "#076465",
      name: "رمال النفود",
    },
    { flavor: "watermelon", color: "#123F48", name: "المواقع الأثرية" },
  ];

/**
 * Props for `Carousel`.
 */
export type CarouselProps = SliceComponentProps<Content.CarouselSlice>;

/**
 * Component for "Carousel" Slices.
 */
const Carousel = ({ slice }: CarouselProps): JSX.Element => {
  const [currentFlavorIndex, setCurrentFlavorIndex] = useState(0);
  const sodaCanRef = useRef<Group>(null);

  function changeFlavor(index: number) {
    if (!sodaCanRef.current) return;

    const nextIndex = (index + FLAVORS.length) % FLAVORS.length;

    const tl = gsap.timeline();

    tl.to(
      sodaCanRef.current.rotation,
      {
        y:
          index > currentFlavorIndex
            ? `-=${Math.PI * 2 * SPINS_ON_CHANGE}`
            : `+=${Math.PI * 2 * SPINS_ON_CHANGE}`,
        ease: "power2.inOut",
        duration: 1,
      },
      0,
    )
      .to(
        ".background, .wavy-circles-outer, .wavy-circles-inner",
        {
          backgroundColor: FLAVORS[nextIndex].color,
          fill: FLAVORS[nextIndex].color,
          ease: "power2.inOut",
          duration: 1,
        },
        0,
      )
      .to(".text-wrapper", { duration: 0.2, y: -10, opacity: 0 }, 0)
      .to({}, { onStart: () => setCurrentFlavorIndex(nextIndex) }, 0.5)
      .to(".text-wrapper", { duration: 0.2, y: 0, opacity: 1 }, 0.7);
  }

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="carousel relative grid h-screen grid-rows-[auto,4fr,auto] justify-center overflow-hidden bg-[#003F49] py-12 text-white"
    >
      <div className="background pointer-events-none absolute inset-0 bg-[#005461] opacity-75" />

      <WavyCircles className="absolute left-1/2 top-1/2 h-[120vmin] -translate-x-1/2 -translate-y-1/2 text-[#005461]" />

      <h2 dir="rtl" className="relative text-5xl font-bold text-center">
        <PrismicText field={slice.primary.heading} />
      </h2>

      <div className="grid grid-cols-[auto,auto,auto] items-center">
        {/* Left */}
        <ArrowButton
          onClick={() => changeFlavor(currentFlavorIndex + 1)}
          direction="left"
          label="المشهد السابق"
        />
        {/* Can */}
        <View className="aspect-square h-[70vmin] min-h-40">
          <group position={[0,0,1.5]} ref={sodaCanRef}>
            <Suspense fallback={null}>
              <Place index={currentFlavorIndex} />
            </Suspense>
          </group>

          <Environment
            files="/hdr/lobby.hdr"
            environmentIntensity={0.6}
            environmentRotation={[0, 3, 0]}
          />
          <directionalLight intensity={6} position={[0, 1, 1]} />
        </View>
        {/* Right */}
        <ArrowButton
          onClick={() => changeFlavor(currentFlavorIndex - 1)}
          direction="right"
          label="المشهد التالي"
        />
      </div>

      <div className="relative mx-auto text-center text-area">
        <div className="text-4xl font-medium text-wrapper">
          <p>{FLAVORS[currentFlavorIndex].name}</p>
        </div>
        <div className="mt-2 text-2xl font-normal opacity-100">
          <a dir="rtl" className="underline" href={destination}><PrismicRichText field={slice.primary.price_copy} /></a>
        </div>
      </div>
    </section>
  );
};

export default Carousel;

type ArrowButtonProps = {
  direction?: "right" | "left";
  label: string;
  onClick: () => void;
};

function ArrowButton({
  label,
  onClick,
  direction = "right",
}: ArrowButtonProps) {
  return (
    <button
      onClick={onClick}
      className="p-3 border-2 border-white rounded-full size-12 bg-white/10 opacity-85 ring-white focus:outline-none focus-visible:opacity-100 focus-visible:ring-4 md:size-16 lg:size-20"
    >
      <ArrowIcon className={clsx(direction === "right" && "-scale-x-100")} />
      <span className="sr-only">{label}</span>
    </button>
  );
}
import { destination } from "./hail-copy";

const places: Record<number,string> = {0:"/mountain.glb",3:"/dunes.glb",4:"/house.glb"};
if (typeof window !== "undefined") Object.values(places).forEach(url=>useGLTF.preload(url));

function Place({index}:{index:number}) {
  return places[index] ? <Landmark url={places[index]} /> :
    <FloatingCan floatIntensity={0.3} rotationIntensity={1} flavor={FLAVORS[index].flavor}/>;
}

function Landmark({url}:{url:string}) {
  const {nodes} = useGLTF(url);
  const source = nodes.geometry_0 as Mesh;
  const surface = source.material as MeshStandardMaterial;
  const house = url === "/house.glb";
  const fit = useRef<Group>(null);
  useLayoutEffect(()=>{
    const view = document.querySelector(".carousel .aspect-square");
    if (!view) return;
    const resize = () => {
      const aspect = view.clientWidth / Math.max(1,view.clientHeight);
      fit.current?.scale.setScalar((house ? 1.48 : 1.32)*Math.min(1,aspect));
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(view);
    return () => observer.disconnect();
  },[house]);
  return <group ref={fit}>
    <Float speed={1.5} floatIntensity={0.3} rotationIntensity={0.45}>
      <mesh geometry={source.geometry} rotation={[house ? 0.14 : 0.48, house ? -0.24 : 0.25,0]}>
        <meshBasicMaterial map={surface.map} toneMapped={false}/>
      </mesh>
    </Float>
  </group>;
}
