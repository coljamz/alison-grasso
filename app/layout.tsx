import type { Metadata } from "next";
import { Shippori_Antique } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const shipporiAntique = Shippori_Antique({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-shippori",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Work \u2014 Alison Grasso",
  description:
    "Selected editorial work by Alison Grasso: commercial, documentary, films, and podcast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${shipporiAntique.variable} h-full`}>
      <head>
        <link rel="preconnect" href="https://player.vimeo.com" />
        <link rel="preconnect" href="https://i.vimeocdn.com" />
        <link rel="preconnect" href="https://f.vimeocdn.com" />
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://i.ytimg.com" />
        <link rel="dns-prefetch" href="https://vumbnail.com" />
      </head>
      <body className="min-h-full bg-black text-[#ededed] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
