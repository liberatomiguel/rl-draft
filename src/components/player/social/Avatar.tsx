/**
 * Player Career: the profile pictures of the people on the network (PC154). Drawn, never photos of anybody: faces with a
 * headset or a cap, and what players really put there, a cat, a dog, the ball. The same person always has the same one.
 */

import { cx } from "@/lib/util";

const BG = ["#2456c9", "#c2513a", "#17806a", "#7a4bc0", "#d19a2a", "#1383a5", "#b23a6d", "#4c5a7a"];
const SKIN = ["#f3c9a5", "#8d5a3b", "#d99a6c", "#5f3b28", "#ecb58c"];
const HAIR = ["#1d1a1a", "#5a341c", "#c98a35", "#2d2540", "#a63d22"];
const SHIRT = ["#10182c", "#f1f4fa", "#ff7a1a", "#2f7be0", "#33475f"];

function Person({ n }: { n: number }) {
  const skin = SKIN[n % SKIN.length];
  const hair = HAIR[(n * 3 + 1) % HAIR.length];
  const shirt = SHIRT[(n * 2 + 1) % SHIRT.length];
  const cut = n % 5;
  const wears = (n >> 1) % 3;
  return (
    <>
      {cut === 1 ? <path d="M17 32c-1-13 5-20 15-20s16 7 15 20l1 14H16z" fill={hair} /> : null}
      {cut === 3 ? <circle cx="32" cy="10" r="6" fill={hair} /> : null}
      <path d="M10 66c1-13 10-18 22-18s21 5 22 18z" fill={shirt} />
      <path d="M26 40h12v9c-3 4-9 4-12 0z" fill={skin} style={{ filter: "brightness(0.86)" }} />
      <ellipse cx="32" cy="31" rx="11.5" ry="13.5" fill={skin} />
      {cut === 0 ? <path d="M20 29c-1-11 5-15 12-15s13 4 12 15c-2-5-5-8-8-8-5 1-12 1-16 8z" fill={hair} /> : null}
      {cut === 1 || cut === 3 ? <path d="M20 30c0-11 5-15 12-15s12 4 12 15c-3-6-6-8-12-8s-9 2-12 8z" fill={hair} /> : null}
      {cut === 2 ? <path d="M18 27c-2-9 3-10 5-12 2-3 6-3 9-3s7 0 9 3c3 2 7 4 5 12-2-2-3-5-6-5-3 1-13 1-16 0-3 0-4 3-6 5z" fill={hair} /> : null}
      {cut === 4 ? (
        <>
          <path d="M20 24c0-8 5-12 12-12s12 4 12 12z" fill={SHIRT[(n + 2) % SHIRT.length]} />
          <path d="M31 21h18c2 0 2 4 0 4H31z" fill={SHIRT[(n + 2) % SHIRT.length]} style={{ filter: "brightness(0.8)" }} />
        </>
      ) : null}
      <circle cx="27.5" cy="31" r="1.6" fill="#1b1512" />
      <circle cx="36.5" cy="31" r="1.6" fill="#1b1512" />
      <path d={n % 4 === 2 ? "M27 37.5h10c0 5-10 5-10 0z" : "M28 37.5c2.5 2.5 5.5 2.5 8 0"} fill={n % 4 === 2 ? "#fff" : "none"} stroke="#1b1512" strokeWidth="1.3" strokeLinecap="round" />
      {wears === 0 ? (
        <g fill="none" stroke="#0b0f1a" strokeWidth="3">
          <path d="M19.5 31C18 9 46 9 44.5 31" />
          <rect x="16.5" y="27" width="5" height="10" rx="2.5" fill="#0b0f1a" strokeWidth="0" />
          <rect x="42.5" y="27" width="5" height="10" rx="2.5" fill="#0b0f1a" strokeWidth="0" />
        </g>
      ) : wears === 1 ? (
        <g fill="rgb(255 255 255 / 0.25)" stroke="#1b1512" strokeWidth="1.4">
          <circle cx="27.5" cy="31" r="4" />
          <circle cx="36.5" cy="31" r="4" />
          <path d="M31.5 31h1" />
        </g>
      ) : null}
    </>
  );
}

function Cat({ n }: { n: number }) {
  const c = ["#e79a45", "#3a3a44", "#d9d4cc"][n % 3];
  return (
    <>
      <path d="M12 66c0-12 8-18 20-18s20 6 20 18z" fill={c} style={{ filter: "brightness(0.85)" }} />
      <path d="M15 34 14 12l12 8h12l12-8-1 22c0 11-8 16-17 16s-17-5-17-16z" fill={c} />
      <path d="m17 17 1 9 5-5zM47 17l-1 9-5-5z" fill="#f2a9a0" />
      <ellipse cx="25" cy="33" rx="3.5" ry="4" fill="#d9f26a" />
      <ellipse cx="39" cy="33" rx="3.5" ry="4" fill="#d9f26a" />
      <path d="M25 30v6M39 30v6" stroke="#111" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 40h4l-2 2.5z" fill="#e0776d" />
      <path d="M18 40l-8-1M18 43l-7 2M46 40l8-1M46 43l7 2M32 42.5c0 3-4 3-5 1M32 42.5c0 3 4 3 5 1" fill="none" stroke="#111" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
    </>
  );
}

function Dog({ n }: { n: number }) {
  const c = ["#c98f55", "#efe5d6", "#6a4a36"][n % 3];
  return (
    <>
      <path d="M12 66c0-12 8-18 20-18s20 6 20 18z" fill={c} style={{ filter: "brightness(0.88)" }} />
      <ellipse cx="32" cy="31" rx="15" ry="17" fill={c} />
      <path d="M19 17c-8-1-11 8-9 19 1 5 6 4 7-1zM45 17c8-1 11 8 9 19-1 5-6 4-7-1z" fill={c} style={{ filter: "brightness(0.68)" }} />
      <ellipse cx="32" cy="39" rx="8.5" ry="7" fill="#fff8ee" />
      <path d="M29 42c0 9 6 9 6 0z" fill="#ef6f79" />
      <ellipse cx="32" cy="35.5" rx="3.5" ry="2.5" fill="#1b1512" />
      <circle cx="25.5" cy="28" r="2" fill="#1b1512" />
      <circle cx="38.5" cy="28" r="2" fill="#1b1512" />
    </>
  );
}

const Ball = () => (
  <>
    <circle cx="32" cy="32" r="22" fill="#c9d2de" />
    <path d="M32 21l9.5 6.5-3.5 11H26l-3.5-11z" fill="#5b6879" />
    <path d="M32 21V10M41.5 27.5 52 24M38 38.5l7 10M26 38.5l-7 10M22.5 27.5 12 24" stroke="#5b6879" strokeWidth="2.5" />
    <path d="M14 22A22 22 0 0 1 32 10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
  </>
);

export function Avatar({ n, className }: { n: number; className?: string }) {
  const kind = n % 13 === 4 || n % 13 === 9 ? "cat" : n % 13 === 6 ? "dog" : n % 13 === 11 ? "ball" : "person";
  return (
    <svg aria-hidden viewBox="0 0 64 64" className={cx("shrink-0 rounded-full", className)} style={{ background: BG[(n * 5) % BG.length] }}>
      {kind === "cat" ? <Cat n={n} /> : kind === "dog" ? <Dog n={n} /> : kind === "ball" ? <Ball /> : <Person n={n} />}
    </svg>
  );
}
