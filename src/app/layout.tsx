import localFont from 'next/font/local'

import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";

import "./app.css";
import {destination} from "./hail-copy";
import ViewCanvas from '@/components/ViewCanvas';



const alpino = localFont({
  src: "../../public/fonts/Alpino-Variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-alpino",
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" className={alpino.variable}>
      <body className='overflow-x-hidden bg-[#F4F4F4]'>
        <style>{`.alternating-section h2,.alternating-section p{direction:rtl;line-height:1.35} .hero-button{letter-spacing:normal} .text-side-heading{line-height:1.25}`}</style>
        <header className="flex justify-center py-4 -mb-28"><a dir="rtl" href={destination} className="z-10 h-20 text-[#005461] text-3xl font-black">مسارات حائل</a></header>
        <main>
          {children}
          <ViewCanvas />
        </main>
        <footer className="bg-[#F4F4F4] text-[#005461]">
          <div className="relative flex justify-center w-full max-w-4xl px-4 py-10 mx-auto">
           <a dir="rtl" className="text-3xl font-black" href={destination}>مسارات حائل</a>
           <a dir="rtl" href={destination} className="circle-text absolute right-4 md:right-24 top-0 size-24 md:size-40 -translate-y-16 rounded-full bg-[#00B7B5] text-[#00343B] grid place-items-center text-center font-bold md:text-2xl">افتح<br/>الخريطة</a>
          </div>
        </footer>
      </body>
      <PrismicPreview repositoryName={repositoryName} />
    </html>
  );
}
