"use client";
// Adapted from Fizzi src/slices/Hero/Scene.tsx. The can groups are replaced
// with an original layered mountain. The scroll timeline rotates the terrain.
import {useLayoutEffect,useMemo,useRef} from 'react';
import {Canvas} from '@react-three/fiber';
import {Center} from '@react-three/drei';
import {Shape} from 'three';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import layers from '../../data/terrain.json';
gsap.registerPlugin(ScrollTrigger);
function Mountain(){
 const groupRef=useRef(null);
 const strata=useMemo(()=>layers.flatMap(({height,loops},i)=>loops.map(loop=>{
   const shape=new Shape();
   loop.forEach(([x,y],j)=>j?shape.lineTo(x,-y):shape.moveTo(x,-y));
   shape.closePath();
   const t=i/(layers.length-1);
   return {shape,height,color:`hsl(${148-63*t},${23+t*26}%,${35+41*t}%)`};
 })),[]);
 useLayoutEffect(()=>{
   const fallback=document.querySelector('#terrain');fallback.style.visibility='hidden';
   const media=gsap.matchMedia();
   media.add('(prefers-reduced-motion: no-preference)',()=>{
     const g=groupRef.current;
     if(window.scrollY<20)gsap.from(g.position,{y:-.45,duration:1.15,ease:'back.out(1.4)'});
     const scrollTl=gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1.5}});
     scrollTl.to(g.rotation,{y:1.08,ease:'none'});
   });return ()=>{media.revert();fallback.style.visibility='visible'};
 },[]);
 return <group ref={groupRef} rotation={[0,.28,0]}><Center>{strata.map(({shape,height,color},i)=><mesh key={i} rotation={[-Math.PI/2,0,0]} position={[0,height,0]}><extrudeGeometry args={[shape,{depth:.028,bevelEnabled:false,curveSegments:1}]}/><meshStandardMaterial color={color} roughness={1}/></mesh>)}</Center></group>;
}
export default function HeroScene(){return <Canvas dpr={[1,1.5]} camera={{position:[2.6,2.7,3.6],fov:34}} gl={{alpha:true,antialias:true}} fallback={null}><ambientLight intensity={1.6}/><directionalLight position={[-3,6,4]} intensity={2}/><Mountain/></Canvas>}
