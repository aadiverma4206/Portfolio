import { DOODLES } from "@/components/doodle/doodle";
import { FACE, HAIR, TORSO } from "@/components/avatar/parts";
import { DEFAULT_AVATAR } from "@/components/avatar/avatar";

export const GRID = 48;
const SS = 4; // supersampling per cell

type Painter = (ctx: CanvasRenderingContext2D) => void;
const DARK = "rgb(255,255,255)";
const LIGHT = "rgb(128,128,128)";

/** The avatar, framed as a bust, in the 100-unit drawing space. */
const face: Painter = (ctx) => {
  ctx.save();
  ctx.translate(4, 2);
  ctx.scale(0.235, 0.235);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  const hair: { back: string; fringe: string; extra?: string } = HAIR[DEFAULT_AVATAR.head];
  ctx.fillStyle = DARK;
  ctx.fill(new Path2D(hair.back));
  if (hair.extra) ctx.fill(new Path2D(hair.extra));
  ctx.fillStyle = LIGHT;
  ctx.fill(new Path2D(TORSO));
  ctx.fill(new Path2D("M187 250 L184 306 L231 306 L228 248 Z"));
  ctx.fill(new Path2D(FACE));
  ctx.strokeStyle = DARK;
  ctx.lineWidth = 18;
  ctx.stroke(new Path2D(TORSO));
  ctx.stroke(new Path2D(FACE));
  ctx.stroke(new Path2D("M208 318 V470"));
  ctx.save();
  ctx.clip(new Path2D(hair.fringe));
  ctx.fillStyle = DARK;
  ctx.fill(new Path2D(hair.back));
  ctx.restore();
  ctx.fillStyle = DARK;
  for (const [x, y] of [
    [183, 166],
    [215, 162],
  ]) {
    ctx.beginPath();
    ctx.ellipse(x, y, 12, 15, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.lineWidth = 14;
  ctx.stroke(new Path2D("M176 222 C185 232 195 232 202 222"));
  ctx.restore();
};

/** Doodles: closed paths get a light fill, every path gets a dark outline. */
const doodle =
  (name: keyof typeof DOODLES, pad = 6): Painter =>
  (ctx) => {
    ctx.save();
    ctx.translate(pad, pad);
    ctx.scale((100 - pad * 2) / 100, (100 - pad * 2) / 100);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    for (const p of DOODLES[name]) {
      const path = new Path2D(p.d);
      if (p.f) {
        ctx.fillStyle = DARK;
        ctx.fill(path);
      } else if (/Z\s*$/.test(p.d)) {
        ctx.fillStyle = LIGHT;
        ctx.fill(path);
      }
    }
    ctx.strokeStyle = DARK;
    ctx.lineWidth = 5.2;
    for (const p of DOODLES[name]) ctx.stroke(new Path2D(p.d));
    ctx.restore();
  };

const heart: Painter = (ctx) => {
  const p = new Path2D("M50 84 C 18 62 10 44 16 30 C 23 14 44 14 50 32 C 56 14 77 14 84 30 C 90 44 82 62 50 84 Z");
  ctx.fillStyle = LIGHT;
  ctx.fill(p);
  ctx.strokeStyle = DARK;
  ctx.lineWidth = 6;
  ctx.stroke(p);
  ctx.fillStyle = DARK;
  ctx.fill(new Path2D("M28 34 C 30 26 36 24 40 26 C 34 28 31 32 30 38 Z"));
};

export const PAINTERS: Record<string, Painter> = {
  face,
  pencil: doodle("pencil"),
  laptop: doodle("laptop"),
  cup: doodle("cup"),
  plane: doodle("plane"),
  heart,
};

/**
 * Rasterize shapes into one GRID-tall atlas, one GRID×GRID tile per shape.
 * Each byte is 0 (empty), 128 (light thread) or 255 (dark thread).
 */
export function buildAtlas(names: string[]): Uint8Array {
  const size = GRID * SS;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  const out = new Uint8Array(GRID * GRID * names.length);

  names.forEach((name, n) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, size, size);
    ctx.setTransform(size / 100, 0, 0, size / 100, 0, 0);
    PAINTERS[name](ctx);
    const px = ctx.getImageData(0, 0, size, size).data;
    for (let gy = 0; gy < GRID; gy++)
      for (let gx = 0; gx < GRID; gx++) {
        let dark = 0;
        let any = 0;
        for (let sy = 0; sy < SS; sy++)
          for (let sx = 0; sx < SS; sx++) {
            const v = px[((gy * SS + sy) * size + gx * SS + sx) * 4];
            if (v > 190) dark++;
            if (v > 60) any++;
          }
        const total = SS * SS;
        const val = dark / total > 0.4 ? 255 : any / total > 0.45 ? 128 : 0;
        out[gy * GRID * names.length + n * GRID + gx] = val;
      }
  });
  return out;
}
