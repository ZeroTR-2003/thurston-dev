import {
  LinearFilter, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Texture,
  Vector2, WebGLRenderer, WebGLRenderTarget,
} from "three";
import { photoShader, trailShader } from "./colour-trail-shaders";

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

export function mountTrail(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false });
  const scene = new Scene();
  const camera = new OrthographicCamera();
  const photo = new Texture(image);
  photo.generateMipmaps = false;
  photo.minFilter = LinearFilter;
  photo.needsUpdate = true;
  let read = new WebGLRenderTarget(1, 1, { depthBuffer: false });
  let write = read.clone();
  const pointer = new Vector2();
  const brush = new Vector2();
  const ink = {
    trail: { value: read.texture }, from: { value: new Vector2() }, to: { value: brush },
    aspect: { value: 1 }, size: { value: 0.15 }, strength: { value: 0 }, fade: { value: 0.01 },
  };
  const display = {
    photo: { value: photo }, trail: { value: read.texture }, time: { value: 0 },
    aspect: { value: 1 }, scale: { value: new Vector2(1, 1) }, offset: { value: new Vector2() },
  };
  const paint = new ShaderMaterial({ vertexShader, fragmentShader: trailShader, uniforms: ink });
  const show = new ShaderMaterial({ vertexShader, fragmentShader: photoShader, uniforms: display });
  const quad = new Mesh(new PlaneGeometry(2, 2), show);
  quad.frustumCulled = false;
  scene.add(quad);
  let frame = 0;
  let previous = 0;
  let lastMove = 0;
  let placed = false;
  let stamp = false;
  let hintStart = 0;

  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    placed = false;
    stamp = false;
    hintStart = 0;
    canvas.style.opacity = "0";
    for (const target of [read, write]) {
      renderer.setRenderTarget(target);
      renderer.clear();
    }
    renderer.setRenderTarget(null);
  }

  function size() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    read.setSize(Math.ceil(width / 2), Math.ceil(height / 2));
    write.setSize(read.width, read.height);
    const aspect = width / height;
    const photoAspect = image.naturalWidth / image.naturalHeight;
    ink.aspect.value = display.aspect.value = aspect;
    display.scale.value.set(Math.min(1, aspect / photoAspect), Math.min(1, photoAspect / aspect));
    display.offset.value.set(1, 1).sub(display.scale.value).multiplyScalar(0.5);
    clear();
  }

  function draw(now: number) {
    if (hintStart) {
      const progress = Math.min(1, (now - hintStart) / 850);
      pointer.set(0.35 + 0.35 * progress, 0.51 + 0.045 * Math.sin(Math.PI * progress));
      lastMove = now;
      if (progress === 1) hintStart = 0;
    }
    if (now - lastMove > 2250) { clear(); return; }
    const step = Math.min(3, Math.max(0.1, (now - previous) * 0.06));
    previous = now;
    ink.from.value.copy(brush);
    brush.lerp(pointer, 1 - Math.pow(0.75, step));
    ink.strength.value = stamp ? 1 : Math.min(brush.distanceTo(ink.from.value) * 60, 1);
    stamp = false;
    ink.fade.value = 0.0075 * step;
    ink.trail.value = read.texture;
    quad.material = paint;
    renderer.setRenderTarget(write);
    renderer.render(scene, camera);
    [read, write] = [write, read];

    quad.material = show;
    display.trail.value = read.texture;
    display.time.value = now / 1000;
    renderer.setRenderTarget(null);
    renderer.render(scene, camera);
    canvas.style.opacity = "1";
    frame = requestAnimationFrame(draw);
  }

  function move(event: PointerEvent) {
    if (!event.isPrimary) return;
    clearTimeout(hintTimer);
    hintStart = 0;
    const rect = canvas.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width, 1 - (event.clientY - rect.top) / rect.height);
    if (!placed) {
      brush.copy(pointer);
      stamp = true;
      placed = true;
    }
    lastMove = performance.now();
    if (!frame) {
      previous = lastMove - 1000 / 60;
      frame = requestAnimationFrame(draw);
    }
  }
  function leave() { placed = false; }
  const observer = new ResizeObserver(size);
  observer.observe(canvas);
  size();
  const hintTimer = window.setTimeout(() => {
    const rect = canvas.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight) return;
    hintStart = lastMove = previous = performance.now();
    brush.set(0.35, 0.51);
    stamp = true;
    frame = requestAnimationFrame(draw);
  }, 2300);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerdown", move);
  canvas.addEventListener("pointerleave", leave);
  canvas.addEventListener("webglcontextlost", clear);
  return () => {
    clearTimeout(hintTimer);
    cancelAnimationFrame(frame);
    canvas.style.opacity = "0";
    observer.disconnect();
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerdown", move);
    canvas.removeEventListener("pointerleave", leave);
    canvas.removeEventListener("webglcontextlost", clear);
    read.dispose(); write.dispose(); photo.dispose();
    quad.geometry.dispose(); paint.dispose(); show.dispose();
    renderer.dispose();
  };
}
