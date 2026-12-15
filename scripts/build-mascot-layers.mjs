/**
 * Splits the mascot's still sprites into animation layers (CLAUDE.md §4).
 *
 *   node scripts/build-mascot-layers.mjs
 *
 * Reads public/ghost-<pose>.png and writes public/ghost-<pose>-layers.png: one
 * row of cells, in the order listed in components/mascot-layers.json. Every cell
 * is the sprite's size plus `pad` empty pixels left and right, so the net has
 * room to swing. Nothing is redrawn by hand: the resting layers stacked on top
 * of each other give back the still sprite exactly, or the script stops.
 *
 * Uses sharp, which Next.js installs.
 */
import { readFileSync } from "node:fs";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const file = (path) => new URL(path, root).pathname.replaceAll("%20", " ");
const { pad, poses } = JSON.parse(readFileSync(new URL("components/mascot-layers.json", root)));

const GOLD = "f2c14eff";
const GLINT = "ffecaaff";
const HOOD_DARK = "12021aff";
/** The first row of the cloak, which is the same in every pose. */
const CLOAK_TOP = 21;
/** Pixels from this row down have crumbled off the cloak's hem. */
const FLAKES_TOP = 45;
/** The lower hand holds the net still here; everything above it swings. */
const NET_PIVOT = 33;
/** How far the top of the hoop moves in net1, net2 and net3 (+ is right). */
const NET_SWING = [4, -4, -8];

/** A layer is a Map of "x,y" -> rgba hex. */
const key = (x, y) => `${x},${y}`;
const entries = (layer) =>
  [...layer].map(([k, colour]) => [...k.split(",").map(Number), colour]);
const pick = (layer, test) =>
  new Map([...layer].filter(([k, colour]) => test(...k.split(",").map(Number), colour)));
const move = (layer, fn) =>
  new Map(
    entries(layer).flatMap(([x, y, colour]) => {
      const to = fn(x, y);
      return to ? [[key(...to), colour]] : [];
    }),
  );
const stack = (...layers) => new Map(layers.flatMap((layer) => [...layer]));

async function readSprite(pose) {
  const { data, info } = await sharp(file(`public/ghost-${pose}.png`))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const layer = new Map();
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 4;
      if (data[i + 3]) layer.set(key(x, y), data.subarray(i, i + 4).toString("hex"));
    }
  }
  return { layer, width: info.width, height: info.height };
}

/** The happy ghost holds its hands clear of its body, so both are whole there. */
const happy = (await readSprite("happy")).layer;
const isHappyHand = (x, y) => y >= 11 && y <= 18 && (x < 11 || x > 37);
const HANDS = {
  handLeft: pick(happy, (x, y) => isHappyHand(x, y) && x < 11),
  handRight: pick(happy, (x, y) => isHappyHand(x, y) && x > 37),
};
const cloak = pick(happy, (x, y) => y >= CLOAK_TOP && y < FLAKES_TOP);

/** Finds where a hand sits in a pose, and takes the pixels that are visible there. */
function findHand(hand, sprite) {
  let best = new Map();
  for (let dy = -11; dy <= 30; dy++) {
    for (let dx = -12; dx <= 12; dx++) {
      const placed = move(hand, (x, y) => [x + dx, y + dy]);
      const visible = pick(placed, (x, y, colour) => sprite.get(key(x, y)) === colour);
      if (visible.size > best.size) best = visible;
    }
  }
  return best;
}

/** The crumbled pixels fall, vanish and start again, in two alternating groups. */
function flakeFrame(flakes, frame) {
  const order = [...flakes.keys()];
  return move(flakes, (x, y) => {
    const fall = order.indexOf(key(x, y)) % 2 ? Math.max(0, frame - 1) : frame;
    return fall > 2 ? null : [x, y + fall];
  });
}

/** Each eye becomes a flat line as wide as the open eye. */
function closeEyes(eyes) {
  const closed = new Map();
  for (const isLeft of [true, false]) {
    const eye = entries(eyes).filter(([x]) => x < 25 === isLeft);
    const xs = eye.map(([x]) => x);
    const bottom = Math.max(...eye.map(([, y]) => y));
    const tall = bottom - Math.min(...eye.map(([, y]) => y)) > 1;
    for (let x = Math.min(...xs); x <= Math.max(...xs); x++) {
      closed.set(key(x, tall ? bottom - 1 : bottom), GOLD);
    }
  }
  return closed;
}

/** Leans the net row by row, so every pixel stays on the grid. */
const leanNet = (net, swing) =>
  move(net, (x, y) => {
    const reach = Math.max(0, NET_PIVOT - y) / (NET_PIVOT - 5);
    return [x + Math.round(swing * reach), y];
  });

function split(pose, sprite) {
  const layers = {};
  const flakes = pick(sprite, (x, y) => y >= FLAKES_TOP && !isHem(x, y));
  layers.flakes = flakes;
  for (const frame of [1, 2, 3]) layers[`flakes${frame}`] = flakeFrame(flakes, frame);

  let head = pick(sprite, (x, y) => y < CLOAK_TOP && x <= 36);
  if (pose === "net") {
    const still = stack(head, cloak);
    layers.net = pick(sprite, (x, y, colour) => x > 35 && y < 40 && still.get(key(x, y)) !== colour);
    NET_SWING.forEach((swing, i) => (layers[`net${i + 1}`] = leanNet(layers.net, swing)));
  } else {
    for (const [name, hand] of Object.entries(HANDS)) layers[name] = findHand(hand, sprite);
    if (pose === "happy") head = pick(head, (x, y) => !isHappyHand(x, y));
  }
  if (pose === "curious") {
    layers.mark = pick(sprite, (x, y, colour) => x > 36 && y < 13 && colour === GOLD);
  }

  const body = stack(head, cloak, pick(sprite, isHem));
  if (pose !== "happy") {
    const isEye = (x, y, colour) => y >= 12 && y <= 16 && [GOLD, GLINT].includes(colour);
    layers.eyes = pick(head, isEye);
    layers.eyesClosed = closeEyes(layers.eyes);
    for (const k of layers.eyes.keys()) body.set(k, HOOD_DARK);
  }
  return { ...layers, body };
}

/** The tip of the hem reaches into the flakes' rows but belongs to the cloak. */
function isHem(x, y) {
  return (y === 45 || y === 46) && x >= 23 && x <= 26;
}

for (const [pose, names] of Object.entries(poses)) {
  const { layer: sprite, width, height } = await readSprite(pose);
  const layers = split(pose, sprite);

  const resting = names.filter((name) => !/\d$|Closed$/.test(name)).map((name) => layers[name]);
  const rebuilt = stack(...resting);
  const wrong = [...new Set([...sprite.keys(), ...rebuilt.keys()])].filter(
    (k) => sprite.get(k) !== rebuilt.get(k),
  );
  if (wrong.length) throw new Error(`${pose}: layers don't match the sprite at ${wrong.join(" ")}`);

  const cell = width + pad * 2;
  const pixels = Buffer.alloc(cell * names.length * height * 4);
  names.forEach((name, i) => {
    for (const [x, y, colour] of entries(layers[name])) {
      if (x < -pad || x >= width + pad) throw new Error(`${pose}/${name}: pixel outside its cell`);
      if (y < height) pixels.write(colour, (y * cell * names.length + i * cell + pad + x) * 4, "hex");
    }
  });
  const out = `public/ghost-${pose}-layers.png`;
  await sharp(pixels, { raw: { width: cell * names.length, height, channels: 4 } })
    .png({ palette: true, compressionLevel: 9 })
    .toFile(file(out));
  console.log(`${out}: ${names.length} layers`);
}
