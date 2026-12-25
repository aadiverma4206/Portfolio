import { Body, Face, Glasses, HairBack, HairFront, Item, TINTS, type AvatarConfig } from "./parts";

export const DEFAULT_AVATAR: AvatarConfig = {
  head: "quiff",
  body: "blazer",
  item: "none",
  glasses: "none",
  tint: 0,
};

/**
 * The hand-drawn avatar. With `draw`, every stroke inks itself in on mount;
 * because each part is keyed by its id, swapping one part re-draws only that part.
 */
export function Avatar({
  config,
  draw = false,
  boil = true,
  viewBox = "0 0 400 420",
  className,
  title,
}: {
  config: AvatarConfig;
  draw?: boolean;
  boil?: boolean;
  viewBox?: string;
  className?: string;
  title?: string;
}) {
  const tint = TINTS[config.tint % TINTS.length];
  const d = (ms: number) => (draw ? ms : 0);
  return (
    <svg viewBox={viewBox} className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <g filter={boil ? "url(#boil)" : "url(#wobble)"}>
        <HairBack key={`hb-${config.head}`} id={config.head} draw={draw} delay={d(900)} />
        <Body key={`b-${config.body}`} id={config.body} tint={tint} draw={draw} delay={d(500)} />
        <Face draw={draw} delay={d(0)} />
        <HairFront key={`hf-${config.head}`} id={config.head} draw={draw} delay={d(900)} />
        <Glasses key={`g-${config.glasses}`} id={config.glasses} draw={draw} delay={d(1300)} />
        <Item key={`i-${config.item}`} id={config.item} draw={draw} delay={d(1500)} />
      </g>
    </svg>
  );
}
