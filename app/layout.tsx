import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { asset } from "@/lib/asset";
const font = Inter_Tight({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
export const metadata: Metadata = { title: "Campus Expo 2027", description: "Explore your future at Campus Expo 2027.", icons: { icon: asset("/logo.png") } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id" className={font.variable}><body>{children}</body></html>;
}
