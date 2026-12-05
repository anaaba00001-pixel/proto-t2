import localFont from 'next/font/local'

import "./app.css";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from "next";


const alpino = localFont({
  src: "../../public/fonts/Alpino-Variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-alpino",
});

export const metadata: Metadata = {
  title: "دَرْب | دليلك للهايكنق",
  description: "دليل عربي بسيط للاستعداد لمسارات الهايكنق والاستمتاع بالطبيعة بأمان ووعي.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={alpino.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
