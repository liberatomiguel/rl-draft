#!/usr/bin/env node
/**
 * build-card-skins — the special cards' static skin art (v2.4, design v8).
 *
 *   npm run build:card-skins
 *
 * Writes, from the palettes below (ported from the approved design file
 * all-cards-blank-canvas-v8.html, SECTIONS + renderArtSvg + innerFrameSvg):
 *   public/cards/skins/<palette>.svg          the background art of a skin
 *   public/cards/skins/<palette>.<frame>.svg  the inner-frame ornament, per
 *                                             frame weight it is worn with
 *   src/app/cards.css                         one class per palette holding
 *                                             its colours as custom properties
 *                                             (`.sc-p-<palette>`), plus the
 *                                             ornament URL per frame weight
 *   src/generated/card-skins.json             the same colours, gradients
 *                                             parsed, for the share images'
 *                                             canvas (v2.3.10)
 *
 * Cards reference the SVGs through CSS (`background-image`), so a full
 * collection of ~300 specials inlines no SVG at all and the browser decodes
 * each file once. Everything is static: commit the output.
 *
 * The SHAPE, frame weight and effects level of a card come from its rarity
 * tier (src/components/cards/cardSkins.ts); the palette (colours + art) from
 * its rarity, or from its edition (Worlds MVP, Major MVP, Season MVP, Season
 * Edition) when one applies. So editions get an ornament per frame weight.
 */

import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_SVG = join(ROOT, "public", "cards", "skins");
const OUT_CSS = join(ROOT, "src", "app", "cards.css");
const OUT_JSON = join(ROOT, "src", "generated", "card-skins.json");

/** Frame weights (inner ornament), lightest to heaviest. */
const FRAMES = ["minimal", "brackets", "chamfer", "crown", "royal"];

/**
 * Palettes. `frames` = the ornament weights this palette is worn with (a
 * rarity palette has its own one; an edition every weight of the rarities it
 * can sit on). Colours verbatim from the design file.
 */
const PALETTES = {
  legendary: {
    frames: ["royal"],
    bg: "radial-gradient(82% 58% at 52% 27%, #7d6ff0 0%, #4f3fc8 24%, #2a1f86 48%, #120c44 72%, #05031a 90%, #010006 100%)",
    border: "linear-gradient(135deg, #ffffff 0%, #fff1c8 20%, #c9a95a 42%, #fffaf0 62%, #e9d08c 80%, #ffffff 100%)",
    orbit: "conic-gradient(from 0deg, transparent 0deg, #ffffff 22deg, #f3e2a6 58deg, transparent 108deg, transparent 180deg, #5eead4 214deg, transparent 260deg)",
    halo: "rgba(94,234,212,0.50)", auraA: "rgba(255,244,210,0.50)", auraB: "rgba(94,234,212,0.20)",
    plate: ["rgba(6,4,24,0)", "rgba(4,3,16,0.88)", "rgba(1,0,5,0.99)"], scrim: "rgba(4,3,16,0.62)",
    accent: "#fbefc8", accentLine: "linear-gradient(90deg, transparent, #5eead4 18%, #ffffff 50%, #e6cc86 82%, transparent)", mote: "#fffbeb",
    holo: ["rgba(255,244,210,0.32)", "rgba(94,234,212,0.24)", "rgba(255,255,255,0.24)"],
    ovr: "linear-gradient(170deg, #ffffff 0%, #fff6dc 32%, #f0dc9e 66%, #d2b264 100%)", ovrGlow: "rgba(255,240,200,0.55)",
    pill: ["rgba(243,226,166,0.18)", "#fff6dc", "rgba(243,226,166,0.60)"],
    stroke: ["#ffffff", "#fef08a", "#38bdf8", "#f5d0fe"], art: "prismaticCrown",
    // v2.4.3 (reference round, 18/12): tone, edge and emblem fill.
    tone: "#f3e2a6", edge: "#010006", edgeO: 1, glow: "#9ff3e6", embFill: "linear-gradient(180deg, #ffffff 8%, #f6e7b8 45%, #c9a95a 100%)", recolor: {"#67e8f9": "#7eeadb", "#fef08a": "#f3dfa0", "#f5d0fe": "#e6cc86", "#ffffff": "#fffaf0"},
  },
  mythic: {
    frames: ["crown"],
    // v2.4.4: the blank canvas's magma and magenta; a dark-red rim.
    bg: "radial-gradient(115% 80% at 58% 30%, #9d0b44 0%, #3d0620 48%, #10030c 100%)",
    border: "linear-gradient(140deg, #fbcfe8 0%, #f43f5e 28%, #701a75 56%, #ff2e63 82%, #fda4af 100%)",
    orbit: "conic-gradient(from 0deg, transparent 0deg, #fbcfe8 22deg, #ff2e63 60deg, transparent 108deg, transparent 180deg, #e879f9 214deg, transparent 265deg)",
    halo: "rgba(255,46,99,0.28)", auraA: "rgba(255,46,99,0.50)", auraB: "rgba(217,70,239,0.34)",
    plate: ["rgba(22,4,15,0)", "rgba(20,4,14,0.86)", "rgba(12,2,9,0.99)"], scrim: "rgba(20,4,14,0.68)",
    accent: "#f9a8d4", accentLine: "linear-gradient(90deg, transparent, #ff2e63 22%, #fdf2f8 50%, #d946ef 78%, transparent)", mote: "#fbcfe8",
    holo: ["rgba(255,46,99,0.28)", "rgba(232,121,249,0.26)", "rgba(251,146,60,0.22)"],
    ovr: "linear-gradient(170deg, #ffffff 0%, #fbcfe8 32%, #ff2e63 72%, #e879f9 100%)", ovrGlow: "rgba(255,46,99,0.50)",
    pill: ["rgba(255,46,99,0.20)", "#fbcfe8", "rgba(251,113,133,0.44)"],
    stroke: ["#fbcfe8", "#ff2e63", "#701a75", "#e879f9"], art: "crimsonBlades",
    tone: "#ff2e63", edge: "#5c0418", edgeO: 0.95, glow: "#ff2e63", embFill: "linear-gradient(180deg, #fff0f6 8%, #fbcfe8 40%, #ff2e63 100%)",
  },
  specialist: {
    frames: ["chamfer"],
    // v2.4.4: the blank canvas's arctic ice and chrome; a light-cyan rim.
    bg: "radial-gradient(115% 80% at 58% 30%, #0e5a7a 0%, #07223a 48%, #040c18 100%)",
    border: "linear-gradient(140deg, #ffffff 0%, #67e8f9 26%, #0c4a6e 54%, #bae6fd 80%, #ffffff 100%)",
    orbit: "conic-gradient(from 0deg, transparent 0deg, #ffffff 22deg, #67e8f9 58deg, transparent 108deg)",
    halo: "rgba(103,232,249,0.24)", auraA: "rgba(103,232,249,0.48)", auraB: "rgba(148,163,184,0.28)",
    plate: ["rgba(5,18,32,0)", "rgba(5,16,30,0.86)", "rgba(3,9,18,0.99)"], scrim: "rgba(5,16,30,0.68)",
    accent: "#a5f3fc", accentLine: "linear-gradient(90deg, transparent, #06b6d4 22%, #ffffff 50%, #38bdf8 78%, transparent)", mote: "#f0f9ff",
    holo: ["rgba(103,232,249,0.26)", "rgba(255,255,255,0.26)", "rgba(129,140,248,0.22)"],
    ovr: "linear-gradient(170deg, #ffffff 0%, #cffafe 36%, #22d3ee 74%, #e2e8f0 100%)", ovrGlow: "rgba(103,232,249,0.46)",
    pill: ["rgba(103,232,249,0.16)", "#cffafe", "rgba(103,232,249,0.42)"],
    stroke: ["#ffffff", "#67e8f9", "#0e7490", "#bae6fd"], art: "uclStar",
    tone: "#67e8f9", edge: "#0e7490", edgeO: 0.85, glow: "#a5f3fc",
  },
  epic: {
    frames: ["chamfer"],
    // v2.4.4: the blank canvas's violet nebula and turquoise; a purple rim.
    bg: "radial-gradient(115% 80% at 58% 30%, #4b1d96 0%, #1a1045 48%, #070818 100%)",
    border: "linear-gradient(145deg, #99f6e4 0%, #8b5cf6 32%, #311068 58%, #2dd4bf 86%, #ddd6fe 100%)",
    orbit: "none",
    halo: "rgba(139,92,246,0.23)", auraA: "rgba(167,139,250,0.46)", auraB: "rgba(45,212,191,0.34)",
    plate: ["rgba(14,8,34,0)", "rgba(13,8,32,0.86)", "rgba(7,5,20,0.99)"], scrim: "rgba(12,8,30,0.68)",
    accent: "#ddd6fe", accentLine: "linear-gradient(90deg, transparent, #2dd4bf 22%, #ede9fe 50%, #8b5cf6 78%, transparent)", mote: "#ccfbf1",
    holo: ["rgba(45,212,191,0.24)", "rgba(167,139,250,0.26)", "rgba(244,114,182,0.20)"],
    ovr: "linear-gradient(170deg, #ffffff 0%, #ddd6fe 36%, #8b5cf6 72%, #2dd4bf 100%)", ovrGlow: "rgba(139,92,246,0.44)",
    pill: ["rgba(139,92,246,0.20)", "#ede9fe", "rgba(167,139,250,0.42)"],
    stroke: ["#99f6e4", "#a78bfa", "#3b0764", "#2dd4bf"], art: "prismShards",
    tone: "#8b5cf6", edge: "#2a0a63", edgeO: 0.95, glow: "#a78bfa",
  },
  breakout: {
    frames: ["brackets"],
    // v2.4.4: the blank canvas's teal and yellow bolt; the rc.6 rim (tiers 1-2).
    bg: "radial-gradient(115% 80% at 58% 30%, #125d69 0%, #092b3a 48%, #050f16 100%)",
    border: "linear-gradient(145deg, #fef9c3 0%, #facc15 26%, #0f766e 54%, #2dd4bf 80%, #fef08a 100%)",
    orbit: "none",
    halo: "rgba(250,204,21,0.20)", auraA: "rgba(250,204,21,0.44)", auraB: "rgba(45,212,191,0.34)",
    plate: ["rgba(6,18,26,0)", "rgba(6,17,25,0.86)", "rgba(4,10,16,0.99)"], scrim: "rgba(6,18,26,0.68)",
    accent: "#fde047", accentLine: "linear-gradient(90deg, transparent, #2dd4bf 22%, #fef9c3 50%, #facc15 78%, transparent)", mote: "#fef08a",
    holo: ["rgba(250,204,21,0.22)", "rgba(45,212,191,0.22)", "rgba(254,249,195,0.20)"],
    ovr: "linear-gradient(170deg, #fefce8 0%, #fef08a 40%, #facc15 78%, #2dd4bf 100%)", ovrGlow: "rgba(250,204,21,0.40)",
    pill: ["rgba(250,204,21,0.18)", "#fef08a", "rgba(250,204,21,0.42)"],
    stroke: ["#fef9c3", "#facc15", "#0f766e", "#2dd4bf"], art: "voltBolts",
    tone: "#facc15", edge: "#04141c",
  },
  rare: {
    frames: ["minimal"],
    bg: "radial-gradient(115% 80% at 58% 30%, #2d4166 0%, #151f36 50%, #090d18 100%)",
    border: "linear-gradient(150deg, #f1f5f9 0%, #94a3b8 34%, #334155 62%, #cbd5e1 100%)",
    orbit: "none",
    halo: "rgba(148,163,184,0.18)", auraA: "rgba(148,163,184,0.36)", auraB: "rgba(96,165,250,0.22)",
    plate: ["rgba(10,14,24,0)", "rgba(10,14,24,0.86)", "rgba(6,9,16,0.99)"], scrim: "rgba(9,13,22,0.68)",
    accent: "#cbd5e1", accentLine: "linear-gradient(90deg, transparent, #64748b 24%, #f1f5f9 50%, #60a5fa 76%, transparent)", mote: "#e2e8f0",
    holo: ["rgba(226,232,240,0.20)", "rgba(96,165,250,0.18)", "rgba(255,255,255,0.20)"],
    ovr: "linear-gradient(170deg, #ffffff 0%, #e2e8f0 42%, #94a3b8 88%)", ovrGlow: "rgba(148,163,184,0.34)",
    pill: ["rgba(148,163,184,0.18)", "#e2e8f0", "rgba(148,163,184,0.38)"],
    stroke: ["#f1f5f9", "#94a3b8", "#334155", "#cbd5e1"], art: "brushedSteel",
    // v2.4.3 (reference round, 18/12): tone, edge and emblem fill.
    tone: "#cbd5e1", edge: "#070b14",
  },
  hof: {
    frames: ["royal"],
    bg: "linear-gradient(170deg, #ffffff 0%, #f8f3e7 44%, #e9dbb6 74%, #a8823a 100%)",
    border: "linear-gradient(135deg, #ffffff 0%, #f3e3b0 20%, #6e4a10 40%, #fffaf0 60%, #8a6420 80%, #ffffff 100%)",
    orbit: "conic-gradient(from 0deg, transparent 0deg, #ffffff 28deg, #f5c342 66deg, transparent 114deg, transparent 180deg, #ffffff 214deg, #ca8a04 248deg, transparent 288deg)",
    halo: "rgba(212,168,70,0.42)", auraA: "rgba(255,255,255,0.40)", auraB: "rgba(168,124,40,0.26)",
    plate: ["rgba(18,13,6,0)", "rgba(14,10,5,0.86)", "rgba(8,6,3,0.99)"], scrim: "rgba(255,253,245,0.42)",
    accent: "#fde68a", accentLine: "linear-gradient(90deg, transparent, #a16207 18%, #ffffff 50%, #a16207 82%, transparent)", mote: "#fffbeb",
    holo: ["rgba(255,250,220,0.26)", "rgba(245,195,66,0.26)", "rgba(255,255,255,0.28)"],
    // v2.4.1: bright white-gold (the dark ink was for the cutout light top).
    ovr: "linear-gradient(170deg, #e2b553 0%, #a8761f 42%, #7a5212 74%, #5a3b0b 100%)", ovrGlow: "rgba(255,232,170,0.55)",
    pill: ["rgba(254,243,199,0.18)", "#fffbeb", "rgba(245,195,66,0.50)"],
    stroke: ["#8c6218", "#dfb043", "#402b09", "#f6df98"], art: "hofWhiteGoldCutout",
    // v2.4.3 (reference round, 18/12): tone, edge and emblem fill.
    tone: "#f0d48a", edge: "#5a3d0c", edgeO: 0.66, embFill: "linear-gradient(180deg, #ffffff 0%, #fbf3dc 38%, #e9d39e 72%, #c2a05a 100%)",
  },
  hofc: {
    frames: ["royal"],
    bg: "radial-gradient(80% 56% at 52% 27%, #5a86ff 0%, #2456ff 24%, #0c34c4 48%, #03186a 72%, #010626 90%, #000208 100%)",
    border: "linear-gradient(135deg, #fff8d8 0%, #f4c84c 14%, #9e6c0c 30%, #ffe597 47%, #c58f22 64%, #fff3c2 82%, #946209 100%)",
    orbit: "conic-gradient(from 0deg, transparent 0deg, #fef9c3 22deg, #f59e0b 58deg, transparent 106deg, transparent 180deg, #60a5fa 214deg, transparent 266deg)",
    halo: "rgba(240,183,47,0.34)", auraA: "rgba(150,190,255,0.40)", auraB: "rgba(255,214,110,0.24)",
    plate: ["rgba(0,6,30,0)", "rgba(0,4,20,0.88)", "rgba(0,1,8,0.99)"], scrim: "rgba(0,4,20,0.62)",
    accent: "#f2d27a", accentLine: "linear-gradient(90deg, transparent, #2350c0 18%, #fef9c3 50%, #d97706 82%, transparent)", mote: "#fef9c3",
    holo: ["rgba(250,204,21,0.28)", "rgba(96,165,250,0.28)", "rgba(255,255,255,0.26)"],
    ovr: "linear-gradient(170deg, #fff8dc 0%, #f6d06a 36%, #e0a82e 70%, #b07d16 100%)", ovrGlow: "rgba(246,208,106,0.50)",
    pill: ["rgba(240,183,47,0.18)", "#fbe3a0", "rgba(240,183,47,0.55)"],
    stroke: ["#fef9c3", "#f59e0b", "#1e3a8a", "#93c5fd"], art: "hofSapphireVault",
    // v2.4.3 (reference round, 18/12): tone, edge and emblem fill.
    tone: "#d9a12a", edge: "#00030f", edgeO: 1, glow: "#8fb0ff", embFill: "linear-gradient(180deg, #fff6d8 8%, #f2d27a 45%, #c9962f 100%)", recolor: {"#fef08a": "#f6d06a", "#f59e0b": "#e3a92a", "#3b82f6": "#7aa2ff"},
  },
  national: {
    frames: ["crown"],
    bg: "radial-gradient(82% 58% at 50% 30%, #1fa577 0%, #137a55 26%, #0f4a2e 50%, #0b2214 74%, #030a05 92%, #000201 100%)",
    border: "linear-gradient(135deg, #fef9c3 0%, #eab308 24%, #854d0e 48%, #10b981 72%, #facc15 92%, #fef08a 100%)",
    orbit: "conic-gradient(from 0deg, transparent 0deg, #fef9c3 22deg, #eab308 60deg, transparent 108deg, transparent 180deg, #34d399 214deg, transparent 265deg)",
    halo: "rgba(234,179,8,0.28)", auraA: "rgba(250,204,21,0.48)", auraB: "rgba(16,185,129,0.34)",
    plate: ["rgba(4,3,6,0)", "rgba(3,2,4,0.88)", "rgba(0,0,1,0.99)"], scrim: "rgba(3,2,4,0.62)",
    accent: "#fde047", accentLine: "linear-gradient(90deg, transparent, #10b981 18%, #fef9c3 50%, #ca8a04 82%, transparent)", mote: "#fef08a",
    holo: ["rgba(250,204,21,0.28)", "rgba(52,211,153,0.26)", "rgba(255,255,255,0.26)"],
    ovr: "linear-gradient(170deg, #fefce8 0%, #fde047 34%, #ca8a04 72%, #fef08a 100%)", ovrGlow: "rgba(234,179,8,0.50)",
    pill: ["rgba(234,179,8,0.20)", "#fef08a", "rgba(250,204,21,0.48)"],
    stroke: ["#fef9c3", "#eab308", "#065f46", "#34d399"], art: "fifae24",
    // v2.4.3 (reference round, 18/12): tone, edge and emblem fill.
    tone: "#eab308", edge: "#000a05", edgeO: 1,
  },
  wings: {
    frames: ["crown"],
    bg: "radial-gradient(82% 58% at 50% 30%, #ff8a3d 0%, #d4581a 24%, #7a2e0c 50%, #2e1206 74%, #0c0402 92%, #020100 100%)",
    border: "linear-gradient(135deg, #f8fafc 0%, #fb923c 28%, #57240c 54%, #e2e8f0 80%, #f97316 100%)",
    orbit: "conic-gradient(from 0deg, transparent 0deg, #ffffff 22deg, #fb923c 60deg, transparent 108deg, transparent 180deg, #cbd5e1 214deg, transparent 265deg)",
    halo: "rgba(251,146,60,0.27)", auraA: "rgba(251,146,60,0.48)", auraB: "rgba(203,213,225,0.26)",
    plate: ["rgba(4,3,6,0)", "rgba(3,2,4,0.88)", "rgba(0,0,1,0.99)"], scrim: "rgba(3,2,4,0.62)",
    accent: "#fed7aa", accentLine: "linear-gradient(90deg, transparent, #f97316 22%, #f8fafc 50%, #fb923c 78%, transparent)", mote: "#f8fafc",
    holo: ["rgba(251,146,60,0.26)", "rgba(255,255,255,0.24)", "rgba(253,224,71,0.22)"],
    ovr: "linear-gradient(170deg, #ffffff 0%, #e2e8f0 32%, #fb923c 74%, #f97316 100%)", ovrGlow: "rgba(249,115,22,0.48)",
    pill: ["rgba(249,115,22,0.18)", "#ffedd5", "rgba(226,232,240,0.40)"],
    stroke: ["#f8fafc", "#fb923c", "#57240c", "#e2e8f0"], art: "apexWingsCentered",
    // v2.4.3 (reference round, 18/12): tone, edge and emblem fill.
    tone: "#fb923c", edge: "#050200", edgeO: 1,
  },
  community: {
    frames: ["chamfer"],
    bg: "radial-gradient(82% 58% at 54% 27%, #2fe0a6 0%, #10a678 24%, #075c46 50%, #032a22 74%, #010d0b 92%, #000302 100%)",
    border: "linear-gradient(140deg, #a7f3d0 0%, #10b981 30%, #064e3b 58%, #22d3ee 86%, #ecfdf5 100%)",
    orbit: "none",
    halo: "rgba(16,185,129,0.24)", auraA: "rgba(52,211,153,0.46)", auraB: "rgba(34,211,238,0.32)",
    plate: ["rgba(4,3,6,0)", "rgba(3,2,4,0.88)", "rgba(0,0,1,0.99)"], scrim: "rgba(3,2,4,0.62)",
    accent: "#6ee7b7", accentLine: "linear-gradient(90deg, transparent, #22d3ee 20%, #ecfdf5 50%, #10b981 80%, transparent)", mote: "#a7f3d0",
    holo: ["rgba(52,211,153,0.26)", "rgba(34,211,238,0.26)", "rgba(255,255,255,0.22)"],
    ovr: "linear-gradient(170deg, #ffffff 0%, #a7f3d0 36%, #10b981 76%, #22d3ee 100%)", ovrGlow: "rgba(16,185,129,0.44)",
    pill: ["rgba(16,185,129,0.18)", "#a7f3d0", "rgba(52,211,153,0.44)"],
    stroke: ["#ecfdf5", "#34d399", "#064e3b", "#22d3ee"], art: "livePulse",
    // v2.4.3 (reference round, 18/12): tone, edge and emblem fill.
    tone: "#34d399", edge: "#000604", edgeO: 1,
  },
  legacy: {
    frames: ["chamfer"],
    bg: "radial-gradient(82% 58% at 52% 27%, #3f6aa8 0%, #24497e 24%, #14294d 50%, #0a1428 74%, #03060f 92%, #010204 100%)",
    border: "linear-gradient(140deg, #fde68a 0%, #b48a3e 32%, #1e293b 60%, #d4a853 86%, #fef3c7 100%)",
    orbit: "none",
    halo: "rgba(212,168,83,0.22)", auraA: "rgba(212,168,83,0.40)", auraB: "rgba(59,130,246,0.28)",
    plate: ["rgba(4,3,6,0)", "rgba(3,2,4,0.88)", "rgba(0,0,1,0.99)"], scrim: "rgba(3,2,4,0.62)",
    accent: "#f3d58d", accentLine: "linear-gradient(90deg, transparent, #b48a3e 22%, #fef3c7 50%, #60a5fa 78%, transparent)", mote: "#fef3c7",
    holo: ["rgba(243,213,141,0.24)", "rgba(96,165,250,0.22)", "rgba(255,255,255,0.22)"],
    ovr: "linear-gradient(170deg, #fffbeb 0%, #f3d58d 40%, #b48a3e 84%)", ovrGlow: "rgba(212,168,83,0.42)",
    pill: ["rgba(180,138,62,0.20)", "#fef3c7", "rgba(212,168,83,0.44)"],
    stroke: ["#fef3c7", "#d4a853", "#1e3a5f", "#93c5fd"], art: "legacyCrest",
    // v2.4.3 (reference round, 18/12): tone, edge and emblem fill.
    tone: "#d4a853", edge: "#010309", edgeO: 1, glow: "#f0cf7a",
  },
  // Not in the design file: derived for the secret Creator card. Rose and
  // violet, worn at the Wings tier (apex shape, crown frame, polychrome).
  creator: {
    frames: ["crown"],
    bg: "radial-gradient(82% 58% at 52% 27%, #e040c8 0%, #a8189c 24%, #5c0b58 50%, #240622 74%, #0a0209 92%, #020002 100%)",
    border: "linear-gradient(135deg, #fdf4ff 0%, #ec4899 28%, #581c87 54%, #c084fc 80%, #fbcfe8 100%)",
    orbit: "conic-gradient(from 0deg, transparent 0deg, #fdf4ff 22deg, #ec4899 60deg, transparent 108deg, transparent 180deg, #c084fc 214deg, transparent 265deg)",
    halo: "rgba(236,72,153,0.28)", auraA: "rgba(236,72,153,0.46)", auraB: "rgba(168,85,247,0.38)",
    plate: ["rgba(4,3,6,0)", "rgba(3,2,4,0.88)", "rgba(0,0,1,0.99)"], scrim: "rgba(3,2,4,0.62)",
    accent: "#f9a8d4", accentLine: "linear-gradient(90deg, transparent, #ec4899 20%, #fdf4ff 50%, #a855f7 80%, transparent)", mote: "#fbcfe8",
    holo: ["rgba(236,72,153,0.26)", "rgba(168,85,247,0.26)", "rgba(255,255,255,0.22)"],
    ovr: "linear-gradient(170deg, #ffffff 0%, #fbcfe8 34%, #ec4899 72%, #a855f7 100%)", ovrGlow: "rgba(236,72,153,0.48)",
    pill: ["rgba(236,72,153,0.20)", "#fce7f3", "rgba(244,114,182,0.44)"],
    stroke: ["#fdf4ff", "#f472b6", "#581c87", "#c084fc"], art: "prismShards",
    // v2.4.3 (reference round, 18/12): tone, edge and emblem fill.
    tone: "#f472b6", edge: "#050004", edgeO: 1,
  },
  // v2.4.2: the Worlds / Major / Season MVP and Season Edition palettes were
  // retired (an award is a label, the look is the rarity's).
};

const SVG_OPEN = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 435" preserveAspectRatio="none">';

/** Background art per design (renderArtSvg, fixed ids: each file is its own document). */
function artSvg(art, [c0, c1, c2, c3]) {
  switch (art) {
    case "prismaticCrown":
      return `${SVG_OPEN}<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#67e8f9" stop-opacity="0.54"/><stop offset="48%" stop-color="#fef08a" stop-opacity="0.34"/><stop offset="100%" stop-color="#f5d0fe" stop-opacity="0"/></linearGradient><linearGradient id="b" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f5d0fe" stop-opacity="0.50"/><stop offset="55%" stop-color="#fef08a" stop-opacity="0.24"/><stop offset="100%" stop-color="#67e8f9" stop-opacity="0"/></linearGradient></defs>
        <polygon points="158,150 0,0 135,0" fill="url(#a)"/><polygon points="158,150 205,0 300,0 300,140" fill="url(#b)"/><polygon points="158,150 0,155 0,275" fill="url(#b)" opacity="0.62"/>
        <polygon points="158,18 282,144 158,270 34,144" fill="none" stroke="#ffffff" stroke-opacity="0.50" stroke-width="1.5"/>
        <polygon points="158,46 254,144 158,242 62,144" fill="none" stroke="#fef08a" stroke-opacity="0.44" stroke-width="1.2"/>
        <polyline points="34,144 158,18 282,144" fill="none" stroke="#67e8f9" stroke-opacity="0.58" stroke-width="1.4"/>
        <path d="M-15,244 Q150,82 315,172" fill="none" stroke="#ffffff" stroke-opacity="0.60" stroke-width="1.8"/></svg>`;
    case "hofWhiteGoldCutout":
      return `${SVG_OPEN}<defs>
        <radialGradient id="s" cx="54%" cy="32%" r="58%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.96"/><stop offset="42%" stop-color="#fef7df" stop-opacity="0.52"/><stop offset="78%" stop-color="#d4a438" stop-opacity="0.16"/><stop offset="100%" stop-color="#785212" stop-opacity="0"/></radialGradient>
        <linearGradient id="r" x1="0.5" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.88"/><stop offset="55%" stop-color="#ecc86a" stop-opacity="0.28"/><stop offset="100%" stop-color="#a1721c" stop-opacity="0"/></linearGradient>
        <linearGradient id="v" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3d2c12" stop-opacity="0.34"/><stop offset="48%" stop-color="#6b4e1e" stop-opacity="0.18"/><stop offset="100%" stop-color="#2b1e0a" stop-opacity="0.30"/></linearGradient>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff8d6" stop-opacity="0.92"/><stop offset="45%" stop-color="#d4a235" stop-opacity="0.72"/><stop offset="100%" stop-color="#855a10" stop-opacity="0.55"/></linearGradient></defs>
        <rect width="300" height="310" fill="url(#s)"/>
        <polygon points="154,148 92,0 216,0" fill="url(#r)" opacity="0.85"/><polygon points="154,148 0,18 60,0" fill="url(#r)" opacity="0.65"/><polygon points="154,148 248,0 300,26" fill="url(#r)" opacity="0.65"/><polygon points="154,148 0,148 0,218" fill="url(#r)" opacity="0.40"/><polygon points="154,148 300,136 300,214" fill="url(#r)" opacity="0.40"/>
        <path d="M-12,62 C44,78 72,114 128,108 C180,102 222,48 312,26" fill="none" stroke="url(#v)" stroke-width="4.2"/>
        <path d="M-12,64 C44,80 72,116 128,110 C180,104 222,50 312,28" fill="none" stroke="url(#g)" stroke-width="0.9"/>
        <path d="M22,0 C58,48 34,122 86,178 C132,226 226,184 310,214" fill="none" stroke="url(#v)" stroke-width="2.8"/>
        <path d="M23,0 C59,49 35,123 87,179 C133,227 227,185 311,215" fill="none" stroke="#d4a235" stroke-opacity="0.42" stroke-width="0.8"/>
        <path d="M232,0 C212,62 244,108 298,148" fill="none" stroke="#473314" stroke-opacity="0.26" stroke-width="2.2"/>
        <path d="M-8,196 C64,174 114,224 192,204 C244,190 276,154 312,164" fill="none" stroke="#36250e" stroke-opacity="0.24" stroke-width="2.0"/>
        <circle cx="154" cy="148" r="108" fill="none" stroke="url(#g)" stroke-width="1.5"/>
        <circle cx="154" cy="148" r="96" fill="none" stroke="#b88826" stroke-opacity="0.42" stroke-width="0.9" stroke-dasharray="6 5"/>
        <polygon points="154,28 262,148 154,268 46,148" fill="none" stroke="url(#g)" stroke-width="1.15" opacity="0.72"/>
        <path d="M-16,248 Q150,92 316,174" fill="none" stroke="url(#g)" stroke-width="2.0"/>
        <path d="M-16,260 Q150,104 316,186" fill="none" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.0"/></svg>`;
    case "hofSapphireVault":
      return `${SVG_OPEN}<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a" stop-opacity="0.52"/><stop offset="55%" stop-color="#3b82f6" stop-opacity="0.24"/><stop offset="100%" stop-color="#0f172a" stop-opacity="0"/></linearGradient></defs>
        <polygon points="150,152 96,0 204,0" fill="url(#a)"/><polygon points="150,152 0,24 58,0" fill="url(#a)" opacity="0.68"/><polygon points="150,152 242,0 300,24" fill="url(#a)" opacity="0.68"/>
        <circle cx="150" cy="150" r="106" fill="none" stroke="#f59e0b" stroke-opacity="0.46" stroke-width="1.4"/>
        <polygon points="150,24 264,150 150,276 36,150" fill="none" stroke="#fef08a" stroke-opacity="0.48" stroke-width="1.4"/>
        <path d="M-15,246 Q150,92 315,176" fill="none" stroke="#fef08a" stroke-opacity="0.52" stroke-width="1.6"/>
        <path d="M18,236 C4,118 108,34 214,52 C292,66 320,150 268,214" fill="none" stroke="#9fc0ff" stroke-opacity="0.16" stroke-width="9"/>
        <path d="M18,236 C4,118 108,34 214,52 C292,66 320,150 268,214" fill="none" stroke="#e6efff" stroke-opacity="0.62" stroke-width="1.3"/>
        <path d="M44,262 C34,160 126,82 222,96 C276,104 298,150 282,192" fill="none" stroke="#fef08a" stroke-opacity="0.42" stroke-width="1"/></svg>`;
    case "crimsonBlades":
      return `${SVG_OPEN}<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c0}" stop-opacity="0.56"/><stop offset="44%" stop-color="${c1}" stop-opacity="0.36"/><stop offset="100%" stop-color="${c2}" stop-opacity="0"/></linearGradient></defs>
        <polygon points="0,122 250,0 300,0 0,218" fill="url(#a)"/><polygon points="32,298 300,62 300,148 108,320" fill="url(#a)" opacity="0.88"/><polygon points="0,24 146,0 0,98" fill="${c3}" opacity="0.28"/>
        <line x1="-10" y1="220" x2="310" y2="22" stroke="${c0}" stroke-opacity="0.72" stroke-width="2.0"/><line x1="-10" y1="244" x2="310" y2="48" stroke="${c3}" stroke-opacity="0.56" stroke-width="1.4"/></svg>`;
    case "uclStar":
      return `${SVG_OPEN}<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c0}" stop-opacity="0.50"/><stop offset="60%" stop-color="${c1}" stop-opacity="0.26"/><stop offset="100%" stop-color="${c3}" stop-opacity="0.06"/></linearGradient></defs>
        <polygon points="168,24 196,116 288,116 214,174 244,264 168,208 92,264 122,174 48,116 140,116" fill="url(#a)" stroke="${c0}" stroke-opacity="0.48" stroke-width="1.4"/>
        <circle cx="168" cy="152" r="102" fill="none" stroke="${c1}" stroke-opacity="0.40" stroke-width="1.5" stroke-dasharray="12 6"/>
        <circle cx="168" cy="152" r="136" fill="none" stroke="${c3}" stroke-opacity="0.28" stroke-width="1.1"/></svg>`;
    case "prismShards":
      return `${SVG_OPEN}<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c0}" stop-opacity="0.54"/><stop offset="52%" stop-color="${c1}" stop-opacity="0.34"/><stop offset="100%" stop-color="${c2}" stop-opacity="0"/></linearGradient><linearGradient id="b" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${c3}" stop-opacity="0.48"/><stop offset="100%" stop-color="${c2}" stop-opacity="0"/></linearGradient></defs>
        <polygon points="192,0 300,0 300,188 148,126" fill="url(#a)"/><polygon points="0,54 164,152 64,296 0,242" fill="url(#b)"/><polygon points="88,0 194,116 112,172 42,58" fill="${c0}" opacity="0.22"/>
        <polyline points="42,58 112,172 216,124 288,32" fill="none" stroke="${c0}" stroke-opacity="0.68" stroke-width="1.6"/></svg>`;
    case "voltBolts":
      return `${SVG_OPEN}<defs><linearGradient id="a" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.06"/><stop offset="52%" stop-color="#facc15" stop-opacity="0.36"/><stop offset="100%" stop-color="#fef08a" stop-opacity="0.60"/></linearGradient></defs>
        <polygon points="24,320 92,0 140,0 72,320" fill="url(#a)" opacity="0.68"/><polygon points="144,320 212,0 268,0 200,320" fill="url(#a)" opacity="0.90"/>
        <polyline points="236,12 188,108 232,108 164,232" fill="none" stroke="#fef08a" stroke-opacity="0.80" stroke-width="3.0"/>
        <polyline points="248,26 206,114 246,114 190,224" fill="none" stroke="#2dd4bf" stroke-opacity="0.60" stroke-width="1.7"/></svg>`;
    case "brushedSteel":
      return `${SVG_OPEN}<defs><pattern id="a" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="12" stroke="#e2e8f0" stroke-opacity="0.14" stroke-width="1"/></pattern></defs>
        <rect width="300" height="320" fill="url(#a)"/><polygon points="120,0 300,0 300,160 40,240" fill="#94a3b8" opacity="0.18"/>
        <line x1="-10" y1="210" x2="310" y2="48" stroke="#f1f5f9" stroke-opacity="0.40" stroke-width="1.3"/></svg>`;
    case "fifae24":
      return `${SVG_OPEN}<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef9c3" stop-opacity="0.52"/><stop offset="55%" stop-color="#eab308" stop-opacity="0.24"/><stop offset="100%" stop-color="#10b981" stop-opacity="0"/></linearGradient></defs>
        <polygon points="150,156 102,0 198,0" fill="url(#a)"/><polygon points="150,156 0,20 56,0" fill="url(#a)" opacity="0.68"/><polygon points="150,156 244,0 300,20" fill="url(#a)" opacity="0.68"/>
        <polygon points="150,26 264,156 150,286 36,156" fill="none" stroke="#facc15" stroke-opacity="0.46" stroke-width="1.5"/>
        <polygon points="150,54 236,156 150,258 64,156" fill="none" stroke="#34d399" stroke-opacity="0.34" stroke-width="1.1"/></svg>`;
    case "apexWingsCentered":
      return `${SVG_OPEN}<defs><linearGradient id="a" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#7c2d12" stop-opacity="0.04"/><stop offset="50%" stop-color="#fb923c" stop-opacity="0.36"/><stop offset="100%" stop-color="#f8fafc" stop-opacity="0.52"/></linearGradient></defs>
        <polygon points="150,218 14,32 82,8 150,152" fill="url(#a)"/><polygon points="150,218 286,32 218,8 150,152" fill="url(#a)"/>
        <polygon points="150,242 0,104 34,82 150,196" fill="url(#a)" opacity="0.74"/><polygon points="150,242 300,104 266,82 150,196" fill="url(#a)" opacity="0.74"/>
        <path d="M8,162 Q150,236 292,162" fill="none" stroke="#f8fafc" stroke-opacity="0.54" stroke-width="1.7"/>
        <path d="M8,132 Q150,210 292,132" fill="none" stroke="#fb923c" stroke-opacity="0.68" stroke-width="2.0"/></svg>`;
    case "livePulse":
      return `${SVG_OPEN}<defs><pattern id="a" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#34d399" fill-opacity="0.18"/></pattern></defs>
        <rect width="300" height="310" fill="url(#a)"/>
        <circle cx="164" cy="148" r="56" fill="none" stroke="#34d399" stroke-opacity="0.42" stroke-width="1.4"/>
        <circle cx="164" cy="148" r="96" fill="none" stroke="#22d3ee" stroke-opacity="0.34" stroke-width="1.2" stroke-dasharray="10 6"/>
        <circle cx="164" cy="148" r="136" fill="none" stroke="#a7f3d0" stroke-opacity="0.22" stroke-width="1.0"/>
        <polyline points="0,198 86,198 112,148 134,220 158,124 182,198 300,198" fill="none" stroke="#34d399" stroke-opacity="0.52" stroke-width="1.8"/></svg>`;
    case "legacyCrest":
      return `${SVG_OPEN}<defs><pattern id="a" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="16" stroke="#f3d58d" stroke-opacity="0.10" stroke-width="1"/></pattern></defs>
        <rect width="300" height="310" fill="url(#a)"/>
        <path d="M150,28 L244,68 L232,188 L150,256 L68,188 L56,68 Z" fill="none" stroke="#d4a853" stroke-opacity="0.50" stroke-width="1.6"/>
        <path d="M150,48 L226,80 L216,178 L150,234 L84,178 L74,80 Z" fill="none" stroke="#fef3c7" stroke-opacity="0.32" stroke-width="1.1"/>
        <line x1="0" y1="142" x2="300" y2="142" stroke="#d4a853" stroke-opacity="0.24" stroke-width="1"/></svg>`;
    case "kintsugiRuby":
      return `${SVG_OPEN}
        <path d="M0,78 L88,128 L142,84 L214,142 L300,98" fill="none" stroke="#fde047" stroke-opacity="0.62" stroke-width="1.8"/>
        <path d="M142,84 L168,176 L112,248" fill="none" stroke="#f59e0b" stroke-opacity="0.50" stroke-width="1.4"/>
        <path d="M214,142 L262,232" fill="none" stroke="#fef08a" stroke-opacity="0.46" stroke-width="1.3"/>
        <polygon points="150,26 266,148 150,270 34,148" fill="none" stroke="#fb7185" stroke-opacity="0.36" stroke-width="1.3"/></svg>`;
    case "carbonVolt":
      return `${SVG_OPEN}<defs><pattern id="a" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#a3e635" fill-opacity="0.08"/></pattern></defs>
        <rect width="300" height="310" fill="url(#a)"/>
        <polygon points="158,0 246,0 132,300 44,300" fill="#a3e635" opacity="0.16"/>
        <line x1="230" y1="0" x2="112" y2="300" stroke="#bef264" stroke-opacity="0.66" stroke-width="2.0"/>
        <line x1="252" y1="0" x2="134" y2="300" stroke="#ffffff" stroke-opacity="0.36" stroke-width="1.2"/></svg>`;
    default:
      throw new Error(`Unknown art "${art}"`);
  }
}

/** Inner-frame ornament per weight (innerFrameSvg of the design file). */
function ornamentSvg(frame, [c0, c1, , c3]) {
  switch (frame) {
    case "minimal":
      return `${SVG_OPEN}
        <polyline points="7,30 7,14 14,7 30,7" fill="none" stroke="${c0}" stroke-opacity="0.56" stroke-width="1.4"/>
        <polyline points="270,7 286,7 293,14 293,30" fill="none" stroke="${c1}" stroke-opacity="0.56" stroke-width="1.4"/>
        <polyline points="7,405 7,421 14,428 30,428" fill="none" stroke="${c1}" stroke-opacity="0.46" stroke-width="1.4"/>
        <polyline points="270,428 286,428 293,421 293,405" fill="none" stroke="${c3}" stroke-opacity="0.56" stroke-width="1.4"/></svg>`;
    case "brackets":
      return `${SVG_OPEN}
        <polyline points="7,40 7,15 15,7 40,7" fill="none" stroke="${c0}" stroke-opacity="0.76" stroke-width="1.8"/>
        <polyline points="260,7 285,7 293,15 293,40" fill="none" stroke="${c1}" stroke-opacity="0.76" stroke-width="1.8"/>
        <polyline points="7,395 7,420 15,428 40,428" fill="none" stroke="${c1}" stroke-opacity="0.64" stroke-width="1.8"/>
        <polyline points="260,428 285,428 293,420 293,395" fill="none" stroke="${c3}" stroke-opacity="0.76" stroke-width="1.8"/>
        <line x1="112" y1="7" x2="136" y2="7" stroke="${c0}" stroke-opacity="0.64" stroke-width="1.8"/>
        <line x1="164" y1="7" x2="188" y2="7" stroke="${c0}" stroke-opacity="0.64" stroke-width="1.8"/>
        <line x1="126" y1="428" x2="174" y2="428" stroke="${c3}" stroke-opacity="0.54" stroke-width="1.5"/></svg>`;
    case "chamfer":
      return `${SVG_OPEN}<defs><linearGradient id="o" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c0}" stop-opacity="0.74"/><stop offset="32%" stop-color="${c1}" stop-opacity="0.26"/><stop offset="52%" stop-color="${c0}" stop-opacity="0.12"/><stop offset="76%" stop-color="${c1}" stop-opacity="0.34"/><stop offset="100%" stop-color="${c3}" stop-opacity="0.76"/></linearGradient></defs>
        <polygon points="18,6.5 130,6.5 136,10.5 164,10.5 170,6.5 282,6.5 293.5,18 293.5,417 282,428.5 168,428.5 162,425 138,425 132,428.5 18,428.5 6.5,417 6.5,18" fill="none" stroke="url(#o)" stroke-width="1.2"/>
        <polyline points="6.5,38 6.5,18 18,6.5 38,6.5" fill="none" stroke="${c0}" stroke-opacity="0.80" stroke-width="1.8"/>
        <polyline points="262,6.5 282,6.5 293.5,18 293.5,38" fill="none" stroke="${c1}" stroke-opacity="0.80" stroke-width="1.8"/>
        <polyline points="6.5,397 6.5,417 18,428.5 38,428.5" fill="none" stroke="${c1}" stroke-opacity="0.68" stroke-width="1.8"/>
        <polyline points="262,428.5 282,428.5 293.5,417 293.5,397" fill="none" stroke="${c3}" stroke-opacity="0.80" stroke-width="1.8"/></svg>`;
    case "crown":
      return `${SVG_OPEN}<defs><linearGradient id="o" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c0}" stop-opacity="0.84"/><stop offset="30%" stop-color="${c1}" stop-opacity="0.34"/><stop offset="52%" stop-color="${c0}" stop-opacity="0.14"/><stop offset="76%" stop-color="${c1}" stop-opacity="0.42"/><stop offset="100%" stop-color="${c3}" stop-opacity="0.84"/></linearGradient></defs>
        <polygon points="24,14.5 118,14.5 126,18.5 174,18.5 182,14.5 276,14.5 290,28.5 290,407 271,425.5 170,425.5 164,421.5 136,421.5 130,425.5 29,425.5 10,407 10,28.5" fill="none" stroke="url(#o)" stroke-width="1.35"/>
        <polyline points="10,48 10,28.5 24,14.5 46,14.5" fill="none" stroke="${c0}" stroke-opacity="0.88" stroke-width="2.1"/>
        <polyline points="254,14.5 276,14.5 290,28.5 290,48" fill="none" stroke="${c1}" stroke-opacity="0.88" stroke-width="2.1"/>
        <polyline points="10,388 10,407 29,425.5 48,425.5" fill="none" stroke="${c1}" stroke-opacity="0.74" stroke-width="2.1"/>
        <polyline points="252,425.5 271,425.5 290,407 290,388" fill="none" stroke="${c3}" stroke-opacity="0.88" stroke-width="2.1"/>
        <line x1="104" y1="14.5" x2="128" y2="14.5" stroke="${c0}" stroke-opacity="0.80" stroke-width="2"/>
        <line x1="172" y1="14.5" x2="196" y2="14.5" stroke="${c0}" stroke-opacity="0.80" stroke-width="2"/>
        <polygon points="150,428.5 162,423 150,425.5 138,423" fill="${c3}" opacity="0.90"/></svg>`;
    case "royal":
      return `${SVG_OPEN}<defs><linearGradient id="o" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c0}" stop-opacity="0.92"/><stop offset="28%" stop-color="${c1}" stop-opacity="0.48"/><stop offset="50%" stop-color="${c0}" stop-opacity="0.22"/><stop offset="74%" stop-color="${c1}" stop-opacity="0.52"/><stop offset="100%" stop-color="${c3}" stop-opacity="0.92"/></linearGradient></defs>
        <polygon points="24,14.5 116,14.5 124,19 176,19 184,14.5 276,14.5 290,28.5 290,406.5 276,420.5 184,420.5 176,416 124,416 116,420.5 24,420.5 10,406.5 10,28.5" fill="none" stroke="url(#o)" stroke-width="1.5"/>
        <polyline points="10,50 10,28.5 24,14.5 48,14.5" fill="none" stroke="${c0}" stroke-opacity="0.94" stroke-width="2.2"/>
        <polyline points="252,14.5 276,14.5 290,28.5 290,50" fill="none" stroke="${c1}" stroke-opacity="0.94" stroke-width="2.2"/>
        <polyline points="10,385 10,406.5 24,420.5 48,420.5" fill="none" stroke="${c1}" stroke-opacity="0.84" stroke-width="2.2"/>
        <polyline points="252,420.5 276,420.5 290,406.5 290,385" fill="none" stroke="${c3}" stroke-opacity="0.94" stroke-width="2.2"/>
        <line x1="10" y1="196" x2="10" y2="239" stroke="${c0}" stroke-opacity="0.72" stroke-width="2.1"/>
        <line x1="290" y1="196" x2="290" y2="239" stroke="${c1}" stroke-opacity="0.72" stroke-width="2.1"/>
        <line x1="94" y1="14.5" x2="124" y2="14.5" stroke="${c0}" stroke-opacity="0.86" stroke-width="2.0"/>
        <line x1="176" y1="14.5" x2="206" y2="14.5" stroke="${c0}" stroke-opacity="0.86" stroke-width="2.0"/>
        <line x1="106" y1="420.5" x2="136" y2="420.5" stroke="${c3}" stroke-opacity="0.78" stroke-width="1.8"/>
        <line x1="164" y1="420.5" x2="194" y2="420.5" stroke="${c3}" stroke-opacity="0.78" stroke-width="1.8"/>
        <polygon points="150,425.5 158,420 150,414.5 142,420" fill="${c0}" opacity="0.94"/></svg>`;
    default:
      throw new Error(`Unknown frame "${frame}"`);
  }
}

/**
 * v2.4.1 (Miguel, 17/12: "a borda ficou muito grossa"): the inner ornament is
 * drawn lighter than the design file: strokes at 55 % width, line opacity 80 %.
 */
const ORN_STROKE = 0.55;
const ORN_OPACITY = 0.8;
const thinOrnament = (svg) =>
  svg
    .replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${(Number(w) * ORN_STROKE).toFixed(2)}"`)
    .replace(/stroke-opacity="([\d.]+)"/g, (_, o) => `stroke-opacity="${(Number(o) * ORN_OPACITY).toFixed(2)}"`);

/** Collapse the template whitespace: the files ship as written. */
const minify = (svg) => svg.replace(/>\s+</g, "><").replace(/\s{2,}/g, " ").trim() + "\n";

function paletteCss(id, p) {
  const v = [
    ["bg", p.bg],
    ["border", p.border],
    ["orbit", p.orbit],
    ["halo", p.halo],
    ["aura-a", p.auraA],
    ["aura-b", p.auraB],
    ["plate-top", p.plate[0]],
    ["plate-mid", p.plate[1]],
    ["plate-bot", p.plate[2]],
    ["scrim", p.scrim],
    ["accent", p.accent],
    ["accent-line", p.accentLine],
    ["mote", p.mote],
    ["holo-1", p.holo[0]],
    ["holo-2", p.holo[1]],
    ["holo-3", p.holo[2]],
    ["ovr", p.ovr],
    ["ovr-glow", p.ovrGlow],
    ["pill-bg", p.pill[0]],
    ["pill-fg", p.pill[1]],
    ["pill-bd", p.pill[2]],
    ["art", `url("/cards/skins/${id}.svg")`],
    // v2.4.3: the reference round. Tone = the rarity colour (emblem, glow);
    // edge = the dark fall-off
    // at the card's rim; glow = the fine inner rim light.
    ["tone", p.tone],
    ["edge", p.edge],
    ...(p.edgeO != null ? [["edge-o", p.edgeO]] : []),
    ...(p.glow ? [["glow", p.glow]] : []),
    ...(p.embFill ? [["emb-fill", p.embFill]] : []),
  ];
  const own = `.sc-p-${id} {\n${v.map(([k, val]) => `  --sc-${k}: ${val};`).join("\n")}\n}\n`;
  const orn = p.frames
    .map((f) => `.sc-p-${id}.sc-f-${f} { --sc-orn: url("/cards/skins/${id}.${f}.svg"); }`)
    .join("\n");
  return `${own}${orn}\n`;
}

/** Splits on the commas that are not inside parentheses. */
function topLevelSplit(str) {
  const out = [];
  let depth = 0;
  let cur = "";
  for (const ch of str) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

/** "#fff 20%" / "transparent" → [offset 0-1 or null, colour]. */
function parseStop(part) {
  const m = /^(.*?)\s+(-?[\d.]+)%$/.exec(part);
  return m ? [Number(m[2]) / 100, m[1].trim()] : [null, part.trim()];
}

/** Missing offsets spread evenly between their neighbours, as CSS does. */
function fillOffsets(stops) {
  const out = stops.map(([o, c]) => [o, c]);
  if (out[0][0] == null) out[0][0] = 0;
  if (out[out.length - 1][0] == null) out[out.length - 1][0] = 1;
  for (let i = 1; i < out.length; i++) {
    if (out[i][0] != null) continue;
    let j = i;
    while (out[j][0] == null) j++;
    const a = out[i - 1][0];
    const b = out[j][0];
    for (let k = i; k < j; k++) out[k][0] = a + ((b - a) * (k - i + 1)) / (j - i + 1);
  }
  return out;
}

/** A palette's CSS gradient as plain data the canvas can draw. */
function parseGradient(css) {
  const m = /^(linear|radial)-gradient\((.*)\)$/s.exec(css.trim());
  if (!m) throw new Error(`card skins: cannot parse gradient ${css}`);
  const parts = topLevelSplit(m[2]);
  if (m[1] === "linear") {
    const deg = /^(-?[\d.]+)deg$/.exec(parts[0]);
    return { type: "linear", deg: deg ? Number(deg[1]) : 180, stops: fillOffsets((deg ? parts.slice(1) : parts).map(parseStop)) };
  }
  // radial: "<rx>% <ry>% at <cx>% <cy>%"
  const r = /^([\d.]+)%\s+([\d.]+)%\s+at\s+([\d.]+)%\s+([\d.]+)%$/.exec(parts[0]);
  if (!r) throw new Error(`card skins: cannot parse radial shape ${parts[0]}`);
  const [rx, ry, cx, cy] = r.slice(1).map((n) => Number(n) / 100);
  return { type: "radial", rx, ry, cx, cy, stops: fillOffsets(parts.slice(1).map(parseStop)) };
}

function paletteJson(id, p) {
  return {
    bg: parseGradient(p.bg),
    border: parseGradient(p.border),
    ovr: parseGradient(p.ovr),
    accentLine: parseGradient(p.accentLine),
    embFill: p.embFill ? parseGradient(p.embFill) : null,
    halo: p.halo,
    auraA: p.auraA,
    auraB: p.auraB,
    plate: p.plate,
    scrim: p.scrim,
    accent: p.accent,
    pill: p.pill,
    ovrGlow: p.ovrGlow,
    tone: p.tone,
    edge: p.edge,
    edgeO: p.edgeO ?? 0.92,
    glow: p.glow ?? p.tone,
    art: `/cards/skins/${id}.svg`,
    ornaments: Object.fromEntries(p.frames.map((f) => [f, `/cards/skins/${id}.${f}.svg`])),
  };
}

async function main() {
  await mkdir(OUT_SVG, { recursive: true });
  // Start clean so a renamed palette leaves no orphan file behind.
  for (const name of await readdir(OUT_SVG)) {
    if (name.endsWith(".svg")) await rm(join(OUT_SVG, name));
  }
  let bytes = 0;
  let files = 0;
  const css = [
    "/* GENERATED by scripts/build-card-skins.mjs (npm run build:card-skins). Do not edit:",
    "   change the palettes in the script and re-run. One class per special-card palette",
    "   (rarity or edition); the shape, frame weight and effects live in globals.css. */",
    "",
  ];
  for (const [id, p] of Object.entries(PALETTES)) {
    let art = minify(artSvg(p.art, p.stroke));
    // v2.4.3: the drawings keep their shapes; only their colours follow the
    // reference round (hex for hex, case-insensitive).
    for (const [from, to] of Object.entries(p.recolor ?? {})) {
      art = art.replace(new RegExp(from, "gi"), to);
    }
    await writeFile(join(OUT_SVG, `${id}.svg`), art);
    bytes += art.length;
    files++;
    for (const f of p.frames) {
      const orn = minify(thinOrnament(ornamentSvg(f, p.stroke)));
      await writeFile(join(OUT_SVG, `${id}.${f}.svg`), orn);
      bytes += orn.length;
      files++;
    }
    css.push(paletteCss(id, p));
  }
  await writeFile(OUT_CSS, css.join("\n"));
  const json = Object.fromEntries(Object.entries(PALETTES).map(([id, p]) => [id, paletteJson(id, p)]));
  await writeFile(OUT_JSON, JSON.stringify(json, null, 2) + "\n");
  console.log(`card skins: ${files} SVGs (${(bytes / 1024).toFixed(1)} KB) in public/cards/skins, palettes in src/app/cards.css`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
