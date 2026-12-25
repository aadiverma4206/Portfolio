import { useId, type CSSProperties, type ReactNode } from "react";

/*
 * The avatar is drawn on a 400×420 board. Coordinates below are hand-placed;
 * the hair is generated from seeded blobs so it stays lumpy but identical on
 * server and client.
 */

export type AvatarConfig = {
  head: HeadId;
  body: BodyId;
  item: ItemId;
  glasses: GlassesId;
  tint: number;
};

export const TINTS = ["#F6F4EF", "#DCE3FF", "#F7E2A6", "#FFD3C4", "#D9F0D3"];

const INK = "#111111";
const PAPER = "#F6F4EF";

/* ─── tiny utilities ─────────────────────────────────────── */
function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Closed Catmull-Rom spline through points → cubic Bézier path. */
function smooth(points: [number, number][], tension = 1) {
  const n = points.length;
  const f = (v: number) => Math.round(v * 10) / 10;
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const c1x = p1[0] + ((p2[0] - p0[0]) / 6) * tension;
    const c1y = p1[1] + ((p2[1] - p0[1]) / 6) * tension;
    const c2x = p2[0] - ((p3[0] - p1[0]) / 6) * tension;
    const c2y = p2[1] - ((p3[1] - p1[1]) / 6) * tension;
    d += ` C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + " Z";
}

/** A lumpy blob: alternating radii give the curly / cloud edge. */
export function blob(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  { n = 16, amp = 0.1, seed = 1, rot = 0, skew = 0 } = {},
) {
  const rand = mulberry32(seed);
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2 + rot;
    const lump = i % 2 ? 1 : -0.35;
    const r = 1 + amp * lump * (0.6 + rand() * 0.8);
    const x = cx + Math.cos(t) * rx * r + skew * Math.sin(t) * ry * 0.2;
    const y = cy + Math.sin(t) * ry * r;
    pts.push([x, y]);
  }
  return smooth(pts);
}

/**
 * A cloud: points around an ellipse joined by outward-bulging curves,
 * which gives round scalloped lumps (curly hair, clouds, bushes).
 */
export function cloud(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  { n = 12, bulge = 0.28, jitter = 0.08, seed = 1, rot = 0 } = {},
) {
  const rand = mulberry32(seed);
  const f = (v: number) => Math.round(v * 10) / 10;
  const pts: { x: number; y: number; t: number }[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2 + rot + (rand() - 0.5) * (Math.PI / n) * 0.6;
    const r = 1 + (rand() - 0.5) * jitter * 2;
    pts.push({ x: cx + Math.cos(t) * rx * r, y: cy + Math.sin(t) * ry * r, t });
  }
  let d = `M${f(pts[0].x)} ${f(pts[0].y)}`;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const mt = Math.atan2(((a.y + b.y) / 2 - cy) / ry, ((a.x + b.x) / 2 - cx) / rx);
    const chord = Math.hypot(b.x - a.x, b.y - a.y);
    const k = chord * (bulge + rand() * 0.18);
    const mx = (a.x + b.x) / 2 + Math.cos(mt) * k * 1.4;
    const my = (a.y + b.y) / 2 + Math.sin(mt) * k * 1.4;
    // two cubic handles pushed outward → a round lump
    d += ` C${f(a.x + (mx - a.x) * 0.9)} ${f(a.y + (my - a.y) * 0.9)} ${f(b.x + (mx - b.x) * 0.9)} ${f(b.y + (my - b.y) * 0.9)} ${f(b.x)} ${f(b.y)}`;
  }
  return d + " Z";
}

/* ─── a stroked + filled shape that can ink itself in ────── */
type DrawProps = { delay?: number; draw?: boolean };

export function Ink({
  d,
  fill,
  stroke = INK,
  width = 6,
  delay = 0,
  draw,
}: { d: string; fill?: string; stroke?: string | null; width?: number } & DrawProps) {
  const s = { "--delay": `${delay}ms`, "--dur": "800ms" } as CSSProperties;
  const fs = { "--delay": `${delay + 380}ms` } as CSSProperties;
  return (
    <>
      {fill && <path d={d} fill={fill} className={draw ? "draw-fill" : undefined} style={draw ? fs : undefined} />}
      {stroke && (
        <path
          d={d}
          fill="none"
          stroke={stroke}
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          className={draw ? "draw" : undefined}
          style={draw ? s : undefined}
        />
      )}
    </>
  );
}

/* ─── FACE + NECK (constant) ─────────────────────────────── */
export const FACE =
  "M158 150 C156 112 184 92 214 94 C248 96 268 124 266 168 C264 214 246 262 206 268 C184 271 168 258 163 238 C159 224 160 210 157 200 C151 195 150 187 156 182 C159 172 158 162 158 150 Z";

export function Face({ draw, delay = 0 }: DrawProps) {
  return (
    <g>
      <Ink d="M187 250 L184 306 L231 306 L228 248 Z" fill={PAPER} stroke={null} draw={draw} delay={delay} />
      <Ink d="M187 252 L185 302" draw={draw} delay={delay + 120} />
      <Ink d="M228 250 L230 300" draw={draw} delay={delay + 160} />
      <Ink d={FACE} fill={PAPER} draw={draw} delay={delay} />
      {/* ear */}
      <Ink d="M263 168 C279 164 282 194 262 198" fill={PAPER} draw={draw} delay={delay + 240} />
      {/* eyes + smile */}
      <ellipse cx="183" cy="166" rx="5.5" ry="7" fill={INK} className={draw ? "draw-fill" : undefined} style={{ "--delay": `${delay + 700}ms` } as CSSProperties} />
      <ellipse cx="215" cy="162" rx="5.5" ry="7" fill={INK} className={draw ? "draw-fill" : undefined} style={{ "--delay": `${delay + 760}ms` } as CSSProperties} />
      <Ink d="M178 224 C185 230 193 230 199 223" width={5} draw={draw} delay={delay + 820} />
    </g>
  );
}

/* ─── HEAD (hair) ────────────────────────────────────────── */
type Hair = { back: string; fringe: string; extra?: string };

export const HAIR = {
  quiff: {
    back: "M152 170 C144 136 146 104 160 84 C168 62 186 46 210 42 C222 30 246 28 262 38 C280 42 294 58 290 76 C300 92 294 118 284 140 C280 150 276 158 272 164 C270 146 264 132 254 124 C228 118 198 116 178 124 C168 134 162 150 158 172 Z",
    extra: "M176 62 C182 40 200 28 214 30 C206 36 200 44 198 52 C210 34 232 22 250 26 C240 30 232 38 228 46 C244 34 266 34 278 44 C266 44 256 50 250 58 Z",
    fringe: "M120 0 H310 V150 C298 134 284 122 262 118 C236 112 204 112 180 120 C168 128 162 146 158 172 L120 172 Z",
  },
  curly: {
    back: cloud(200, 148, 112, 92, { n: 12, bulge: 0.3, seed: 21, rot: 0.3 }),
    fringe: "M120 0 H300 V140 C288 128 276 118 262 122 C250 110 236 112 228 124 C214 112 198 116 192 130 C180 120 166 128 160 146 C150 150 140 152 120 152 Z",
  },
  short: {
    back: cloud(212, 122, 64, 44, { n: 10, bulge: 0.24, seed: 5 }),
    fringe: "M130 0 H300 V128 C282 118 262 110 244 120 C226 108 204 112 194 124 C182 116 166 124 158 140 L130 140 Z",
  },
  bun: {
    back: blob(212, 124, 68, 44, { n: 12, amp: 0.04, seed: 2 }),
    extra: cloud(222, 64, 26, 22, { n: 7, bulge: 0.22, seed: 3 }),
    fringe: "M130 0 H300 V124 C270 108 230 104 200 112 C180 118 164 128 156 146 L130 146 Z",
  },
  swoop: {
    back: blob(214, 134, 82, 66, { n: 14, amp: 0.05, seed: 7 }),
    fringe: "M130 0 H300 V118 C270 112 240 116 214 132 C196 142 176 150 156 170 L130 170 Z",
  },
  long: {
    back: blob(210, 204, 104, 150, { n: 16, amp: 0.06, seed: 12 }),
    fringe: "M130 0 H300 V132 C276 116 246 106 214 110 C190 114 170 126 158 148 L130 148 Z",
  },
  buzz: {
    back: blob(212, 128, 60, 44, { n: 12, amp: 0.02, seed: 3 }),
    fringe: "M130 0 H300 V112 C270 104 232 102 200 108 C182 112 168 118 160 128 L130 128 Z",
  },
} satisfies Record<string, Hair>;

export type HeadId = keyof typeof HAIR;
export const HEADS = Object.keys(HAIR) as HeadId[];

export function HairBack({ id, draw, delay = 0 }: { id: HeadId } & DrawProps) {
  const h: Hair = HAIR[id];
  return (
    <g>
      {h.extra && <Ink d={h.extra} fill={INK} stroke={INK} width={4} draw={draw} delay={delay} />}
      <Ink d={h.back} fill={INK} stroke={INK} width={4} draw={draw} delay={delay} />
    </g>
  );
}

export function HairFront({ id, draw, delay = 0 }: { id: HeadId } & DrawProps) {
  const h: Hair = HAIR[id];
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clip = `fringe-${id}-${uid}`;
  return (
    <g>
      <clipPath id={clip}>
        <path d={h.fringe} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <Ink d={h.back} fill={INK} stroke={INK} width={4} draw={draw} delay={delay} />
      </g>
    </g>
  );
}

/* ─── BODY ───────────────────────────────────────────────── */
export const TORSO =
  "M26 470 C34 380 80 322 152 306 L186 298 L230 298 L264 306 C334 322 382 380 390 470 Z";

function StripesBody({ tint, p }: { tint: string; p: DrawProps }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipId = `torso-clip-${uid}`;
  return (
    <>
      <Ink d={TORSO} fill={tint} stroke={null} {...p} />
      <clipPath id={clipId}>
        <path d={TORSO} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <Ink
          d="M0 336 H400 M0 360 H400 M0 384 H400 M0 408 H400"
          stroke="#2B3BE6"
          width={7}
          {...p}
          delay={(p.delay ?? 0) + 200}
        />
      </g>
      <Ink d={TORSO} {...p} />
      <Ink d="M184 300 C190 322 226 322 232 300" {...p} delay={(p.delay ?? 0) + 260} />
    </>
  );
}

const BODY: Record<string, (tint: string, p: DrawProps) => ReactNode> = {
  blazer: (tint, p) => (
    <>
      <Ink d={TORSO} fill="#33384A" {...p} />
      <Ink d="M186 296 L208 384 L230 296 Z" fill={tint} {...p} delay={(p.delay ?? 0) + 160} />
      <Ink d="M188 298 C196 310 220 310 228 298" {...p} width={5} delay={(p.delay ?? 0) + 220} />
      <Ink d="M186 300 L166 334 L192 354 L208 386 M230 300 L250 334 L224 354 L208 386" stroke={PAPER} width={4} {...p} delay={(p.delay ?? 0) + 280} />
      <Ink d="M104 372 C98 396 96 430 96 470 M316 372 C322 396 324 430 324 470" stroke={PAPER} width={4} {...p} delay={(p.delay ?? 0) + 340} />
      <circle cx="208" cy="330" r="4" fill={INK} />
    </>
  ),
  shirt: (tint, p) => (
    <>
      <Ink d={TORSO} fill={tint} {...p} />
      <Ink d="M186 294 L171 332 L207 316 Z" fill={tint} {...p} delay={(p.delay ?? 0) + 200} />
      <Ink d="M231 292 L245 330 L209 316 Z" fill={tint} {...p} delay={(p.delay ?? 0) + 240} />
      <Ink d="M208 318 V470" {...p} delay={(p.delay ?? 0) + 300} />
      <Ink d="M104 372 C98 396 96 430 96 470 M316 372 C322 396 324 430 324 470" {...p} delay={(p.delay ?? 0) + 340} />
    </>
  ),
  tee: (tint, p) => (
    <>
      <Ink d={TORSO} fill={tint} {...p} />
      <Ink d="M184 300 C190 322 226 322 232 300" {...p} delay={(p.delay ?? 0) + 200} />
      <Ink d="M250 352 H278 V380 H250 Z" {...p} width={5} delay={(p.delay ?? 0) + 280} />
      <Ink d="M104 372 C98 396 96 430 96 470 M316 372 C322 396 324 430 324 470" {...p} delay={(p.delay ?? 0) + 320} />
    </>
  ),
  hoodie: (tint, p) => (
    <>
      <Ink d={TORSO} fill={tint} {...p} />
      <Ink d="M150 308 C160 342 256 342 268 308 C250 296 170 296 150 308 Z" fill={tint} {...p} delay={(p.delay ?? 0) + 160} />
      <Ink d="M196 336 V372 M222 336 V376" {...p} width={5} delay={(p.delay ?? 0) + 260} />
      <Ink d="M146 470 C150 394 268 394 272 470" {...p} delay={(p.delay ?? 0) + 320} />
    </>
  ),
  stripes: (tint, p) => <StripesBody tint={tint} p={p} />,
};

export type BodyId = keyof typeof BODY;
export const BODIES = Object.keys(BODY) as BodyId[];

export function Body({ id, tint, draw, delay }: { id: BodyId; tint: string } & DrawProps) {
  return <g>{BODY[id](tint, { draw, delay })}</g>;
}

/* ─── GLASSES ────────────────────────────────────────────── */
const GLASSES: Record<string, (p: DrawProps) => ReactNode> = {
  none: () => null,
  round: (p) => (
    <>
      <Ink d="M197 166 A15 15 0 1 1 167 166 A15 15 0 1 1 197 166 Z" width={5} {...p} />
      <Ink d="M231 162 A15 15 0 1 1 201 162 A15 15 0 1 1 231 162 Z" width={5} {...p} delay={(p.delay ?? 0) + 120} />
      <Ink d="M197 164 Q199 160 201 162 M231 160 L262 156" width={5} {...p} delay={(p.delay ?? 0) + 240} />
    </>
  ),
  square: (p) => (
    <>
      <Ink d="M164 154 H200 V180 H164 Z" width={5} {...p} />
      <Ink d="M204 150 H238 V176 H204 Z" width={5} {...p} delay={(p.delay ?? 0) + 120} />
      <Ink d="M200 160 L204 158 M238 156 L262 154" width={5} {...p} delay={(p.delay ?? 0) + 240} />
    </>
  ),
  sunnies: (p) => (
    <>
      <Ink d="M162 156 C162 150 200 148 202 156 C204 176 192 184 180 184 C168 184 162 172 162 156 Z" fill={INK} width={5} {...p} />
      <Ink d="M206 152 C206 146 244 144 244 152 C246 172 234 180 222 180 C210 180 206 168 206 152 Z" fill={INK} width={5} {...p} delay={(p.delay ?? 0) + 120} />
      <Ink d="M202 156 L206 154 M244 152 L264 150" width={5} {...p} delay={(p.delay ?? 0) + 240} />
      <Ink d="M170 160 L178 170 M214 156 L222 166" stroke={PAPER} width={3} {...p} delay={(p.delay ?? 0) + 400} />
    </>
  ),
  tiny: (p) => (
    <>
      <Ink d="M193 166 A10 10 0 1 1 173 166 A10 10 0 1 1 193 166 Z" width={4} {...p} />
      <Ink d="M225 162 A10 10 0 1 1 205 162 A10 10 0 1 1 225 162 Z" width={4} {...p} delay={(p.delay ?? 0) + 120} />
      <Ink d="M193 164 Q199 158 205 162 M225 160 L262 156" width={4} {...p} delay={(p.delay ?? 0) + 240} />
    </>
  ),
};

export type GlassesId = keyof typeof GLASSES;
export const GLASSES_IDS = Object.keys(GLASSES) as GlassesId[];

export function Glasses({ id, draw, delay }: { id: GlassesId } & DrawProps) {
  return <g>{GLASSES[id]({ draw, delay })}</g>;
}

/* ─── ITEMS ──────────────────────────────────────────────── */
const ITEMS: Record<string, (p: DrawProps) => ReactNode> = {
  none: () => null,
  headphones: (p) => (
    <>
      <Ink d="M148 176 C136 70 292 50 278 178" width={12} {...p} />
      <Ink d="M148 176 C136 70 292 50 278 178" stroke={PAPER} width={3} {...p} delay={(p.delay ?? 0) + 120} />
      <Ink d="M266 160 H290 Q296 160 296 166 V196 Q296 202 290 202 H266 Z" fill={INK} width={5} {...p} delay={(p.delay ?? 0) + 200} />
    </>
  ),
  flower: (p) => (
    <>
      <Ink d="M300 128 C292 150 296 170 286 190" width={5} {...p} />
      <Ink d={cloud(296, 104, 26, 26, { n: 6, bulge: 0.5, jitter: 0.04, seed: 8 })} fill="#FFFFFF" width={5} {...p} delay={(p.delay ?? 0) + 120} />
      <Ink d="M305 104 A9 9 0 1 1 287 104 A9 9 0 1 1 305 104 Z" fill="#F2C94C" width={4} {...p} delay={(p.delay ?? 0) + 260} />
    </>
  ),
  pencil: (p) => (
    <>
      <Ink d="M246 118 L320 92 L326 108 L252 134 Z" fill="#F2C94C" width={5} {...p} />
      <Ink d="M320 92 L340 96 L326 108" fill={PAPER} width={5} {...p} delay={(p.delay ?? 0) + 200} />
    </>
  ),
  chai: (p) => (
    <>
      <Ink d="M58 336 H118 V364 Q118 396 88 396 Q58 396 58 364 Z" fill={PAPER} width={6} {...p} />
      <Ink d="M118 344 C136 342 136 370 116 370" width={6} {...p} delay={(p.delay ?? 0) + 160} />
      <Ink d="M76 324 C70 312 84 306 78 294 M98 324 C92 312 106 306 100 294" width={5} {...p} delay={(p.delay ?? 0) + 280} />
    </>
  ),
  cat: (p) => (
    <>
      <Ink d="M300 318 C292 290 312 262 336 262 C362 262 378 288 370 318 Z" fill={INK} width={5} {...p} />
      <Ink d="M308 274 L304 248 L324 264 M348 264 L366 248 L364 274" fill={INK} width={5} {...p} delay={(p.delay ?? 0) + 160} />
      <circle cx="326" cy="284" r="4" fill={PAPER} />
      <circle cx="348" cy="284" r="4" fill={PAPER} />
      <Ink d="M368 312 C392 304 394 278 382 268" width={6} {...p} delay={(p.delay ?? 0) + 260} />
    </>
  ),
};

export type ItemId = keyof typeof ITEMS;
export const ITEM_IDS = Object.keys(ITEMS) as ItemId[];

export function Item({ id, draw, delay }: { id: ItemId } & DrawProps) {
  return <g>{ITEMS[id]({ draw, delay })}</g>;
}
