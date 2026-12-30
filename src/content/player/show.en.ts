/** Player Career strings: the brackets, the Majors and the Worlds (PC132, PC133). */

export const SHOW_EN = {
  open: "To be decided",
  draw: "See the bracket",
  first: { major: "Your first Major", worlds: "Your first Worlds" },
  again: { major: "Back at the Major", worlds: "Back at Worlds" },
  about: {
    major: (n: number) => `${n} teams from seven regions on one stage. Three wins in the Swiss take you to the top eight, and from there one loss sends you home.`,
    worlds: (n: number) => `The last tournament of the year. ${n} teams earned a place, and one of them leaves as the best in the world.`,
  },
  seed: (n: number) => `Seed ${n} of the tournament`,
  enter: "Walk on stage",
  field: "Who came",
  watch: "Eyes on them",
  favourite: "The strongest team here",
  rival: (n: string) => `${n} is here too`,
  friend: (n: string) => `${n}'s team made it`,
  champion: (ev: string) => `Champions of the ${ev}`,
  final: (n: string, score: string) => `${score} over ${n} in the final.`,
  home: "The trophy stays in your region.",
  told: "What people are talking about",
  dream: { major: "You watched this one from home. The teams with the most points of each split are the ones that go.", worlds: "You watched this one from home. The points of the whole season decide who goes." },
  back: "Back to your week",
  worldChampion: "World champion",
  majorChampion: "Major champion",
};
