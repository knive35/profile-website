"use client";

import { useState, type CSSProperties } from "react";
import { profileData, type Award } from "@/data/profile";
import { Reveal } from "./reveal";

const ICONS: Record<Award["icon"], string> = {
  star: "M29 6l7 15 16 2-12 11 3 17-14-8-14 8 3-17L6 23l16-2z",
  cap: "M4 22L29 10l25 12-25 12zM14 28v14c8 7 22 7 30 0V28",
  mail: "M6 13h46v34H6zM6 15l23 18 23-18",
};

export function Awards() {
  const [flipped, setFlipped] = useState<string[]>([]);
  const flip = (title: string) =>
    setFlipped((now) => (now.includes(title) ? now.filter((t) => t !== title) : [...now, title]));

  return (
    <section id="awards" className="band">
      <h2>Awards and education</h2>
      <p>Tap a badge to turn it over.</p>
      <Reveal className="badges">
        {profileData.awards.map((award, i) => (
          <div key={award.title} style={{ "--i": i } as CSSProperties}>
            <button className="badge" aria-pressed={flipped.includes(award.title)} onClick={() => flip(award.title)}>
              <span>
                <svg viewBox="0 0 58 58" aria-hidden="true">
                  <path d={ICONS[award.icon]} />
                </svg>
                <b>{award.title}</b>
                {award.from}
              </span>
              <span>{award.back}</span>
            </button>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
