import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Schibsted_Grotesk } from "next/font/google";

const grotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const title = "Kamesh Burde, senior full stack engineer";
const description =
  "Portfolio of Kamesh Burde, a senior full stack engineer at Infosys in Bangalore: client platforms, open source projects and browser games.";

export const metadata: Metadata = {
  metadataBase: new URL("https://profile-knive.vercel.app"),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={grotesk.variable}>
      <body>{children}</body>
    </html>
  );
}
