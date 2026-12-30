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

/** What comes up more than once has more than one way to be said. */
const one = (p: Record<string, string | number>, ...ways: readonly (readonly string[])[]): readonly string[] => ways[Number(p.v ?? 0) % ways.length];

export const CHAT_EN = {
  title: "Chats",
  unread: (n: number) => (n === 1 ? "1 new chat" : `${n} new chats`),
  who: { friend: "Your friend", mate: "On your team", rival: "Your rival", left: "Played with you" },
  you: "Your answer",
  open: (page: string) => `Open ${page}`,
  fresh: "New page",
  skip: "I know all this",
  skipD: "Opens every page and ends the explanations.",
  write: (n: string) => `Write to ${n}`,
  first: (n: string) => `Send ${n} the first message.`,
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
  k: k({
    // The guide: one idea at a time, and half of it only comes with his answer.
    gTrain: { m: () => ["saw you trained. did it hurt?"], c: ["A bit", "I want more"], r: ["it passes\nkeep doing the same one, it gets harder. and you get better", "easy\nstick with one until it levels up, then switch"] },
    gRanked: { m: () => ["now go queue some ranked", "that's where everything starts"], c: ["On it", "Which queue?"], r: ["reach Champion in any queue and teams start calling\nI'll be watching", "any. 1v1, 2v2 and 3v3 are separate ranks\nreach Champion in one of them and teams start calling"] },
    gCup: { m: (p) => [`signed you up for the ${p.eventName}. it's this weekend`, "you can thank me later"], c: ["I'll win it", "What if I embarrass myself?"], r: ["I like it. eat something first", "everybody does\nthere's another one next week"] },
    gEnergy: { m: () => ["are you playing with your eyes closed?"], c: ["I'm fine", "I'm dead"], r: ["you're not. nobody learns anything tired\ntake a day off, the queue isn't going anywhere", "then turn that PC off\nyou'll be back in one piece tomorrow"] },
    gDuo: { m: () => ["there's a 2v2 on Saturday and our names are already in", "I pass, you score. as always"], c: ["I pass, you score", "Deal"], r: ["wow, how generous", "I'll warn the other seven"] },
    gGarage: { m: () => ["I'm tired of seeing you in the default car", "it looks rented"], c: ["What do I do?", "I like it"], r: ["go to the garage and pick another\nyou won't play better, but you'll lose in style", "you and nobody else\nthe garage has others, and more show up as you play"] },
    gTrial: { m: (p) => [`${p.team} asked you for a trial??`], c: ["What do I do there?", "I'm nervous"], r: ["play two with them, your way\nif they like you, the seat waits until you reach Champion", "normal. it's only two games\nif it goes well, the seat waits until you reach Champion"] },
    gMail: { m: () => ["you got a serious email, didn't you?"], c: ["Is it a scam?", "I'll check"], r: ["if there's a salary in it, no\ncheck it soon though, these things expire", "do, they expire\nand don't take the first one just because it's the first"] },
    gNews: { m: () => ["did you see who changed teams?"], c: ["No", "I know everything"], r: ["read the news now and then\none day your name is in there and I'm printing it", "then tell me, I only read the headline\none day your name is in there"] },
    gSocial: { m: () => ["people are looking you up, you know?"], c: ["Really?", "How many?"], r: ["really. post something this week\njust don't promise a title before you win it. I've seen how that goes", "about three. one is my mom\npost every week and it grows"] },
    gFormUp: { m: () => ["you're flying"], c: ["It's the training", "It's luck"], r: ["then don't stop. everything is easier in good form", "luck runs out\ntraining and a good ranked night don't"] },
    gFormDown: { m: () => ["is everything going wrong or is it just me?"], c: ["Everything's wrong", "Just you"], r: ["it happens. it goes away on its own\none calm training already helps", "ok, just me\ndo a calm training today anyway"] },
    gTeam: { m: (p) => [`${p.team}!! you have a TEAM`], c: ["I'll face you one day", "You're still my duo"], r: ["bring it. I won't be passing to you\nand train with them, or you're three lost people on one pitch", "of course. Wednesdays are sacred\nbut train with them, there are games every weekend now"] },
    gHouse: { m: () => ["a room of your own??"], c: ["Finally", "It's still empty"], r: ["now buy a controller from this century\neverything in there helps with something", "then fill it. controller, monitor, chair\neven the cheapest one helps"] },
    gScrim: { m: () => ["how was the scrim?"], c: ["We got crushed", "We won"], r: ["better today than on Saturday\nnow train what went wrong while it's fresh", "nice. worth nothing and worth a lot\ntrain what went wrong while it's fresh"] },
    gSide: { m: (p) => [`${p.eventName} on Wednesday. you in?`], c: ["I'm in", "I'm tired"], r: ["nice. it takes a day of your week, but Saturday still stands", "then sleep. there'll be another"] },
    gRlcs: { m: () => ["looked at the RLCS table yet?"], c: ["Every day", "Not yet"], r: ["knew it\nmark who's good in your region, you'll be facing them", "go look\nyour whole region is in there. you'll be facing them"] },
    gClubs: { m: () => ["a scout asked about you in the middle of the broadcast"], c: ["From which team?", "What did you say?"], r: ["wouldn't tell me\nbut Clubs shows who's watching you and what's missing", "that you're better than you look\nClubs shows who's watching you and what's missing"] },
    gMoney: { m: () => ["you're making money playing. MONEY"], c: ["I can't believe it", "It's not much"], r: ["neither can I\nsave for the move, or it all goes on chairs", "it's more than my allowance\nsave some, moving house isn't cheap"] },
    gStudio: { m: () => ["you bought a STUDIO?"], c: ["I'm a streamer now", "It was an impulse"], r: ["then invite me on stream\nstreams bring money, videos bring people. the topic is what makes it blow up", "that's how the best ones start\nrecord now and then and it pays for itself"] },
    gPeople: { m: () => ["last tip, I promise", "hire people to look after you. analyst, psychologist, that kind of thing"], c: ["I'm hiring you", "Already?"], r: ["you can't afford me\nfrom here on you know more than I do", "already. they charge every week though, so choose well\nfrom here on you know more than I do"] },

    // The friend
    fChamp: { m: () => ["CHAMPION", "keep an eye on your phone now"], c: ["Will they call?", "It's already ringing"], r: ["they will. they always call people up there", "if it's my mom, I'm not here"] },
    fSigned: { m: (p) => [`${p.team}.`, `${p.team}!!!`, "I need to sit down"], c: ["Me too", "You saw it first"], r: ["we used to play on a PC that turned itself off, remember?", "I did. and I want royalties"] },
    fBeaten: { m: (p) => one(p, ["congrats, I guess", "I'm happy inside. deep inside"], ["you beat your own duo", "proud of yourself?"]), c: ["What a game", "Want a rematch?"], r: ["it was. the next one's mine", "yes. let me eat first"] },
    fBeat: { m: (p) => one(p, ["I BEAT YOU", "I won't bring it up again. today"], ["I don't want to say anything", "but I BEAT YOU"]), c: ["You earned it", "I'm training angry"], r: ["I did. thank you", "great, bring that anger next time"] },
    fDuoWon: { m: (p) => one(p, ["CHAMPIONS", "my mom thought the house was coming down"], ["champion duo. CHAMPION DUO", "I'm getting that on a cap"]), c: ["Best duo on the server", "I want the next one now"], r: ["and the humblest", "hold on, let me enjoy this one"] },
    fDuoOut: { m: (p) => one(p, ["sorry about that goal. I jumped because I thought you were going"], ["if anyone asks, it was lag"]), c: ["Relax, it was fun", "Let's train that now"], r: ["it was. there's another next week", "lobby's open. bring water"] },
    fTitle: { m: (p) => one(p, [`watched the whole ${p.eventName} final`, "I screamed so much the dog left the room"], ["I know the person who won today", "I said that to six strangers"]), c: ["Thanks for watching", "It's only the start"], r: ["always. it's a tradition now", "then I'm buying better popcorn"] },
    fRank: { m: (p) => one(p, [`${p.rankName}?!`, "yesterday you were asking me how to flip"], [`${p.rankName}. ok, now I'm jealous`]), c: ["I had a good teacher", "Still a long way to go"], r: ["that's going on my CV", "it is. but celebrate today"] },
    fDown: { m: (p) => one(p, ["you ok? your last games didn't look like you"], ["saw you in queue yesterday", "who was holding the controller?"]), c: ["Play me a 1v1", "Just a phase"], r: ["lobby's open. no mercy", "it passes. everybody has them"] },
    fRest: { m: (p) => one(p, ["when did you last sleep properly?"], ["online at 3am again", "when do you sleep?"]), c: ["Going to bed", "One more"], r: ["good. the queue isn't going anywhere", "it's always one more"] },
    fSchool: { m: () => ["got a 4 in maths", "told the teacher I'd go pro. he asked if pros need to add"], c: ["Count the boosts with him", "Want to study together?"], r: ["a hundred divided by three is a full team. that's it", "yes. after ranked though"] },
    fCar: { m: () => ["serious question", "Octane or Fennec?"], c: ["Octane", "Fennec"], r: ["right answer", "we're still friends, but I'll remember this"] },
    fCrew: { m: (p) => [`the ${p.crew} guys asked about ${p.team}`, "I said you're good. I said it quietly"], c: ["Say it louder next time", "Set up a scrim"], r: ["only after you beat us", "I'll talk to them. no recording"] },
    fMajor: { m: (p) => one(p, [`${p.eventName} this weekend. come over`, "there's pizza and one bad chair"], [`watching the ${p.eventName} at my place`, "all that's missing is you and the soda"]), c: ["On my way", "I'll watch and take notes"], r: ["the bad chair is yours", "then explain rotations to me, I only see goals"] },
    fDream: { m: () => ["dreamed I hit a flip reset", "woke up and missed an open net"], c: ["Classic", "Record it next time"], r: ["best game of my year and I was asleep", "the dream or the miss?"] },
    fBet: { m: () => ["bet someone a burger you'll go far", "no pressure, but it's an expensive burger"], c: ["Go ahead and order", "No pressure, huh?"], r: ["already did. split it with me later", "none. just a burger"] },
    fFar: { m: () => ["a guy at the store asked me for your autograph", "I gave him mine. he didn't like it"], c: ["Send me his address", "His loss"], r: ["really? you'll make his year", "that's what I said"] },
    fWorlds: { m: () => ["worlds", "WORLDS", "remember when we celebrated Diamond?"], c: ["I remember all of it", "I'll win it for both of us"], r: ["me too. now go", "so half the trophy is mine"] },
    fOld: { m: () => ["found the recording of our first 2v2", "we were SO bad"], c: ["Delete it", "Send it now"], r: ["never. it's my life insurance", "sent. watch my own goal at two minutes"] },
    fKid: { m: () => ["my 9 year old cousin beat me in a 1v1", "he said he learned it watching you"], c: ["Say hi to him for me", "And who did you learn from?"], r: ["I did. he asked if you're real", "you too. I just wasn't paying attention"] },
    fMove: { m: () => ["walked down your old street today", "rang the bell without thinking"], c: ["Who answered?", "Come see the new place"], r: ["a lovely old lady. we had coffee", "I will. the good chair is mine though"] },
    fDog: { m: () => ["the dog lay down on the keyboard mid ranked", "we still won"], c: ["Sign him", "He's better than you"], r: ["I tried. he wants a treat per goal", "it hurts because it's true"] },
    fJob: { m: () => ["I got a job", "at a car parts store. REAL cars"], c: ["Do they have an Octane?", "Congrats!"], r: ["asked on day one. the manager didn't laugh", "thanks. burgers are on me now"] },

    // The mates
    mHello: { m: (p) => one(p, [`hey ${p.me}`, "do you like to attack or cover?"], ["finally talking outside a match", "do you attack or cover?"], ["first things first", "at the start of a game, do you attack or cover?"]), c: ["Attack", "Cover"], r: ["deal, I'll take the second ball", "then I'm going up without looking back"] },
    mTitle: { m: (p) => one(p, ["we won", "it hasn't sunk in"], [`the ${p.eventName} is ours`, "I have no voice left"]), c: ["Today we celebrate", "Scrims on Monday"], r: ["already ordered food for three", "I knew you'd say that"] },
    mOut: { m: (p) => one(p, ["that last goal was on me"], ["watched the game back three times", "it gets worse every time"]), c: ["It was on all three", "Then let's fix it"], r: ["thanks. I needed that", "ok. tomorrow, before the scrim"] },
    mBig: { m: (p) => one(p, [`${p.eventName} this weekend`, "I've got butterflies"], [`did you fall asleep thinking about the ${p.eventName}?`, "I didn't sleep at all"]), c: ["Play loose", "Stick to what we trained"], r: ["loose I can do", "then go over the kickoff with me"] },
    mIdea: { m: (p) => one(p, ["watched yesterday's replay", "we go up together every time"], ["somebody has to stay back", "and it's never anybody"]), c: ["Show me", "I trust you, fix it"], r: ["got it open. look at minute two", "ok, I stay when you go"] },
    mSlump: { m: (p) => one(p, ["I can't hit anything this week"], ["missed three open nets today", "three"]), c: ["Train with me today", "Take a day off"], r: ["deal, opening the lobby", "I think that's it"] },
    mLate: { m: (p) => one(p, ["sorry I was late yesterday"], ["lost track of time again, I know"]), c: ["It happens", "Tell us first next time"], r: ["thanks for the patience", "fair. won't happen again"] },
    mSchool: { m: () => ["my dad asked if there's a future in this", "I said it depends on your overall"], c: ["Tell him there is", "Let's prove it to him"], r: ["did. he wants to see a trophy", "that's it. next tournament then"] },
    mRanked: { m: (p) => one(p, ["queue tonight?"], ["I'm in queue without a duo", "guess who I called"]), c: ["Let's go", "Resting tonight"], r: ["bringing the good mic", "no worries, tomorrow then"] },
    mName: { m: (p) => [`when the casters say "${p.team}" I still think it's another team`], c: ["Me too", "Get used to it"], r: ["glad it's not just me", "I'm trying"] },
    mQuiet: { m: () => ["you barely talk in game, you know?"], c: ["I'll talk more", "I'm focused"], r: ["say anything. even \"mine\" works", "I can hear you focusing"] },
    mHalf: { m: (p) => [`it's been months of ${p.team}`, "at first I gave it two weeks"], c: ["I never doubted it", "We need something big"], r: ["liar. but thanks", "we do. and it'll be with this team"] },
    mKick: { m: () => ["what if we invented a kickoff?", "one nobody has seen"], c: ["Let's test it", "Let's hit the normal one first"], r: ["deal. I pick the name", "fair. I already have the name though"] },
    mBoost: { m: () => ["you stole my boost four times yesterday", "I counted"], c: ["It was our boost", "It was only three"], r: ["cute. then tell me when you're taking our boost", "AH, so you counted too"] },
    mMusic: { m: () => ["trained with music on today and missed less", "coincidence?"], c: ["What music?", "Do that at the tournament"], r: ["not telling. you'd laugh", "at the tournament I sing. that part is on you"] },
    mFood: { m: () => ["important question", "what do you eat before a tournament?"], c: ["Whatever's there", "Nothing, my stomach closes"], r: ["I've had rice and eggs since my first title. not changing now", "then sit next to me. half my rice is yours"] },

    // The rival
    rHello: { m: (p) => (Number(p.won) ? ["you won today", "write it down, it won't happen again"] : ["good game. you're better than they said", "not enough, but better"]), c: ["See you next time", "You talk a lot"], r: ["I'll be waiting", "and I play even more"] },
    rWon: { m: (p) => one(p, [`that's ${p.w} to ${p.l} now`, "I'm counting too"], ["I won't say it was luck", "but you know"]), c: ["Good game", "Go again?"], r: ["it was. don't get used to it", "yes. I want to see how far this goes"] },
    rLost: { m: (p) => one(p, [`that's ${p.l} to ${p.w} now`, "want me to send you the replay?"], ["I've watched the replay three times", "want me to send it?"]), c: ["Send it. I'll study", "Enjoy it while it lasts"], r: ["sent. start with the third goal", "I am"] },
    rTitle: { m: (p) => one(p, [`saw you won the ${p.eventName}`, "I won't say I liked it"], ["congrats on the title", "that hurt to type"]), c: ["Thanks for writing", "The final missed you"], r: ["don't get used to me being nice", "next time I'm on the other side of it"] },
    rBig: { m: (p) => one(p, [`${p.eventName} this weekend`, "hope you're on the other side of the bracket"], [`${p.eventName} this weekend`, "hope the bracket puts us together early"]), c: ["I'd rather face you", "Good luck"], r: ["so would I, honestly", "you too. you'll need it"] },
    rPost: { m: (p) => one(p, ["saw your post. cute"], ["they tagged me in your post", "eleven times"]), c: ["It was for you", "See you on the pitch"], r: ["I know. I took a screenshot", "bring the post with you"] },
    rRank: { m: () => ["I played against you in ranked yesterday and you didn't even notice"], c: ["I did notice", "That was you?"], r: ["then why didn't you say anything", "it was. and I won"] },
    rTeam: { m: (p) => [`${p.team}, huh`, "now it's serious"], c: ["It always was", "Scared?"], r: ["yeah. it always was", "excited"] },
    rOld: { m: (p) => [`${Number(p.w) + Number(p.l)} series between us`, "nobody made me train this much"], c: ["Same here", "There's more to come"], r: ["don't tell anyone I said that", "I hope so"] },
    rNight: { m: () => ["3am and I'm training because of you"], c: ["Me too", "Go to sleep"], r: ["I knew it", "only if you go first"] },
    rPress: { m: () => ["they asked about you in an interview", "I said you're good. don't repeat that to anyone"], c: ["Too late, I'm printing it", "I'd say the same about you"], r: ["I deny everything", "then we're even"] },
  }),
};
