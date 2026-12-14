/**
 * Mascot sprite drawn from its 1x source file, scaled by a whole number
 * with `image-rendering: pixelated` (CLAUDE.md §4).
 * 3x is the normal page size; 6x is the home hero.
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
  className?: string;
};

export default function PixelSprite({ pose, scale = 3, alt, bob = false, className }: Props) {
  if (!Number.isInteger(scale) || scale < 1) {
    throw new Error(`PixelSprite scale must be a positive whole number, got ${scale}`);
  }
  const { src, width, height } = SPRITES[pose];
  const classes = ["sprite", bob && "bob", className].filter(Boolean).join(" ");

  return (
    // Plain <img>: next/image adds nothing for a static export with unoptimized images.
    <img
      src={src}
      alt={alt}
      width={width * scale}
      height={height * scale}
      className={classes}
      data-scale={scale}
    />
  );
}
