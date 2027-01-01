"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { GitHubProject } from "@/data/profile";
import { prefersStill } from "@/lib/stage";

const GAMES = [
  { file: "squarehold", name: "Squarehold" },
  { file: "driftlands", name: "Driftlands" },
  { file: "hexrecall", name: "Hexrecall" },
  { file: "gomoku", name: "Gomoku" },
  { file: "gallery", name: "30 games and puzzles" },
];

function GamesPreview() {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (prefersStill()) return;
    const timer = window.setInterval(() => setShown((n) => (n + 1) % GAMES.length), 2800);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="preview preview-games" role="img" aria-label="Screens from five pages of Game Gallery">
      {GAMES.map((game, i) => (
        <img key={game.file} src={`/previews/${game.file}.jpg`} alt="" className={i === shown ? "on" : ""} loading="lazy" />
      ))}
      <span>{GAMES[shown].name}</span>
    </div>
  );
}

/** A small look inside each GitHub project. */
export function ProjectPreview({ kind }: { kind: GitHubProject["preview"] }) {
  switch (kind) {
    case "games":
      return <GamesPreview />;
    case "site":
      return (
        <div className="preview preview-site">
          <img src="/previews/site.jpg" alt="A scroll through this portfolio" loading="lazy" />
        </div>
      );
    case "ekart":
      return (
        <div className="preview">
          <img src="/previews/ekart.jpg" alt="Ekart sign-in page" loading="lazy" />
        </div>
      );
    case "pipeline":
      return (
        <div className="preview preview-pipeline" role="img" aria-label="Build steps: get token, compile, package, war file">
          {["Get token", "Compile", "Package", ".war file"].map((step, i) => (
            <b key={step} style={{ "--i": i } as CSSProperties}>
              {step}
            </b>
          ))}
        </div>
      );
    case "days":
      return (
        <div className="preview preview-days" role="img" aria-label="Thirty numbered days">
          {Array.from({ length: 30 }, (_, i) => (
            <b key={i} style={{ "--i": i } as CSSProperties}>
              {i + 1}
            </b>
          ))}
        </div>
      );
  }
}
