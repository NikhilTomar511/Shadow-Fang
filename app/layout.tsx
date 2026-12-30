import type { Metadata } from "next";
import { Cinzel, Noto_Serif_JP, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-serif-jp",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Shadow Fang Karate Academy | 影牙空手道場",
  description:
    "Traditional Japanese karate training for kids, teens, and adults. Discipline, strength, and Bushido spirit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${notoSerifJP.variable} ${inter.variable}`}
    >
      <body className="font-sans antialiased bg-sumi text-washi selection:bg-crimson selection:text-washi seigaiha-bg min-h-screen">
        <Navbar/>
        {children}
      </body>
    </html>
  );
}