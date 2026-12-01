export const trailShader = `precision highp float;
varying vec2 vUv;
uniform sampler2D trail;
uniform vec2 from;
uniform vec2 to;
uniform float aspect;
uniform float size;
uniform float strength;
uniform float fade;
void main() {
  float paint = texture2D(trail, vUv).r - fade;
  vec2 point = (vUv - from) * vec2(aspect, 1.0);
  vec2 line = (to - from) * vec2(aspect, 1.0);
  float along = clamp(dot(point, line) / max(dot(line, line), 0.00001), 0.0, 1.0);
  float stroke = 1.0 - smoothstep(0.0, size, length(point - line * along));
  gl_FragColor = vec4(paint + stroke * strength, 0.0, 0.0, 1.0);
}`;

export const photoShader = `precision highp float;
varying vec2 vUv;
uniform sampler2D photo;
uniform sampler2D trail;
uniform vec2 scale;
uniform vec2 offset;
uniform float aspect;
uniform float time;
float random(vec2 point) {
  return fract(sin(dot(point, vec2(12.9898, 78.233))) * 43758.5453);
}
float noise(vec2 point) {
  vec2 cell = floor(point);
  vec2 blend = smoothstep(0.0, 1.0, fract(point));
  float a = random(cell);
  float b = random(cell + vec2(1.0, 0.0));
  float c = random(cell + vec2(0.0, 1.0));
  float d = random(cell + vec2(1.0, 1.0));
  return mix(mix(a, b, blend.x), mix(c, d, blend.x), blend.y);
}
void main() {
  vec3 color = texture2D(photo, vUv * scale + offset).rgb;
  vec3 gray = vec3(dot(color, vec3(0.299, 0.587, 0.114)));
  vec2 point = vUv * vec2(aspect, 1.0) * 6.0;
  vec2 wobble = vec2(noise(point + time * 0.4), noise(point - time * 0.4 + 9.0)) - 0.5;
  float reveal = smoothstep(0.18, 0.64, texture2D(trail, vUv + wobble * 0.06).r);
  // Colour the monochrome portrait inside the brush while keeping its light and shadow.
  vec3 blue = vec3(0.10, 0.64, 1.0);
  vec3 pink = vec3(1.0, 0.24, 0.55);
  float band = 0.5 + 0.5 * sin(vUv.x * 12.0 + vUv.y * 4.0 + wobble.x * 2.5);
  vec3 pigment = mix(blue, pink, band);
  vec3 painted = mix(gray * (0.47 + 0.72 * pigment), pigment, 0.38);
  gl_FragColor = vec4(mix(gray, painted, reveal), 1.0);
}`;
