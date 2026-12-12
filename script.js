const main = document.getElementById("main");
const bar = document.getElementById("bar");

// The images (and their order) come from the <img> tags inside #bar in the HTML.
const thumbs = [...bar.children];

// PRELOAD: load and decode every image in the background right away.
const loaded = thumbs.map(t => {
  const im = new Image();
  im.src = t.src.replace("/thumb/", "/img/"); // full-size version for the main view
  im.decode().catch(() => {});
  return im;
});

// SPAWN 2s

// glyph colors & font

const shapeColors = [
  "#ae251f", "#9f9979", "#ffffff", "#f8be50", "#4a4fc7", "#eae69d", "#cc3323",
  "#1c45c1", "#f3bf49", "#b6281c", "#3d911f", "#8a8d22", "#104c88", "#d5553a",
  "#7b2629", "#fe4668", "#3e596c", "#8257ed", "#f77446", "#c33356", "#2e3cff",
  "#b11918", "#187e68", "#c2080d", "#cd625c", "#a22717",
];

const shapeFont = '"itc-avant-garde-gothic-pro", sans-serif';

// 2s colors & fonts
const twoColors = [
  "#ae251f", "#9f9979", "#ffffff", "#f8be50", "#4a4fc7", "#eae69d", "#cc3323",
  "#1c45c1", "#f3bf49", "#b6281c", "#3d911f", "#8a8d22", "#104c88", "#d5553a",
  "#7b2629", "#fe4668", "#3e596c", "#8257ed", "#f77446", "#c33356", "#2e3cff",
  "#b11918", "#187e68", "#c2080d", "#cd625c", "#a22717",
];

// Each line: [font name, weight, style]
const twoFonts = [
  ["octin-college", 700, "normal"],
  ["octin-college", 400, "normal"],
  ["walnut", 400, "normal"],
  ["octin-prison", 400, "normal"],
  ["octin-vintage", 400, "normal"],
  ["octin-stencil", 700, "normal"],
  ["octin-sports", 400, "normal"],
  ["octin-spraypaint", 400, "normal"],
  ["stencil-std", 400, "normal"],
  ["six-hands-black", 800, "normal"],
  ["six-hands-brush", 400, "normal"],
  ["plakato-inline-back-pro", 400, "normal"],
  ["six-hands-rough", 400, "normal"],
  ["six-hands-marker", 400, "normal"],
  ["plakato-build-pro", 400, "normal"],
  ["sudz-regular", 400, "normal"],
  ["plakato-paper-pro", 400, "normal"],
  ["plakato-pro", 400, "italic"],
  ["bc-barell-1973", 400, "normal"],
  ["bc-barell-inline", 400, "normal"],
  ["blahblah-matrix", 400, "normal"],
  ["anuparp-dot", 400, "normal"],
  ["graffiti", 400, "normal"],
  ["cc-phat-boi-bold", 700, "normal"],
  ["cc-phat-boi-regular", 400, "normal"],
  ["subway-paris-std", 400, "normal"],
  ["subway-berlin-sc", 400, "normal"],
  ["subway-new-york-sc", 400, "normal"],
  ["sudz-black", 400, "normal"],
];

twoFonts.forEach(([fam, wt, st]) => document.fonts.load(`${st} ${wt} 20px "${fam}"`));

// GOOGLE IMG 2 files

const imgFolder = "google2/";
const twoImages = [
  "2-digit-number-two-isolated-on-white-background-EG91AA.jpg",
  "3d-red-number-2-png.png",
  "150791.svg",
  "6422821.png",
  "6947566.png",
  "8068070.png",
  "8068073.png",
  "9929112.png",
  "10137403.png",
  "blue-cricle-push-button-number-isolated-white-background-d-rendering-illustration-number-blue-circle-push-button-d-135353233.webp",
  "cheese-number-2-two-font-kids-number-figure-2-vector.jpg",
  "depositphotos_8292993-stock-photo-the-number-2-in-gold.webp",
  "gold-metal-number-two-2-C4K57Y.jpg",
  "green-number-2-3d-rendering-260nw-2514981909.webp",
  "illustration-number-2_757131-11759.avif",
  "illustration-number-2_757131-11801.avif",
  "images-1.jpg",
  "images-2.jpg",
  "images.jpg",
  "images.png",
  "istockphoto-182803848-612x612.jpg",
  "LM2.webp",
  "number-2-blue-two-realistic-260nw-2661728835.webp",
  "number-2-pink-alphabet-glossy-png.png",
  "number-2-two-sign-orange-260nw-2522408285.webp",
  "number-illustration-isolated_23-2151463626.avif",
  "number-two-icon-33.jpg",
  "pngtree-golden-colour-number-2-png-image_18769197.png",
  "pngtree-number-2-3d-in-red-png-image_16744924.webp",
  "pngtree-number-2-numerical-letter-png-image_14660033.png",
  "red-number-two-design-element_53876-1022916.avif",
  "stock-photo-number-637209391.jpg",
  "two-9251735_640.webp",
  "two-9307771_960_720.png",
];

const IMG_COUNT = 25;
const IMG_MIN = 40, IMG_MAX = 120;

const TWO_COUNT = 20;
const TWO_MIN = 30, TWO_MAX = 200;

const GLYPH_SIZE = 600;
const SHAPE_COUNT = 2;

// TEXT SIZE inside the glyph: smallest and largest allowed font size in px,
// and a shrink factor (smaller number = smaller text = more text fits).
const TEXT_MIN = 6, TEXT_MAX = 14, TEXT_SCALE = 0.7;

// If true, a short paragraph repeats until the glyph is full. If false, it runs once.
const REPEAT_TEXT = true;

// HEIGHT of the bottom bar in px. Nothing spawns or drifts below this line.
const BAR_H = 70;

// DRIFT speed range in px per second (bigger = faster).
// Everything drifts in a straight line, and when it hits the edge of the screen
// it picks a new random direction and floats back in.
const DRIFT_MIN = 10, DRIFT_MAX = 25;


// ---------- HELPERS ----------

const pick = arr => arr[Math.floor(Math.random() * arr.length)];

// Shuffles a copy of a list (used so random picks don't repeat).
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);

// Deals colors from a shuffled list and reshuffles only after every color has been used.
function makeDeck(list) {
  let deck = [];
  return () => {
    if (!deck.length) deck = shuffle(list);
    return deck.pop();
  };
}
const nextShapeColor = makeDeck(shapeColors); // for the glyph text
const nextTwoColor = makeDeck(twoColors);     // for the 2s


// ---------- DRIFTING ----------

const drifters = [];

// Gives an element a random direction and speed, and starts it drifting.
function floatIt(el) {
  const angle = Math.random() * Math.PI * 2;
  const speed = DRIFT_MIN + Math.random() * (DRIFT_MAX - DRIFT_MIN);
  drifters.push({ el, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed });
}

// When an element hits an edge, pick a new random direction that points back into the screen.
// axis = the edge that was hit ("x" or "y"), sign = which way it must now head (1 = right/down, -1 = left/up).
function turn(d, axis, sign) {
  const speed = DRIFT_MIN + Math.random() * (DRIFT_MAX - DRIFT_MIN);
  const angle = Math.random() * Math.PI * 2;
  d.vx = Math.cos(angle) * speed;
  d.vy = Math.sin(angle) * speed;
  if (axis === "x") d.vx = sign * Math.abs(d.vx);
  else d.vy = sign * Math.abs(d.vy);
}

// Runs every frame: moves each element and turns it at the edges.
let last = performance.now();
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000); // seconds since the last frame
  last = now;
  for (let i = drifters.length - 1; i >= 0; i--) {
    const d = drifters[i];
    if (!d.el.isConnected) { drifters.splice(i, 1); continue; } // removed when you changed images

    // First frame: remember where the element started.
    if (d.x === undefined) {
      const r = d.el.getBoundingClientRect();
      d.x0 = d.x = r.left;
      d.y0 = d.y = r.top;
      d.el.style.left = d.x0 + "px";
      d.el.style.top = d.y0 + "px";
    }

    d.x += d.vx * dt;
    d.y += d.vy * dt;

    // The bottom edge is the top of the bar.
    const maxX = Math.max(0, innerWidth - d.el.offsetWidth);
    const maxY = Math.max(0, innerHeight - BAR_H - d.el.offsetHeight);
    if (d.x < 0) { d.x = 0; turn(d, "x", 1); }
    if (d.x > maxX) { d.x = maxX; turn(d, "x", -1); }
    if (d.y < 0) { d.y = 0; turn(d, "y", 1); }
    if (d.y > maxY) { d.y = maxY; turn(d, "y", -1); }

    d.el.style.transform = `translate(${d.x - d.x0}px, ${d.y - d.y0}px)`;
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);


// ---------- SPAWN 2s ----------

function spawn2s() {
  // Pick one of the 4 modes for this batch: is color random? is font random?
  const randomColor = Math.random() < 0.5;
  const randomFont = Math.random() < 0.5;

  // Random modes use a shuffled list so nothing repeats. "Same" modes pick one value for every 2.
  const colors = randomColor ? Array.from({ length: TWO_COUNT }, nextTwoColor) : [nextTwoColor()];
  const fonts = randomFont ? shuffle(twoFonts) : [pick(twoFonts)];

  for (let n = 0; n < TWO_COUNT; n++) {
    const d = document.createElement("div");
    const size = TWO_MIN + Math.random() * (TWO_MAX - TWO_MIN);
    d.className = "two shape";
    d.textContent = "2";
    d.style.left = Math.random() * 95 + "vw";
    d.style.top = Math.random() * Math.max(0, innerHeight - BAR_H - size * 1.3) + "px";
    d.style.fontSize = size + "px";
    d.style.color = colors[n % colors.length];
    const [fam, wt, st] = fonts[n % fonts.length];
    d.style.fontFamily = `"${fam}", sans-serif`;
    d.style.fontWeight = wt;
    d.style.fontStyle = st;
    document.body.appendChild(d);
    floatIt(d);
  }
}

function spawnImages() {
  shuffle(twoImages).slice(0, IMG_COUNT).forEach(file => {
    const d = document.createElement("img");
    const w = IMG_MIN + Math.random() * (IMG_MAX - IMG_MIN);
    d.className = "shape";
    d.style.width = w + "px";
    d.style.left = Math.random() * 90 + "vw";
    d.onload = () => {
      // Height is only known once the image loads, so place it above the bar now.
      const h = w * d.naturalHeight / d.naturalWidth;
      d.style.top = Math.random() * Math.max(0, innerHeight - BAR_H - h) + "px";
      document.body.appendChild(d);
      floatIt(d);
    };
    d.src = imgFolder + file;
  });
}


// ---------- SWITCHING IMAGES ----------
let current = -1;
let dwell; // the waiting timer

async function show(i) {
  i = Math.max(0, Math.min(thumbs.length - 1, i)); // clamp to valid range
  if (i === current) return;

  // HIGHLIGHT: clear the old thumbnail, then outline the new one.
  if (current >= 0) thumbs[current].style.outline = "";
  thumbs[i].style.outline = "5px solid #ffff00";
  thumbs[i].style.outlineOffset = "-5px"; // draw inside so it isn't clipped
  current = i;

  // Clear everything that spawned on the previous image.
  document.querySelectorAll(".two, .shape").forEach(d => d.remove());

  // WAIT: restart the timer every time the image changes.
  // If you stay on this image long enough (1000 = 1 second), something appears.
  clearTimeout(dwell);
  dwell = setTimeout(() => pick(appearances)(), 100);

  try { await loaded[i].decode(); } catch {}
  if (current === i) main.src = loaded[i].src; // skip if you've already moved on
}

// HOVER: map the pointer's x position on the bar to an image index.
// No "leave" handler, so the last hovered image stays on screen.
bar.addEventListener("pointermove", e => {
  const r = bar.getBoundingClientRect();
  show(Math.floor((e.clientX - r.left) / r.width * thumbs.length));
});

// TOGGLE: left/right arrow keys step one image at a time.
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") show(current + 1);
  if (e.key === "ArrowLeft") show(current - 1);
});

// SCROLL: mouse wheel / trackpad steps through images.
let acc = 0;
document.addEventListener("wheel", e => {
  acc += e.deltaY || e.deltaX;
  if (Math.abs(acc) > 50) {
    show(current + Math.sign(acc));
    acc = 0;
  }
});


// ---------- TEXT FILLS CHARACTER SHAPE ----------
const chars = ["2","二","弍","貳","२","᱒","௨","೨","ב","Բ","២","••","๒","Ⴁ","ბ","൨","𒐖","||",".._ _ _","২","፪","٢","ii","II"];

const pool = [
`Whatever you do, do it for the sheer love of it, not for any material reward it might bring. She now valued play over victory, the experience over the results.`,
`"I had to be connected to what I did – like, so deeply connected to it. So with my training, I have to work really hard and I have to be OK with putting my blood, sweat and tears into my day-to-day. But then at the same time, because the sport is so focused on results, I can’t let the results hold anything over me. So I have to detach myself and fully focus on my performance, because the result isn’t really connected to the performance."`,
`"So I just have to keep pushing forward, be OK with whatever and enjoy what I do."`,
`"I got to this point of like, I really don’t care about anything – because I’d cared so much about everything for so long. A complete switch. And then I was away from skating – I did a great job of removing myself. And then I went skiing and I was like, yaaaay, this is so fun, I love skiing! I realised skating wasn’t fun because I was so attached to results and how other people felt about it. Once I let that all go, I was able to do what I wanted to do with it. So I’m able to find my love with it again."`,
`"There is no creative aspect of graphic design more enjoyable or rewarding than the indulgence in play."`,
`Play is the backbone of what we do as designers. It’s how we solve client problems in novel ways. It’s how we craft brands, messages and campaigns that move units. Let’s be honest, it’s why we got into this business. We’re ‘creatives’ after all. And, dear reader, if you have an agency partner or are shopping for one, play should play heavily into your relationship with them because the right play, dedicated to your business, is going to give you the wildly creative results you’re looking for.`,
`"We value work, but we don’t value play in the same way… These designers were not grinding out designs for the perfect chair. They were playing with colors; they were taking photographs. These were aids in creativity."`,
`"...Writing these nonsense words is just for a bit of willful joy."`
];


async function spawnShape() {
  await document.fonts.load(`500 20px ${shapeFont}`); // make sure the font is ready before drawing
  const ch = pick(chars);
  const text = pick(pool);
  const c = document.createElement("canvas");
  const g = c.getContext("2d");

  // 1. Size the canvas to the character. Size comes from GLYPH_SIZE (capped to the
  //    space above the bar) and is shrunk if the glyph is wider than the screen.
  let size = Math.min(GLYPH_SIZE, (innerHeight - BAR_H) / 1.1);
  g.font = `bold ${size}px sans-serif`;
  let w = g.measureText(ch).width;
  if (w > innerWidth - 20) { size *= (innerWidth - 20) / w; w = innerWidth - 20; }
  c.width = Math.ceil(w) + 20;   // setting width resets the context
  c.height = Math.ceil(size * 1.1);

  // 2. Draw the character on a hidden canvas and read its pixels.
  //    This is the "silhouette frame" the text will flow inside.
  const m = document.createElement("canvas");
  m.width = c.width; m.height = c.height;
  const mg = m.getContext("2d", { willReadFrequently: true });
  mg.font = `bold ${size}px sans-serif`;
  mg.textAlign = "center";
  mg.textBaseline = "middle";
  mg.fillText(ch, m.width / 2, m.height / 2);
  const px = mg.getImageData(0, 0, m.width, m.height).data;
  const solid = (x, y) => px[(y * m.width + x) * 4 + 3] > 128; // is this pixel inside the glyph?

  let area = 0; // how many pixels the glyph covers
  for (let i = 3; i < px.length; i += 4) if (px[i] > 128) area++;

  // 3. Pick the text size (limits and shrink factor are in the settings at the top).
  const fs = Math.max(TEXT_MIN, Math.min(TEXT_MAX, Math.sqrt(area / (text.length * 0.625)) * TEXT_SCALE));
  const lh = fs * 1.25; // line height
  g.font = `500 ${fs}px ${shapeFont}`;
  g.fillStyle = nextShapeColor();
  g.textAlign = "left";
  g.textBaseline = "top";

  // 4. Flow the paragraph line by line. For each line, find the stretches of the
  //    glyph that are solid for the whole height of the line, then fill each
  //    stretch with as many whole words as fit. Glyphs with several parts
  //    (like II or ••) get filled left to right, one part after another.
  const words = text.split(/\s+/);
  let wi = 0; // index of the next word to place
  const done = () => REPEAT_TEXT ? false : wi >= words.length; // stop early only if not repeating
  for (let y = 0; y + fs <= c.height && !done(); y += lh) {
    const rows = [0.1, 0.5, 0.9].map(f => Math.min(c.height - 1, Math.round(y + fs * f)));

    const runs = []; // [start x, end x] of each solid stretch on this line
    let start = -1;
    for (let x = 0; x <= c.width; x++) {
      const inside = x < c.width && rows.every(r => solid(x, r));
      if (inside && start < 0) start = x;
      if (!inside && start >= 0) { runs.push([start, x]); start = -1; }
    }

    for (const [x0, x1] of runs) {
      let line = "";
      while (!done()) {
        const next = words[wi % words.length]; // wraps back to the first word when repeating
        const test = line ? line + " " + next : next;
        if (g.measureText(test).width > x1 - x0) break; // next word doesn't fit
        line = test;
        wi++;
      }
      if (line) g.fillText(line, x0, y);
    }
  }

  // 5. Place it at a random spot that doesn't overlap a glyph already placed, then drift it.
  //    (Drifting can still make them overlap later. This only checks the starting spot.)
  c.className = "shape";
  // 5. Place it at a random spot above the bar, then drift it.
  c.className = "shape";
  c.style.left = Math.random() * Math.max(0, innerWidth - c.width) + "px";
  c.style.top = Math.random() * Math.max(0, innerHeight - BAR_H - c.height) + "px";
  document.body.appendChild(c);
  floatIt(c);
}

const appearances = [
  spawn2s,
  () => { for (let n = 0; n < SHAPE_COUNT; n++) spawnShape(); },
  spawnImages,
];

show(0); // initial image