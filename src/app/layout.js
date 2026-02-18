import { Geist, Geist_Mono } from "next/font/google";
 

import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import "./globals.css";
import "@/styles/theme.css";
import "@/styles/heatmap.css";
import "@/styles/animations.css";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />   {/*  YAH ADD KARNA HAI */}
        {children}
        <Footer />
      </body>
    </html>
  );
}
