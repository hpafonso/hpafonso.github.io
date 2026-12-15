import LAYERS from "./mascot-layers.json";

/**
 * Mascot sprite drawn from its 1x source file, scaled by a whole number
 * with `image-rendering: pixelated` (CLAUDE.md §4).
 * 3x is the normal page size; 6x is the home hero.
 *
 * The <img> is the still sprite: it carries the alt text and is what people who
 * prefer reduced motion see. For everyone else, the animated layers from
 * `ghost-<pose>-layers.png` replace it (see "Mascot" in globals.css).
 */

export const SPRITES = {
  mischievous: { src: "/ghost-mischievous.png", width: 48, height: 54 },
  happy: { src: "/ghost-happy.png", width: 48, height: 54 },
  curious: { src: "/ghost-curious.png", width: 48, height: 54 },
  net: { src: "/ghost-net.png", width: 68, height: 54 },
} as const;

export type SpritePose = keyof typeof SPRITES;
export type SpriteScale = 1 | 2 | 3 | 4 | 5 | 6;

type Props = {
  pose: SpritePose;
  /** Whole-number scale factor. Defaults to 3. */
  scale?: SpriteScale;
  /** Use "" when a speech bubble next to the sprite carries the meaning. */
  alt: string;
  /** Adds the stepped bobbing animation. */
  bob?: boolean;
  /** May set `--scale` to another whole number, e.g. at a breakpoint. */
  className?: string;
};

/** Cells like `flakes1` or `eyesClosed` are extra frames, not layers of their own. */
const isFrame = (name: string) => /\d$|Closed$/.test(name);

export default function PixelSprite({ pose, scale = 3, alt, bob = false, className }: Props) {
  if (!Number.isInteger(scale) || scale < 1) {
    throw new Error(`PixelSprite scale must be a positive whole number, got ${scale}`);
  }
  const { src, width, height } = SPRITES[pose];
  const cells = LAYERS.poses[pose];
  const classes = ["mascot", bob && "bob", className].filter(Boolean).join(" ");
  const vars = {
    "--default-scale": scale,
    "--w": width,
    "--h": height,
    "--pad": LAYERS.pad,
    "--cells": cells.length,
    "--strip": `url("${src.replace(".png", "-layers.png")}")`,
  } as React.CSSProperties;

  return (
    <span className={classes} data-pose={pose} style={vars}>
      {/* Plain <img>: next/image adds nothing for a static export with unoptimized images. */}
      <img
        src={src}
        alt={alt}
        width={width * scale}
        height={height * scale}
        className="sprite"
        data-scale={scale}
      />
      <span className="mascot__layers" aria-hidden="true">
        {cells.map((name, cell) =>
          isFrame(name) ? null : (
            <span
              key={name}
              className="mascot__layer"
              data-layer={name}
              style={{ "--cell": cell } as React.CSSProperties}
            />
          ),
        )}
      </span>
    </span>
  );
}
