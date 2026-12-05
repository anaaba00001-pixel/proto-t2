import { SliceZone } from "@prismicio/react";
import Alternating from "./HailFeatures";
import Hero from "./HailHero";
import Dive from "./HailDive";
import Carousel from "./HailCarousel";
import {copy,destination} from "./hail-copy";

export const metadata = {
 title:"مسارات حائل | وين دربك؟",
 description:"من جبال أجا إلى رمال النفود، اكتشف وجهتك القادمة على خريطة مسارات حائل."
};

function Closing(){
 return <section dir="rtl" className="min-h-screen grid place-items-center bg-[#005461] text-[#F4F4F4] text-center">
  <h2 className="font-black" style={{lineHeight:1.25,fontSize:"24vw"}}>
   دربك<div style={{fontSize:"13vw"}}>يبدأ من</div><a className="text-[#69E4DF] hover:text-white" href={destination} aria-label="افتح خريطة مسارات حائل">هنا</a>
  </h2>
 </section>
}
const slices = Object.entries(copy).map(([slice_type,primary])=>({
 slice_type, primary, id:slice_type, variation:"default", version:"initial",items:[],slice_label:null
}));
export default function Home(){
 return <SliceZone slices={slices} components={{hero:Hero,sky_dive:Dive,carousel:Carousel,alternating_text:Alternating,big_text:Closing}}/>;
}
