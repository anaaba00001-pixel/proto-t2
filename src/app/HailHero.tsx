"use client";

import { asText, Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { SodaCan } from "@/components/SodaCan";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { View } from "@react-three/drei";


import { Bounded } from "@/components/Bounded";



import Scene from "@/slices/Hero/Scene";
import { Bubbles } from "@/slices/Hero/Bubbles";
import { useStore } from "@/hooks/useStore";
import { JSX } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";


gsap.registerPlugin(useGSAP, ScrollTrigger);


/**
 * Props for `Hero`.
 */
export type HeroProps = SliceComponentProps<Content.HeroSlice>;

/**
 * Component for "Hero" Slices.
 */
const Hero = ({ slice }: HeroProps): JSX.Element => {
  const ready = useStore((state) => state.ready);
  const isDesktop = useMediaQuery("(min-width: 768px) and (min-height: 501px)", true);

  useGSAP(
    () => {
      if (!ready && isDesktop) return;


      const introTl = gsap.timeline();

      introTl
        .set(".hero", { opacity: 1 })
        .from(".hero-header-word", {
          scale: 3,
          opacity: 0,
          ease: "power4.in",
          delay: 0.3,
          stagger: 1,
        })
        .from(
          ".hero-subheading",
          {
            opacity: 0,
            y: 30,
          },
          "+=.8",
        )
        .from(".hero-body", {
          opacity: 0,
          y: 10,
        })
        .from(".hero-button", {
          opacity: 0,
          y: 10,
          duration: 0.6,
        });


      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      scrollTl
        .fromTo("body", {
          backgroundColor: "#F4F4F4",
        },
          {
            backgroundColor: "#CDECE9",
            overwrite: "auto"
          },
          1,
        )
        .from(".text-side-heading .split-char", {
          scale: 1.3,
          y: 40,
          rotate: -25,
          opacity: 0,
          stagger: 0.1,
          ease: "back.out(3)",
          duration: 0.5,
        })
        .from(".text-side-body", {
          y: 20,
          opacity: 0,
        });
    },
    { dependencies: [ready, isDesktop] }
  );

  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="hero"
    >

      {isDesktop && (
        <View className="sticky top-0 z-50 pointer-events-none hero-scene -mt-[100vh] hidden h-screen w-screen md:block">
          <Scene />
          <Bubbles opacity={0.18} count={300} speed={2} repeat={true} />
        </View>
      )}

      <div className="grid">
        <div className="hail-sky grid h-screen place-items-center">
          <div dir="rtl" className="grid text-center auto-rows-min place-items-center">
            {!isDesktop && <View className="mobile-pack"><ambientLight intensity={2}/><directionalLight position={[3,4,5]} intensity={2}/><group rotation={[0,-0.24,-0.12]}><SodaCan scale={2.95}/></group></View>}
            <h1 style={{fontSize:"min(18vw, 16vh, 10rem)",lineHeight:1.15}} className="hero-header lg:text-[13rem] text-7xl font-black uppercase leading-[.8] text-[#005461] md:text-[9rem]">
              <TextSplitter
                text={asText(slice.primary.heading)}
                wordDisplayStyle="block"
                className="hero-header-word"
              />
            </h1>

            <div className="mt-6 text-3xl font-semibold hero-subheading text-[#003F49] lg:text-5xl">
              <PrismicRichText field={slice.primary.subheading} />
            </div>

            <div className="text-xl font-normal hero-body text-[#003F49]">
              <PrismicRichText field={slice.primary.body} />
            </div>

            <a href="#first-step" className="mt-6 hero-button relative z-50 rounded-xl px-5 py-4 text-xl font-bold md:text-2xl"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById("first-step")?.scrollIntoView({
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
                });
              }}>
              {slice.primary.button_text}<span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div id="first-step" className="grid text-side relative z-[80] h-screen items-center gap-4 md:grid-cols-2">
          {!isDesktop && <View className="h-[35vh] w-full md:hidden"><ambientLight intensity={2}/><directionalLight position={[3,4,5]} intensity={2}/><SodaCan scale={3}/></View>}

          <div dir="rtl">
            <h2 className="text-6xl font-black uppercase text-side-heading text-balance text-[#003F49] lg:text-8xl">
              <TextSplitter text={asText(slice.primary.second_heading)} />
            </h2>

            <div className="max-w-xl mt-4 text-xl font-normal text-side-body text-balance text-[#003F49]">
              <PrismicRichText field={slice.primary.second_body} />
            </div>
          </div>

        </div>
      </div>
    </Bounded>
  );
};

export default Hero;

function TextSplitter({text,className,wordDisplayStyle}: {text:string;className?:string;wordDisplayStyle?: "block"}) {
 return text.split(" ").map((word,i)=><span key={i} className={className ?? "split-char"} style={{display:wordDisplayStyle ?? "inline-block", marginInline:"0.1em",lineHeight:1.2}}>{word} </span>)
}
