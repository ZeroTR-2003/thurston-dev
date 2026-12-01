"use client";

import { useEffect, useRef, type ReactNode } from "react";

const clamp = (x: number) => Math.max(0, Math.min(1, x));

export function ScrollPresentation({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const track = el.querySelector<HTMLElement>(".stack-track");
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".folio-project"));
    const pins = Array.from(el.querySelectorAll<HTMLElement>(".service-pin"));
    const lines = Array.from(el.querySelectorAll<HTMLElement>(".photo-line"));
    const kai = el.querySelector<HTMLElement>(".kai-story");
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const room = matchMedia("(min-width: 700px) and (min-height: 620px), (min-width: 350px) and (min-height: 720px)");
    let frame = 0;

    function update() {
      frame = 0;
      if (!el) return;
      const height = window.innerHeight;
      const animate = motion.matches;
      el.classList.toggle("motion-on", animate);
      if (kai) {
        const p = clamp((height * .95 - kai.getBoundingClientRect().top) / (height * .55));
        kai.style.setProperty("--sweep", String(p));
        if (p > .15) kai.classList.add("in-view");
      }
      for (const line of lines) {
        const p = clamp((height * .9 - line.getBoundingClientRect().top) / (height * .5));
        line.style.setProperty("--open", String(animate ? p : 1));
      }
      pins.forEach((pin, i) => {
        const next = pins[i + 1];
        const p = animate && next ? clamp((height - next.getBoundingClientRect().top) / Math.max(1, height - 80)) : 0;
        pin.style.setProperty("--tilt", String(p * (i % 2 ? -1 : 1)));
        pin.style.setProperty("--pin-progress", String(p));
      });
      if (!track) return;
      const stacked = animate && room.matches;
      track.classList.toggle("is-stacked", stacked);
      if (!stacked) {
        cards.forEach(card => { card.inert = false; card.style.removeProperty("transform"); });
        return;
      }
      const distance = Math.max(1, track.offsetHeight - height);
      const flown = clamp(-track.getBoundingClientRect().top / distance) * (cards.length - 1);
      cards.forEach((card, i) => {
        const depth = Math.max(0, i - flown);
        const exit = i === cards.length - 1 ? 0 : clamp(flown - i);
        const y = depth * 18 - height * 1.15 * exit;
        const scale = (1 - depth * .025) - .06 * exit;
        card.style.transform = `translateY(${y}px) rotate(${-25 * exit}deg) scale(${scale})`;
        card.inert = i !== Math.min(cards.length - 1, Math.floor(flown + .5));
      });
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    room.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      room.removeEventListener("change", schedule);
    };
  }, []);
  return <div ref={root}>{children}</div>;
}
