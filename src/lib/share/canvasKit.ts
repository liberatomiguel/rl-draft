/**
 * Share kit (v2.2): the drawing primitives every share image is cut from.
 * Browser only (canvas), no React, no dataset. The images follow DESIGN.md:
 * the floor is the cards' night blue, a board is a card's body inside a
 * hairline, the one figure that matters sits on the paper slab with its
 * orange chip, and colour comes from the cards' rarity frames, the trophies
 * and the crests. Glow belongs to rarity and to a title, never to the chrome.
 *
 * Every image is drawn from data the caller resolves (names, overalls,
 * asset URLs from `lib/assets.ts`), so a missing logo, flag or photo just
 * leaves its place empty: the image never waits on a 404 or breaks on one.
 */

import cardSkins from "@/generated/card-skins.json";

export const INK = "#e9eef8";
export const SUB = "#8d9ab3";
export const FAINT = "#7c8aa3";
export const CAPTION = "#a9b7ce";
export const ORANGE = "#ff6a1a";
export const BLUE = "#7aa5ff";
export const GOOD = "#34d399";
export const BAD = "#f87171";
export const PAPER = "#f3efe6";
export const PAPER_INK = "#0b0d12";
export const FLOOR = "#070a11";
export const LINE = "rgba(146, 164, 196, 0.13)";
export const LINE_STRONG = "rgba(146, 164, 196, 0.26)";
export const GOLD = "#f3c969";

// ---------------------------------------------------------------------------
// Fonts
// ---------------------------------------------------------------------------

export interface ShareFonts {
  /** The display face as the page resolves it (Industry / Barlow Condensed). */
  display: string;
  /** The current text face from the page. */
  text: string;
}

/**
 * The families the page actually uses, read from the live CSS (next/font
 * names its families per build), then loaded at the weights the images use.
 * A face that fails to load leaves the canvas on the fallback in the stack.
 */
export async function resolveShareFonts(): Promise<ShareFonts> {
  const probe = document.createElement("span");
  probe.className = "display";
  probe.style.position = "absolute";
  probe.style.visibility = "hidden";
  probe.textContent = "A";
  document.body.appendChild(probe);
  const display = getComputedStyle(probe).fontFamily || '"Arial Narrow", sans-serif';
  probe.remove();
  const text = getComputedStyle(document.body).fontFamily || "sans-serif";
  try {
    await Promise.all([
      document.fonts.load(`700 64px ${display}`),
      document.fonts.load(`600 32px ${display}`),
      document.fonts.load(`500 32px ${display}`),
      document.fonts.load(`400 28px ${text}`),
      document.fonts.load(`600 28px ${text}`),
    ]);
  } catch {
    /* the fallback faces draw instead */
  }
  return { display, text };
}

export function displayFont(fonts: ShareFonts, size: number, weight = 700): string {
  return `${weight} ${Math.round(size)}px ${fonts.display}`;
}

export function textFont(fonts: ShareFonts, size: number, weight = 400): string {
  return `${weight} ${Math.round(size)}px ${fonts.text}`;
}

/** Caps tracking where the browser supports it (Chrome, Edge, Safari 17+). */
export function setTracking(g: CanvasRenderingContext2D, em: number, size: number): void {
  const ctx = g as CanvasRenderingContext2D & { letterSpacing?: string };
  if ("letterSpacing" in ctx) ctx.letterSpacing = `${(em * size).toFixed(2)}px`;
}

export function resetTracking(g: CanvasRenderingContext2D): void {
  const ctx = g as CanvasRenderingContext2D & { letterSpacing?: string };
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
}

// ---------------------------------------------------------------------------
// Images
// ---------------------------------------------------------------------------

/**
 * A site SVG (the special cards' skins) as an image with a size: an SVG with
 * only a viewBox has no intrinsic size, and some browsers then refuse to draw
 * it on a canvas. The viewBox's numbers become its width and height.
 */
async function loadSvg(src: string): Promise<HTMLImageElement | null> {
  try {
    const text = await (await fetch(src)).text();
    const box = /viewBox="[\d.\s-]*?\s([\d.]+)\s+([\d.]+)"/.exec(text);
    const sized = box && !/<svg[^>]*\swidth=/.test(text)
      ? text.replace("<svg ", `<svg width="${box[1]}" height="${box[2]}" `)
      : text;
    return await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(sized)}`);
  } catch {
    return null;
  }
}

/** Loads an image; resolves null on any failure (the place stays empty). */
export function loadImage(src: string | null | undefined): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  if (src.startsWith("/") && /\.svg(\?|$)/.test(src)) return loadSvg(src);
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img.naturalWidth > 0 ? img : null);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Loads every distinct URL once. */
export async function loadImages(urls: readonly (string | null | undefined)[]): Promise<Map<string, HTMLImageElement>> {
  const unique = [...new Set(urls.filter((u): u is string => Boolean(u)))];
  const map = new Map<string, HTMLImageElement>();
  await Promise.all(
    unique.map(async (u) => {
      const img = await loadImage(u);
      if (img) map.set(u, img);
    }),
  );
  return map;
}

const FONT_WAIT_MS = 2500;

function familyName(fontFamily: string): string {
  return (fontFamily.split(",")[0] ?? "").trim().replace(/^["']|["']$/g, "");
}

/** The page's @font-face for `family` at `weight`, inlined as a data URL (null when it cannot be read). */
async function inlineFontFace(family: string, weight: string): Promise<string | null> {
  let src: string | null = null;
  try {
    for (const sheet of Array.from(document.styleSheets)) {
      let rules: CSSRuleList;
      try {
        rules = sheet.cssRules;
      } catch {
        continue; // a cross-origin sheet
      }
      for (const rule of Array.from(rules)) {
        if (!(rule instanceof CSSFontFaceRule)) continue;
        const s = rule.style;
        if (familyName(s.getPropertyValue("font-family")) !== family) continue;
        if ((s.getPropertyValue("font-weight") || "400").trim() !== weight) continue;
        const m = /url\(["']?([^"')]+)["']?\)/.exec(s.getPropertyValue("src"));
        if (m) src = new URL(m[1], sheet.href ?? location.href).href;
      }
    }
    if (!src) return null;
    const blob = await (await fetch(src)).blob();
    const data = await new Promise<string>((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result));
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
    return `@font-face{font-family:"${family}";font-weight:${weight};src:url(${data}) format("woff2");}`;
  } catch {
    return null;
  }
}

/**
 * An inline SVG element (a career crest) as an image the canvas can draw.
 *
 * An SVG drawn as an image is its own document: it cannot see the page's
 * fonts or CSS variables, so the crest's `var(--font-rajdhani)` monogram fell
 * back to the system serif. Each text's face is resolved on the live element,
 * waited for (Rajdhani is not preloaded), and embedded in the clone; if the
 * face cannot be read, the monogram falls back to a sans, never a serif.
 */
export async function svgElementToImage(svg: SVGSVGElement | null, px = 512): Promise<HTMLImageElement | null> {
  if (!svg) return null;
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(px));
  clone.setAttribute("height", String(px));
  clone.removeAttribute("class");

  const live = Array.from(svg.querySelectorAll("text"));
  const copies = Array.from(clone.querySelectorAll("text"));
  const faces = new Map<string, { family: string; weight: string }>();
  live.forEach((t, i) => {
    const cs = getComputedStyle(t);
    const family = familyName(cs.fontFamily);
    const weight = String(cs.fontWeight || "400");
    const copy = copies[i];
    if (copy && family) copy.style.fontFamily = `"${family}", "Barlow Condensed", sans-serif`;
    if (family) faces.set(`${family}|${weight}`, { family, weight });
  });
  if (faces.size > 0) {
    const css: string[] = [];
    for (const { family, weight } of faces.values()) {
      try {
        await Promise.race([document.fonts.load(`${weight} 32px "${family}"`), new Promise((r) => setTimeout(r, FONT_WAIT_MS))]);
      } catch {
        /* the embed below still tries */
      }
      const rule = await inlineFontFace(family, weight);
      if (rule) css.push(rule);
    }
    if (css.length) {
      const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
      style.textContent = css.join("");
      clone.insertBefore(style, clone.firstChild);
    }
  }
  const markup = new XMLSerializer().serializeToString(clone);
  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
  return loadImage(url);
}

/** Draws `img` inside the box, contained and centred. */
export function drawContained(
  g: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  alpha = 1,
): void {
  const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  g.save();
  g.globalAlpha = alpha;
  g.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  g.restore();
}

/** Draws `img` covering the box (like `background-size: cover`), focus from the top. */
export function drawCover(
  g: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  focusY = 0.18,
): void {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  g.drawImage(img, x + (w - dw) / 2, y + (h - dh) * focusY, dw, dh);
}

// ---------------------------------------------------------------------------
// Shapes and material
// ---------------------------------------------------------------------------

export function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath();
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}

/** A CSS `linear-gradient(<deg>)` over a box, as a canvas gradient. */
export function cssGradient(
  g: CanvasRenderingContext2D,
  deg: number,
  x: number,
  y: number,
  w: number,
  h: number,
  stops: readonly string[],
  positions?: readonly number[],
): CanvasGradient {
  const a = ((deg - 90) * Math.PI) / 180;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const half = (Math.abs(w * Math.cos(a)) + Math.abs(h * Math.sin(a))) / 2;
  const grad = g.createLinearGradient(cx - Math.cos(a) * half, cy - Math.sin(a) * half, cx + Math.cos(a) * half, cy + Math.sin(a) * half);
  stops.forEach((c, i) => grad.addColorStop(positions?.[i] ?? (stops.length === 1 ? 0 : i / (stops.length - 1)), c));
  return grad;
}

/** The floor every image stands on. */
export function drawFloor(g: CanvasRenderingContext2D, w: number, h: number): void {
  g.fillStyle = FLOOR;
  g.fillRect(0, 0, w, h);
}

/** The card's diagonal hairlines, clipped to the current path's box. */
export function drawTexture(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, step = 9, alpha = 0.025): void {
  g.save();
  g.beginPath();
  g.rect(x, y, w, h);
  g.clip();
  g.strokeStyle = `rgba(255,255,255,${alpha})`;
  g.lineWidth = Math.max(1, step * 0.22);
  // 125deg lines: from bottom-left to top-right.
  const slope = Math.tan((35 * Math.PI) / 180);
  const span = h / slope;
  for (let sx = x - span; sx < x + w + span; sx += step) {
    g.beginPath();
    g.moveTo(sx, y + h);
    g.lineTo(sx + span, y);
    g.stroke();
  }
  g.restore();
}

/** A board (`.panel`): the common card's body inside a hairline. */
export function drawBoard(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  opts: { radius?: number; strong?: boolean; border?: string; texture?: boolean } = {},
): void {
  const r = opts.radius ?? 18;
  roundRect(g, x, y, w, h, r);
  g.fillStyle = cssGradient(
    g,
    168,
    x,
    y,
    w,
    h,
    opts.strong ? ["#121a2c", "#0d1424", "#111a2c"] : ["#0d1322", "#0a0f1b", "#0d1320"],
    [0, 0.58, 1],
  );
  g.fill();
  if (opts.texture) {
    g.save();
    roundRect(g, x, y, w, h, r);
    g.clip();
    drawTexture(g, x, y, w, h, 12, 0.008);
    g.restore();
  }
  roundRect(g, x + 1, y + 1, w - 2, h - 2, r - 1);
  g.lineWidth = 2;
  g.strokeStyle = opts.border ?? LINE_STRONG;
  g.stroke();
}

/**
 * rc9 SHARE (#258): the image's own frame. A board cut from the cards' stock
 * (body gradient, diagonal hairlines, hairline frame); a title gets a gold
 * hairline instead of the grey one, with no light around it (the only glow
 * left on the image is the cards' own rarity finish).
 */
export function drawImageFrame(g: CanvasRenderingContext2D, w: number, h: number, inset: number, gold: boolean): void {
  drawBoard(g, inset, inset, w - inset * 2, h - inset * 2, { radius: 26, strong: true, texture: true });
  if (!gold) return;
  g.save();
  g.globalAlpha = 0.78;
  roundRect(g, inset + 1, inset + 1, w - inset * 2 - 2, h - inset * 2 - 2, 25);
  g.lineWidth = 1.5;
  g.strokeStyle = cssGradient(g, 165, inset, inset, w - inset * 2, h - inset * 2, ["#f3c969", "#8a6224", "#d9a943"]);
  g.stroke();
  g.restore();
}

// ---------------------------------------------------------------------------
// The profile banner (rc9 SHARE, #259)
// ---------------------------------------------------------------------------

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** WCAG relative luminance of an sRGB colour (0..255 channels). */
export function luminance(r: number, g: number, b: number): number {
  const c = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b);
}

export function contrastRatio(l1: number, l2: number): number {
  const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

export function hexLuminance(hex: string): number {
  const n = parseInt(hex.replace("#", ""), 16);
  return luminance((n >> 16) & 255, (n >> 8) & 255, n & 255);
}

/** The lowest contrast `fg` would have over any pixel already painted in `rect` (its worst spot). */
export function worstContrast(g: CanvasRenderingContext2D, rect: Rect, fg: string): number {
  const x = Math.max(0, Math.floor(rect.x));
  const y = Math.max(0, Math.floor(rect.y));
  const w = Math.max(1, Math.min(g.canvas.width - x, Math.ceil(rect.w)));
  const h = Math.max(1, Math.min(g.canvas.height - y, Math.ceil(rect.h)));
  const data = g.getImageData(x, y, w, h).data;
  const lf = hexLuminance(fg);
  let worst = 21;
  // Every second pixel each way: the banners have no detail finer than that.
  for (let j = 0; j < h; j += 2) {
    for (let i = 0; i < w; i += 2) {
      const k = (j * w + i) * 4;
      const ratio = contrastRatio(lf, luminance(data[k], data[k + 1], data[k + 2]));
      if (ratio < worst) worst = ratio;
    }
  }
  return worst;
}

/**
 * The equipped banner as a quiet band behind the top of the image: the art
 * covers the band, fades into the stock towards the content, and is laid at
 * the highest strength at which every text box that will sit over it
 * keeps a 4.5:1 contrast ratio. Text is drawn
 * after, so the measure is of the background alone.
 */
export function drawBannerBand(
  g: CanvasRenderingContext2D,
  img: HTMLImageElement,
  band: Rect & { radius: number },
  textOver: { rect: Rect; color: string }[],
  opts: { fadeLeft?: boolean } = {},
): { alpha: number; worst: number } {
  const bx = Math.floor(band.x);
  const by = Math.floor(band.y);
  const bw = Math.ceil(band.w);
  const bh = Math.ceil(band.h);
  const under = g.getImageData(bx, by, bw, bh);

  // Keep the art visible through the hero, then blend it into the card area.
  const layer = document.createElement("canvas");
  layer.width = bw;
  layer.height = bh;
  const lg = layer.getContext("2d");
  if (!lg) return { alpha: 0, worst: 21 };
  lg.imageSmoothingQuality = "high";
  drawCover(lg, img, 0, 0, bw, bh, 0.5);
  lg.globalCompositeOperation = "destination-in";
  const fade = lg.createLinearGradient(0, 0, 0, bh);
  fade.addColorStop(0, "transparent");
  fade.addColorStop(0.22, "#000");
  fade.addColorStop(0.5, "#000");
  fade.addColorStop(1, "transparent");
  lg.fillStyle = fade;
  lg.fillRect(0, 0, bw, bh);
  if (opts.fadeLeft) {
    const side = lg.createLinearGradient(0, 0, bw, 0);
    side.addColorStop(0, "rgba(0,0,0,0.24)");
    side.addColorStop(0.36, "rgba(0,0,0,0.55)");
    side.addColorStop(0.76, "#000");
    lg.fillStyle = side;
    lg.fillRect(0, 0, bw, bh);
  }

  for (let step = 12; step >= 3; step--) {
    const alpha = step * 0.04;
    g.putImageData(under, bx, by);
    g.save();
    roundRect(g, band.x, band.y, band.w, band.h + band.radius, band.radius);
    g.clip();
    g.globalAlpha = alpha;
    g.drawImage(layer, bx, by);
    g.restore();
    const worst = Math.min(21, ...textOver.map((t) => worstContrast(g, t.rect, t.color)));
    if (worst >= 4.5) return { alpha, worst };
  }
  // Even the faintest band fails somewhere: leave the stock plain.
  g.putImageData(under, bx, by);
  return { alpha: 0, worst: Math.min(21, ...textOver.map((t) => worstContrast(g, t.rect, t.color))) };
}

/** The same hexagon used in AppShell and in the app manifest. */
export function loadShareMark(): Promise<HTMLImageElement | null> {
  return loadImage("/icon.svg");
}

export function drawSignature(
  g: CanvasRenderingContext2D,
  fonts: ShareFonts,
  mark: HTMLImageElement | null,
  site: string,
  x: number,
  y: number,
  size: number,
  align: "center" | "right",
): void {
  const wordSize = size * 0.44;
  g.font = displayFont(fonts, wordSize, 700);
  setTracking(g, 0.04, wordSize);
  g.textBaseline = "alphabetic";
  g.textAlign = "left";
  const a = g.measureText("ROCKET").width;
  const gap = wordSize * 0.22;
  const b = g.measureText("DRAFT").width;
  const markSpace = mark ? size * 1.22 : 0;
  const total = markSpace + a + gap + b;
  const left = align === "center" ? x - total / 2 : x - total;
  const wordX = left + markSpace;
  if (mark) drawContained(g, mark, left, y, size, size);
  g.fillStyle = INK;
  g.fillText("ROCKET", wordX, y + size * 0.45);
  g.fillStyle = ORANGE;
  g.fillText("DRAFT", wordX + a + gap, y + size * 0.45);
  resetTracking(g);
  g.font = textFont(fonts, size * 0.37);
  g.fillStyle = CAPTION;
  g.fillText(site, wordX, y + size * 0.85);
}

/** Cuts a line to `max` px with an ellipsis. */
export function fitText(g: CanvasRenderingContext2D, text: string, max: number): string {
  if (g.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 1 && g.measureText(`${t}…`).width > max) t = t.slice(0, -1);
  return `${t.trimEnd()}…`;
}

/** Shrinks the font until `text` fits `max` (down to `min`); returns the size used. */
export function fitFontSize(
  g: CanvasRenderingContext2D,
  text: string,
  max: number,
  size: number,
  min: number,
  font: (s: number) => string,
): number {
  let s = size;
  g.font = font(s);
  while (s > min && g.measureText(text).width > max) {
    s -= 2;
    g.font = font(s);
  }
  return s;
}

/** Word wrap into lines no wider than `max`. */
export function wrapText(g: CanvasRenderingContext2D, text: string, max: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (g.measureText(next).width <= max || !line) line = next;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * A figure as the game sets it (rc9 ladder): the number in display Demi, the
 * quiet caps label under it in Medium and `--faint`. Bold is kept for the
 * image's one headline. `align` places both on `x`.
 */
export function drawFigure(
  g: CanvasRenderingContext2D,
  fonts: ShareFonts,
  value: string,
  label: string,
  x: number,
  baseline: number,
  size: number,
  opts: { align?: CanvasTextAlign; color?: string; labelSize?: number; maxW?: number } = {},
): void {
  g.textAlign = opts.align ?? "left";
  g.textBaseline = "alphabetic";
  const maxW = opts.maxW ?? Infinity;
  fitFontSize(g, value, maxW, size, size * 0.65, (n) => displayFont(fonts, n, 600));
  g.fillStyle = opts.color ?? INK;
  g.fillText(fitText(g, value, maxW), x, baseline);
  const ls = opts.labelSize ?? Math.max(15, size * 0.3);
  const caption = label.toUpperCase();
  fitFontSize(g, caption, maxW, ls, ls * 0.77, (n) => {
    setTracking(g, 0.08, n);
    return displayFont(fonts, n, 500);
  });
  g.fillStyle = CAPTION;
  g.fillText(fitText(g, caption, maxW), x, baseline + ls * 1.7);
  resetTracking(g);
  g.textAlign = "left";
}

/**
 * The image's one headline (rc9, #258): display Bold caps at 0.03em in paper
 * white, shrunk to fit `max`. A headline that would shrink under `min` on one
 * line ("2× Major champions" in a 600px column) breaks into two lines instead,
 * growing upwards so the last line stays on `baseline`. Returns the size used.
 */
export function drawHeadline(
  g: CanvasRenderingContext2D,
  fonts: ShareFonts,
  text: string,
  x: number,
  baseline: number,
  size: number,
  max: number,
  opts: { align?: CanvasTextAlign; min?: number; color?: string; twoLineMax?: number } = {},
): number {
  const label = text.toUpperCase();
  const min = opts.min ?? size * 0.5;
  // Two lines are set smaller, so the block keeps the air above it.
  const twoLineMax = opts.twoLineMax ?? size;
  const font = (n: number) => {
    setTracking(g, 0.03, n);
    return displayFont(fonts, n, 700);
  };
  let s = fitFontSize(g, label, max, size, min, font);
  let lines = [label];
  if (g.measureText(label).width > max && label.includes(" ")) {
    for (let n = twoLineMax; n >= min * 0.8; n -= 2) {
      g.font = font(n);
      const wrapped = wrapText(g, label, max);
      if (wrapped.length <= 2 && wrapped.every((l) => g.measureText(l).width <= max)) {
        s = n;
        lines = wrapped;
        break;
      }
    }
  }
  g.font = font(s);
  g.textAlign = opts.align ?? "left";
  g.textBaseline = "alphabetic";
  g.fillStyle = opts.color ?? PAPER;
  lines.forEach((line, i) => g.fillText(fitText(g, line, max), x, baseline - (lines.length - 1 - i) * s * 1.04));
  resetTracking(g);
  g.textAlign = "left";
  return s;
}

/** A caps label (meta line): display Medium at open tracking. Returns its width. */
export function drawLabel(
  g: CanvasRenderingContext2D,
  fonts: ShareFonts,
  text: string,
  x: number,
  baseline: number,
  size: number,
  max: number,
  opts: { align?: CanvasTextAlign; color?: string } = {},
): number {
  g.font = displayFont(fonts, size, 500);
  setTracking(g, 0.08, size);
  g.textAlign = opts.align ?? "left";
  g.textBaseline = "alphabetic";
  g.fillStyle = opts.color ?? SUB;
  const t = fitText(g, text.toUpperCase(), max);
  g.fillText(t, x, baseline);
  const width = g.measureText(t).width;
  resetTracking(g);
  g.textAlign = "left";
  return width;
}

/** Sentences in the text face, wrapped to `max`, at most `lines` lines. Returns the last baseline. */
export function drawSentence(
  g: CanvasRenderingContext2D,
  fonts: ShareFonts,
  text: string,
  x: number,
  baseline: number,
  size: number,
  max: number,
  opts: { align?: CanvasTextAlign; color?: string; lines?: number; lineHeight?: number } = {},
): number {
  g.font = textFont(fonts, size, 400);
  g.textAlign = opts.align ?? "left";
  g.textBaseline = "alphabetic";
  g.fillStyle = opts.color ?? SUB;
  const lh = opts.lineHeight ?? size * 1.38;
  const limit = opts.lines ?? 2;
  const wrapped = wrapText(g, text, max);
  const lines = wrapped.slice(0, limit - 1).concat(wrapped.slice(limit - 1).join(" "));
  lines.forEach((line, i) => g.fillText(fitText(g, line, max), x, baseline + i * lh));
  g.textAlign = "left";
  return baseline + (lines.length - 1) * lh;
}

/** Match GameCard's aspect-[3/4.3]. */
const CARD_RATIO = 4.3 / 3;

/**
 * The team as the game's cards, straight, side by side, none behind another
 * (rc9 SHARE, #258 revised after Miguel's 27/11 review). `perRow` cards to a
 * row, rows stacked; the block is centred in `box` and no card grows past
 * `maxW`. Returns the block's bottom edge.
 */
export function drawCardRows(
  g: CanvasRenderingContext2D,
  fonts: ShareFonts,
  cards: ShareCardFace[],
  images: Map<string, HTMLImageElement>,
  box: Rect,
  opts: { perRow?: number; gap?: number; maxW?: number } = {},
): number {
  if (cards.length === 0) return box.y;
  const perRow = Math.min(opts.perRow ?? cards.length, cards.length);
  const rows = Math.ceil(cards.length / perRow);
  const gap = opts.gap ?? 16;
  let cw = Math.min(opts.maxW ?? Infinity, (box.w - gap * (perRow - 1)) / perRow);
  if (cw * CARD_RATIO * rows + gap * (rows - 1) > box.h) cw = (box.h - gap * (rows - 1)) / rows / CARD_RATIO;
  const ch = cw * CARD_RATIO;
  const blockH = ch * rows + gap * (rows - 1);
  const y0 = box.y + (box.h - blockH) / 2;
  for (let r = 0; r < rows; r++) {
    const row = cards.slice(r * perRow, r * perRow + perRow);
    const rowW = cw * row.length + gap * (row.length - 1);
    const x0 = box.x + (box.w - rowW) / 2;
    row.forEach((face, i) => drawGameCard(g, fonts, face, images, x0 + i * (cw + gap), y0 + r * (ch + gap), cw, ch));
  }
  return y0 + blockH;
}

/** One stage of the road, in chronological order. */
export interface RoadStageMarks {
  label: string;
  series: boolean[];
}

/** Stage labels above the series. A check or dash also identifies each result. */
export function drawRoad(
  g: CanvasRenderingContext2D,
  fonts: ShareFonts,
  road: RoadStageMarks[],
  x: number,
  y: number,
  maxW: number,
  tileSize: number,
): void {
  const stages = road.filter((st) => st.series.length > 0);
  if (stages.length === 0) return;
  const size = Math.min(tileSize, maxW / (stages.reduce((n, st) => n + Math.max(5, st.series.length), 0) * 1.3 + (stages.length - 1) * 1.75));
  const gap = size * 0.3;
  const stageGap = size * 1.75;
  const span = (n: number) => Math.max(5, n) * (size + gap) - gap;
  const width = stages.reduce((n, st) => n + span(st.series.length), 0) + stageGap * (stages.length - 1);
  let cx = x - width / 2;
  for (const st of stages) {
    const stageW = span(st.series.length);
    const wins = st.series.filter(Boolean).length;
    const stageLabel = `${st.label}  ·  ${wins}–${st.series.length - wins}`;
    drawLabel(g, fonts, stageLabel, cx, y, Math.max(11, tileSize * 0.63), stageW, { color: CAPTION });
    const ty = y + tileSize * 0.57;
    st.series.forEach((won, i) => {
      const tx = cx + i * (size + gap);
      g.save();
      g.strokeStyle = g.fillStyle = won ? GOOD : BAD;
      roundRect(g, tx, ty, size, size, size * 0.17);
      g.globalAlpha = 0.15;
      g.fill();
      g.globalAlpha = 0.48;
      g.lineWidth = 1;
      g.stroke();
      g.globalAlpha = 1;
      g.lineWidth = Math.max(1, size * 0.09);
      g.lineCap = "round";
      g.lineJoin = "round";
      g.beginPath();
      g.moveTo(tx + size * 0.28, ty + size * 0.52);
      if (won) g.lineTo(tx + size * 0.44, ty + size * 0.68);
      g.lineTo(tx + size * 0.73, ty + size * (won ? 0.35 : 0.52));
      g.stroke();
      g.restore();
    });
    cx += stageW + stageGap;
  }
}

/** A hairline, vertical or horizontal. */
export function drawHairline(g: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, strong = false): void {
  g.strokeStyle = strong ? LINE_STRONG : LINE;
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
}

// ---------------------------------------------------------------------------
// Cards
// ---------------------------------------------------------------------------

export type FrameKey =
  | "common"
  | "silver"
  | "gold"
  | "blue"
  | "hidden"
  | "rare"
  | "breakout"
  | "epic"
  | "specialist"
  | "mythic"
  | "legendary"
  | "creator"
  | "community"
  | "national"
  | "wings"
  | "hall_of_fame"
  | "hof_contender"
  | "legacy";

interface FrameSpec {
  body: string[];
  border: string[];
  /** The rarity's halo (specials and blue only). */
  glow?: string;
  /** The overall's colour. */
  ovr: string;
  /** The special title's accent. */
  accent?: string;
}

/** The frames of `globals.css` (`.card-<rarity>`), body then border. */
export const FRAMES: Record<FrameKey, FrameSpec> = {
  common: { body: ["#0d1322", "#0a0f1b", "#0d1320"], border: ["#39435c", "#232b3f", "#39435c"], ovr: INK },
  silver: { body: ["#131c2e", "#0b1322", "#101a2c"], border: ["#aeb9c9", "#5d6b80", "#8d9ab3"], ovr: INK },
  gold: { body: ["#181a26", "#100f1c", "#1a1626"], border: ["#f3c969", "#8a6224", "#d9a943"], ovr: INK },
  blue: { body: ["#0e1a33", "#0a1326", "#0e1c38"], border: ["#67c5fb", "#1d4ed8", "#38bdf8"], glow: "rgba(56,189,248,0.32)", ovr: "#67c5fb" },
  hidden: { body: ["#0a0f1c", "#0c1220", "#0a0f1c"], border: ["#2c3550", "#161c2e", "#2c3550"], ovr: FAINT },
  // v2.4 (#381): the special frames follow the v8 card skins (globals.css).
  rare: { body: ["#2d4166", "#151f36", "#090d18"], border: ["#f1f5f9", "#94a3b8", "#334155", "#cbd5e1"], glow: "rgba(148,163,184,0.3)", ovr: "#e2e8f0", accent: "#cbd5e1" },
  breakout: { body: ["#125d69", "#092b3a", "#050f16"], border: ["#fef9c3", "#facc15", "#0f766e", "#2dd4bf", "#fef08a"], glow: "rgba(250,204,21,0.36)", ovr: "#fef08a", accent: "#fde047" },
  specialist: { body: ["#0e5a7a", "#07223a", "#040c18"], border: ["#ffffff", "#67e8f9", "#0c4a6e", "#bae6fd", "#ffffff"], glow: "rgba(103,232,249,0.38)", ovr: "#cffafe", accent: "#a5f3fc" },
  epic: { body: ["#4b1d96", "#1a1045", "#070818"], border: ["#99f6e4", "#8b5cf6", "#311068", "#2dd4bf", "#ddd6fe"], glow: "rgba(139,92,246,0.4)", ovr: "#ddd6fe", accent: "#ddd6fe" },
  mythic: { body: ["#9d0b44", "#3d0620", "#10030c"], border: ["#fbcfe8", "#f43f5e", "#701a75", "#ff2e63", "#fda4af"], glow: "rgba(255,46,99,0.42)", ovr: "#fbcfe8", accent: "#f9a8d4" },
  legendary: {
    body: ["#2c205c", "#121233", "#070712"],
    border: ["#ffffff", "#fef08a", "#67e8f9", "#f5d0fe", "#ffffff"],
    glow: "rgba(253,224,71,0.45)",
    ovr: "#fef08a",
    accent: "#fef08a",
  },
  hall_of_fame: {
    body: ["#fbf5e6", "#c6a45b", "#0d0a05"],
    border: ["#ffffff", "#f6df98", "#785514", "#ffffff", "#dfb043"],
    glow: "rgba(255,246,214,0.5)",
    ovr: "#fde68a",
    accent: "#fde68a",
  },
  hof_contender: {
    body: ["#1d4ed8", "#0f1f5c", "#060a1e"],
    border: ["#fef9c3", "#f59e0b", "#1e3a8a", "#fef08a", "#d97706"],
    glow: "rgba(245,158,11,0.45)",
    ovr: "#fef08a",
    accent: "#fde047",
  },
  legacy: { body: ["#1e3a5f", "#111c33", "#070b15"], border: ["#fde68a", "#b48a3e", "#1e293b", "#d4a853", "#fef3c7"], glow: "rgba(212,168,83,0.36)", ovr: "#f3d58d", accent: "#f3d58d" },
  creator: { body: ["#2a0d22", "#190813", "#2c1030"], border: ["#fbcfe8", "#ec4899", "#a855f7", "#f472b6"], glow: "rgba(236,72,153,0.42)", ovr: "#f472b6", accent: "#fbcfe8" },
  community: { body: ["#065f46", "#052e2b", "#040f12"], border: ["#a7f3d0", "#10b981", "#064e3b", "#22d3ee", "#ecfdf5"], glow: "rgba(16,185,129,0.4)", ovr: "#a7f3d0", accent: "#6ee7b7" },
  national: { body: ["#105c44", "#24210a", "#0c0c06"], border: ["#fef9c3", "#eab308", "#854d0e", "#10b981", "#facc15", "#fef08a"], glow: "rgba(234,179,8,0.45)", ovr: "#fde047", accent: "#fde047" },
  wings: { body: ["#823b11", "#2c160b", "#0c0908"], border: ["#f8fafc", "#fb923c", "#57240c", "#e2e8f0", "#f97316"], glow: "rgba(251,146,60,0.42)", ovr: "#fed7aa", accent: "#fed7aa" },
};

export type RoleKind = "player" | "coach" | "sub" | "org";

const ROLE_COLOR: Record<RoleKind, string> = {
  player: "#bfdbfe",
  coach: "#fde68a",
  sub: "#a7f3d0",
  org: CAPTION,
};

/** A card as the image draws it: everything resolved, nothing looked up. */
export interface ShareCardFace {
  frame: FrameKey;
  /** "87", "+3", "-" or "??". */
  value: string;
  name: string;
  /** The org and season, or the player's career archetype. */
  line: string | null;
  specialTitle: string | null;
  role: RoleKind;
  roleLabel: string;
  /** Country flag URL, or a short code drawn as a tag when there is no flag. */
  flagUrl: string | null;
  flagCode: string | null;
  /** The crest at the card's centre (org logo, or the career crest). */
  logoUrl: string | null;
  /** A special's photo, covering the card. */
  photoUrl: string | null;
  /** v2.3.10: a special card's v8 skin (null for base and career cards). */
  skin?: ShareSkin | null;
}

/**
 * Match GameCard's overall and role at the top, art in the center, and
 * nameplate at the foot.
 */
export function drawGameCard(
  g: CanvasRenderingContext2D,
  fonts: ShareFonts,
  face: ShareCardFace,
  images: Map<string, HTMLImageElement>,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  const palette = face.skin ? SKINS[face.skin.palette] : undefined;
  if (face.skin && palette) {
    drawSpecialCard(g, fonts, face, face.skin, palette, images, x, y, w, h);
    return;
  }
  const s = w / 176;
  const r = 14 * s;
  const spec = FRAMES[face.frame];
  const bw = Math.max(1.2, 1.35 * s);
  const photo = face.photoUrl ? images.get(face.photoUrl) : undefined;

  // Halo (rarity only).
  if (spec.glow) {
    g.save();
    g.shadowColor = spec.glow;
    g.shadowBlur = 12 * s;
    g.globalAlpha = 0.35;
    roundRect(g, x, y, w, h, r);
    g.fillStyle = spec.border[0];
    g.fill();
    g.restore();
  }
  // A thin rarity rim over the dark stock.
  g.save();
  g.globalAlpha = 0.72;
  roundRect(g, x, y, w, h, r);
  g.fillStyle = cssGradient(g, face.frame === "legendary" ? 110 : 165, x, y, w, h, spec.border);
  g.fill();
  g.restore();
  const ix = x + bw;
  const iy = y + bw;
  const iw = w - bw * 2;
  const ih = h - bw * 2;
  const ir = r - bw * 0.7;
  const pad = 12 * s;
  const nameSize = 17 * s;
  const lineSize = 11.5 * s;
  const foot = iy + ih - pad;
  const titleY = foot - (face.line ? 16 * s : 0);
  const nameY = foot - (face.line ? 16 * s : 0) - (face.specialTitle ? 17 * s : 0);
  g.save();
  roundRect(g, ix, iy, iw, ih, ir);
  g.clip();
  g.fillStyle = cssGradient(g, 168, ix, iy, iw, ih, spec.body, [0, 0.58, 1]);
  g.fillRect(ix, iy, iw, ih);
  if (face.frame === "hidden") drawTexture(g, ix, iy, iw, ih, 14 * s, 0.03);
  if (photo) {
    drawCover(g, photo, ix, iy, iw, ih);
    // The photo's foot darkens under the name plate (`.special-photo::after`).
    const shade = g.createLinearGradient(0, iy + ih * 0.38, 0, iy + ih);
    shade.addColorStop(0, "rgba(5,7,13,0)");
    shade.addColorStop(0.55, "rgba(5,7,13,0.68)");
    shade.addColorStop(1, "rgba(5,7,13,0.94)");
    g.fillStyle = shade;
    g.fillRect(ix, iy, iw, ih);
    const top = g.createLinearGradient(0, iy, 0, iy + ih * 0.3);
    top.addColorStop(0, "rgba(5,7,13,0.55)");
    top.addColorStop(1, "rgba(5,7,13,0)");
    g.fillStyle = top;
    g.fillRect(ix, iy, iw, ih * 0.3);
    // The holo's still: one soft diagonal of the rarity's light.
    const holo = g.createLinearGradient(ix, iy, ix + iw, iy + ih);
    holo.addColorStop(0, "rgba(255,255,255,0)");
    holo.addColorStop(0.42, "rgba(255,255,255,0)");
    holo.addColorStop(0.5, "rgba(255,255,255,0.10)");
    holo.addColorStop(0.58, "rgba(255,255,255,0)");
    holo.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = holo;
    g.fillRect(ix, iy, iw, ih);
  }
  // Top sheen on every card (`.card-frame::before`).
  const sheen = g.createLinearGradient(0, iy, 0, iy + ih * 0.38);
  sheen.addColorStop(0, "rgba(255,255,255,0.07)");
  sheen.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = sheen;
  g.fillRect(ix, iy, iw, ih * 0.38);
  g.restore();

  // The crest sits inside GameCard's textured center, at share-image scale.
  if (!photo) {
    const panelTop = iy + 74 * s;
    const panelBottom = nameY - nameSize - 9 * s;
    const box = Math.min(iw * 0.38, (panelBottom - panelTop) * 0.7);
    const centerY = (panelTop + panelBottom) / 2;
    g.save();
    roundRect(g, ix + pad, panelTop, iw - pad * 2, panelBottom - panelTop, 7 * s);
    g.clip();
    drawTexture(g, ix + pad, panelTop, iw - pad * 2, panelBottom - panelTop, 9 * s, 0.025);
    g.restore();
    const logo = face.logoUrl ? images.get(face.logoUrl) : undefined;
    if (logo) {
      drawContained(g, logo, ix + (iw - box) / 2, centerY - box / 2, box, box, 0.93);
    } else {
      g.font = displayFont(fonts, 24 * s, 600);
      g.fillStyle = "rgba(255,255,255,0.22)";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("?", ix + iw / 2, centerY);
    }
  }

  // The rating and role anchor the left, with the flag across from them.
  g.textBaseline = "alphabetic";
  g.textAlign = "left";
  const valueSize = (face.role === "org" ? 28 : 33) * s;
  const valueY = iy + pad + valueSize * 0.82;
  g.font = displayFont(fonts, valueSize, 700);
  g.save();
  if (photo) {
    g.shadowColor = "rgba(0,0,0,0.9)";
    g.shadowBlur = 8 * s;
    g.shadowOffsetY = 1 * s;
  }
  g.fillStyle = face.role === "org"
    ? (face.value.startsWith("+") ? "#ffab79" : FAINT)
    : (!face.specialTitle && Number(face.value) >= 90 ? "#67c5fb" : spec.ovr);
  g.fillText(face.value, ix + pad, valueY);
  g.restore();

  const roleSize = 10.5 * s;
  const roleX = ix + pad;
  const roleY = valueY + 7 * s;
  const roleH = 16 * s;
  const roleColor = ROLE_COLOR[face.role];
  g.save();
  g.font = displayFont(fonts, roleSize, 600);
  setTracking(g, 0.09, roleSize);
  const role = fitText(g, face.roleLabel.toUpperCase(), iw - pad * 3);
  const roleW = g.measureText(role).width + 10 * s;
  roundRect(g, roleX, roleY, roleW, roleH, 3 * s);
  g.fillStyle = photo ? "rgba(5,7,13,0.68)" : "rgba(255,255,255,0.035)";
  g.fill();
  g.strokeStyle = roleColor;
  g.globalAlpha = 0.42;
  g.lineWidth = 1;
  g.stroke();
  g.globalAlpha = 1;
  g.fillStyle = roleColor;
  g.fillText(role, roleX + 5 * s, roleY + 11.5 * s);
  g.restore();

  // Flag (or a region code tag).
  const flag = face.flagUrl ? images.get(face.flagUrl) : undefined;
  if (flag) {
    const fw = 24 * s;
    const fh = 16 * s;
    const fx = ix + iw - pad - fw;
    const fy = iy + pad + 2 * s;
    g.save();
    roundRect(g, fx, fy, fw, fh, 3 * s);
    g.clip();
    drawCover(g, flag, fx, fy, fw, fh, 0.5);
    g.restore();
    roundRect(g, fx, fy, fw, fh, 3 * s);
    g.lineWidth = 1;
    g.strokeStyle = "rgba(0,0,0,0.35)";
    g.stroke();
  } else if (face.flagCode) {
    const cs = 12 * s;
    g.font = displayFont(fonts, cs, 700);
    setTracking(g, 0.06, cs);
    const code = face.flagCode.toUpperCase();
    const cw = g.measureText(code).width + 10 * s;
    const ch = cs * 1.6;
    const cx = ix + iw - pad - cw;
    const cy = iy + pad + 2 * s;
    roundRect(g, cx, cy, cw, ch, 3 * s);
    g.fillStyle = "rgba(255,255,255,0.06)";
    g.fill();
    g.strokeStyle = LINE_STRONG;
    g.stroke();
    g.fillStyle = SUB;
    g.fillText(code, cx + 5 * s, cy + ch * 0.74);
    resetTracking(g);
  }

  // Name plate.
  g.font = displayFont(fonts, nameSize, 600);
  setTracking(g, 0.05, nameSize);
  g.fillStyle = photo ? "#ffffff" : INK;
  g.fillText(fitText(g, face.name, iw - pad * 2), ix + pad, nameY);
  resetTracking(g);
  if (face.specialTitle) {
    g.font = displayFont(fonts, lineSize, 600);
    setTracking(g, 0.06, lineSize);
    g.fillStyle = spec.accent ?? "#ff8a3d";
    g.fillText(fitText(g, face.specialTitle.toUpperCase(), iw - pad * 2), ix + pad, titleY);
    resetTracking(g);
  }
  if (face.line) {
    g.font = textFont(fonts, lineSize, 400);
    setTracking(g, 0.04, lineSize);
    g.fillStyle = photo ? "rgba(255,255,255,0.75)" : CAPTION;
    g.fillText(fitText(g, face.line, iw - pad * 2), ix + pad, foot);
    resetTracking(g);
  }
}

// ---------------------------------------------------------------------------
// Special cards (v2.3.10): the v8 skin, as SpecialFace + globals.css draw it
// ---------------------------------------------------------------------------

type SkinGradient =
  | { type: "linear"; deg: number; stops: [number, string][] }
  | { type: "radial"; rx: number; ry: number; cx: number; cy: number; stops: [number, string][] };

interface SkinPalette {
  bg: SkinGradient;
  border: SkinGradient;
  ovr: SkinGradient;
  accentLine: SkinGradient;
  embFill: SkinGradient | null;
  halo: string;
  auraA: string;
  auraB: string;
  plate: [string, string, string];
  scrim: string;
  accent: string;
  pill: [string, string, string];
  ovrGlow: string;
  tone: string;
  edge: string;
  edgeO: number;
  glow: string;
  art: string;
  ornaments: Record<string, string>;
}

const SKINS = cardSkins as unknown as Record<string, SkinPalette>;

/** The share face's special skin: palette, tier and the plate's words. */
export interface ShareSkin {
  /** A key of src/generated/card-skins.json. */
  palette: string;
  tier: 1 | 2 | 3 | 4 | 5 | 6;
  shape: "std" | "apex" | "apex-sym";
  frame: string;
  title: string;
  /** The org a player's special was drafted with (right of the title). */
  side: string | null;
  season: string | null;
  /** The rarity pill ("Mythic", "Moment · Epic"). */
  pill: string;
  /** The buff pill ("+5 CON·EXP"). */
  buff: string | null;
  /** The crest in the top-right corner, under the flag. */
  crestUrl: string | null;
}

/** Every asset a face draws (flag, crest, photo, and a special's art and ornament). */
export function faceImageUrls(face: ShareCardFace): string[] {
  const skin = face.skin;
  const palette = skin ? SKINS[skin.palette] : undefined;
  return [
    face.flagUrl,
    face.logoUrl,
    face.photoUrl,
    skin?.crestUrl,
    palette?.art,
    palette && skin ? palette.ornaments[skin.frame] : null,
  ].filter((u): u is string => Boolean(u));
}

const APEX: [number, number][] = [[6, 1.6], [40, 1.6], [50, 0], [60, 1.6], [94, 1.6], [100, 5.6], [100, 94.8], [92, 100], [8, 100], [0, 94.8], [0, 5.6]];
const APEX_SYM: [number, number][] = [[6, 1.6], [40, 1.6], [50, 0], [60, 1.6], [94, 1.6], [100, 5.6], [100, 94.4], [94, 98.4], [60, 98.4], [50, 100], [40, 98.4], [6, 98.4], [0, 94.4], [0, 5.6]];

function skinShapePath(g: CanvasRenderingContext2D, shape: ShareSkin["shape"], x: number, y: number, w: number, h: number, r: number): void {
  if (shape === "std") {
    roundRect(g, x, y, w, h, r);
    return;
  }
  const pts = shape === "apex" ? APEX : APEX_SYM;
  g.beginPath();
  pts.forEach(([px, py], i) => (i === 0 ? g.moveTo(x + (w * px) / 100, y + (h * py) / 100) : g.lineTo(x + (w * px) / 100, y + (h * py) / 100)));
  g.closePath();
}

function linearOf(g: CanvasRenderingContext2D, grad: SkinGradient, x: number, y: number, w: number, h: number): CanvasGradient | string {
  if (grad.type !== "linear") return grad.stops[0]?.[1] ?? "transparent";
  return cssGradient(g, grad.deg, x, y, w, h, grad.stops.map((s) => s[1]), grad.stops.map((s) => s[0]));
}

/** A CSS `radial-gradient(<rx>% <ry>% at <cx>% <cy>%, …)` filling the box. */
function fillRadial(
  g: CanvasRenderingContext2D,
  rx: number,
  ry: number,
  cx: number,
  cy: number,
  stops: [number, string][],
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  const ox = x + w * cx;
  const oy = y + h * cy;
  const sx = Math.max(1e-3, w * rx);
  const sy = Math.max(1e-3, h * ry);
  g.save();
  g.translate(ox, oy);
  g.scale(sx, sy);
  const grad = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  stops.forEach(([o, c]) => grad.addColorStop(Math.min(1, Math.max(0, o)), c));
  g.fillStyle = grad;
  g.fillRect((x - ox) / sx, (y - oy) / sy, w / sx, h / sy);
  g.restore();
}

/** "#rrggbb" at an alpha, for the CSS `color-mix(… x%, transparent)`. */
function hexAlpha(hex: string, alpha: number): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

/** An offscreen layer the size of the card body (masks need their own canvas). */
function layer(w: number, h: number): { c: HTMLCanvasElement; l: CanvasRenderingContext2D } | null {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  const l = c.getContext("2d");
  return l ? { c, l } : null;
}

const TIER_BW = [0, 1.3, 1.45, 1.6, 1.7, 1.85, 2];
const ART_OVER = [0, 0.4, 0.55, 0.75, 0.95, 0.95, 0.95];
const EMB_SIZE = [0, 6, 6.5, 8, 8.5, 9.5, 10.5];

/** The rarity emblems of globals.css (`.sc-t*` --emb), in a 24 box. */
const EMBLEM: Record<string, { d: string; dots?: [number, number, number][]; outline?: boolean; evenodd?: boolean }> = {
  t1: { d: "M12 3.5 19.5 12 12 20.5 4.5 12Z", outline: true },
  t2: { d: "M12 3.5 19.5 12 12 20.5 4.5 12Z" },
  t3: { d: "M12 4.5 17.5 12 12 19.5 6.5 12Z M4.2 8.6 1.5 12l2.7 3.4L5 12Z M19.8 8.6 22.5 12l-2.7 3.4L19 12Z" },
  t4: { d: "M7 4h10l5 6-10 11L2 10Z M8 6 5.4 9.4h4.4L11 6Z M13 6l1.2 3.4h4.4L16 6Z M9.8 11.2 12 17.6l2.2-6.4Z", evenodd: true },
  t5: { d: "M12 1 14.4 9.6 23 12 14.4 14.4 12 23 9.6 14.4 1 12 9.6 9.6Z M12 8.6 14.6 12 12 15.4 9.4 12Z", evenodd: true },
  t6: { d: "M3 17.5h18L22.5 7l-5.6 4.4L12 3.5 7.1 11.4 1.5 7Z M3.2 19.2h17.6v2.3H3.2Z", dots: [[12, 3.2, 1.6], [1.6, 6.6, 1.4], [22.4, 6.6, 1.4]] },
  hofc: { d: "M3.5 19h17l1.3-8.6-5 3.8L12 8.5l-4.8 5.7-5-3.8Z M3.6 20.4h16.8v2H3.6Z M12 .8l1.2 2.6 2.8.3-2.1 1.9.6 2.8L12 7l-2.5 1.4.6-2.8L8 3.7l2.8-.3Z" },
  hof: {
    d: "M7 16h10l1-7-3.3 2.7L12 6.5l-2.7 5.2L6 9Z M7 17.2h10v1.6H7Z M4.6 5.5c-2.6 3.8-2.5 9 1.6 13.3l1-.9C3.8 14.3 3.6 9.6 5.8 6.3Z M19.4 5.5c2.6 3.8 2.5 9-1.6 13.3l-1-.9c3.4-3.6 3.6-8.3 1.4-11.6Z M2.6 9.2l2.2 1.2-.4 1.2-2.4-.6Z M21.4 9.2l-2.2 1.2.4 1.2 2.4-.6Z M2.8 13.6l2.3.4v1.2l-2.3-.1Z M21.2 13.6l-2.3.4v1.2l2.3-.1Z M8.6 21.6c1.2-.9 2.3-1.3 3.4-1.3s2.2.4 3.4 1.3l-.7.8c-.9-.6-1.8-.9-2.7-.9s-1.8.3-2.7.9Z",
    dots: [[12, 5.6, 1.1]],
  },
};

const SKIN_ROLE: Record<RoleKind, string> = {
  player: "rgba(96,165,250,0.5)",
  coach: "rgba(251,191,36,0.5)",
  sub: "rgba(52,211,153,0.5)",
  org: "rgba(255,255,255,0.25)",
};
const SKIN_ROLE_TEXT: Record<RoleKind, string> = {
  player: "#bfdbfe",
  coach: "#fde68a",
  sub: "#a7f3d0",
  org: "rgba(255,255,255,0.85)",
};

function drawPill(
  g: CanvasRenderingContext2D,
  fonts: ShareFonts,
  text: string,
  x: number,
  bottom: number,
  size: number,
  maxW: number,
  colors: { bg: string; fg: string; bd: string },
  align: "left" | "right",
): number {
  g.save();
  g.font = displayFont(fonts, size, 600);
  setTracking(g, 0.04, size);
  const padX = size * 0.6;
  const room = Math.max(0, maxW - padX * 2);
  // "Type · Rarity" that does not fit keeps the type, as the card does on a phone.
  let full = text.toUpperCase();
  if (g.measureText(full).width > room && full.includes(" · ")) full = full.split(" · ")[0];
  const label = fitText(g, full, room);
  const pw = g.measureText(label).width + padX * 2;
  const ph = size * 1.15 + size * 0.5;
  const px = align === "left" ? x : x - pw;
  roundRect(g, px, bottom - ph, pw, ph, size * 0.35);
  g.fillStyle = colors.bg;
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = colors.bd;
  g.stroke();
  g.fillStyle = colors.fg;
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.fillText(label, px + padX, bottom - ph / 2 + size * 0.05);
  g.restore();
  return pw;
}

/** A special card in its v8 skin (SpecialFace): the same layers, still. */
function drawSpecialCard(
  g: CanvasRenderingContext2D,
  fonts: ShareFonts,
  face: ShareCardFace,
  skin: ShareSkin,
  P: SkinPalette,
  images: Map<string, HTMLImageElement>,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  const s = w / 176;
  const tier = skin.tier;
  const bw = Math.max(1, TIER_BW[tier] * s * 1.15);
  const r = 14 * s;
  const isOrg = face.role === "org";
  const photo = !isOrg && face.photoUrl ? images.get(face.photoUrl) : undefined;
  const legendary = skin.palette === "legendary";

  // Glow (`.sc.sc-t*` box-shadow / the cut shapes' drop-shadow), then the border.
  g.save();
  g.shadowColor = legendary ? "rgba(94,234,212,0.42)" : tier >= 2 ? hexAlpha(P.tone, 0.26 + tier * 0.035) : "rgba(0,0,0,0.5)";
  g.shadowBlur = (tier >= 2 ? 6 + tier * 2.6 : 10) * s;
  skinShapePath(g, skin.shape, x, y, w, h, r);
  g.fillStyle = linearOf(g, P.border, x, y, w, h);
  g.fill();
  g.restore();
  if (tier >= 3) {
    skinShapePath(g, skin.shape, x, y, w, h, r);
    g.fillStyle = cssGradient(g, 150, x, y, w, h, ["rgba(255,255,255,0.38)", "rgba(255,255,255,0)", "rgba(255,255,255,0)", "rgba(255,255,255,0.28)"], [0, 0.16, 0.84, 1]);
    g.fill();
  }

  // The body: background, auras and art, clipped to the inner shape.
  const bx = x + bw;
  const by = y + bw;
  const bwid = w - bw * 2;
  const bh = h - bw * 2;
  g.save();
  skinShapePath(g, skin.shape, bx, by, bwid, bh, Math.max(2, r - bw));
  g.clip();
  if (P.bg.type === "radial") fillRadial(g, P.bg.rx, P.bg.ry, P.bg.cx, P.bg.cy, P.bg.stops, bx, by, bwid, bh);
  else {
    g.fillStyle = linearOf(g, P.bg, bx, by, bwid, bh);
    g.fillRect(bx, by, bwid, bh);
  }
  fillRadial(g, 0.54, 0.46, 0.18, 0.2, [[0, P.auraB], [0.68, "rgba(0,0,0,0)"]], bx, by, bwid, bh);
  fillRadial(g, 0.64, 0.5, 0.58, 0.34, [[0, P.auraA], [0.66, "rgba(0,0,0,0)"]], bx, by, bwid, bh);
  const art = images.get(P.art);
  if (art) g.drawImage(art, bx, by, bwid, bh);

  if (photo) {
    // `.sc-photo`: a wide ellipse keeps head and shoulders, fading before the plate.
    const L = layer(bwid, bh);
    if (L) {
      drawCover(L.l, photo, 0, 0, bwid, bh, 0.15);
      L.l.globalCompositeOperation = "destination-in";
      fillRadial(L.l, 0.78, 0.7, 0.54, 0.34, [[0, "#000"], [0.34, "#000"], [0.48, "rgba(0,0,0,0.92)"], [0.62, "rgba(0,0,0,0.74)"], [0.76, "rgba(0,0,0,0.48)"], [0.88, "rgba(0,0,0,0.22)"], [1, "rgba(0,0,0,0)"]], 0, 0, bwid, bh);
      const fade = L.l.createLinearGradient(0, 0, 0, bh);
      fade.addColorStop(0, "#000");
      fade.addColorStop(0.58, "#000");
      fade.addColorStop(0.74, "rgba(0,0,0,0.4)");
      fade.addColorStop(0.88, "rgba(0,0,0,0)");
      fade.addColorStop(1, "rgba(0,0,0,0)");
      L.l.fillStyle = fade;
      L.l.fillRect(0, 0, bwid, bh);
      g.drawImage(L.c, bx, by, bwid, bh);
    }
  } else {
    // `.sc-fallback`: the crest, lifted into the upper half.
    const logo = face.logoUrl ? images.get(face.logoUrl) : undefined;
    const box = (isOrg ? 88 : 72) * s;
    const cy = by + (bh * 0.68) / 2;
    if (logo) drawContained(g, logo, bx + (bwid - box) / 2, cy - box / 2, box, box);
  }
  if (!isOrg && art) {
    // `.sc-artover`: the art again over the photo, clear on the face.
    const L = layer(bwid, bh);
    if (L) {
      L.l.globalAlpha = ART_OVER[tier];
      L.l.drawImage(art, 0, 0, bwid, bh);
      L.l.globalAlpha = 1;
      L.l.globalCompositeOperation = "destination-in";
      fillRadial(L.l, 0.64, 0.56, 0.54, 0.32, [[0, "rgba(0,0,0,0)"], [0.24, "rgba(0,0,0,0.04)"], [0.4, "rgba(0,0,0,0.13)"], [0.54, "rgba(0,0,0,0.28)"], [0.68, "rgba(0,0,0,0.48)"], [0.82, "rgba(0,0,0,0.7)"], [0.92, "rgba(0,0,0,0.88)"], [1, "#000"]], 0, 0, bwid, bh);
      g.drawImage(L.c, bx, by, bwid, bh);
    }
  }

  // The rim (`.sc-body::before`): the card's dark tone close to the border.
  g.save();
  if (tier <= 2) {
    g.globalAlpha = 0.75;
    fillRadial(g, 0.74, 0.66, 0.54, 0.38, [[0.5, "rgba(0,0,0,0)"], [0.72, hexAlpha(P.edge, 0.35)], [0.9, hexAlpha(P.edge, 0.75)], [1, P.edge]], bx, by, bwid, bh);
  } else {
    g.globalAlpha = P.edgeO;
    fillRadial(g, 0.74, 0.66, 0.54, 0.38, [[0.56, "rgba(0,0,0,0)"], [0.72, hexAlpha(P.edge, 0.28)], [0.89, hexAlpha(P.edge, 0.82)], [1, P.edge]], bx, by, bwid, bh);
  }
  g.restore();

  // The plate (`.sc-plate`): the bottom fade and the left scrim, the ornament on top.
  const plate = g.createLinearGradient(0, by, 0, by + bh);
  plate.addColorStop(0, "rgba(0,0,0,0.06)");
  plate.addColorStop(0.14, "rgba(0,0,0,0)");
  plate.addColorStop(0.54, P.plate[0]);
  plate.addColorStop(0.74, P.plate[1]);
  plate.addColorStop(0.92, P.plate[2]);
  plate.addColorStop(1, P.plate[2]);
  g.fillStyle = plate;
  g.fillRect(bx, by, bwid, bh);
  g.fillStyle = cssGradient(g, 108, bx, by, bwid, bh, [P.scrim, "rgba(5,8,18,0.14)", "rgba(0,0,0,0)", "rgba(0,0,0,0)"], [0, 0.2, 0.36, 1]);
  g.fillRect(bx, by, bwid, bh);
  const orn = P.ornaments[skin.frame] ? images.get(P.ornaments[skin.frame]) : undefined;
  if (orn) g.drawImage(orn, bx, by, bwid, bh);
  // The foil's still: one soft diagonal of light.
  const holo = g.createLinearGradient(bx, by, bx + bwid, by + bh);
  holo.addColorStop(0, "rgba(255,255,255,0)");
  holo.addColorStop(0.4, "rgba(255,255,255,0)");
  holo.addColorStop(0.5, "rgba(255,255,255,0.09)");
  holo.addColorStop(0.6, "rgba(255,255,255,0)");
  holo.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = holo;
  g.fillRect(bx, by, bwid, bh);
  g.restore();

  // The rarity emblem, top centre, hung from the ornament's top line.
  const embKey = skin.palette === "hof" ? "hof" : skin.palette === "hofc" ? "hofc" : `t${tier}`;
  const emb = EMBLEM[embKey];
  if (emb && typeof Path2D !== "undefined") {
    const embS = skin.palette === "hof" ? 12 : EMB_SIZE[tier];
    const embY = skin.frame === "chamfer" ? 1.5 : skin.frame === "crown" || skin.frame === "royal" ? 3.33 : 1.6;
    const ew = (w * embS) / 100;
    const ex = x + w / 2 - ew / 2;
    const ey = y + (h * (embY - 0.105 * embS)) / 100;
    g.save();
    g.translate(ex, ey);
    g.scale(ew / 24, ew / 24);
    const path = new Path2D(emb.d);
    for (const [cx, cy, rr] of emb.dots ?? []) {
      path.moveTo(cx + rr, cy);
      path.arc(cx, cy, rr, 0, Math.PI * 2);
    }
    g.shadowColor = "rgba(0,0,0,0.9)";
    g.shadowBlur = (2 * 24) / ew;
    g.shadowOffsetY = 24 / ew;
    const fill = P.embFill
      ? linearOf(g, P.embFill, 0, 0, 24, 24)
      : cssGradient(g, 180, 0, 0, 24, 24, ["#ffffff", P.tone, P.edge], [0.1, 0.7, 1]);
    if (emb.outline) {
      g.strokeStyle = fill;
      g.lineWidth = 2.6;
      g.stroke(path);
    } else {
      g.fillStyle = fill;
      g.fill(path, emb.evenodd ? "evenodd" : "nonzero");
    }
    g.restore();
  }

  // HUD: the overall and role at the left, flag and crest in the corner.
  const pad = 12 * s;
  const left = bx + pad;
  const right = bx + bwid - pad;
  const valueSize = 31 * s;
  const valueY = by + pad + valueSize * 0.8;
  g.save();
  g.font = displayFont(fonts, valueSize, 700);
  g.textAlign = "left";
  g.textBaseline = "alphabetic";
  const vw = g.measureText(face.value).width;
  if (skin.palette === "hof") {
    g.shadowColor = "rgba(255,246,220,0.85)";
    g.shadowBlur = 4 * s;
  } else {
    g.shadowColor = "rgba(0,0,0,0.92)";
    g.shadowBlur = 4 * s;
    g.shadowOffsetY = 2 * s;
  }
  g.fillStyle = linearOf(g, P.ovr, left, valueY - valueSize * 0.8, Math.max(1, vw), valueSize);
  g.fillText(face.value, left, valueY);
  g.restore();

  const roleSize = 9 * s;
  const roleY = valueY + 5 * s;
  const roleH = roleSize + 4 * s;
  g.save();
  g.font = displayFont(fonts, roleSize, 700);
  setTracking(g, 0.12, roleSize);
  const role = fitText(g, face.roleLabel.toUpperCase(), bwid / 2);
  const roleW = g.measureText(role).width + 8 * s;
  roundRect(g, left, roleY, roleW, roleH, 3 * s);
  g.fillStyle = "rgba(4,7,16,0.6)";
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = SKIN_ROLE[face.role];
  g.stroke();
  g.fillStyle = SKIN_ROLE_TEXT[face.role];
  g.textBaseline = "middle";
  g.fillText(role, left + 4 * s, roleY + roleH / 2 + 0.5 * s);
  g.restore();

  let cornerY = by + pad;
  const flag = face.flagUrl ? images.get(face.flagUrl) : undefined;
  g.save();
  g.shadowColor = "rgba(0,0,0,0.9)";
  g.shadowBlur = 5 * s;
  g.shadowOffsetY = 2 * s;
  if (flag) {
    const fw = 22 * s;
    const fh = 15 * s;
    g.save();
    roundRect(g, right - fw, cornerY, fw, fh, 2.5 * s);
    g.clip();
    drawCover(g, flag, right - fw, cornerY, fw, fh, 0.5);
    g.restore();
    cornerY += fh + 6 * s;
  } else if (face.flagCode) {
    const cs = 11 * s;
    g.font = displayFont(fonts, cs, 700);
    setTracking(g, 0.06, cs);
    const code = face.flagCode.toUpperCase();
    const cw = g.measureText(code).width + 9 * s;
    const ch = cs * 1.55;
    roundRect(g, right - cw, cornerY, cw, ch, 3 * s);
    g.fillStyle = "rgba(4,7,16,0.6)";
    g.fill();
    g.strokeStyle = hexAlpha(P.tone, 0.7);
    g.stroke();
    g.fillStyle = "#ffffff";
    g.textBaseline = "middle";
    g.fillText(code, right - cw + 4.5 * s, cornerY + ch / 2 + 0.5 * s);
    resetTracking(g);
    cornerY += ch + 6 * s;
  }
  const crest = skin.crestUrl ? images.get(skin.crestUrl) : undefined;
  if (crest) {
    const cb = 26 * s;
    drawContained(g, crest, right - cb, cornerY, cb, cb);
  }
  g.restore();

  // The name plate: name and season, the accent line, title and org, the pills.
  const bottom = by + bh - pad - (skin.shape === "apex-sym" ? 3 * s : 0);
  const pillSize = 8.8 * s;
  const pillH = pillSize * 1.65;
  const titleSize = 10.5 * s;
  const titleY = bottom - pillH - 6 * s;
  const lineY = titleY - titleSize - 4 * s;
  const nameSize = 15 * s;
  const nameY = lineY - 4 * s;

  // Pills first, so the rarity pill knows how much room the buff leaves it.
  let buffW = 0;
  if (skin.buff) {
    buffW = drawPill(g, fonts, skin.buff, right, bottom, pillSize, bwid * 0.55, { bg: "rgba(52,211,153,0.16)", fg: "#6ee7b7", bd: "rgba(52,211,153,0.34)" }, "right");
  }
  drawPill(g, fonts, skin.pill, left, bottom, pillSize, right - left - (buffW ? buffW + 4 * s : 0), { bg: P.pill[0], fg: P.pill[1], bd: P.pill[2] }, "left");

  g.save();
  g.textAlign = "left";
  g.textBaseline = "alphabetic";
  g.font = textFont(fonts, titleSize, 600);
  setTracking(g, 0.08, titleSize);
  let sideW = 0;
  if (skin.side) {
    g.save();
    g.font = textFont(fonts, 9.5 * s, 400);
    resetTracking(g);
    const side = fitText(g, skin.side, (right - left) * 0.45);
    sideW = g.measureText(side).width;
    g.fillStyle = "rgba(255,255,255,0.5)";
    g.textAlign = "right";
    g.fillText(side, right, titleY);
    g.restore();
  }
  g.fillStyle = P.accent;
  g.fillText(fitText(g, skin.title.toUpperCase(), right - left - (sideW ? sideW + 6 * s : 0)), left, titleY);
  resetTracking(g);

  // The divider: the accent line, faded at both ends.
  g.globalAlpha = 0.5;
  g.fillStyle = linearOf(g, P.accentLine, left, lineY, right - left, 1);
  g.fillRect(left, lineY, right - left, Math.max(1, s));
  g.globalAlpha = 1;

  let seasonW = 0;
  if (skin.season) {
    g.save();
    g.font = displayFont(fonts, 9.5 * s, 600);
    setTracking(g, 0.08, 9.5 * s);
    seasonW = g.measureText(skin.season.toUpperCase()).width;
    g.fillStyle = "rgba(255,255,255,0.55)";
    g.textAlign = "right";
    g.fillText(skin.season.toUpperCase(), right, nameY);
    g.restore();
  }
  g.font = displayFont(fonts, nameSize, 700);
  setTracking(g, 0.055, nameSize);
  g.shadowColor = "rgba(0,0,0,0.95)";
  g.shadowBlur = 6 * s;
  g.shadowOffsetY = 2 * s;
  g.fillStyle = "#ffffff";
  g.fillText(fitText(g, face.name.toUpperCase(), right - left - (seasonW ? seasonW + 6 * s : 0)), left, nameY);
  resetTracking(g);
  g.restore();
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

export function makeCanvas(w: number, h: number): { canvas: HTMLCanvasElement; g: CanvasRenderingContext2D } {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("canvas 2d unavailable");
  g.imageSmoothingQuality = "high";
  return { canvas, g };
}

export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
}
