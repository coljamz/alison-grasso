import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const vcrOsdMono = localFont({
  src: "../public/fonts/VCROSDMono.ttf",
  variable: "--font-vcr",
  display: "swap",
});

const chaumontScript = localFont({
  src: "../public/fonts/ChaumontScript.otf",
  variable: "--font-chaumont",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Work \u2014 Alison Grasso",
  description:
    "Selected editorial work by Alison Grasso: commercial, documentary, short form, and podcast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${vcrOsdMono.variable} ${chaumontScript.variable} h-full`}
    >
      <body className="min-h-full bg-black text-[#ededed] antialiased">
        {children}
      </body>
    </html>
  );
}
