"use client";

/**
 * Player Career: the cover of a recording (PC145, PC158). One bright scene of what it is about, two or three flat colours
 * and one joke, in a frame for its format: a video is a poster with its last word on a plate, a live is the stream with
 * its chat, a guide is a page of a notebook marked by hand. Everything on it is his: his car, his friend's, the cup he
 * played, his club, what is on his desk. Sizes are in the cover's own width, so the big one and the one in a list are the
 * same picture.
 */

import { useMemo, type ReactNode } from "react";
import { GEAR, type ContentKind } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { gearLevel } from "@/engine/player/life";
import { matesOf } from "@/engine/player/team";
import type { ContentTopic, PlayerSave, Reel } from "@/engine/player/types";
import { LookStill } from "@/components/garage/Car";
import type { CarId } from "@/lib/garage/config";
import { strangerLook } from "@/lib/garage/look";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { FriendCar } from "../friend/FriendCar";
import { CarStill } from "../garage/CarStage";
import { Cup } from "../profile/art";
import { DrillArt } from "../profile/DrillArt";
import { ItemArt } from "../room/ItemArt";
import { colorOf, TeamMark } from "../shared";

/** Minutes of a video of it, for the corner. */
const LONG: Record<ContentTopic, string> = { cup: "14:20", stage: "31:05", move: "08:12", friend: "12:47", team: "17:33", rival: "10:58", fans: "15:41", car: "09:26", setup: "06:39" };

const At = ({ at, children }: { at: string; children: ReactNode }) => <span className={cx("absolute", at)}>{children}</span>;
/** His own car looks to the left in its picture: on the left of a duel it is turned round. */
const Mine = ({ s, at, turned }: { s: PlayerSave; at: string; turned?: boolean }) => (
  <At at={at}>
    <CarStill s={s} className={turned ? "-scale-x-100" : undefined} />
  </At>
);

/** The ground: two flat tones of one colour, cut in broad rays, in stripes or by one hill of light. */
function Ground({ a, b, cut, x = 80, y = 48 }: { a: string; b: string; cut: "rays" | "stripes" | "disc"; /** Where the light stands, of 160 by 90. */ x?: number; y?: number }) {
  return (
    <svg viewBox="0 0 160 90" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
      <rect width="160" height="90" fill={a} />
      {cut === "rays"
        ? Array.from({ length: 9 }, (_, i) => {
            const at = (k: number) => `${(x + 220 * Math.cos((k * Math.PI) / 9)).toFixed(1)} ${(y + 220 * Math.sin((k * Math.PI) / 9)).toFixed(1)}`;
            return <path key={i} d={`M${x} ${y}L${at(i * 2 + 0.3)}L${at(i * 2 + 1.3)}Z`} fill={b} />;
          })
        : null}
      {cut === "stripes" ? [0, 1, 2, 3].map((i) => <path key={i} d={`M${-10 + i * 52} 90L${30 + i * 52} 0H${54 + i * 52}L${14 + i * 52} 90Z`} fill={b} />) : null}
      {cut === "disc" ? <circle cx={x} cy={y} r="46" fill={b} /> : null}
    </svg>
  );
}
/** A line of so many letters fills the cover, at one unit of its width a letter. */
const fit = (words: string, size: number, wide: number): string => `${Math.min(size, wide / words.length)}cqw`;

/** The three bodies of the game, side by side. */
function Body({ car, name }: { car: CarId; name: string }) {
  const look = useMemo(() => ({ ...strangerLook(name, "blue"), car }), [car, name]);
  return <LookStill look={look} className="w-full" />;
}

/** The two of a duel, face to face over a cut. */
const Duel = ({ s, name, left, right, zig }: { s: PlayerSave; name: string; left: string; right: string; /** No friends: the cut is torn. */ zig?: boolean }) => (
  <>
    <svg viewBox="0 0 160 90" className="absolute inset-0 size-full">
      <rect width="160" height="90" fill={right} />
      <path d={zig ? "M0 0H96L80 34L91 38L69 64L80 68L66 90H0Z" : "M0 0H96L64 90H0Z"} fill={left} />
      <path d={zig ? "M96 -2L80 34L91 38L69 64L80 68L65 92" : "M97 -3L63 93"} fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    </svg>
    <Mine s={s} turned at="bottom-[4%] left-[-4%] w-[56%]" />
    <At at="bottom-[4%] right-[-4%] w-[56%]">
      <FriendCar name={name} side="orange" />
    </At>
  </>
);

/** What it is about, without a word on it. */
function Scene({ s, t, run }: { s: PlayerSave; t: ContentTopic; run: Reel["run"] }) {
  switch (t) {
    case "cup":
      return (
        <>
          <Ground a="#f0a500" b="#ffbe2e" cut="rays" x={118} y={46} />
          <At at="right-[3%] top-[4%] h-[92%] w-[42%]">
            <Cup k={(run ?? s.runs?.at(-1))?.k ?? "local"} className="size-full" />
          </At>
          <Mine s={s} turned at="bottom-[0%] left-[-2%] w-[56%]" />
        </>
      );
    case "stage":
      return (
        <>
          <Ground a="#5b2bd6" b="#6f43ea" cut="disc" x={108} y={50} />
          <At at="right-[-3%] top-[14%] h-[86%] w-[70%]">
            <ItemArt id="monitor" level={3} className="size-full" />
          </At>
          <Mine s={s} turned at="bottom-[-1%] left-[-3%] w-[50%]" />
        </>
      );
    case "move":
      return (
        <span className="absolute inset-0 origin-[40%_20%] scale-[1.2]">
          <DrillArt p="aerial" tone={colorOf(s).accent} className="!absolute inset-0 size-full" />
        </span>
      );
    case "friend":
      return <Duel s={s} name={s.friend?.name ?? s.rival.name} left="#1f52e0" right="#ff7a1a" />;
    case "rival":
      return <Duel s={s} name={s.rival.name} left="#10162e" right="#e0162b" zig />;
    case "team": {
      const [a, b] = matesOf(s);
      return (
        <>
          <Ground a={colorOf(s).field} b={`color-mix(in srgb, ${colorOf(s).field} 86%, white)`} cut="stripes" />
          {s.team ? (
            <At at="right-[7%] top-[9%] w-[17%]">
              <span className="grid aspect-square place-items-center rounded-[2.5cqw] bg-[#0b1020]">
                <TeamMark id={s.team.org} name={s.team.name} size="lg" className="!size-[78%]" />
              </span>
            </At>
          ) : null}
          {a ? (
            <At at="bottom-[13%] left-[-1%] w-[38%] -scale-x-100">
              <FriendCar name={a.n} />
            </At>
          ) : null}
          {b ? (
            <At at="bottom-[13%] right-[-1%] w-[38%]">
              <FriendCar name={b.n} />
            </At>
          ) : null}
          <Mine s={s} at="bottom-[-1%] left-[26%] w-[48%]" />
        </>
      );
    }
    case "fans":
      return (
        <>
          <Ground a="#0a8f86" b="#0fa398" cut="rays" x={30} y={66} />
          {["octane77", "mari_rl", "boostzin"].map((n, i) => (
            <At key={n} at={cx("w-[33%]", ["right-[1%] top-[22%]", "right-[25%] top-[36%]", "right-[1%] top-[55%]"][i])}>
              <FriendCar name={n} side="orange" />
            </At>
          ))}
          <Mine s={s} turned at="bottom-[-1%] left-[-3%] w-[58%]" />
        </>
      );
    case "car":
      // The tier list nobody agrees with.
      return (
        <span className="absolute inset-0 flex flex-col gap-[0.7cqw] bg-[#0a0d14]">
          {(
            [
              ["S", "#ff5a5f", null],
              ["A", "#ffb020", "fennec"],
              ["B", "#ffe04a", "dominus"],
            ] as const
          ).map(([k, c, car]) => (
            <span key={k} className="flex min-h-0 flex-1 items-stretch bg-[#262d44]">
              <span className="display grid w-[17%] shrink-0 place-items-center text-[12cqw] font-bold leading-none text-[#0a0d14]" style={{ background: c }}>
                {k}
              </span>
              <span className="flex min-w-0 flex-1 items-center px-[2.5cqw]">
                {car ? (
                  <span className="w-[38%]">
                    <Body car={car} name="kickoffking" />
                  </span>
                ) : (
                  <span className="display text-[16cqw] font-bold leading-none text-white">?</span>
                )}
              </span>
            </span>
          ))}
          <Mine s={s} at="right-[-2%] top-[19%] w-[56%]" />
        </span>
      );
    case "setup": {
      const of = (id: "pc" | "monitor" | "chair") => Math.max(1, gearLevel(s, id));
      return (
        <>
          <Ground a="#1fae7a" b="#33c18d" cut="disc" x={78} y={62} />
          <At at="bottom-[5%] right-[0%] h-[66%] w-[38%]">
            <ItemArt id="chair" level={of("chair")} className="size-full" />
          </At>
          <At at="bottom-[5%] left-[25%] h-[64%] w-[42%]">
            <ItemArt id="monitor" level={of("monitor")} className="size-full" />
          </At>
          <At at="bottom-[4%] left-[2%] h-[56%] w-[28%]">
            <ItemArt id="pc" level={of("pc")} className="size-full" />
          </At>
        </>
      );
    }
  }
}

/** The few words of a video's poster. */
function hookOf(C: PlayerCopy, s: PlayerSave, t: ContentTopic, run: Reel["run"]): string {
  const H = C.STUDIO.hook;
  if (t === "cup") return H.cup((run ?? s.runs?.at(-1))?.place ?? 0);
  if (t !== "setup") return H[t];
  const paid = (["pc", "monitor", "chair", "controller", "net"] as const).reduce((a, id) => a + GEAR[id].price.slice(1, (s.gear[id] ?? 0) + 1).reduce((x, y) => x + y, 0), 0);
  return paid ? formatMoney(paid) : H.free;
}

interface Frame { C: PlayerCopy; s: PlayerSave; t: ContentTopic; run: Reel["run"] }

/** The colours of the words, by what is behind them: the line, the plate of the last word, and the word on it. */
const INK: Record<ContentTopic, readonly [string, string, string]> = {
  cup: ["#111a3a", "#111a3a", "#ffcf4d"],
  stage: ["#fff", "#ffd60a", "#111a3a"],
  move: ["#fff", "#ffd60a", "#111a3a"],
  friend: ["#fff", "#fff", "#111a3a"],
  rival: ["#fff", "#ffd60a", "#111a3a"],
  team: ["#fff", "#fff", "#111a3a"],
  fans: ["#fff", "#ffd60a", "#111a3a"],
  car: ["#fff", "#fff", "#111a3a"],
  setup: ["#08281c", "#ffe04a", "#08281c"],
};
/** The posters with a tall thing on the right: their words stand one over the other. The rest have them in one line. */
const TALL: readonly ContentTopic[] = ["cup", "stage", "setup"];
/** The words of a poster, the last one on its plate. */
function Words({ text, t }: { text: string; t: ContentTopic }) {
  const list = text.split(" ");
  const last = list.pop()!;
  const first = list.join(" ");
  const [ink, plate, on] = INK[t];
  const row = !TALL.includes(t);
  const line = Math.min(12, (t === "team" ? 84 : 104) / (text.length + 1));
  const [a, b] = row ? [line, line] : [Math.min(11, 74 / Math.max(1, first.length)), Math.min(15.5, 78 / last.length)];
  return (
    <span className={cx("display absolute flex font-bold uppercase leading-none", row ? cx("top-[7%] items-center gap-[2cqw]", t === "friend" || t === "rival" ? "inset-x-0 justify-center" : "left-[4.5%]") : "left-[4.5%] top-[7%] flex-col items-start gap-[1.6cqw]")}>
      {first ? <span className="whitespace-nowrap" style={{ color: ink, fontSize: `${a}cqw` }}>{first}</span> : null}
      <span className="-rotate-2 whitespace-nowrap rounded-[1cqw] px-[0.22em] pb-[0.1em] pt-[0.14em]" style={{ background: plate, color: on, fontSize: `${b}cqw` }}>
        {last}
      </span>
    </span>
  );
}

/** Drawn over the replay by hand: where to look, and where it goes. */
const Marks = () => (
  <svg viewBox="0 0 160 90" className="absolute inset-0 size-full" fill="none" stroke="#ffd60a" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6">
    <path d="M36 52C33 38 68 33 72 49C75 67 38 73 34 58C33 52 39 45 50 43" />
    <path d="M78 38C92 22 110 22 122 36M112 35L123 37L126 26" />
  </svg>
);

/** A poster: the scene whole, and its words. */
function VideoCover({ C, s, t, run }: Frame) {
  return (
    <>
      <Scene s={s} t={t} run={run} />
      {t === "move" ? <Marks /> : null}
      {/* The tier list says it all by itself. */}
      {t === "car" ? null : <Words text={hookOf(C, s, t, run)} t={t} />}
      <span className="absolute bottom-[4%] right-[3%] rounded-[1cqw] bg-black/80 px-[1.6cqw] py-[0.8cqw] text-[4cqw] font-semibold tabular-nums leading-none text-white @max-[11rem]:hidden">{LONG[t]}</span>
    </>
  );
}

/** What a chat writes in any language. */
const TALK = [["mari_rl", "GG"], ["octane77", "!!!"], ["boostzin", "W"], ["lari.gg", "???"], ["kickoffking", "GG"], ["mari_rl", "WWW"]] as const;
const HEARTS = [["8%", "36%", 5.5], ["15%", "58%", 4], ["5%", "74%", 3]] as const;
/** The stream as it looks: the game, his camera over its corner, the title, and the chat going fast. */
function LiveCover({ C, s, t, run }: Frame) {
  const { field } = colorOf(s);
  return (
    <span className="absolute inset-0 bg-[#0c1022]">
      <span className="@container absolute left-0 top-0 aspect-video w-[72%] overflow-hidden">
        <Scene s={s} t={t} run={run} />
        {HEARTS.map(([x, y, w]) => (
          <svg key={y} viewBox="0 0 24 22" className="absolute" style={{ right: x, bottom: y, width: `${w}cqw` }} fill="#ff4d6d">
            <path d="M12 21C5 15 1 11.5 1 7A5.5 5.5 0 0 1 12 4.5A5.5 5.5 0 0 1 23 7C23 11.5 19 15 12 21Z" />
          </svg>
        ))}
      </span>
      <span className="absolute left-[2.5%] top-[4.5%] rounded-[1cqw] bg-[#e0162b] px-[1.8cqw] py-[1cqw] text-[4.4cqw] font-bold leading-none text-white">{C.STUDIO.live}</span>
      <span className="absolute bottom-0 left-0 flex h-[28%] w-[72%] items-center pl-[31%] pr-[2%]">
        <span className="line-clamp-2 min-w-0 text-[4.6cqw] font-semibold leading-[1.15] text-white first-letter:uppercase">{C.STUDIO.short[t]}</span>
      </span>
      {/* His camera stands over the game, as large as a face. */}
      <span className="absolute bottom-[4%] left-[2.5%] grid h-[38%] w-[25%] place-items-center overflow-hidden rounded-[1.6cqw] border-[0.7cqw] border-white" style={{ background: field }}>
        <CarStill s={s} className="w-[118%] max-w-none" />
      </span>
      <span className="absolute inset-y-0 right-0 flex w-[28%] flex-col justify-end gap-[2.4cqw] bg-[#1a2142] p-[2.2cqw]">
        {TALK.map(([n, words], i) => (
          <span key={i} className="flex items-center gap-[1.6cqw]">
            <span className="grid size-[5.6cqw] shrink-0 place-items-center overflow-hidden rounded-full" style={{ background: ["#1f52e0", "#ff7a1a", "#0a8f86", "#5b2bd6", "#e0162b", "#1f52e0"][i] }}>
              <span className="block w-[125%]">
                <FriendCar name={n} side={i % 2 ? "orange" : "blue"} />
              </span>
            </span>
            <span className="display text-[4.6cqw] font-bold leading-none text-white">{words}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

/** A page of a notebook: what he teaches, its three steps, and the picture taped to it, marked by hand. */
function GuideCover({ C, s, t, run }: Frame) {
  const words = C.STUDIO.teach[t];
  const longest = Math.max(...words.split(" ").map((x) => x.length));
  return (
    <span className="absolute inset-0 bg-[#fff6df] text-left text-[#111a3a]">
      <svg viewBox="0 0 160 90" className="absolute inset-0 size-full">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M0 ${i * 11.5}H160`} stroke="#1f52e0" strokeOpacity="0.14" strokeWidth="0.6" />)}
        <path d="M0 0H5V90H0Z" fill="#1f52e0" />
      </svg>
      <span className="absolute inset-y-[8%] left-[7%] flex w-[38%] flex-col justify-between">
        <span className="display text-balance font-bold uppercase leading-[0.95]" style={{ fontSize: fit("x".repeat(longest), 7.6, 54) }}>
          {words}
        </span>
        <span className="flex gap-[2.4cqw]">
          {[1, 2, 3].map((n) => (
            <span key={n} className={cx("display grid size-[9.5cqw] place-items-center rounded-full text-[6cqw] font-bold leading-none", ["bg-[#1f52e0] text-white", "bg-[#ff7a1a] text-[#111a3a]", "bg-[#ffd60a] text-[#111a3a]"][n - 1])}>{n}</span>
          ))}
        </span>
      </span>
      <span className="absolute right-[4%] top-[14%] w-[50%] rotate-2 bg-white p-[1.4cqw] shadow-[0_1cqw_2.4cqw_rgb(17_26_58/0.28)]">
        <span className="@container relative block aspect-video overflow-hidden">
          <Scene s={s} t={t} run={run} />
          {t === "move" ? <Marks /> : null}
        </span>
        <span className="absolute left-1/2 top-[-6%] h-[4.4cqw] w-[15cqw] -translate-x-1/2 -rotate-3 bg-[#ffd60a]/85" />
      </span>
      {/* From the last step to the picture, by hand. */}
      <svg viewBox="0 0 160 90" className="absolute inset-0 size-full" fill="none" stroke="#e0162b" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
        <path d="M72 80C88 86 106 84 114 74M107 75L114.5 73L117 80" />
      </svg>
    </span>
  );
}

const FRAME: Record<ContentKind, (x: Frame) => ReactNode> = { video: VideoCover, live: LiveCover, guide: GuideCover };

export function Thumb({ C, s, t, c = "video", run, plain, className }: { C: PlayerCopy; s: PlayerSave; t: ContentTopic; /** Its format: each has a frame of its own. */ c?: ContentKind; /** The event it was about, when it was recorded. */ run?: Reel["run"]; /** The scene alone, as a photo. */ plain?: boolean; className?: string }) {
  const Cover = FRAME[c];
  return (
    <span aria-hidden className={cx("@container relative isolate block aspect-video overflow-hidden rounded-lg", className)}>
      {plain ? <Scene s={s} t={t} run={run} /> : <Cover C={C} s={s} t={t} run={run} />}
    </span>
  );
}
