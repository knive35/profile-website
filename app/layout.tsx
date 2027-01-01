import "./globals.css";
import { ReactNode } from "react";
import localFont from "next/font/local";
import { themeScript } from "@/lib/theme";

// The font files live in the repo so a build never depends on Google Fonts answering.
const barlow = localFont({
  src: [
    { path: "./fonts/barlow-400.woff2", weight: "400" },
    { path: "./fonts/barlow-600.woff2", weight: "600" },
    { path: "./fonts/barlow-700.woff2", weight: "700" },
  ],
  variable: "--font-barlow",
});

const barlowCondensed = localFont({
  src: "./fonts/barlow-condensed-700.woff2",
  weight: "700",
  variable: "--font-barlow-condensed",
});

const unbounded = localFont({
  src: "./fonts/unbounded.woff2",
  weight: "200 900",
  variable: "--font-unbounded",
});

export const metadata = {
  title: "Kamesh Burde, Senior Software Engineer",
  description:
    "Kamesh Burde, Senior Software Engineer, Full Stack & Cloud. Specialist Programmer L3 at Infosys.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script may add a class before React loads, so React must not complain about the difference.
    <html
      lang="en"
      className={`${barlow.variable} ${barlowCondensed.variable} ${unbounded.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
