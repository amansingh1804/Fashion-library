import { useEffect, useRef } from "react";

// y: height at left edge (-1 bottom, 1 top), rise: climb toward the right,
// width: half-width of the cloth, phase: offsets the motion, depth: lower is nearer
const RIBBONS = [
  { y: 0.1, rise: 0.8, width: 0.84, phase: 0.0, depth: 0.1 },
  { y: -1.22, rise: 0.8, width: 0.48, phase: 0.0, depth: -0.1 },
];

const VERT = `
precision highp float;
attribute vec2 a_uv;
uniform float u_time, u_aspect, u_depth, u_cover; // u_cover < 0: ribbon
uniform vec4 u_r; // y, rise, width, phase
varying vec3 v_n, v_t;
varying vec2 v_uv;

vec3 cloth(float u, float v) {
  float t = u_time, p = u_r.w;
  if (u_cover >= 0.0) {
    // one large sheet pulled in from the right until it fills the screen
    float edge = mix(1.45, -1.6, u_cover);
    float x = edge + u * 3.1 + (1.0 - u) * (0.2 * sin(v * 3.0 + t * 1.2) - 0.12 * v);
    float warp = 2.0 * sin(v * 2.0 + u * 4.0 - t * 0.4);
    float z = 0.085 * sin(u * 17.0 + v * 4.0 + warp - t * 0.9)
            + 0.035 * sin(u * 31.0 - v * 7.0 + warp * 1.7 - t * 1.3)
            + 0.012 * sin(v * 23.0 + u * 41.0);
    float y = v * 1.15 + 0.035 * sin(u * 9.0 - t);
    return vec3(x * u_aspect, y, z);
  }
  float x = mix(-1.25, 1.25, u);
  float y = u_r.x + u_r.y * u
          + 0.16 * sin(u * 6.0 - t * 0.9 + p)
          + 0.07 * sin(u * 11.0 - t * 1.4 + p * 2.0);
  float twist = 0.7 * sin(u * 4.0 - t * 0.7 + p); // sways without flipping over
  float w = u_r.z * (0.65 + 0.35 * sin(u * 5.0 - t * 0.6 + p));
  y += v * w * cos(twist);
  float z = v * w * sin(twist);
  // fine folds running along the cloth
  float fold = sin(v * 7.0 + u * 8.0 - t * 1.6 + p);
  z += 0.035 * fold * (0.6 + 0.4 * sin(u * 7.0 + p))
     + 0.008 * sin(v * 17.0 + u * 15.0 + 2.0 * sin(u * 6.0 - t) + p)
     + 0.002 * sin(v * 37.0 - u * 29.0);
  y += 0.018 * sin(v * 5.0 + u * 13.0 - t * 2.0);
  return vec3(x * u_aspect, y, z);
}

void main() {
  float u = a_uv.x, v = a_uv.y, e = 0.003;
  vec3 pos = cloth(u, v);
  vec3 du = cloth(u + e, v) - pos;
  vec3 dv = cloth(u, v + e) - pos;
  v_n = normalize(cross(du, dv));
  v_t = normalize(du);
  v_uv = a_uv;
  gl_Position = vec4(pos.x / u_aspect, pos.y, u_depth - pos.z * 0.5, 1.0);
}`;

const FRAG = `
precision highp float;
uniform vec3 u_dark, u_mid, u_shine;
uniform float u_cover;
varying vec3 v_n, v_t;
varying vec2 v_uv;

void main() {
  vec3 n = normalize(v_n);
  float back = step(n.z, 0.0);
  n *= n.z < 0.0 ? -1.0 : 1.0;
  vec3 L = normalize(vec3(-0.35, 0.65, 0.65));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float diff = max(dot(n, L), 0.0);
  float nh = max(dot(n, H), 0.0);
  float th = dot(normalize(v_t), H);
  // satin: a broad glow plus a streak that follows the weave
  float sheen = pow(nh, 6.0) * 0.35 + pow(nh, 28.0) * (1.0 - th * th) * 0.8;
  // woven threads in both directions, plus a little random slub
  vec2 px = gl_FragCoord.xy;
  float weave = sin(px.x * 1.7) * sin(px.y * 1.7);
  float slub = fract(sin(dot(floor(px / 2.0), vec2(12.9898, 78.233))) * 43758.5453);
  float grain = 0.93 + 0.08 * weave + 0.1 * (slub - 0.5);

  vec3 col = mix(u_dark, u_mid, diff * grain);
  col += u_shine * sheen * grain * (1.0 - back * 0.55);
  col += u_shine * pow(abs(v_uv.y), 10.0) * 0.18; // lit hem
  col *= mix(0.45, 1.0, max(smoothstep(0.0, 0.45, v_uv.x), step(0.0, u_cover))); // fade into shadow
  gl_FragColor = vec4(col, 1.0);
}`;

const rgb = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

function createCloth(
  canvas: HTMLCanvasElement,
  { dark, mid, shine }: { dark: string; mid: string; shine: string },
) {
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true });
  if (!gl) return null;

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(s));
    }
    return s;
  };
  const vs = shader(gl.VERTEX_SHADER, VERT);
  const fs = shader(gl.FRAGMENT_SHADER, FRAG);
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  // cloth mesh: COLS along the length, ROWS across
  const COLS = 240;
  const ROWS = 120;
  const verts: number[] = [];
  const idx: number[] = [];
  for (let j = 0; j <= ROWS; j++) {
    for (let i = 0; i <= COLS; i++) {
      verts.push(i / COLS, (j / ROWS) * 2 - 1);
    }
  }
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const a = j * (COLS + 1) + i;
      const b = a + COLS + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  const ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);

  const loc = gl.getAttribLocation(prog, "a_uv");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const U = (name: string) => gl.getUniformLocation(prog, name);
  const uTime = U("u_time");
  const uAspect = U("u_aspect");
  const uDepth = U("u_depth");
  const uR = U("u_r");
  const uCover = U("u_cover");
  gl.uniform3fv(U("u_dark"), rgb(dark));
  gl.uniform3fv(U("u_mid"), rgb(mid));
  gl.uniform3fv(U("u_shine"), rgb(shine));
  gl.enable(gl.DEPTH_TEST);

  return {
    draw(time: number, cover?: number) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uAspect, w / h);
      gl.uniform1f(uCover, cover ?? -1);
      const list = cover == null ? RIBBONS : [{ y: 0, rise: 0, width: 0, phase: 0, depth: 0 }];
      if (cover === 0) return;
      for (const r of list) {
        gl.uniform4f(uR, r.y, r.rise, r.width, r.phase);
        gl.uniform1f(uDepth, r.depth);
        gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
      }
    },
    destroy() {
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}

export interface SilkBackgroundProps {
  speed?: number;
  dark?: string;
  mid?: string;
  shine?: string;
  className?: string;
}

/**
 * Flowing WebGL satin fabric ribbons only (no full-screen sweep overlay).
 * Placed behind the suitcase in the loading screen.
 */
export default function SilkBackground({
  speed = 1,
  dark = "#2a0509",
  mid = "#8e1f2a",
  shine = "#e8877a",
  className = "",
}: SilkBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const cloth = createCloth(el, { dark, mid, shine });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last: number | undefined;
    let elapsed = 0;

    const loop = (now: number) => {
      elapsed += Math.min((now - (last ?? now)) / 1000, 0.05);
      last = now;
      const time = 2 + (still ? 0 : elapsed * speed);
      cloth?.draw(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      cloth?.destroy();
    };
  }, [speed, dark, mid, shine]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
