"use client";

import { useEffect, useRef, useState } from "react";

export function CylinderGallery({ photos, preview }: { photos: string[]; preview: boolean }) {
  const surface = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const pause = useRef(false);
  const nudge = useRef<(direction: number) => void>(() => {});
  useEffect(() => { pause.current = paused; nudge.current(0); }, [paused]);
  useEffect(() => {
    const canvas = surface.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let angle = 0, speed = .01, frame = 0, last = 0, elapsed = 0;
    let visible = false, disposed = false, drag: number | null = null;
    const images = photos.map(src => {
      const image = new Image();
      image.onload = () => { if (!disposed) { setReady(true); wake(); } };
      image.src = src;
      return image;
    });

    function wake() { if (!disposed && visible && !frame) frame = requestAnimationFrame(draw); }
    function draw(now: number) {
      frame = 0;
      if (!canvas || !ctx || !visible) return;
      const dt = last ? Math.min((now - last) / 16.67, 2.5) : 1;
      last = now;
      const spinning = !pause.current && !motion.matches && drag === null;
      if (spinning) { angle += speed * dt; elapsed += dt; speed += (.01 - speed) * .045 * dt; }
      const radius = Math.min(canvas.width * .4, canvas.height * .5);
      const count = Math.max(photos.length, 5);
      const slot = 2 * Math.PI / count, arc = slot * .82, slices = 120;
      const tilt = -.20 - .08 * Math.cos(elapsed / 155);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height * .47);
      ctx.rotate(tilt);
      for (const front of [false, true]) {
        for (let i = 0; i < count; i++) {
          const image = images[i % images.length];
          if (!image.complete || !image.naturalWidth) continue;
          const sw = Math.min(image.width, image.height / 1.33), sh = sw * 1.33;
          for (let s = 0; s < slices; s++) {
            const a = angle + i * slot + s * arc / slices, b = a + arc / slices;
            const depth = Math.cos(a), scale = 1 + depth * .25;
            const left = Math.sin(a) * radius * scale;
            const right = Math.sin(b) * radius * (1 + Math.cos(b) * .25);
            const h = radius * arc * 1.33 * scale;
            const top = depth * radius * .2 - h / 2;
            if (front && right > left) {
              ctx.drawImage(image, (image.width - sw) / 2 + s * sw / slices, (image.height - sh) / 2, sw / slices, sh, left, top, right - left + 1, h);
            } else if (!front && right < left) {
              ctx.fillStyle = "#d8d4ce"; ctx.fillRect(right, top, left - right + 1, h);
            }
          }
        }
      }
      ctx.restore();
      if (spinning) wake();
    }
    nudge.current = direction => { angle += direction * 2 * Math.PI / Math.max(photos.length, 5); wake(); };
    function resize() {
      if (!canvas) return;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      wake();
    }
    function down(e: PointerEvent) { if (!e.isPrimary) return; drag = e.clientX; canvas?.setPointerCapture(e.pointerId); }
    function move(e: PointerEvent) {
      if (drag === null || !e.isPrimary) return;
      const d = (e.clientX - drag) * .008; drag = e.clientX; angle += d; speed = Math.max(-.12, Math.min(.12, d)); wake();
    }
    function up() { drag = null; wake(); }
    function wheel(e: WheelEvent) { angle += (e.deltaX + e.deltaY) * .002; wake(); }
    const ro = new ResizeObserver(resize);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; last = 0; wake(); });
    ro.observe(canvas); io.observe(canvas); resize();
    canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move);
    canvas.addEventListener("lostpointercapture", up); canvas.addEventListener("wheel", wheel, { passive: true });
    motion.addEventListener("change", wake);
    return () => {
      disposed = true; nudge.current = () => {}; cancelAnimationFrame(frame);
      images.forEach(image => { image.onload = null; }); ro.disconnect(); io.disconnect();
      canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("lostpointercapture", up); canvas.removeEventListener("wheel", wheel);
      motion.removeEventListener("change", wake);
    };
  }, [photos]);
  return <section className="cylinder column" aria-label="Photo gallery">
    <h2 className="title">Photo gallery</h2>{preview && <p className="folio-meta">Template photo selection</p>}
    <div className="cylinder-media">
      {!ready && <div className="gallery-fallback">{photos.map(src => <span key={src} style={{ backgroundImage: `url("${src}")` }} />)}</div>}
      <canvas ref={surface} aria-label={`Rotating gallery of ${photos.length} photographs`} role="img" />
    </div>
    <div className="gallery-controls"><button onClick={() => nudge.current(-1)}>Previous photo</button>
      <button className="pause-gallery" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Resume" : "Pause"}</button>
      <button onClick={() => nudge.current(1)}>Next photo</button></div>
  </section>;
}
