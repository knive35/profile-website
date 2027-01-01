"use client";

import { useEffect, useState } from "react";
import { profileData } from "@/data/profile";
import { CommandPalette } from "./command-palette";
import { ThemeToggle } from "./theme-toggle";

export function Nav() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <nav className="nav">
        <a href="#home" className="nav-logo">
          {profileData.name}
        </a>
        <div className="nav-links">
          {profileData.navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a href="#resume" className="nav-resume">
          Resume
        </a>
        <ThemeToggle />
      </nav>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
