/** Player Career strings: the chats (PC126). His friend, his mates and his rival, all of them invented. `p` has the names of the event and the rank it is about. */

type P = Record<string, string | number>;
interface Talked {
  /** What they write, one bubble each. */
  m: (p: P) => readonly string[];
  /** His answers, and what each gets back. */
  c?: readonly string[];
  r?: readonly string[];
}
const k = <T extends string>(x: Record<T, Talked>): Record<T, Talked> => x;

export const CHAT_EN = {
  title: "Chats",
  empty: "Nobody has written yet",
  emptyD: "Your friend writes after your first training.",
  unread: (n: number) => (n === 1 ? "1 new chat" : `${n} new chats`),
  who: { friend: "Your friend", mate: "On your team", rival: "Your rival", left: "Played with you" },
  you: "Your answer",
  see: "See the chat",
  open: (page: string) => `Open ${page}`,
  fresh: "New page",
  ok: "Got it",
  skip: "I know all this",
  skipD: "Opens every page and ends the explanations.",
  write: (n: string) => `Write to ${n}`,
  wait: "One message a week to each of them.",
  list: "Your chats",
  acts: { praise: "Praise", push: "Push", plan: "Agree on plays" },
  actsD: { praise: "Chemistry", push: "They improve, chemistry drops a little", plan: "Rotation" },
  say: {
    praise: ["you were great this week", "that save kept us alive", "it's so easy to play next to you"],
    push: ["there's more in you, let's speed up", "we need you sharper on the second ball", "this week I want to see you there first"],
    plan: ["when I go up, stay in the middle", "if I go for back boost, you press", "on kickoff I go and you cover"],
  },
  back: {
    praise: ["thanks! it's starting to click", "I needed to hear that", "then let's keep it going"],
    push: ["fair. I'll work on it today", "ok, but tell me in the moment too", "sure, keep me honest"],
    plan: ["deal, I'll try it in the next scrim", "nice, that way nobody bumps", "noted"],
  },
  /** A real player: what happened, never his words. */
  fact: {
    praise: (n: string) => `${n} saw the message. Chemistry went up.`,
    push: (n: string) => `${n} stayed longer in free play after that.`,
    plan: (n: string) => `${n} and you tried the play in training.`,
  },
  k: k({
    // The guide
    gTrain: { m: () => ["nice, first training done", "I opened the Training page for you: every training is there, and the mechanics tree", "each one raises different attributes. the more you repeat one, the harder and the better it gets"] },
    gRanked: { m: () => ["so, did you survive the queue?", "the Ranked page has your rank in 1v1, 2v2 and 3v3. three separate ladders", "a win over someone stronger is worth more. reach Champion in any of them and teams start calling"] },
    gCup: {
      m: (p) => [`there's a cup this weekend: ${p.eventName}`, "it's every week now. one in 1v1, the next in 2v2 with me. it's all on the Calendar page"],
      c: ["I'm going to win it", "I'm going to learn"],
      r: ["love it. eat something first though", "that's the way. losing there costs nothing"],
    },
    gEnergy: { m: () => ["you're playing tired, I can tell from here", "on low energy you play worse and lose more. take a day off and most of it comes back"] },
    gDuo: {
      m: () => ["the Community 2v2 is on Saturday and I put our names down", "I pass, you score. same as always"],
      c: ["I pass, you score", "Deal"],
      r: ["look at you, so generous", "I'll warn the other seven"],
    },
    gGarage: { m: () => ["I'm tired of seeing you in a stock car", "the Garage page is open. change your car and paint there, and win new parts by playing", "it won't make you better. you'll lose in style though"] },
    gTrial: { m: (p) => [`${p.team} asked you for a trial? that's big`, "it's two games with them. play well and they keep your seat until you are Champion"] },
    gNews: { m: () => ["I opened the News for you: RLCS results, who changed teams, all that", "one day your name is there. send me a screenshot"] },
    gSocial: { m: () => ["people are starting to look you up, you know", "the Social page is open: your followers, your reputation, and one post a week", "a win post is always nice. saying you will win BEFORE you win is another story"] },
    gForm: {
      m: (p) => (Number(p.up) ? ["you're on a good run", "that's form: play above what's expected and it goes up, and you do better at everything", "good training, scrims won and a good ranked night keep it there"] : ["rough patch, huh? it happens", "form drops when you play below what's expected, and drifts back to the middle over the weeks", "to speed it up: a training done well, a good ranked night, a rest when you're tired"]),
    },
    gTeam: {
      m: (p) => [`${p.team}! you have an actual team`, "Team page: the three of you, your chemistry and what you need to work on", "there's a team cup every weekend now. the 1v1 and our 2v2 move to Wednesday"],
      c: ["I'll face you one day", "You're still my duo"],
      r: ["come on then. I'm not passing you the ball that day", "of course. Wednesday is sacred"],
    },
    gHouse: { m: () => ["did you notice your room got better? it changes by itself every chapter", "what goes in it is on you: controller, monitor, chair. buy them on the House page, each one helps with something"] },
    gScrim: { m: () => ["scrims are practice games against another team. they count for nothing and they matter a lot", "after them your team knows what is weakest: attack, defence or rotation. train that together the week after and it's worth more"] },
    gSide: { m: (p) => [`there's a ${p.eventName} on Wednesday this week`, "it takes one day of your week and leaves the team's cup alone. enter if you have the energy"] },
    gRlcs: { m: () => ["two more pages: RLCS and History", "RLCS is your region and who is on the way to the Major. you can enter at 15, with a team", "History keeps everything you have won"] },
    gSwap: { m: () => ["if somebody on the team can't keep up, you can change a player on the Team page", "chemistry drops at first. people you met in ranked are on the list"] },
    gClubs: { m: () => ["it's serious now: the Clubs page shows who is watching you and what each one is waiting for", "clubs look at your overall, results and reputation. and they pay wages"] },
    gStudio: { m: () => ["you bought a studio?? famous already", "some days the week will suggest recording. live pays more, video brings more people, teaching gives reputation"] },
    gMoney: { m: () => ["fame brings sponsors. the deals show up on the Money page", "and your home has things for comfort now: they lift your mood, and in a good mood you train better"] },
    gPeople: { m: () => ["last thing I teach you, I promise", "the People page lets you hire an analyst, a psychologist, a fitness coach. each one costs you every week", "from here on you know more than I do"] },

    // The friend
    fDuoWon: { m: () => ["CHAMPIONS", "my mum thought the house was falling down"], c: ["Best duo on the server", "I want the next one already"], r: ["and the most humble one", "hold on, let me enjoy this one"] },
    fDuoOut: { m: () => ["sorry about that goal. I jumped because I thought you weren't going"], c: ["It's fine, it was fun", "Let's fix that now"], r: ["it was. there's more next time", "lobby is open. bring water"] },
    fTitle: { m: (p) => [`I watched the whole ${p.eventName} final`, "I shouted so much the dog left the room"], c: ["Thanks for watching", "This is just the start"], r: ["always. warn the dog next time", "I know. that's why I kept the screenshot"] },
    fRank: { m: (p) => [`${p.rankName}?!`, "yesterday you were asking me how to flip"], c: ["I had a good teacher", "Still a long way to go"], r: ["I'm putting that on my CV", "sure. but today you can celebrate"] },
    fDown: { m: () => ["you ok? your last games didn't look like you"], c: ["Play a 1v1 with me", "It's just a phase"], r: ["lobby is up. no mercy", "it passes. everyone has one"] },
    fRest: { m: () => ["when did you last sleep properly?"], c: ["Going to bed", "Just one more"], r: ["good. the queue isn't going anywhere", "it's always just one more"] },
    fSchool: { m: () => ["I got a 4 in maths. told my teacher I'm going pro in Rocket League", "he asked if pros need to add up"], c: ["Count boosts with him", "Want to study together?"], r: ["a hundred split by three is a whole team. there you go", "yes. after ranked though"] },
    fCar: { m: () => ["serious question: Octane or Fennec?"], c: ["Octane", "Fennec"], r: ["right answer. you passed", "we're still friends, but I'll remember this"] },
    fCrew: { m: (p) => [`the guys at ${p.crew} asked about ${p.team}`, "I said you're good. I said it quietly"], c: ["Say it louder next time", "Set up a scrim"], r: ["after you beat us", "I'll ask them. no recording"] },
    fMajor: { m: (p) => [`it's ${p.eventName} weekend! come over and watch`, "there's pizza and one bad chair"], c: ["On my way", "I'll watch and take notes"], r: ["the bad chair is yours", "then explain the rotations to me, I only see goals"] },
    fFar: { m: () => ["a guy at school asked me for your autograph", "I gave him mine. he didn't like it"], c: ["Send me his address", "His loss"], r: ["really? you'll make his year", "that's what I said"] },
    fWorlds: { m: () => ["worlds. WORLDS", "remember when we celebrated Diamond?"], c: ["I remember all of it", "I'll win it for both of us"], r: ["me too. now go", "then half the trophy is mine"] },

    // The mates
    mHello: { m: (p) => [`hey ${p.me}, looking forward to playing together`, "how do you like it: I cover and you attack, or the other way round?"], c: ["I attack", "I cover"], r: ["deal, I'll take second ball", "then I'm going up without looking back"] },
    mTitle: { m: (p) => [`we won the ${p.eventName}. it hasn't sunk in yet`], c: ["Today we celebrate", "Scrims on Monday"], r: ["already ordered food for three", "I knew you'd say that"] },
    mOut: { m: (p) => [`I keep thinking about the ${p.eventName}. that last goal was on me`], c: ["It was on all three of us", "Then let's fix it"], r: ["thanks. I needed that", "ok. tomorrow, before scrims"] },
    mBig: { m: (p) => [`${p.eventName} this weekend. I'm nervous, I admit it`], c: ["Play loose", "Do what we trained"], r: ["loose I can do", "then go over the kickoff with me"] },
    mIdea: { m: () => ["I watched yesterday's replay. we keep going up together"], c: ["Show me", "I trust you, fix it"], r: ["it's open. look at minute two", "ok, I'll stay back when you go"] },
    mSlump: { m: () => ["I can't hit anything in ranked this week"], c: ["Train with me today", "Take a day off"], r: ["deal, I'll open the lobby", "I think that's it"] },
    mLate: { m: () => ["sorry I was late yesterday, my internet went down"], c: ["It happens", "Tell us earlier next time"], r: ["thanks for being patient", "fair. it won't happen again"] },
    mSchool: { m: () => ["my dad asked if there's a future in this", "I told him it depends on your overall"], c: ["Tell him there is", "Let's prove it to him"], r: ["I did. he wants to see a trophy", "that's it. next cup then"] },
    mRanked: { m: () => ["up for a queue tonight?"], c: ["Let's go", "I'm resting today"], r: ["I'll bring the good mic", "no problem, tomorrow then"] },
    mHalf: { m: (p) => [`it's been months of ${p.team}. at first I gave it two weeks`], c: ["I never doubted it", "We still need a big one"], r: ["liar. but thanks", "we do. with this team"] },

    // The rival
    rHello: { m: (p) => (Number(p.won) ? ["you won today. write it down, it won't happen again"] : ["good game. you're better than they said", "not enough, but better"]), c: ["See you next time", "You talk a lot"], r: ["I'll be waiting", "and I play even more"] },
    rWon: { m: (p) => [`${p.w} to ${p.l} for you. I'm counting too`], c: ["Good game", "Keep counting"], r: ["it was. don't get used to it", "I will. until it turns"] },
    rLost: { m: (p) => [`${p.l} to ${p.w} for me. want me to send the replay?`], c: ["Send it. I'll study it", "Enjoy it while it lasts"], r: ["sent. start with the third goal", "I am"] },
    rTitle: { m: (p) => [`I saw you won the ${p.eventName}`, "I wasn't there, for the record"], c: ["Show up next time", "I noticed, it was easier"], r: ["I will", "funny. remember you said that"] },
    rBig: { m: (p) => [`${p.eventName} this weekend. hope you land on the other side of the bracket`], c: ["I'd rather face you", "Good luck"], r: ["so would I, honestly", "you too. you'll need it"] },
    rPost: { m: () => ["saw your post. cute"], c: ["It was meant for you", "See you on the pitch"], r: ["I know. I took a screenshot", "bring the post with you"] },
    rRank: { m: () => ["I got you in ranked yesterday and you didn't even notice"], c: ["I did notice", "That was you?"], r: ["then why didn't you say anything", "it was. and I won"] },
    rTeam: { m: (p) => [`${p.team}, huh. it's serious now`], c: ["It always was", "Scared?"], r: ["yeah. it always was", "keen"] },
    rOld: { m: (p) => [`${Number(p.w) + Number(p.l)} series between us. nobody made me train this hard`], c: ["Same here", "There's more to come"], r: ["don't tell anyone I said that", "I hope so"] },
  }),
};
