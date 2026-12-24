/** Player Career strings (EN): the time away. PT twin: `away.pt.ts`. */

const n = (v: number) => v.toLocaleString("en-US");
const s = (v: number, one: string, many: string) => `${n(v)} ${v === 1 ? one : many}`;

export const AWAY_EN = {
  // The card on Home
  card: "While you are away",
  hint: "Close the page and your career keeps practising for up to twelve hours: ranked and training, in real time. Many games, each worth far less than one you play. The calendar stands still and it costs no energy.",
  closed: "Train once and play ranked once, and your career goes on practising when you leave.",
  on: "Keep practising while I am away",
  off: "Off",
  what: "What you do",
  program: "Training",
  queue: "Queue",
  mix: { both: "Training and ranked", train: "Training", ranked: "Ranked" },
  night: (hours: number) => `If you leave now, a night of ${hours} hours`,
  nightLine: (games: number, trains: number) => [games ? `about ${s(games, "game", "games")}` : "", trains ? s(trains, "training", "trainings") : ""].filter(Boolean).join(", "),
  worth: (v: string) => `About ${v} overall`,

  // The report
  capped: (h: number) => `You practised for the first ${h} hours and slept the rest.`,
  games: (x: number) => s(x, "ranked game", "ranked games"),
  record: (w: number, l: number) => `${n(w)} won, ${n(l)} lost`,
  line: "The night, game by game",
  rankUp: (r: string, no: number) => `Up to ${r} in game ${no}`,
  rankDown: (r: string, no: number) => `Down to ${r} in game ${no}`,
  up: (x: number) => `Best run: ${s(x, "win", "wins")} in a row`,
  best: "Your best game",
  bestNo: (no: number) => `Game ${no} of the night`,
  watch: "Watch it",
  train: "Training",
  minutes: (m: number) => (m < 60 ? `${m} min` : m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`),
  level: (l: number) => `Level ${l}`,
  taught: "What it taught you",
  met: (who: string) => `You met ${who} in ranked`,
  go: "Carry on",
};
