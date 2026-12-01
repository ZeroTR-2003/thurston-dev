"use client";

import Image from "next/image";
import { personalPhotos } from "@/lib/site";
import { useEffect, useRef } from "react";

function mountFallback(hero: HTMLElement) {
  let timer = 0;

  function hide() {
    window.clearTimeout(timer);
    hero.classList.remove("has-trail");
  }

  function move(event: PointerEvent) {
    if (!event.isPrimary) return;
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty("--trail-x", `${event.clientX - rect.left}px`);
    hero.style.setProperty("--trail-y", `${event.clientY - rect.top}px`);
    hero.classList.add("has-trail");
    window.clearTimeout(timer);
    timer = window.setTimeout(hide, 750);
  }

  hero.addEventListener("pointermove", move);
  hero.addEventListener("pointerdown", move);
  hero.addEventListener("pointerleave", hide);
  return () => {
    hide();
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerdown", move);
    hero.removeEventListener("pointerleave", hide);
  };
}

export function ColourTrailHero() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const photo = photoRef.current;
    const hero = heroRef.current;
    if (!canvas || !photo || !hero) return;
    const section = hero;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let revision = 0;
    let stop: (() => void) | undefined;

    function sync() {
      const current = ++revision;
      stop?.();
      stop = undefined;
      if (motion.matches || !canvas || !photo) return;
      const surface = canvas;
      const image = photo;
      Promise.all([import("@/lib/colour-trail"), image.decode()]).then(([module]) => {
        if (current === revision) stop = module.mountTrail(surface, image);
      }).catch(() => {
        if (current === revision) stop = mountFallback(section);
      });
    }
    sync();
    motion.addEventListener("change", sync);
    return () => {
      revision++;
      motion.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return (
    <section ref={heroRef} id="top" className="hero enter" aria-label="Colour trail photograph">
      <Image ref={photoRef} src={personalPhotos.hero} unoptimized fill preload
        alt="Thurston Somseb standing beside a white door." />
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="hero-trail-fallback" aria-hidden="true" />
    </section>
  );
}
