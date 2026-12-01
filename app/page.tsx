import type { CSSProperties } from "react";
import { ColourTrailHero } from "@/components/colour-trail-hero";
import { Intro } from "@/components/intro";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <div className="opening-name" aria-hidden="true">
        <span className="opening-mask">
          {"Thurston".split("").map((letter, index) => (
            <span key={index} className="opening-letter" data-letter={letter}
              style={{ "--letter-delay": `${index * 45}ms` } as CSSProperties}>{letter}</span>
          ))}
        </span>
      </div>
      <main>
        <ColourTrailHero />
        <Intro />
        <Work />
      </main>
    </>
  );
}
