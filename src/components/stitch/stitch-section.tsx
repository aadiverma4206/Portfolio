"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GRID, buildAtlas } from "./shapes";
import { Doodle } from "@/components/doodle/doodle";
import type { SiteInfo } from "@/content/site";
import { useLenis } from "@/components/providers/smooth-scroll";
import { Annotation } from "@/components/doodle/annotation";

gsap.registerPlugin(ScrollTrigger);

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform vec2 uCenter;
uniform float uSize;
uniform sampler2D uShapes;
uniform float uCount;
uniform float uGrid;
uniform float uProgress;
uniform float uReveal;
uniform float uHeart;
uniform float uReduce;
uniform vec2 uMouse;
uniform float uTime;
uniform vec3 uBg;
uniform vec3 uHole;
uniform vec3 uDark;
uniform vec3 uLight;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

float shapeAt(float idx, vec2 id) {
  vec2 uv = vec2((idx * uGrid + id.x + 0.5) / (uGrid * uCount), (id.y + 0.5) / uGrid);
  return texture2D(uShapes, uv).r;
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float cell = uSize / uGrid;
  vec2 origin = uCenter - uSize * 0.5;
  vec2 g = (frag - origin) / cell;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;

  // aida cloth: tiny holes at every cell corner
  vec3 col = uBg;
  float corner = length(0.5 - abs(f));
  col = mix(col, uHole, (1.0 - smoothstep(0.045, 0.085, corner)) * 0.55);

  if (id.x < 0.0 || id.y < 0.0 || id.x >= uGrid || id.y >= uGrid) {
    gl_FragColor = vec4(col, 1.0);
    return;
  }

  float r = hash(id);
  float r2 = hash(id + 17.0);

  // which two shapes, and how far between them (with a plateau so each shape rests)
  float last = uCount - 2.0; // final slot is the heart easter egg
  float p = clamp(uProgress, 0.0, last);
  float i0 = floor(p);
  float i1 = min(i0 + 1.0, last);
  float t = smoothstep(0.28, 0.72, fract(p));
  if (uReduce > 0.5) t = step(0.5, fract(p));

  float a = shapeAt(i0, id);
  float b = shapeAt(i1, id);
  float local = clamp((t - r * 0.55) / 0.45, 0.0, 1.0);
  float v = local < 0.5 ? a : b;
  float s = abs(local - 0.5) * 2.0;
  if (abs(a - b) < 0.01) s = 1.0;

  // secret heart
  float h = shapeAt(uCount - 1.0, id);
  float hl = clamp((uHeart - r2 * 0.6) / 0.4, 0.0, 1.0);
  if (uHeart > 0.0) {
    float hv = hl > 0.5 ? h : v;
    s = (abs(hv - v) < 0.01) ? s : abs(hl - 0.5) * 2.0;
    v = hv;
  }

  // stitched in as the section arrives
  float rv = clamp((uReveal - r2 * 0.7) / 0.3, 0.0, 1.0);
  s *= rv;

  if (v < 0.2 || s < 0.01) {
    gl_FragColor = vec4(col, 1.0);
    return;
  }

  // the cursor tugs at nearby threads
  float m = 0.0;
  if (uReduce < 0.5) {
    float d = distance(frag, uMouse) / (cell * 5.0);
    m = exp(-d * d);
  }
  float ang = (r - 0.5) * 0.22 + m * sin(uTime * 7.0 + r * 6.283) * 0.55;
  float sc = s * (1.0 + m * 0.3);
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 q = rot * (f + (vec2(r, r2) - 0.5) * 0.06) / max(sc, 0.001);

  float arm = 0.4;
  float w = 0.1;
  float aa = 1.2 / (cell * max(sc, 0.001));
  float len = 1.0 - smoothstep(arm - aa, arm + aa, max(abs(q.x), abs(q.y)));
  float d1 = abs(q.x - q.y) * 0.7071;
  float d2 = abs(q.x + q.y) * 0.7071;
  float under = (1.0 - smoothstep(w - aa, w + aa, d2)) * len;
  float over = (1.0 - smoothstep(w - aa, w + aa, d1)) * len;

  vec3 thread = v > 0.75 ? uDark : uLight;
  float sheen = 0.92 + 0.08 * sin((q.x + q.y) * 60.0);
  col = mix(col, thread * 0.82, under);
  col = mix(col, thread * sheen, over);
  gl_FragColor = vec4(col, 1.0);
}
`;

function hex(c: string): [number, number, number] {
  const n = parseInt(c.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function StitchSection({ story }: { story: SiteInfo["stitchStory"] }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);
  const [fallback, setFallback] = useState(false);
  const lenisRef = useLenis();

  useEffect(() => {
    const names = [...story.map((s) => s.shape), "heart"];
    const el = canvas.current!;
    const gl = el.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) {
      setFallback(true);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(s));
        gl.deleteShader(s);
        return null;
      }
      return s;
    };
    const vert = compile(gl.VERTEX_SHADER, VERT);
    const frag = compile(gl.FRAGMENT_SHADER, FRAG);
    const prog = vert && frag ? gl.createProgram() : null;
    if (!vert || !frag || !prog) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      setFallback(true);
      return;
    }
    gl.attachShader(prog, vert);
    gl.attachShader(prog, frag);
    gl.linkProgram(prog);
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(prog));
      gl.deleteProgram(prog);
      setFallback(true);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const atlas = buildAtlas(names);
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, GRID * names.length, GRID, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, atlas);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const U = (n: string) => gl.getUniformLocation(prog, n);
    const u = {
      res: U("uRes"),
      center: U("uCenter"),
      size: U("uSize"),
      count: U("uCount"),
      grid: U("uGrid"),
      progress: U("uProgress"),
      reveal: U("uReveal"),
      heart: U("uHeart"),
      reduce: U("uReduce"),
      mouse: U("uMouse"),
      time: U("uTime"),
    };
    gl.uniform1i(U("uShapes"), 0);
    gl.uniform1f(u.count, names.length);
    gl.uniform1f(u.grid, GRID);
    gl.uniform1f(u.reduce, reduce ? 1 : 0);
    gl.uniform3fv(U("uBg"), hex("#EFECE4"));
    gl.uniform3fv(U("uHole"), hex("#CFC9BC"));
    gl.uniform3fv(U("uDark"), hex("#2B3BE6"));
    gl.uniform3fv(U("uLight"), hex("#A9B4F6"));

    const state = { target: 0, current: 0, reveal: 0, heart: 0, mx: -9999, my: -9999, visible: false, dpr: 1 };

    const layout = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.dpr = dpr;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(u.res, el.width, el.height);
      const size = Math.min(w, h) * 0.88;
      const cx = w * 0.5;
      const cy = h * 0.5;
      // snap so the cloth grid lines up with device pixels
      const cell = Math.max(1, Math.round(((size * dpr) / GRID) * 4) / 4);
      gl.uniform1f(u.size, cell * GRID);
      gl.uniform2f(u.center, Math.round(cx * dpr), Math.round(cy * dpr));
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(el);

    const st = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        state.target = self.progress * (story.length - 1);
        setActive(Math.round(state.target));
      },
    });
    const revealTween = gsap.to(state, {
      reveal: 1,
      ease: "none",
      scrollTrigger: { trigger: section.current, start: "top 85%", end: "top top", scrub: true },
    });

    const io = new IntersectionObserver(([e]) => (state.visible = e.isIntersecting));
    io.observe(el);

    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      state.mx = (e.clientX - b.left) * state.dpr;
      state.my = (e.clientY - b.top) * state.dpr;
    };
    const onLeave = () => {
      state.mx = state.my = -9999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let heartTween: gsap.core.Timeline | null = null;
    const onChai = () => {
      heartTween?.kill();
      heartTween = gsap.timeline().to(state, { heart: 1, duration: 1.1, ease: "power2.out" }).to(state, { heart: 0, duration: 1.1, ease: "power2.inOut" }, "+=2.4");
    };
    window.addEventListener("easter:chai", onChai);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };
    el.addEventListener("webglcontextlost", onContextLost);

    const start = performance.now();
    const tick = () => {
      if (!state.visible || !el.width || !el.height || gl.isContextLost()) return;
      state.current += (state.target - state.current) * (reduce ? 1 : 0.12);
      gl.uniform1f(u.progress, state.current);
      gl.uniform1f(u.reveal, reduce ? 1 : state.reveal);
      gl.uniform1f(u.heart, state.heart);
      gl.uniform2f(u.mouse, state.mx, state.my);
      gl.uniform1f(u.time, (performance.now() - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      st.kill();
      revealTween.scrollTrigger?.kill();
      revealTween.kill();
      heartTween?.kill();
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("webglcontextlost", onContextLost);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("easter:chai", onChai);
      // Free resources but keep the context alive: Strict Mode re-runs this effect
      // on the same canvas, and a lost context cannot be revived.
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, [story]);

  const s = story[active] ?? story[0];

  /** Jump to one step of the story: each step owns an equal slice of the pinned scroll. */
  const goTo = (i: number) => {
    const el = section.current;
    if (!el || story.length <= 1) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + (i / (story.length - 1)) * (el.offsetHeight - window.innerHeight);
    if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section ref={section} aria-label="A little about me, in cross-stitch" style={{ height: `${story.length * 100}vh` }} className="relative px-5 md:px-8">
      <div className="sticky top-0 h-dvh">
        <div className="mx-auto flex h-full max-w-[1240px] flex-col items-center justify-center gap-5 pb-24 pt-20 sm:gap-8 lg:grid lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:pb-0 lg:pt-0">
          {/* Story */}
          <div className="order-2 w-full lg:order-1">
            <p className="font-mono text-xs tracking-[0.2em] text-ink-3">
              {String(active + 1).padStart(2, "0")} / {String(story.length).padStart(2, "0")} · A LITTLE ABOUT ME
            </p>
            <div key={active} className="swap-enter">
              <h2 className="mt-2.5 text-[clamp(32px,5.3vw,84px)] font-medium leading-[0.94] tracking-[-0.045em] sm:mt-3 sm:text-[clamp(40px,5.3vw,84px)]">{s.title}</h2>
              <p className="font-hand mt-2 max-w-[26ch] text-[22px] leading-[1.05] text-cobalt sm:text-[24px] md:mt-3 md:text-[30px]">{s.note}</p>
            </div>

            {/* Pattern key: every step of the story, stitched off as you go */}
            <ol className="mt-8 hidden max-w-[360px] border-t border-dashed border-ink/15 md:block lg:mt-12" aria-label="Story steps">
              {story.map((step, i) => {
                const state = i < active ? "done" : i === active ? "now" : "next";
                return (
                  <li key={step.title} className="border-b border-dashed border-ink/15">
                    <button
                      onClick={() => goTo(i)}
                      className="press group flex w-full items-center gap-3 py-2.5 text-left"
                      aria-current={state === "now" ? "step" : undefined}
                    >
                      <StitchMark state={state} />
                      <span
                        className={`text-[15px] transition-colors duration-200 ${
                          state === "now" ? "font-medium text-ink" : state === "done" ? "text-ink-2" : "text-ink-3 group-hover:text-ink-2"
                        }`}
                      >
                        {step.title}
                      </span>
                      <span className="ml-auto font-mono text-[11px] tracking-[0.15em] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Stitch card: same size and place as the hero's avatar card */}
          <div className="relative order-1 w-[min(78vw,38dvh)] sm:w-[min(84vw,44dvh)] lg:order-2 lg:w-full lg:max-w-[440px] lg:justify-self-end">
            <Annotation arrow="down-right" className="absolute -left-40 -top-12 hidden xl:flex" arrowClassName="h-14 w-14 mt-5">
              tug the threads
              <br />
              with your cursor
            </Annotation>
            <div className="relative aspect-[440/460] overflow-hidden rounded-[var(--radius-card)] bg-paper-2">
              <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
              {fallback && (
                <div className="absolute inset-0 grid place-items-center">
                  <Doodle name={s.shape === "face" ? "spark" : s.shape} className="h-1/2 w-1/2 text-cobalt" />
                </div>
              )}
              <span className="font-hand pointer-events-none absolute bottom-3 right-5 text-[18px] text-ink-3">
                stitched by hand, {String(active + 1).padStart(2, "0")}/{String(story.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StitchMark({ state }: { state: "done" | "now" | "next" }) {
  const color = state === "next" ? "var(--ink-3)" : "var(--cobalt)";
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" aria-hidden>
      {state === "next" ? (
        <rect x="3.5" y="3.5" width="13" height="13" rx="2" fill="none" stroke={color} strokeOpacity={0.5} strokeDasharray="2 2" />
      ) : (
        <g stroke={color} strokeWidth={state === "now" ? 3 : 2.4} strokeLinecap="round">
          <path d="M4 4 L16 16" opacity={0.7} />
          <path d="M16 4 L4 16" />
        </g>
      )}
    </svg>
  );
}
