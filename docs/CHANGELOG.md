# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/) ·
versioning: [SemVer](https://semver.org/) (0.x while the MVP is being
validated).

Sections per release: **Added · Changed · Balance · Fixed**.
Bugs found after a release get an entry under **Fixed** in the next release,
with the root cause — that section doubles as the project's bugfix log.

---

## [2.4.25] - 2026-12-30 - Player Career: the end of the road

Decisions PC159 to PC161. Published with 2.4.23 and 2.4.24. Saves: no new field; a retired career moves from chapter 8 to 9 inside the save, and the goal of the attribute at 99, once met, stays met as the new one. BALANCE_VERSION stays 85.

**Added**
- **Chapter 8, "Among the Greats":** it opens when chapter 7 is done, with its own page and six goals for a whole career, open until he retires.
- **The world champion joins the Golden Boost nominees** when the ten had left him out. The RLCS writes to the player when it is him.

**Changed**
- Chapter 7 asks for 95 overall at his best instead of an attribute at 99.

**Balance**
- The ambition of a good year asks for a 6.6 average (was 6.9).

**Fixed**
- Chapter 7 never closed, although its page said to meet every goal to move on. Root cause: `checkPath` stopped at the last chapter with goals, and the eighth was only retirement. The attribute at 99 kept most careers from even getting there, because ambition points go to the lowest attribute.

## [2.4.24] - 2026-12-30 - Player Career: the mechanic that would not train, faster ranks up to Grand Champion, livelier covers

Decisions PC156 to PC158. Saves: nothing new; the two rank goals that changed count as met for whoever had met the old ones. BALANCE_VERSION stays 85.

### Mechanics (PC156)
**Fixed**
- Flip reset (and any mechanic) could stay at its level for good, and the coach's "learn a mechanic" with it. Root cause: a mechanic picked by hand stayed the pick after it was mastered. The page moved on to the next one, but every training still worked on the mastered one, which takes no more points. A mastered pick is now let go, and the button of a mechanic trains that mechanic.
- A mechanic exactly at a level showed the bar of the next one full. Root cause: the remainder of a division of decimals (16.2 by 5.4).
- On a phone, from level 3 up, the signature button and the one beside it were drawn one over the other, and a tap on the mechanic he is learning did nothing. The buttons take a row each, and the tap goes to its card.
- A training opened from the profile in the middle of a ranked night was played and not counted. Root cause: the page did not know of the open session. It now says to finish the games first.
- A coach no longer asks for a mechanic when there is none left to learn.
- The coach's "train" and "learn a mechanic" were out of reach for whoever follows the suggested week: 0 of 230 and 11 of 105 met in the simulations. Root cause: the weeks of the RLCS, a whole split, had no training in them, and with a better studio the day to record took the only one of the other weeks. Every RLCS week has a training now, recording is at most every other week and never in an RLCS one, and the coach asks for 5 or 6 trainings (was 6 or 8): 165 of 235 and 60 of 101 are met.

**Changed**
- A programme his pick has no place in practises another mechanic of its own, instead of none.

### Ranks (PC157)
**Balance**
- Champion I is held at level 51.5 (was 54), Grand Champion I at 59.5 (was 70), II at 69, III at 79.5; SSL stays at 86. In ten simulated careers a style: Diamond lasts about 5 weeks (was 9), Champion about 33 (was 60), Grand Champion about 100. The big amateur cups are now won by Grand Champions: Champions won 57 of 66 Contender, Open, Rising and Finals cups before, and 8 of 72 now ("good" style).
- Rank goals: chapter 3 asks for Grand Champion (was Champion III), chapter 5 for Grand Champion II (was Grand Champion).

**Fixed**
- Who found a team before playing a 1v1 cup could stay in chapter 1. Root cause: with a team the 1v1 cups came every four weeks, and skipping days went past them. The first one is on every week until he plays it, and skipping stops at it.
- The simulated player laid out a week of his own, with hardly any ranked in it. He now lives the week the game suggests and plays the weeknight cups.

### Covers (PC158)
**Changed**
- Covers are bright again: flat strong colours, the last word on a plate, the tier list, the torn duel, the circle and the arrow over the replay. A live has his camera over the game and a chat that talks; a guide is a notebook page with a taped photo.

## [2.4.23] - 2026-12-30 - Player Career: offers side by side, a real social network, the chat in the corner, and better late chapters

Decisions PC152 to PC155. Saves: optional fields only (`clips`, `social.liked`, `social.replies`, `social.said`, a post's `art`); careers go on as they are. BALANCE_VERSION stays 85.

### Offers, coaches and the team's strength (PC152)
**Changed**
- Club offers and sponsors are answered on the home's main card again, two offers side by side on a computer. No letter repeats them.
- The coach is shown on the team page, on every offer, on the clubs that want him and on both sides of a match.
- A team's number is explained: lineup, his form, chemistry and practice on the team page; lineup and teamwork on both sides before a match. Offers and "strongest teams" compare lineups only.
- Clubs better than his own call when he has become too good for his team, all through the career.

**Fixed**
- The viewer's camera and replay choices were missing on some Macs. Root cause: the two rows were hidden whenever the system asks for less motion ("Reduce motion"). They always show; with less motion the calm camera is the starting one.
- A team with weaker players could show a higher number than a better one. Root cause: the number added chemistry, practice, form and the difficulty's bonus of the RLCS teams, and no screen said so.
- From about the fifth season nobody called any more. Root cause: only clubs close to his own team's strength looked at him, and the best club of a region hardly ever had a seat to give.

### The chat in the corner (PC152)
**Changed**
- Chats float in the corner of every page, with the car of whoever wrote last. Nothing opens by itself; a new line peeks out once, for seven seconds. Messages holds the emails only.
- At least four weeks pass between two people writing, and most weeks nobody does.
- Lines whose answers did not fit were rewritten. Eleven new conversations, each heard once in a career.

### Fewer presses, and more going on late in the career (PC153)
**Added**
- Fourteen new events, ten of them with a game to play: a showmatch on stage with a pro, a bet with the rival, a scrim against one of the best clubs, a 1v1 at the hotel the night before a Major, the community's bot, and others.
- A club proposes a bootcamp the week before a Major or Worlds, when he can easily pay for it.
- Practice games can be simulated from the home.

**Changed**
- What he simulates needs nothing to be closed: the result is a strip under the next day.
- Events come more often from chapter 5 on, less in chapter 1, and the plain ones (stream hours, the psychologist) come less.

### A social network (PC154)
**Changed**
- Social is a feed as people know it: his profile, a box to write in, and the posts under it. It takes the whole page, with no banner.
- He picks an idea, changes the words, and attaches one of his last four goals or a photo (tournament, team, car, training, setup, rival). A clip goes 12% further than a photo, words alone 10% less.
- Everybody has a profile picture. He can like posts, and answer some with one of two lines; the author writes back. One answer a week brings followers and a little reputation.
- His friend posts too, and a computer shows what is trending.

### Content and events, calmer (PC155)
**Changed**
- Each format has a cover of its own: a video is a poster, a live looks like the stream with its chat, a tutorial is a sheet with its steps. No rays, outlines or tilted words any more.
- Content is one quiet board: the cover, the format, what it may bring as a short list, and one button.
- An event of the week is a calm board too, with its answers side by side; the colour is on the figures only.
- The new events were written again to be things that happen to a pro, with titles that say what they are.
- A weekend cup no longer shows a row of eight equal marks when none of its teams has a crest.

## [2.4.22] - 2026-12-30 - Player Career: no more freezes, fewer chats, a real feed, simpler screens, and French

Decisions PC148 to PC151. Saves: optional fields only (`clip`, `chatPop`); careers go on as they are. No balance change.

### No freezes, fewer chats, chapter 1 open (PC151)
**Changed**
- Training, Ranked, the calendar, the garage, the news and the feed are open from the first day. The friend sends him to search for a ranked first, and speaks of training and of the garage later. The other small lessons are gone.
- Somebody writes in 35% of the weeks (was 60%), and a chat opens by itself at most once in four weeks. The rest waits in Messages.
- Until he is fifteen and has a team, the calendar shows the RLCS with a lock, and leads with the next community cup he can enter.

**Fixed**
- Changing screens could hold the page for up to 1.2 s (more on a phone), and a press seemed not to work. Root cause: every screen with a car built a 3D engine of its own and threw it away. There is one now, moved from screen to screen.
- A training could stay at "loading" for ever. Root cause: a canvas refused by the device, or an error while the game was being set up, was not treated as a failure. It now offers to try again or to train without the game.
- The page could be locked behind a chat that was no longer there. Root cause: the pop-up kept its lock when the save was replaced by another tab or by the account.

### The feed (PC150)
**Added**
- **The box to post in** opens the feed. An idea fills it with its words and its picture, with what it may bring, and "Post" sends it.
- **Clips show a goal of his:** the best of the last games he scored in, with the real score, clock, mechanic and opponent. Press to play it.
- **Pictures** in the posts: the trophy, the club, the rival, his setup, a training session. Others' posts show the crest of the team they talk about.
- Each post has a handle, how long ago it was, replies, shares and likes; well-known players have the mark.

**Fixed**
- The player's car was blurred on covers and posts. Root cause: a small live car (the profile, the home) left its small picture as the one every other place reuses, at any size. A small one is no longer kept: the car is drawn once at full size.

### Simpler screens, first of all on a phone (PC149)
**Changed**
- **Home:** what else he may do is a row of buttons that opens when pressed. The secondary buttons of the day go two by two on a phone.
- **Ranked:** one row of queues instead of two, and a switch to search all of them.
- **Team:** each teammate shows once, with his two buttons. The coach is a line under the club's name.
- **Content:** the page is one card. The three covers, the three formats and one forecast that follows the pick, instead of six cards with the same numbers.
- **Messages:** the count is what waits for an answer. Chats with teammates who left are gone, and the first hello has three versions.
- **The chat pop-up** is smaller and shows only what was just said.
- **"Simulate" is the one name** for skipping the play of a day.
- Posts show their effects on one line; the training page no longer repeats what the list says.

### French (PC148)
**Added**
- **The Player Career is in French**, all of it: screens, chats, letters, news, decisions, the social feed and the video covers. It loads only for who plays in French, and a test keeps it complete.
- **The rest of the manager career is in French**: 827 texts, among them the club era of 2027, the match view, the decisions in HQ and the transfer offers.
- Countries in French when creating a player.

**Fixed**
- **French and Portuguese sentences ending in a date had two full stops** ("7 janv.."). Root cause: the short month already ends with one, and the sentence added its own. The French loader keeps one, and the Portuguese date drops its own.

---

## [2.4.21] - 2026-12-30 - An emblem for every division

Decision PC147. No save, key or database changes.

### Added
- An emblem for each division, I to III, from Bronze to Grand Champion (21, made from the emblems of the game by `npm run build:ranks`; the vectors are in `data-sources/ranks`). The Player Career and its card on the Home show the one of the exact rank. The Draft's own rank has no divisions and keeps its emblems, and so does Supersonic Legend.

---

## [2.4.20] - 2026-12-30 - Continue is the career played last, on every device

Decisions #459. No save, key or database changes.

### Added
- With every place taken, the Home says how many careers of the account were left out and leads to the Careers screen (which now says it above the cards).

### Fixed
- "Continue" could lead with a player career that was only opened. Root cause: the Home ordered it by the clock of the time away (`idle.anchor`), not by the last time it was played (`savedAt`).
- A Home left open on a phone did not show what had just been played on the PC. Root cause: it asked the account once, on load. It asks again when the tab returns, and "Continue" and the Career tab wait for the answer.
- Long play without a pause did not reach the account until it stopped. Root cause: every action restarted the 30 s quiet period. A change now goes up after 90 s at most.
- A new device could be offered a new career before the account had brought the old ones.
- On a screen 1024 to 1280 px wide, a long training name ran over the next card in the Player Career. Root cause: the name kept its wide-screen size in the narrow middle column.

---

## [2.4.19] - 2026-12-30 - Player Career: real coaches and real covers

Decisions PC144 (redone) and PC146. Recordings gain one optional field. No change to the manager career.

### Added
- **The coach is on the team page beside the teammates**, with his country.

### Changed
- **Clubs have their real coaches**, season by season, from the dataset. A club with none on record gets the one of its nearest season, or a real coach of the region without a club.
- **New covers for the videos**: nine compositions with a hook in big letters, his trophy and place, his club and mates, his desk and what it cost.

### Fixed
- **The last pages of the side menu were out of sight on a screen up to about 960 px tall**, Content among them. Root cause: the menu scrolled inside itself with its scrollbar hidden, and its rows did not shrink enough for sixteen pages. It fits from 820 px up, and a shorter screen shows the scrollbar.

## [2.4.18] - 2026-12-30 - Player Career: a friend who talks, goals that count, a feed and a studio

Decisions PC140 to PC145. Saves only gain fields; older saves are repaired on load (`heal`). No change to the manager career.

### Added
- **A chat opens as a pop-up**, the way the first talk with his friend does. Real players write too, only while they are on his team and only about it.
- **A feed on the Social page**: strangers on the results of the week, on him, and on nothing at all, between his own posts.
- **A Content page**, once he has a studio: three subjects as video covers and three formats, each with its forecast (views, money, followers, and the chance to blow up). Some subjects are safe and some are a gamble, one may be hot that week, and repeating one is worth less.
- **A recording comes out some days later.** Home says how it went, and it pays then.
- **The club's coach has a name**, on the team page, beside what is asked of him and in the goals.
- **A bar in each training**, filled by every session, also in the report of the day.
- **Moving costs money**: the last goal of chapters 1 to 5 is to save for the next place.

### Changed
- **A chapter only ends with every one of its goals done**, one chapter at a time. Some goals changed to be within reach.
- **The team's goals are on the chapter's board** as well as on the team page.
- **Pages that are not open yet do not show.** His friend says so in the chat when one opens.
- **Email and chats are one page (Messages)**; the social network is a half of the profile.
- **Club offers and sponsors are answered in their letter.** Home only says that one is waiting. A trial or an invitation is answered on Home, and no longer gets a letter too.
- **The chats were rewritten**: shorter, looser, with several ways to say the same.
- **The mechanics on a phone** open in place under their own line, with only the one being learned on top.
- **A mate can no longer be replaced by hand.**
- Without a coach, nothing says that the coach chooses.

### Balance
- One offer at a time as a rule; a second one comes in under half of the cases, and never a third.
- What the coach asks is easier: a rating asked is reached 79% of the time (about 45% before), a mechanic 64% (about 55%).
- Skipping ahead goes 4 weeks at most (it was 8).

### Fixed
- **A chapter could end with goals open.** Root cause: one closing event decided the chapter, and it could jump over others. The full list decides now.
- **A letter told him what he had just decided.** Root cause: the same decision was written by the inbox and shown on Home. Each now lives in one place.

## [2.4.17] - 2026-12-30 - Player Career: chapters 2 and 3 with a team, a friend, a scene and an audience

Decisions PC125 to PC139. Saves only gain fields; older saves are repaired on load (`heal`). No change to the manager career.

### Added
- **Chats** with his friend, his teammates and his rival. In the first weeks the friend opens the pages of the game one at a time and says what each is for, and can be told to stop.
- **A Social page**: followers, reputation and the name he has in the scene, and one post a week out of three, with consequences. Followers and reputation are also in the side bar.
- **Content in sight**: with a studio, a Content tab on Home, a day for it in the suggested week, three kinds (a live, a video, teaching a play) with what each brings, and an explanation on the Social page.
- **1v1 and 2v2 cups beside the team's**, on weeknights. The 2v2 is with his friend, from chapter 1.
- **The bracket of every cup**, during it, in its report and in the calendar.
- **A stage of its own for Majors and Worlds**, and a page to watch the ones he does not play: champion, bracket, MVP, headline.
- **Games inside the week's events are played in the viewer**, with new events of that kind (18 in all).
- **Variations of each training** as its level goes up, three for each.
- **Another player in a mate's place**, and an afternoon with one mate alone.

### Changed
- **The suggested week has a rhythm**: with a team, scrims every week and never two trainings in a row; a cup every weekend.
- **The house comes with each chapter.** The things in it are still bought.
- **Teams without an org and orgs read apart**: the first have a loose name, no wage and the standard Octane, unless he draws a crest; the second a wage, a logo or crest and a name with Gaming or Esports.
- **More real players** on the ladder, in amateur lineups and among the replacements.

### Balance
- One sponsor at a time until chapter 5, two in chapter 6, three in chapter 7 (it was 1, 2, 3, 3 from chapter 4).
- Chapter 2 lasts longer: 14 to 31 weeks in the simulations.
- Ranked pays more to who is under his level. Training levels come sooner (3, 7, 14, 24 sessions; it was 4, 10, 20, 36).

### Fixed
- **Form fell by itself.** Root cause: it asked for a rating of 6.7 of everybody against anybody, and an even 3v3 gives 6.34 on average. It now asks what his level does against those opponents.
- **Chapters 2 and 3 were training after training** (36 trainings and 1 scrim in chapter 2). Root cause: the suggested week was one fixed list that did not know he had a team.
- **Content was hidden** in "Off the pitch" and never suggested. Root cause: the suggested week had no content in it at any point.

---

## [2.4.16] - 2026-12-30 - The match in full screen, and a goal as a video

The match viewer goes to 0.21.0. No save changes, no balance change.

### Added
- **Full screen on the match stage**, with a button in its bottom left corner, on the manager's series, the Player Career and the Friends League. The scoreboard, the player panels, the button and the pointer hide after 2.5 s and come back when the pointer moves or the screen is touched. A phone turns to landscape where the browser lets the page ask; an iPhone, which has no full screen for a page, gets the stage laid over the whole page.
- **Share a goal**, on the card at the end of a game: pick a goal and the device records it (from the build-up through its replay, with the score, the scorer and the site's address), then sends the video by the system share sheet or saves it, with X, Reddit, WhatsApp and Telegram for the words and the link. The video is made on request and never leaves the device by itself. `content_shared` with `format` "clip".

### Fixed
- **The Octane's boost came out of two places** (the flame high on the engine, the trail low on the floor line). It is one beam from the middle of its back now. Root cause: the model's two exhaust pipes sit high, and the trail started at a set height that was not theirs.

---

## [2.4.15] - 2026-12-29 - Player Career: the first team comes whole, every arena in the matches

Decisions PC123, PC124. Saves only gain `meet.calls`.

### Changed
- **The first team no longer asks who the third player is.** Whoever calls comes with two players, a name and a crest: the answer is yes or not now. The name and the crest change behind one button, there or later on the Team page.
- **The teams that call are the ones that tried him out.** Each trial he passed (two at most) is a team on that page, with his average in it. With none passed, two players from ranked call.

### Fixed
- **The arena never changed inside a series of the Player Career**, and only three of the seven came up. Root cause: `MatchRun` drew one arena by the match's key (`hash(runKey) % 3`) for the whole series. It follows the game's number now, in the rotation of the manager and of the Friends League.
- A second team whose trial he had passed never called. Root cause: `callPartner` read only the best rated trial (`waitingTeam`).

---

## [2.4.14] - 2026-12-29 - The goals of a 1v1 and a 2v2, and the psycho

Decisions PC121, PC122. The match viewer goes to 0.20.0 with it: the tree and the stage ship together. No save changes.

### Added
- **The psycho in the skill tree**, after the side wall shot (84 of mechanics). On the stage only who learned it does it; it used to come with the double tap.

### Balance
- **1v1 games of the Player Career have about ten goals, not three and a half** (9.7 at Diamond, 12.4 at the top, both sides), as real ones do. Same chances of winning, same size of rating. Root cause: one goal rate, fitted to 3v3, served every size.
- **2v2 games of the Player Career have about six goals, not three and a half**, for the same reason.
- **1v1 and 2v2 overtimes**: most end within 3 to 7 minutes, and one in about a thousand passes 15, up to 20. A goal can come in the first seconds.

---

## [2.4.13] - 2026-12-29 - Player Career: simulate trainings, the autopilot on the whole screen, a new rank celebrated

Decisions PC116 to PC120. Saves only gain fields (`idle.qs`, `view.ranks`, `live.auto`), no persist version change.

### Added
- **Trainings can be simulated**, like ranked: "Simulate" beside the training of the day once the first one was played, and "straight to the result" inside a training game. Auto mode takes trainings too.
- **A new rank is celebrated** on the whole screen, a queue at a time, like in the draft. On autopilot it closes by itself after five seconds.
- **The order of the autopilot**: the plan shows the next things he does, from the queues and trainings picked. Trainings not played yet show with "Play it once to unlock".

### Changed
- **The autopilot takes the whole screen** and only "Stop" can be touched until it ends.
- **One place to set it**: ranked and training each turn on or off, any of the three queues, one training or all in turn. Left alone (a quiet page, or the page closed), he does both.
- **The plan and the results are drawn again**: queue cards with badge, division and what is left; trainings with their picture; one results board (MMR, each queue, last games, overall, attributes) for the autopilot and for the time away.

### Fixed
- **The rank shown in a 1v1 cup was not the player's.** Root cause: `duelId` in `events.ts` turned the overall into a rank, instead of reading the MMR of the 1v1 queue.
- With two queues picked, the first one got twice the games of the second. Root cause: the queue was chosen by the count of turns, trainings included; each now keeps its own count (`turnAt` in `idle.ts`).

---

## [2.4.12] - 2026-12-29 - Both careers on every device

Decision #456. `docs/sql/v2412-player-career-saves.sql` ran in production before the release. No persist key or version changes.

### Added
- **The Player Career is kept in the account** (rows 4 to 7 of `career_saves`), and follows the account on sign-in and sign-out like the manager's.
- Signed in, the Home brings the account's careers to a new device without opening the career first.
- **`player_played` carries `peakRank`**: the highest rank the career has stood at in any queue, read from the save, so careers that reached Supersonic Legend before this release are counted the next day they are opened.

### Changed
- **A career is no longer tied to a slot.** It is matched by its own id and takes any free place, for four in all, manager or player. Each store holds four (it held three); the account has four rows for each kind.
- **The cloud save asks nothing.** Two different careers sit side by side. The same career played on two devices keeps the copy further along; a career deleted on another device leaves this one, unless it was played here since. A career with no free place waits in the account, and the Careers screen says so.
- The `career_cloud_conflict` event is gone with the question.

### Fixed
- A player's career did not pass from PC to phone. Root cause: the account copy (#165) was built for the manager's store before the Player Career existed, and the new mode was never added to it.
- Before release: a career whose account row had been given to another one, by the old question ("keep this device's"), would have left the second device as if it had been deleted. Records from before v2.4.12 are marked (`bySlot`), and that career stays and takes a row of its own.

---

## [Unreleased] - Leaderboard guard (SQL only, live since 2026-12-29)

Decision #455. Applied in Supabase (`docs/sql/v225-profile-guard.sql`); the site did not change.

### Changed
- A new reason on a flagged player keeps the numbers of the write that brought it (`flag_detail.later`).

### Fixed
- **A player who won many Worlds quickly vanished from every leaderboard** (Parzival's report). Root cause: the server guard hid anyone over 40 Worlds in a day or 10 in one write, taking it for impossible, while skipping a career's days and a late sync can both reach it. Those limits now only put the player on the review list.

---

## [2.4.11] - 2026-12-29 - One careers screen, and the car's items on the pitch

Decisions PC114, PC115, #454. No save changes.

### Added
- **The Careers screen holds both modes**: four places for a manager's or a player's careers, on the same cards. A player's shows his car, overall, season, country and team.
- **Wheels, boost, goal explosion and the pearl finish on the 3D pitch** (match viewer 0.19.0): in the Player Career on his car, in the Friends League on every car a friend built. A team's car and a bot's keep the stage's own.

### Changed
- "Choose a save" on the Home opens the Careers screen, in place of a pop-up. The Player Career's own list of careers is gone: "Careers" leads to the same screen.
- With four careers, no new one starts until one is deleted. Whoever already has more keeps them all.

### Fixed
- The items put on the car did not show in the match. Root cause: `useCarSkins` sent the viewer only the livery, the body and the finish, and the viewer had no wheels, boost or explosion of its own to draw them with; the pearl finish went as gloss.
- **The career guide competed with the career landing** for "rocket league career mode". Root cause: v2.4.10 followed the SEO report and led the guide's H1 and intro with the landing's own search. H1 and intro are back to v2.4.9's, in English and Portuguese, and the numbered steps are gone (#454).

---

## [2.4.10] - 2026-12-29 - Search pages and a faster phone

Decision #454. Nothing in the saves or the balance changed.

### Added
- **The career landing in Spanish and German**: `/es/modo-carrera-rocket-league` and `/de/rocket-league-karrieremodus`, in the hreflang set of the other three. They say the game itself is in English, Portuguese and French.
- **RLCS team pages** tell where each player of the newest roster came from, who joined and left between two seasons, and the other teams of the region. **Player pages** tell the first team, the place among the region's players and who is close to them. All from the dataset.
- **Numbered steps** at the top of the career guide (EN and PT).

### Changed
- `/rlcs/teams` opens on the current season's teams with their three players; its title names the season.
- The career landing answers "does it have a career mode" and "how to play" first. The guide's H1 is "How to Play Rocket League Career Mode: Road to Worlds Guide".
- The sitemap's `lastmod` and the articles' `dateModified` are each page's own day (`src/generated/page-dates.json`, written by the build), not one date for all.
- Logos also come in 128 and 192 px and the landing's captures in 640 px, so a phone downloads the size it shows. The landing art is kept a week, not a day.
- Taps with heavy work show the press first (`heavy`, #444): Start Draft, Start drafting, the tournament's and the results' actions, the duel, the league, founding a club, starting a player career, the friend's talk.
- The country list opens on its first rows; the rest come after that frame.

### Fixed
- Opening a career on a phone moved the page 57 px (a layout shift of 0.07 each time). Root cause: the site's bar was in the flow and is hidden once the save is read. It is fixed now, its room a border of `<main>`.
- The Home moved when a career was read. Root cause: its placeholder was 39 px off the card's height, and before the script ran the card's place held the shorter "new career" door.
- The grade after a player career's training counted as a layout shift of about 0.19. Root cause: the "leave" X and the grade's board are the same element for React (no key), so the X grew from a corner to the whole screen.
- The training report's row pushed the three cards of the squad when it appeared. It stands under them now.
- `/achievements`, `/challenges`, `/collection`, `/leaderboards` and `/play` had no H1 in the exported HTML.

---

## [2.4.9] - 2026-12-29 - The world champion counts in the Golden Boost (Player Career)

Decision PC113.

### Balance
- **A title in the season's vote is worth the size of its event**: Worlds 3.5, a Major 1.2, a Regional 0.7. A player who wins Worlds and a Major takes the Golden Boost 49% of the time (it was 30%), and the winner is a world champion in 52% of the seasons (33%). Over a whole career the award is as hard as before (7% of the seasons, it was 6%). 627 simulated RLCS seasons.

### Fixed
- Winning Worlds hardly moved the vote. Root cause: `votes` counted titles without looking at which, so Worlds weighed the same as a Regional.

---

## [2.4.8] - 2026-12-29 - The nominees, the season's MVPs and a fuller amateur year (Player Career)

Decisions PC110 to PC112. The save gains one optional field (`shortlist`).

### Added
- **The ten nominees for the Golden Boost** come out in week 33, before Worlds: breaking news for everybody, and a letter from the RLCS with the ten from fifteen on. Only they can win, and Worlds still counts.
- **Offensive MVP and Defensive MVP** on the awards night, by goals and saves a game and the season each had.
- **The Rising Cup** closes each split for the eight best amateur teams, and one more open is held after the last split.

### Changed
- The night of the Golden Boost calls three names, not ten.
- The amateurs' Season Finals are on the last weekend (week 36, it was 34).

### Balance
- **The first cups pay little again.** Winning one: Community 1v1 $40, Local $50, Community $140, Open $300, Rising $400, Contender $500, Season Finals $1,500 for each player.

### Fixed
- An amateur could spend nine weeks without a tournament around the turn of the year. Root cause: every cup sat inside a split, so weeks 31 to 36 held only the finals, for who had the points. It is five weeks at most now for who plays the cups.

---

## [2.4.7] - 2026-12-29 - The 3D match plays 1v1 as a duel

### Changed
- **Match viewer 0.18.0** (from 0.15.1; no change to what the game sends it, scores still as simulated). 1v1 only: 2v2 and 3v3 play the same games as before.
- **Defending in 1v1**: the man without the ball goes home ahead of the play with his back to it (shadow defense), fakes challenges, and leaves the ground for a shot or a flick. More saves than in 0.15.1, still about half the pros'.
- **Styles in 1v1**: pressure goes at the ball about twice as often as counter, and early; counter fakes more, stays home and saves more.
- **Attacking in 1v1**: more carries and flicks, the ball leaves a flick about as hard as a pro's, more air dribbles and flip resets.

---

## [2.4.6] - 2026-12-29 - The Player Career is measured

### Added
- **The Player Career is measured.** Until now `/player` sent only its creation. Six events (`player_played`, `player_visit`, `player_team`, `player_milestone`, `player_season_completed`, `player_ended`) and seven first steps in `onboarding_step` answer where players stop, who comes back, which trainings they play, leave or see break, ranked by playlist, games watched or skipped, offers, spending and endings. Counts are gathered on the device and sent as totals (about 6.5 events per device-day). No personal data; the player's name is never sent. Contract in `docs/ANALYTICS-EVENTS-2.0.md`; dashboard "5 · Player Career" in PostHog.

### Changed
- `career_created` with `start: "player"` carries the career's own stable `careerId`, not a random one that no later event could match.
- The season event also says the ambition of the season, whether it was met, and his place in the Golden Boost vote.

### Fixed
- **The career's daily analytics allowance restarted at every page load** (the first 40 `career_event_completed` + `career_transfer` + `career_staff` of a UTC day in full, then 1 in 4), so a player who reloaded sent up to 40 more in full each time: about 36k avoidable events in half a billing period. Root cause: `day.career` was written to the device record (`rd-analytics:v1`) but `reviveDevice` rebuilds `day` field by field and v2.1.3 never added it there. Raw row counts of the three events drop from this version on; the sums of `sampleWeight` do not.

---

## [2.4.5] - 2026-12-29 - A career with risk, ambitions and the Golden Boost (Player Career)

Decisions PC104 to PC109. No BALANCE_VERSION bump: the mode's numbers live in `config/playerCareer.ts`. The save only gains optional fields.

### Added
- **The Golden Boost**: the award for the best player of the world has a name and a night of its own. The ten best are called from the tenth up, and the winner takes the stage on the club's colour.
- **Best in the world**: the twenty best of the season so far on the RLCS page, his own place under them, and who won the award before.
- **The ambition of the season**, from nineteen on: one of three, within reach, hard or very hard. Met, it gives points to his lowest attributes at any level, plus reputation and legacy. 99 overall can be reached now.
- **A contract signed at fourteen** for the year he turns fifteen, and clubs that call between two windows.
- **Twelve scenes** of the second half of a career.

### Changed
- **A contract can end**: the club compares him with its weakest teammate, the coach's trust, his age and the season's goal. The Team page says whether it would renew today. Two goals missed in a row can end the contract early.
- A scene waits 60 weeks to come back (it was 44).

### Balance
- RLCS opponents: +1.4 on easy, +3.6 on normal, +6.4 on hard (-1, 0, +0.9). Worlds opponents study him more (10.8, it was 9.5). Training on hard 0.88 (0.9).
- Playing a training by hand is worth up to 25% more (15%).
- Prizes of the first cups up 30% to 86%; the pay of the businesses down about a third, except the circuit, up a little.

### Fixed
- The top 100 of ranked could answer with an old week. Root cause: `worldBoard` kept its answer by the save object, and one step can live many weeks of the same draft. It now also looks at the week, his MMR and his team.

---

## [2.4.4] - 2026-12-29 - The Player Career and its house load faster

Decisions PC102 and PC103. The picture is the same: compared pixel by pixel, no view changed by more than 0.4 in 255 on average.

### Changed
- **The house comes in less than half the time.** With everything bought, on a processor slowed four times: 16.2 s to 6.1 s, and the longest stop of the page from 13.9 s to 2.5 s. A flat: 6.8 s to 4.3 s.
- **Lighter models**: a quarter of the points and 40% fewer triangles in the fullest scene. A round has the sides that can be seen, corners are kept once, and what is only seen from afar is less exact.
- **Cars, dog, jet and controllers are worked out at build time** (`public/room/solids-*.bin`) and fetched only by who owns them. Without the file the engine works them out as before.
- **The room is built a few milliseconds at a time**, its textures one by one, and its programs are made before the first frame.
- **The engine is fetched ahead** from the career's home screen, except when the browser saves data.
- **The Player Career opens with its home only**: the other pages, the match, the reports and the end of a season are fetched right after it, while the page is idle (`lib/later.tsx`), and turning a page shows no wait.
- **The site's home does not start the 3D for the career's car on every visit**: its picture stays on the device (Cache Storage) after the first one.

### Fixed
- **/player downloaded most of the manager's career** (engine and texts in two languages). Root cause: three light things lived in heavy modules: the count of a tab in `CareerTabBar`, `actionsBetween` in `SeriesBroadcast`, and the legend refs in `endless.ts`. Each has a file of its own now, and `sharedPath.test.ts` keeps them apart.

---

## [2.4.3] - 2026-12-29 - Training back on the main card, the skill tree in sight, and the viewer's main choices always on screen

### Changed
- **Player Career, the skill tree is seen from Home and from Training** (PC101): a board with the tree in small, what he is learning and how many he has, one tap from the tree. It is called "Skill tree" ("Árvore de habilidades") everywhere.
- **Match viewer (both careers and the Friends League)**: on a phone, highlights or the full game and showing or skipping the replays are always over the actions; camera, speed and the rest stay under the options button. On a computer those two come first. The replays read "Show / Skip".

### Balance
- **The 1v1 community cup is held from the first week** (`PC_DUEL.first`), then every other week. It was from the second. A career under way without a team moves to the odd weeks too.

### Fixed
- **The main card of Home only ever suggested ranked in chapter 1.** Root cause: PC96 turned every training the guide recommended into ranked. The guide's turns are back, and a training day has the ranked day's layout: three trainings to pick from, the button, ranked and rest beside it.

---

## [2.4.2] - 2026-12-29 - The Player Career landing redrawn, and the guide answers "how to play"

### Changed
- **The Player Career landing (EN, PT, FR) is drawn with the mode's own art** (#453): it opens on the shared bedroom and the house by the sea with the button to start, then a match from the player's car, the eight chapters as cards, the ranks of the climb, real clubs, the three RLCS trophies and the six homes. New captures of the 2.4.1 screens; the house capture is gone (the homes replace it).
- **The Road to Worlds guide (EN, PT) answers "how do you play a career mode in Rocket League?" first**, with two new questions (what it is, how to get it), and its search title and description say it.

### Fixed
- The titles "Questions" and the last call of both career landings touched what follows. Root cause: `SectionTitle` has no bottom margin of its own and these two blocks gave none.

## [2.4.1] - 2026-12-29 - The Player Career's trainings no longer freeze

### Fixed
- **Consistency (the wall on the beat) froze on a touch that was early or late, with the sound on.** Root cause: the note for a run of 0 asked the scale for step -1, so its frequency was `NaN`; the browser's audio throws on that, the throw came before the ball was sent back, and every next frame threw again at the same place. Seen in production as "non-finite" in `quality_error` on /player.
- **Mechanics (the wavedash)** threw on the same note: a landing at the edge of the window could count twice and make the next press be ignored.
- **All ten trainings**: a sound that fails is only not heard (`lib/sfx.ts`), a drawing that fails costs one frame, and a run that breaks offers to try again or to train without it. The lettering holds the start for 1.5 s at most, and pictures that do not come in 15 s give the same offer.

### Added
- `drills/freeze.test.ts`: the ten games at the five levels, played badly in eleven ways against a sound and a canvas as strict as a browser's.

---

## [2.4.0] - 2026-12-29 - Player Career, the garage, the game plan and a new interface

The release of everything from rc.1 to rc.34 (the entries below), on top of v2.3.16. Only the version changed after rc.34. BALANCE_VERSION 85.
Published with `wrangler deploy` from a clean worktree: the Workers Builds were being refused in the same second since 14:14 UTC of 29/12.

---

## [2.4.0-rc.34] - 2026-12-29 - A house and a setup that show how far he has come (Player Career)

Decision PC100. Only the 3D models and their pictures: no price, effect or save changed.

### Added
- **The house has a second floor**: his bedroom behind a railing, a tiled roof and a chimney. **The sea house** has a suite, a terrace on the roof with a fire, a grand piano, and the beach in front of it even before the yacht.
- **One property** in the last two homes: the drive, the training centre, the runway and the garden stand on the same ground, with paths, hedges and trees.

### Changed
- **PCs 4 and 5 are super PCs**: glass tanks with lit fans on every side, coloured liquid in the tubes and the cards standing on show. The last one has two cards, walnut and gold. PCs 1 to 3 are redone under them.
- **The five monitors** each have a look of their own, from a used grey one to a curved one in walnut and gold. The second screen sits by the size of the first.
- **The sports car** is redone, with a real body line, wing and wheels.
- **The training centre** has more in it at each level: a rug, drinks and shelves; lockers and a bench; seats and a lit floor.
- **The softbox, the camera, the shirt of his brand and the hearts** are redone.
- **Chair, level 3** is called "Gaming chair" ("Cadeira gamer"): the model is a racing seat.

### Fixed
- **The PC showed its closed side to the room.** Root cause: the case had one glass side, turned to the shop picture's camera, and the room looks from the other side. It is now mirrored in the room and in the training centre.

---

## [2.4.0-rc.33] - 2026-12-29 - Pages for the people who search for a player career

Decision #452. Content only: no rule, number or save changed.

### Added
- **The Player Career landing**, `/rocket-league-player-career`, with its Portuguese (`/pt/carreira-de-jogador-rocket-league`) and French (`/fr/carriere-joueur-rocket-league`) twins: the direct answer, the eight chapters, ranked, training, clubs, matches, the RLCS, life, retirement, a table against Road to Worlds and eight questions. Seven captures come from the game (`scripts/capture-player-shots.mjs`), and each language has its share image.
- **A beginner's guide**, `/rocket-league-player-career-guide` and `/pt/guia-carreira-de-jogador`: nine steps from the first week to Worlds.
- The Home (EN, PT, FR), the Road to Worlds landing, the simulator page, the FAQ and `llms.txt` link the new pages.

### Changed
- The Road to Worlds landing no longer says a career is only a manager's: it has a section for the player mode and a new answer to "Do I play as a player or as the manager?". Its title, description and H1 are the same.
- With `NEXT_PUBLIC_PLAYER_CAREER=0` or the career off, the export drops the five pages and every link to them.

### Fixed
- The Portuguese home was wider than a 320 px screen. Root cause: its title is one word at 48 px, which needs 367 px; it is 40 px on the narrowest phones.

---

## [2.4.0-rc.32] - 2026-12-29 - Trainings that read like Rocket League, and a first week that explains itself (Player Career, staging)

Decisions PC94 to PC99, #451 and R484.

### Added
- **Player stats beside the 3D match**: goals, assists, saves, shots, demos and rating of both teams, live and for each game played. They replace the card that only listed the scores.
- **The friend's chat after the first match**: he explains the week, ranked, training and energy in four short answers, and that the next matches can be watched as highlights.

### Changed
- **The ten trainings, reviewed one by one**: rotation is on a real sized pitch with the first, second and third man where they stand in a match, and the roles turn; pressure has its jump and flip back; the reflex training serves the ball from the pitch and the wall, with no machines; shooting has a keeper from level 3; passing uses the same pitch.
- **Arrows and space only** in every training on a computer. No mouse, no other key. A phone keeps touch.
- **The first match is always a win**, and it plays in full.
- **Home**: the main card suggests ranked and he picks one or more queues in it; the card under it is only for training, his team and life off the pitch.
- **A trial ends with "we will think about it"**. Whether he passed comes by email the week after.
- **The creation screen** has two short views, Identity and Style. **The chat** is wider and its answers are easier to see; the friend's car is smaller.
- **The plan during a series** is headed "Plan for the next game", with the game's number.
- **A style shows an advantage or a disadvantage**, in both careers, not "beats them".

### Balance
- **Ranked moves 9 to 12 MMR in most games**, by the opponents' rank: 6 to 15 at the ends. The scoreboard shows their rank.
- **Left playing alone**, a game moves 3 to 5 MMR, close to even, up slowly to what his level holds. Over five seasons in twelve simulated careers the ranks, overalls and chapters end where they did.
- **Boosts**: Encore is Epic, Aqua Fire costs $300,000, Boreal comes from playing a Major.

### Fixed
- "New career" sent back to the player career he already had. Root cause: the door opened `/player`, which loads the last save. It asks for a new one now.
- "Suits you" was always on Demolitions. Root cause: it was read from mechanics and consistency, the two that grow fastest, and a tie went to the first in the list. It reads defence and clutch now, his own style counts, and an even player gets no suggestion.
- A ranked game moved 1 MMR. Root cause: the step shrank with the distance from what his level holds, and near it rounded to 1.
- Pressure had lost its jump and flip. Root cause: the training was rebuilt with only the left and right pad.

## [2.4.0-rc.31] - 2026-12-29 - Menus that are easy to read on a phone (staging)

Decisions #450, R483 and PC93. Menus only: no rule, number or save changed. The new icons show on every width; the rest is for phones.

### Changed
- **The site's bar has five items, from seven** (Home, Play, Career, Online, More). Challenges, Collection, Profile, Achievements, Leaderboards and Settings are in "More"; the last two left the phone's top bar.
- **"More" is one sheet by the thumb**, in the site and both careers, with the saves, the settings and the way out in its foot.
- **The manager's inbox is an envelope in the top bar**, with its count, on every screen. It left "More" and HQ's second tab, now "News". A long page name takes the balance's place.
- **Player Career's "More"** is in the rail's three groups, and unread news is a quiet dot instead of a count.
- **Icons**: Career is a briefcase, Training a dumbbell in both careers, History a clock, People an address book, House a sofa.

### Fixed
- "Challenges" and "Collection" in the site's bar, and "Entraînement" in the career's, were cut at 320 px. Root cause: seven equal columns of 45 px, and five equal ones for names of different lengths.

## [2.4.0-rc.30] - 2026-12-29 - The climb from 50 shows on the field (staging)

### Changed
- **Match viewer 0.15.1**: overalls under 60 play differently from each other, down to about 45. A Player Career man starts at 50, and against the same side at 60 his team shoots about twice as much at 65 as at 55. From 60 up nothing moved, and the scores are still the career's.

### Fixed
- Every side under 60 played the same game on the 3D stage. Root cause: `viewerSkill` stopped at 0 for an overall of 60. It goes on under 0 now, as the viewer's own scale does.
- A test holds that only the career's own man is bound to the mechanics he has learned; everybody else plays by overall and mechanics.

---

## [2.4.0-rc.29] - 2026-12-29 - A phone screen that fits the phone, and a 3D match with styles you can see (staging)

Decisions R482, PC92 and #449. Layout and text on phones only (under 640 px): no rule, number or save changed. At 1280 px the 100 screens compared keep their height.

### Changed
- **Match viewer 0.15.0** (from 0.12.0; no change to what the game sends it, scores still as simulated). The nine styles show on the field: pressing plays high and shoots more, the counter sits deep and breaks. A Player Career man only tries the mechanics he has learned, and better the more he knows them. Better sides are faster, more precise and better placed.
- **Match viewer, 1v1 and 2v2**: more saves in 1v1, a slow ball beside a car is left lying less often, fewer balls given away in 2v2. Still short of the pros in 1v1: about one open goal in five is missed, and saves are about half of theirs. A whole game costs more processor than in 0.12.0.
- **The career is 1 to 1.6 screens tall on a phone** (390 x 664), from 1.4 to 3.4 before. The page's title sits in the top bar, boards are tighter, and a long list opens with its first rows and "Show more".
- **The day of a series**: the plan is three views (Plan, On the field, Opponent) instead of 3 screens in a row, with only Play docked. The live match has its controls on one row, and the lobby fits one screen.
- **Tables and brackets**: standings and points show the top and the club's own row; a cup shows one round at a time. The draft's playoffs show one half of the bracket, the player's first.
- **News, transfers, fans, inbox and calendar** open on what is new, and the calendar on the current month, with a way back to the earlier ones.
- **Player Career**: the page's title in the top bar and one strip of views a page (the house and the clubs had two). Training 2.0 screens to 1.4, history 1.9 to 1.6, ranked 1.8 to 1.1 (what the queue gives and the chart are the view "Growth"), inbox 1.7 to 1.0, people 1.6 to 1.2, the event report 2.1 to 1.4. After a session "Continue" is always on screen.
- **Home**: both leads fit the first screen; online play, the player's pages, Discord and invite share rows (4 screens to 2.7). The reading links fold under "About the game".
- **Profile, leaderboards, duel, league, missions**: shorter, with the car under Showcase and the reset under Statistics.

### Removed
- On phones: the training report's pop-up (it is a row on HQ), notices over a decision waiting on HQ or over an event, and lines that repeated the title, the tab or the button beside them.

### Fixed
- Match viewer: defenders never lunged at a ball. Root cause: the condition in `lungeAt` was the wrong way round since 20/12.
- Match viewer: the better man in 1v1 aimed worse. Root cause: the two aim limits were swapped.
- The career's clock and season buttons left their box in French at 320 px. Root cause: `.club-button` never wrapped its label. Under 375 px it does.
- Player Career: on the pages with no bar (a series, a report, the season review) the docked button floated 57 px over the edge of the phone. Root cause: the dock always left room for the bottom bar. Those pages now say they have none (`data-immersive`).
- Settings scrolled sideways by 1 px in French at 320 px. Root cause: the speed options could not wrap.

## [2.4.0-rc.28] - 2026-12-29 - Legendary is only the very hard (staging)

Decision #448, corrects #447. No requirement changed.

### Changed
- **Nine cosmetics are Epic, not Legendary**: Wildfire (badge and banner), Daily Driver, Veteran Drafter III, Scholar III, Playbook, Globetrotter, Hypernova and World Class. The last two were Legendary before rc.27. Daily Driver and Globetrotter have their own colours back.
- **Twelve achievements are Epic, not Legend**: Eternal, Immortal, Regional Legend, Flawless Legacy, Behind the Game, Iron Will, Legend of the Game, Puzzle Master, Never Miss a Kickoff, Sub-Saharan Pride, APAC Assembly, Mission Control.
- **Six Road to Worlds achievements are Epic, not Legend**: the first, second and third Worlds, the Worlds with an unchanged lineup, the perfect season and the underdog title. Their XP is the same.

### Balance
- Those twelve achievements pay 600 XP instead of 1,500, for who earns them from now on. Nobody loses XP already earned.


## [2.4.0-rc.27] - 2026-12-29 - Rarities that match how hard an item is (staging)

Decision #447. Measured on the live accounts; no requirement changed.

### Changed
- **33 cosmetics went up in rarity.** To Legendary: Wildfire (badge and banner), Daily Driver, Veteran Drafter III, Scholar III, Playbook, On a Roll, Heatwave, Globetrotter, the pre-season 2nd and 3rd places (badge and title). To Epic: After Hours, Solar Flare, On Fire, Can't Stop, Veteran Drafter II, Draft Veteran, Scholar II, On Target, Technician, the pre-season top 50 (badge and title). To Rare: Spark, Locked In, Veteran Drafter I, Victory Lane, Scholar I, RL Nerd, Pre-Season Diamond (title). To Uncommon: Kickoff, Pre-Season Gold (title).
- **13 achievements went up a tier.** To Legend: Never Miss a Kickoff, Daily Driver, Moneyball, Sub-Saharan Pride, APAC Assembly, Encyclopedia, Mission Control. To Epic: Hard Carry, Eye Test, Film Study. To Rare: Daily Warm-Up, Called It, Zero Seconds.
- The titles that became Epic have colours of their own; the ones that became Legendary are white gold.

### Balance
- The XP of those 13 achievements follows the tier (250 / 600 / 1,500), for who earns them from now on. Nothing is paid again to who already has them.

### Fixed
- Items with the same requirement had different rarities (50 quizzes: an Epic badge and a Rare banner). Root cause: each item's rarity was chosen by hand with its art, with no rule tying it to the requirement. Two tests hold the rule now.

## [2.4.0-rc.26] - 2026-12-29 - An inbox, and a chat with a friend (Player Career, staging)

Decisions PC90 and PC91.

### Added
- **Inbox** (PC90): team offers, renewals, trials, sponsors, the coach's requests, a place won or lost in the lineup, a teammate who leaves, prizes, and his friend. A letter that waits says so and leads to the decision. It is on the rail under Home, and on a phone in the strip on top with its count.
- **The chat that opens the career** (PC91): after the first chapter's card, his friend writes to him, with the friend's own car on the stage beside the chat. Three answers and they are on the pitch. What he says he wants (to go pro, to play together, to beat him) comes back in the friend's letters.

### Changed
- The friend's scenes on the home show his car and his words as a message.

### Fixed
- An address inside the home (`#home/mail`) could not be opened by a button. Root cause: `go("home", view)` dropped the view, since the home had none until now.
- A car's picture stayed empty beside another car in 3D (the friend's on the home). Root cause: pictures were only drawn while no stage was on the page. They now wait for the stage to be up and are drawn after it.

## [2.4.0-rc.25] - 2026-12-29 - A first chapter that starts on the pitch (Player Career, staging)

Decisions PC84 to PC89.

### Added
- **The career opens with a match** (PC84): a friend who is better than him calls him into a 2v2, on the match stage. Later the friend joins a team, and turns up on the other side of a cup.
- **The ranked game that decides a rank** (PC85): a "Rank-up match". When a win would give him a rank he has never had, the night stops, with the rank he has and the one at stake. He plays it on the match stage, or takes the result.
- **Community 1v1** (PC86): a cup of eight players every other week, best of 3, for a player with no team.
- **Trials** (PC87): teams one player short try him out in two games. If he convinces them, they keep the seat until he is Champion.
- **Nine scenes of the first weeks** (PC88): the friend, the family PC, the first clip, grades, a sibling, a teammate who gives up, the 1v1 cup's staff.

### Changed
- The first team is formed only at Champion. The fallback by week is gone; in 72 simulated careers everybody got there, between weeks 3 and 29.
- **The plan is drawn, not written** (PC89): every option of the style and the plays has its picture on a small field, and before a series the manager's tactics board plays the choice out, one car against one in a 1v1.
- The first chapter has one more goal: a community 1v1 cup.

### Fixed
- A weekend cup could hold the same two teams over and over. Root cause: names were taken from the region's list 11 at a time, and a list whose length is a multiple of 11 has only a few of those. The list is shuffled now.

## [2.4.0-rc.24] - 2026-12-29 - News the scene would write, and a garage worth looking at (staging)

Decisions PC81 to PC83, DESIGN-DECISIONS #446.

### Added
- **The transfer window makes headlines** (PC81): the strongest lineup of the year, a star bought by a club, a core that changes shirt, a club that moves region or leaves, a prodigy, a rumour. All of it read from the clubs of the save.
- **RLCS X has no Worlds** (PC81): the pandemic cancels it in week 24, as it happened. Breaking news, the calendar and the season's review say so, and nobody holds the title a year later.

### Changed
- **Breaking news is for what the whole scene talks about**: bombs of the market, a Major that breaks a pattern, the Worlds, his own big moments. Nobody reaching a rank is news any more, his own included.
- **The random events were rewritten** (PC82): about 47 scenes from a player's real life (scrims, smurfs, old parts, co-streams, tryouts, jet lag), with real clubs and players of his region in them.
- **Both garages were redone** (#446): one board; what is on the car, in pictures, is the way in to each list; items stand in groups (yours, for sale, to earn) at full brightness, with their price or feat. Team decals are shelves inside Decals. Every colour is on one tab, and the finish moved under the car.
- **A player career starts with the Octane only**; the Fennec and the Dominus cost $60 each, as before rc.21 (PC83). The account's garage keeps the three.

### Fixed
- A star signed from nowhere could be told as a lineup and never as a signing. Root cause: two players with no former club compared as if they came from the same one.
- The two tags of a breaking story could overlap. Root cause: the picture's fact and the "Breaking" flash shared a corner.

## [2.4.0-rc.23] - 2026-12-28 - Divisions, breaking news and a home that stays (Player Career, staging)

Decisions PC78 to PC80.

### Added
- **Four divisions in every rank**, as in the game (PC78). The rank's bar is cut in four, the number under it goes to the next division, and a night or the autopilot says when he goes up one. Supersonic Legend has none.
- **Breaking news** (PC80), in the manager's own frame: the stories that change his career, and the Worlds' champion. A run of days waits for it to close.
- **News pictures in the manager's style**: two teams split the frame on their colours with the score between them; a story about him has his car in it.

### Changed
- **An event takes only the lead card of the home** (PC79): the weeks, the news, his card and the goals stay. The same for the first trio, the offers and the sponsors.
- **Picking more than one queue is plain**: a check on each queue, "Pick one or more queues to search" and an "All queues" shortcut. The home and the Ranked page share the one choice.

### Fixed
- A car's picture could stay empty on a phone. Root cause: his card, behind a closed tab, counted as a stage that was drawing, and pictures wait for stages. A stage without a box on the page is none now.

## [2.4.0-rc.22] - 2026-12-28 - The first event of a takeover, three ways to start, and a 3D match that plays better (staging)

Decisions R480 and R481, DESIGN-DECISIONS #442 to #445. The PostHog review of 28/12.

### Added
- **Three ways to start a takeover** (R481): favourite, rebuild and underdog, one card each with what the job asks and its first problem. They stand on the pick screen until an organization is chosen, and on the career landing under the two doors (each opens its file).
- **A note on the results of a worldwide Legacy run without a title** (#443): the title almost always goes to teams of 96 overall or more (96% of December's).
- Analytics: `onboarding_step` = `career_first_series`; `incomeBoard` and `incomeOther` in `career_split_summary`; `career_cloud_recovered` (#445).

### Changed
- **The 3D match plays better** (viewer 0.12.0, in the careers and the Friends League): players line up behind the ball before they shoot, stop sending it home from in front of the other goal, keep apart from a team-mate and keep the flip for the ball. Each mode (3v3, 2v2, 1v1) has its own numbers, set against pro games. The liveries and the Player Career's mechanics, patched into the shipped bundle until now, are in the viewer's sources.
- **The first event of a taken-over club is an 8-team knockout** (R480): 3 series at most, it was 7 to 9 whatever the club. New takeovers only; a career already running keeps its event.
- **No organization comes chosen on the takeover pick** (R481). The region's strongest was preselected, and one takeover in five went to it.
- **Heavy event buttons answer the tap first** (#444): the button shows it was pressed, then the round is played.

### Balance
- **Season rating from Season 2** (#442): a Normal title pays 5 (4), a Hard title 12 (10) and a lost Hard final 6 (5). Season 1 ends on its own table, and nothing earned changes. BALANCE_VERSION 85.

### Fixed
- The Regional Series Finals' lobby called its eight teams a 16-team double elimination and listed a "$0" exit. Root cause: the format line and the prize rows read any bracket without a first stage as the 16-team one.

## [2.4.0-rc.21] - 2026-12-28 - Cars in the league, a new house and a livelier autopilot (staging)

Decisions PC75 to PC77, DESIGN-DECISIONS #439 to #441.

### Added
- **Friends League: everyone sees everyone's car.** Each seat's three cars are the ones its friend built, on every screen; bots drive cars dealt from their name.
- **Edit the car in the league's room** while the league has not begun; the room shows every friend's car.
- Garages: **"How to unlock"** lists what each mode gives.
- House: the setup's grade, with how many upgrades take it to the next one.

### Changed
- **Garages (account and Player Career) fit one screen on a computer**: the car stays in view and only the items scroll. **Team decals have a tab of their own.** Seventeen items are open from the start, the three cars among them.
- **Every mode opens items**: draft 23, challenges 12, Road to Worlds 17, Player Career 18, daily play 6 (four count for both careers), and each team's decal from its own title.
- **Home with a career**: both leads have the same height. The career's card has "Choose a save" beside "New career". The draft's three cards open as a hand.
- On a phone the 50/50 mark stands beside the game's name.
- **Player Career opens little by little**: the house in chapter 2 (the desk; comfort in 3), money in 3, sponsors in 4, businesses in 6. House and money wait on the menu behind a lock with their chapter.
- **The house in 3D was made again**, and grows with the chapters and with what he buys.
- **The autopilot shows its progress**: the rank and the overall fill towards the next step, with what the run added, and the last games.

### Fixed
- **The autopilot went on under ranked, training and the days he played.** Root cause: only opening a session put its game aside; the run itself was never ended. Whatever he does himself now ends it, and the home keeps what it gave.
- A car's picture could stay empty when two places showed the same car. Root cause: the first one to leave the screen dropped the request for both.
- Training on a phone: the count sat over the name of the tab.

## [2.4.0-rc.20] - 2026-12-28 - A garage for the account, and the Player Career tuned (staging)

Decisions PC68 to PC74, DESIGN-DECISIONS #436 to #438, R476.

### Added
- **The account's garage** (`/garage`, from the profile): 140 items unlocked by playing the draft, the challenges and both careers. Each locked one says its feat and how far it is, and can be tried on. A team's decal comes from Worlds with that team in either career; a past team's also from a Hard or Legacy draft won with it. The car shows on the profile and in the online league.
- **Cars of their own in the 3D matches**: a club's players drive its decal; players with no club, or a small one, drive cars dealt from their name, mostly of common items. In Road to Worlds his club earns its decal with a title or a Major played; the Club page shows it.
- **Every save from the Home**: a list with both kinds of career, finished ones too.
- Player Career: **several ranked queues in one session**, a **results screen** after training and ranked, **five rarities** in the garage, and the house open from chapter 1.
- Every country in the player's creation, each with its flag.

### Changed
- **Career in the navbar opens the save played last**, of either kind.
- **The player's card on the Home** shows his car, with the rank under the overall.
- **Playing on by himself** starts after a minute with no click, or from ranked and free play. He picks what it plays and stops it from the bar.
- Creation: the gains of each way of playing and origin as marks; no club to dream of; "Start the career" outside the card, in orange.
- Home and ranked lead in his own colour until he has a team. Ranked names the sides "Your team" and "Opponents", and the players in 1v1.
- Training separates the programmes from the mechanics tree.
- Profile: a shorter season track over the rating history, his car beside them.
- The 50/50 mark sits in the title of the news card.

### Balance
- Player Career: a colour on wheels, boost or explosion costs $10; the body's two stay free. The dearest things came down (jet $9M to $4M, yacht $18M to $9M, top wheels and boosts by about half): a whole career could not reach them.

### Fixed
- **Another news story could not take the lead.** Root cause: the lead was always the newest one, and opening another only unfolded it in its row. It now opens in its own place and the one that was open closes.
- **Ranked showed two players' names as the teams.** Root cause: the scoreboard took each side's first name for a team name.

## [2.4.0-rc.19] - 2026-12-28 - Player Career: a lighter home, and ready to ship

Decision PC67.

### Changed
- **The Player Career ships in production** with this version: `FEATURES.playerCareer` is on in every build but the playtest. `NEXT_PUBLIC_PLAYER_CAREER=0` turns it off.
- **A lighter home**: the next step, rest and "to the next event" together on the lead; the other choices one kind at a time (ranked, training, team, other); one news story; no second list of aims. At chapter 4 the page is about a quarter shorter.
- **His card has no "change car" under it**, and lines up with the boards of its column.
- **The opening of a chapter** says the moment of his career in two sentences and lists its goals, with the one that closes it marked.
- **Pages open later**: history and RLCS in chapter 2, clubs in 3, people in 4.
- Repeated hints are gone from Home (why the plan, how to pick, "the week waits for your answer").

### Balance
- **Sponsors interrupt less**: a deal runs 18 to 30 weeks (it was 10 to 18), with goals and bonuses to match. Offers come 2 to 4 times a season, not 5 to 7.

### Fixed
- **A whole season without one official series.** Root cause: some real clubs play in another region from one season to the next, and his team kept the old region, so no event had it in its field. He now goes with the club; a save already in that state is repaired when it opens.
- **A reserve could watch every RLCS event of a season.** Root cause: each event drew his place on its own, at 30 %. Whoever watched the last one now plays the next.
- The coach's rating goal mixed "6.7" with a decimal comma in Portuguese. Root cause: the numbers went into the line without the language's format.

## [2.4.0-rc.18] - 2026-12-27 - Player Career: two colours for each team (staging)

Decision PC66.

### Changed
- **Garage, paint**: the blue team and the orange team have a main and a second colour each. The main one comes from the garage repository's own ranges, 30 cold colours for blue and 30 warm ones for orange; the second takes any of the 66.
- A save from before keeps its colours; a main colour outside its team's range becomes the closest one in it.

### Fixed
- **His blue car never showed in a match.** Root cause: the 3D stage and the drawn pitch always put his side on orange, whatever the garage said. Each series now has a side, blue or orange, the same for all its games; the car, camera, scoreboard, series count and timeline follow it.

## [2.4.0-rc.17] - 2026-12-26 - Player Career: one next step, his card, a clearer garage (staging)

Decision PC65.

### Changed
- **Home says what to do next**: the lead has the next activity, why, and one large button with its energy cost, with rest beside it. The result of the last day and every other choice come under it, on plain boards; each queue has its own "Play" button.
- **Less highlight colour**: only the lead wears the team's colour. Without a team it is night blue, with an orange button.
- **His card is a card**: the metal frame of the draft (common, silver, gold, blue by overall), his car as the picture, and his colour only on the band with his name. It opens his profile.
- **Garage in three groups**: yours, to buy (with his balance) and to earn (with what it takes). What is not his has a dashed edge, and trying it says so.
- **Every colour is free**: body, decal, rims, boost and explosion.

### Balance
- **Nobody follows a player of the low ranks**: he starts with no fans (it was 12), and ranks bring them only from Grand Champion I on. Fans come from cups, official games and content. Clip maker starts with 40 (it was 420). In simulations the first season ends with about 145 fans (it was 1,000); the later seasons are about the same. A save from before loses only the fans of those ranks.

## [2.4.0-rc.16] - 2026-12-26 - The phone, screen by screen (staging)

Decisions #435, R475 and PC64. Layout only: no rule, number or save changes, and from 640 px up the screens are as they were.

### Changed
- **One question per phone screen.** A long page is now a strip of views (`PhoneTabs`), with the page's job first: Player Career (home, profile, training, mechanics, history, ranked, calendar, RLCS, team, clubs, offers, news, house, money, event, report, season review, retirement, creation) and the manager's career (HQ, squad, training, finances, market, board, standings, club, event, followed event, wizard). Most screens went from 2.5 to 6 phone screens down to 1 to 2.
- **One bar on top in both careers.** The site's header and footer are off inside a career on a phone; settings and the way back to the menu are in "More".
- **The main action stays in reach**: duel, league, first team and creation dock it on the bottom edge.
- **Compact boards**: trainings are rows, the day is three columns, offers are read one at a time, followed standings and the games of the round are two views.
- **Player sheets and offers**: the six attributes in two columns, the buttons across the sheet, and the odds of signing on screen while the offer changes.
- **The site**: home, profile, leaderboards, league, duel and how to play are shorter. FAQ, guides, privacy and changelog open as a list of headings; the text is still in the page. The RLCS database shows one region at a time, and a link to a region opens it.

### Fixed
- The close button of every pop-up was read as "Close" in Portuguese and French. Root cause: the label was written in the component, not in the copy.
- The names of the clubs holding a league seat were hidden under the crest on a phone. Root cause: a large crest in a box of the phone's height.
- The eight colours of the creation page overlapped on a phone. Root cause: a 44 px minimum width on buttons inside narrower columns.
- The top bar cut the name of the next step ("Season rev…"). It now takes two lines.

## [2.4.0-rc.15] - 2026-12-26 - Player Career: the day on one screen (staging)

Decisions PC55 to PC63 (`PLAYER-CAREER.md`). Only `/player` changes. Saves open as they were, on the new numbers.

### Added
- **The day is played on Home**: ranked, training, team and rest are one tap each, "I play" or "Straight to the result" is one switch, and the result stays on the same screen.
- **A world top 100 for each queue**, with the best real players of the season and some invented names.
- **The first team has a name and a crest**: three ready ones, or his own from the manager's crest maker. The pages then wear the team's colours, and it has its own page.
- **The time away on screen**: his games and trainings run by themselves on Home, with the score and the totals growing. Coming back opens a pop-up that says what the time away gave.
- **His card on Home**, with the car, the six attributes and the best rank. The car has a blue and an orange paint.
- **The manager's style of play and viewer controls** in his matches, plus his own car's camera.
- News with the support of 5050, as in the manager career.

### Changed
- **Ranked and scrims are a scoreboard and a clock**, six games a ranked session. The 3D viewer is for cups and official games.
- **A decision takes the whole stage** (first team, offers, sponsors, events of his life), with what each answer does, and the days wait for it.
- **Trainings**: the six of the start have no other car; the four with teammates and opponents open with the first team.
- Chapter openings and the creation page are shorter and lighter. The garage is open from the first day.
- A rival exists only from his first cup on, and advice from a coach only with a coach.
- Events of his life only appear when they fit his age and situation.
- **The 3D viewer plays what he has learned** (viewer 0.11.1): a mechanic he does not have never appears, one he is learning is rare, one he masters is common. The four mechanics the viewer cannot show left the tree, and their progress went to the closest one.

### Balance
- **The MMR of every rank** in 1v1, 2v2 and 3v3, from Diamond I to Supersonic Legend, by Miguel's table.
- **Climbing asks for more**: Supersonic Legend comes around 84 overall, Grand Champion I around 70. The world top 100 always sits past SSL.
- Money comes only from wages, prizes, sponsors and events. The weekly allowance, the starting cash and the pay for chapter goals are gone.

### Fixed
- **White squares for some teams in the RLCS list.** Root cause: logos measured as dark got a paper tile under them, padding included, so the tile showed and the art almost did not. The four near-black logos are drawn in white now, and the others stand on the night like the rest.
- **The icon of the open page vanished in the menu** with a dark team colour. Root cause: it was painted in the team's colour over a dark blue.

## [2.4.0-rc.14] - 2026-12-25 - The Friends League's countdowns, 3 seconds at most (staging)

DESIGN-DECISIONS #434, BALANCE_VERSION 84. No rule, result or rating changes.

### Changed
- **No countdown of a league's show runs over 3 s**: the teams (was 15 s), the results and the table (10 s), the two teams before a series (8 s), the gap between games (5 s) and the way back to the round (4 s).
- A game still waits for its friends' screens to load it, and starts 1 s after the last one (was 2.5 s). The viewer now downloads during the draft, so it is there for the first match.

### Fixed
- **A screen that loaded after a game's latest start moved that start for everyone.** Root cause: the load gate set the start from the last load, with no upper limit. It never passes the cap now.

## [2.4.0-rc.13] - 2026-12-24 - The director's camera and the viewer's new controls (staging)

Decision R474, DESIGN-DECISIONS #433. No rule, result or rating changes.

### Added
- **The director's camera in the manager career and the Friends League, on by default.** It rides behind the car that matters and cuts between cars, with the player's numbers and boost on screen. 3D and Tactical stay one tap away, and the choice is kept on the device. With reduced motion the career still plays the tactical view, and the league opens on 3D.
- **Highlights or the full match, before and during it.** The career's pre-match screen and the live controls both offer it (it is the career's match view, the same one as in Training). A league series watched alone opens on the choice; in a live round the two friends can vote for it while the teams face each other.

### Changed
- **The viewer's controls are one set for both modes**: pause, timeout and skips on one row, then what to watch, camera, speed and replays, each under its name with every option in view. They stay on screen under the picture; on a phone the choices open with "Options".
- The stage comes to the top of the screen at the first kickoff, and is sized to share the screen with its controls.

### Fixed
- **The controls sat below the screen on desktop and phones.** Root cause: the card around the viewer hid its overflow, which turns off the docking (`position: sticky`) the controls were written with. It clips now.
- **Switching a game to highlights halfway sent it back to the first highlight.** Root cause: the bundle's `setMode` restarts at the first clip. The stage now goes on from the same moment.

## [2.4.0-rc.12] - 2026-12-24 - The match viewer plays each team's style, in every mode (staging)

Decision R473, PC54. No rule, result or rating changes: every game is still settled by the engine before the viewer shows it.

### Added
- **The match viewer 0.11.0 in the manager career, the Friends League and the Player Career.** Its new physics and its new styles of play (nine combinations of game style and plays) come from the two sessions on `rocket-draft-match-viewer`.
- **Match viewer, defending in 3v3**: when the rival has the ball, the last man goes back between it and his goal, and rolls from post to post when the ball is deep. A goal scored with nobody goal side is rarer (12.5 % to 3.7 % of the strikes in 16 test games). Empty goals and contested balls are still short of what the pros do, mostly in 1v1 and 2v2.
- **Manager career: the picture follows the game plan.** A team set to pressure and demos presses and demos on the field, and one that has just changed its plan plays it less cleanly than one that has mastered it. The opponent plays its own.
- **Friends League: each drafted team plays its own way**, the one its three players lean to, and each player drives with the numbers on his card. Until now every league car was the same driver.
- **Player Career: clubs play their style** in scrims, tryouts and series, and so do the opponents of a ranked game. His plan still says how he plays. His team-mates of one ranked night have no style.

### Changed
- **A 1v1 of the Player Career leaves at least 10 seconds between two goals**, so the stage can show both. Scores and winners do not change; only the second a goal falls on does.

### Removed
- Two files of the viewer from before rc.11. The files of rc.11 stay for pages still open.

### Fixed
- **Between 1024 and 1280 px wide, Player Career screens ran past the window, cut names or laid text over buttons** (Profile, Inspiration, History, Ranked, Calendar, RLCS, Home and Money). Root cause: these pages went to two columns by the width of the window, and the menu leaves them only about 720 px there. They now keep one column until 1280 px.
- **The names of the homes and of one home item were cut.** Root cause: one line was not enough for the longer Portuguese names. Homes take two lines, and the item is now "Hidromassagem".

## [2.4.0-rc.11] - 2026-12-24 - Career: the game plan and the training week (staging)

Decisions R470, R471 and R472. BALANCE_VERSION 83.

### Added
- **The club's game plan, set once in Squad**: a game style (pressure, balanced, counter) and the plays the team looks for (demos, passing, solo). A field plays it out, one short attack for each of the nine plans: the three start high, around the halfway line or back, and the attack ends with a man taken out, a pass or one man alone. The arena, cars and ball are the match viewer's. Each option shows how well the squad knows it, what it beats and what it loses to.
- **Training focus.** One lasting choice: growth, balanced or game plan, each with what four weeks of it give. The coach plans every week inside it, or its week repeats. Nothing asks for a weekly visit; setting the days by hand is a fourth option.
- **Proficiency.** Every player learns the plan in training and by playing official series. A team that knows its plan plays above its rating; one that has just changed plays under it until it learns.
- **Tour step** for the game plan.

### Changed
- **The pre-match screen shows every option at once, with the club's plan already picked.** Each has its edge against what the opponent plays and how well the team knows it, with the coach's pick marked. Playing is one click; so is a change, which lasts for that series only. Risk and shutting down a star follow, then the dossier and the stakes.
- **Training is a week now**: five days, one session each (development, game style, plays, scrim, opponent study, rest), repeated until changed. The screen shows what the week gives in overall and in proficiency, and how long the next level takes. It replaces the 28-day package.
- **The coach plans each week** from what the squad knows least, its wear and the next opponent. Changing a day by hand takes the week over; picking a focus gives it back.
- **Growth lands the day it is trained**; nothing is held for the end of a cycle. The report every 28 days now shows proficiency before and after.
- **Player growth cards** show the last four weeks, the road to the next points, both proficiencies and the attribute each one works on, which stays whoever plans the week.
- **HQ** shows the game plan and today's session in the squad block, the week's sessions in the calendar, and what the week prepares for the opponent.
- **Club weeks** no longer ask for a focus: study and rest are days of the training week. The LAN bootcamp is still booked on Monday.
- **Dossier**: the opponent's game style is always shown; its plays come as two candidates, or the right one after a study session.

### Removed
- **The team talk before a match** and its effects (R343). A talk stored in an old save is ignored.

### Balance
- The five-style cycle became two cycles of three. The matchup caps add up to the same 0.6 rating points per game; execution adds up to 0.18 per half for a team that masters its plan and takes the same or more from one that does not know it.
- Existing careers start with the plan their squad already plays best and know part of it. No overall changes.

### Fixed
- **Two careers created from the same form data could share a game plan** (found in testing, never released). Root cause: the plan was written on the identity object the caller passed in.
- **A team-mate could also play for the other team.** Root cause: the names of unknown opponents came from the region's whole pool and only the player's own name was left out. His mates, the people he met and the rival are now skipped, in matches, tryouts, scrims and the amateur awards; every other lineup keeps its names.
- **Two teams of the same colour read as one block before and after a series.** Root cause: each half took its team's colour without looking at the other. The opponent now goes neutral when the two are alike.
- **On a phone, "Let the routine do it" touched the edges of its button in Portuguese, and the reason for a rest was cut on Home.** Root cause: the button kept the computer's text size, and the reason was too long for the one line it has. It now reads "Low on energy".
- **On a small laptop, Home cut the names of the week's days, the dates of the weeks ahead and the message that says why the weeks stopped.** Root cause: both strips took their columns from the width of the window, not from the width left beside the menu and the boards. They now follow their own box, and the message has its own line.

## [2.4.0-rc.10] - 2026-12-24 - Player Career, third pass: every screen again, the room, the garage, the manager's chair (staging)

Miguel on rc.8: "muito simples, muito mal feito". The engine stayed; what he looks at and plays was made again. Decisions PC39 to PC53 in `PLAYER-CAREER.md`. Includes v2.3.16 (Christmas gift) from production.

### Added
- **Every game on the 3D stage**, 1v1 and 2v2 included, always from his own car's camera, with the manager career's broadcast graphics and a replay of the goals. By default a ranked night opens the stage for its deciding games and shows the others as results; he can ask for all of them, or none.
- **His own car.** The garage has bodies, paints, finishes, decals, wheels, boosts and goal explosions, tried on before buying. Some are earned and never sold (ranks, first contract, titles). The car he built is the one he drives in the matches.
- **His home in 3D**: six homes, every piece of the setup, comfort items and trophies stand in the room as he gets them. The shop shows a picture of each thing.
- **Late purchases and a business**: hot tub, private jet, yacht, and his own tournament.
- **Nine training games** with controls for keyboard and touch, three tries and a grade. Each has a slot ready for a version in the 3D viewer.
- **The manager's chair.** The club he retires at offers him the job: the season after, in the same world, with his name and his record as a player. It can wait for a free slot, be turned down and be taken up later.
- **An RLCS newsroom**, an **MVP race** of five names in every event, and a report of the time away with the night's line, the rank changes and the best game to watch.
- "To the next event" on Home plays the weeks one block at a time, in place, and stops for whatever needs him.

### Changed
- **Every screen of the mode**: Home, player, training, career, ranked, calendar, RLCS, news, team, offers, life, creation, chapter openings, event report, season review and the last page.
- **The time away is real time**: a ranked game every 12 minutes and training in between, for 12 hours at most, instead of saved sessions.
- Team practice, scrims and official games move his 3v3 rating towards what his level holds, never past the best rank he reached by queueing.
- The match viewer's bundle takes a livery per car. Both source patches are in `docs/viewer-patches/`.
- **Navigation**: the rail names every page in three groups (player, competition, life) instead of four areas with tabs inside. Tabs and filters stay in the address and survive a refresh.
- **Home**: the week's move with one filled button and its energy beside it, then the weeks ahead and the news; goals, ranked and the routine on the right. Forming the trio takes the lead's place.
- **Ranked** shows one queue at a time, with its leaderboard and the players met there. **RLCS** opens on where the team stands; region and race filter the table.
- **Profile** says what is missing most and trains it with one button. **History** has one legacy bar and each title once. **Clubs** and **offers** read name first, reason under it.
- **News** has no category above the headlines. **The time away and the season review** have Continue in the title row.
- Energy reads the same everywhere ("Takes 13 energy"); the training plan's choices sit on an even grid.
- **Awards night** shows how many events the winner was the MVP of, when there is one: the vote counts it.
- **The match viewer plays with the game's own contact** in the career, the league and the player career: ball spin, one steady flip, the speed-flip kickoff, cars that land and settle, calibrated on 40 pro replays.

### Balance
- **The time away is worth less MMR.** A game played while he is away moves half a step, with no extra speed for a player far under his level: 30 games that gave 450 now give 120, a little under one ranked night played by hand. What it teaches is worth 0.6 overall on a first night at 50, 0.1 at 80, and halves when he leaves again at once.
- **Titles are harder.** Opponents study a favourite more, and only when he is the stronger side of the series; an outsider is never studied. Bots with good calls win 4 to 5 Worlds, 11 to 13 Majors and about 40 Regionals in a whole career, where they won 7 to 9 Worlds and 17 to 25 Majors.
- **The awards of the year are within reach.** The other players' ratings are on the same scale as his, and an event's MVP counts in the vote.
- Rating in 3v3 follows a player who trains and competes with his team (PC43).

### Fixed
- **He was nominated for the awards of the year and never won.** Root cause: the others' season ratings came from a formula well above what the match engine gives him.
- **The page jumped sideways when a career opened.** Root cause: the loading screen used the site's width and the career its own, wider one. The loading screen now takes the career's width when there is a save.
- **The car covered the lead's third button on Home.** Root cause: the buttons used the lead's full width while the car sits on its right half. They now stop where the car starts.
- **A club's colour in the history was the player's, not the club's.** Root cause: a known organization went through the player's own colour first. It now asks the same helper as the rest of the mode.
- **The routine showed an empty choice for a ranked block the coach picks.** Root cause: the list only had the three queues, while a block without one leaves the queue to the coach. "Coach picks" is now one of the choices.
- **Near-black logos vanished on the night tiles** (FURIA, Solary, Renegades and six more). Root cause: the art was drawn for a light ground. In this mode those nine now sit on the paper colour.
- **Team names were cut after a series on a phone.** Root cause: crest, name and score shared one row of half a screen. The name now has its own row under the other two.
- **The drawn pitch (devices without the 3D stage) left an empty area below it on a phone.** Root cause: the box keeps the height of the result card and the pitch sat at its top. It is centred, in a shorter box.

## [2.4.0-rc.9] - 2026-12-24 - Interface review, fifth and sixth rounds (staging)

Decisions in DESIGN-DECISIONS #427 to #429, R464 and R465.

### Changed
- **Home, redrawn.** Two leads: Classic Draft with three special cards on its orange, Road to Worlds with its clubs. Online is the largest board under them, with the league and the duel as two big ways in, beside the challenges and today's challenge and quiz. The missions are one quiet line each, daily or weekly by tab, in half the width. Beside them, Collection, Achievements and Leaderboards have an icon each and Profile shows the rank's emblem; Discord and the invitation close the page.
- **The career's card on the Home becomes the player's own career** once there is one, with Continue and New career. A club stands on its colour with its three starters as cards, balance, reputation and titles; a player has his own card, rarer as he improves, with rank and attributes, beside MMR, fans and titles. With one career of each kind, the last played has the card and the other a row at its foot. The player's door shows one card growing from 58 to 99.
- **Starting a career offers three kinds**: player career, found a club, take over an organization.
- **HQ**: the main card is as tall as what it says. Two columns of their own height: the day, the squad and the news; the money, the season's goal, upgrades, mail and the table. Sponsor offers are tiles side by side, no longer an eight-row table.
- **HQ's calendar** leaves the main card while something waits for an answer, and returns after it.
- **HQ's newsroom** opens a story in its own place and closes the other; the order never changes. The band carries the 50/50 only; Rocket Street signs some of South America's stories.
- **Mail icons** have no tile behind them and use full colours.
- **Finances** stays on one page with less on it: balance, how long it lasts and, for an established org, what is free to spend, beside the history; then what each Monday costs, the sponsor and the loans, beside what can be bought and the movements. Staff and facilities are one line with its parts in a hint.

### Fixed
- **The market did not list every player under contract.** Root cause: the page shared the bots' listing, cut at the best 120 by overall. The screen now asks for all of them; the bots and the simulation keep the short page.

## [2.4.0-rc.8] - 2026-12-23 - Player Career rebuilt on the second design document (staging)

The whole flow of `/player` again: chapters, a guided week, watched matches. Decisions PC28 to PC39 in `PLAYER-CAREER.md`.

### Added
- **Eight chapters**, each closed by a moment of the career (first trio, a stronger lineup, first club, top 8 at a Regional, first Major, a world title). A page opens each one, and areas, training and shops open with them.
- **One recommended action on Home**, already filled in, with a goal for today, for these weeks and for the career.
- **Matches to watch**: the 3D stage, quick, extended or full, with his own plan (a stance and one of seven priorities) for the next game. The numbers beside it move with the game.
- **Ranked in 1v1, 2v2 and 3v3**, each with its own rank and its own weights.
- **Ten training programmes and seventeen mechanics**, with a short game the first time and a signature move.
- **The way up**: ranked partner, trio, established lineup, club; tryouts, renewals, season goals, the coach's asks.
- **Economy**: setup, home, staff, sponsors, businesses. His room changes on screen.
- **A year's end in three pages**, with nominees for each award, records, legacy and titles by club.

### Changed
- **The time away only trains and plays ranked.** Days, offers, cups and money wait for him. One session every 2 hours, six at most, and each career week played saves two.
- Saves of rc.1 and rc.2 open with what they earned.

### Balance
- Growth at the start is a little slower by hand, since the time away now adds to it: overall after eight seasons goes from 93.1 (never away) to 95.0 (away every week).

### Fixed
- **A Swiss could pair the same two teams twice.** Root cause: each team took the lowest seed left it had not met, which could leave the last two of a group with only each other. The draw now looks for one with no repeat.
- **The score of the next game showed for an instant between two games.** Root cause: until its first frame the 3D stage reports a clock of zero, which the page read as the end of the game. States before the first frame are ignored.
- **A title of his own team was told twice in the news.** Root cause: the event wrote the champion's line and his result's line. His own title is told with his result.

### Removed
- The key plays, the press questions, the 1v1 against the rival, the personality, the "overnight find" and the Road of rc.1 and rc.2.

## [2.4.0-rc.7] - 2026-12-23 - Interface review, fourth round (staging)

Decisions in DESIGN-DECISIONS #425 and #426, R462 and R463.

### Changed
- **HQ: every decision is answered on the club's own colour**, in the main card, with no second card inside. The clock's controls show only when the day can advance. One week, inside the card; an open transfer window is a mark on its days. Any part of the finances board opens Finances; Upgrades are orange.
- **A regional series stop can no longer be withdrawn from.** A save that had withdrawn can still enter.
- **Starting a career no longer asks for a season plan.** The board's expected plan is settled, and a welcome mail carries the goals. A plan already pending in a save can still be answered.
- **Founding a club**: every crest option on one page, the playstyles drawn, the first signings as three cards with their three players.
- **Careers**: each save on its club's colour, in one font.
- **Newsroom**: a pressed story opens in its own place and closes the other; stories carry the 50/50 or the Rocket Street logo. The breaking pop-up has a large picture.
- **Mail has a colour per category** in the notice, on HQ and in the Inbox; the notice itself is neutral.
- **Training**: evolve, light and easy are green, gel, normal and even blue, recover, heavy and hard orange, none grey. The growth bar shows the next three points only. Applying a plan is confirmed and then shown as running.
- **Market**: a player's overall takes the colour of its level.
- **Draft setup and league creation** share the same parts: options on the left, the summary and the button beside them.
- **Profile**: season, showcase, statistics, achievements and runs in that order. The full achievements list is on its own page.

### Fixed
- **A club with a black main colour made HQ unreadable.** Root cause: text and crest were drawn in the club's own colour, or a grey of it, on a field of that colour. Black stays black; its crest and text take the second colour, or white. A white club's crest had the same fault and is drawn in ink.
- **The site's bar disappeared on the event page.** Root cause: the career hid it during a live series. It stays, inactive while the series plays.
- **The growth bar broke with a large potential.** Root cause: it drew one step per point up to the ceiling.

## [2.4.0-rc.6] - 2026-12-23 - The old-ball crest takes its colours the right way round (staging)

### Fixed
- The old-ball pattern asked for the belt's colour as the main one. The main colour now paints the panels and the second colour the belt and the ring. Root cause: the pattern followed the others, where the main colour is the field, but here the belt is that field.

## [2.4.0-rc.5] - 2026-12-23 - Rivals in the new crests (staging)

### Changed
- In a career created from this version on, founded or taken over, the generated AI orgs wear the new crests. Careers already running keep every rival's crest as it was (R461). Real orgs keep their logos.

## [2.4.0-rc.4] - 2026-12-23 - Interface review: the career, the Home, and flat club cards (staging only)

Road to Worlds and the Home, three rounds. `DESIGN.md` is the reference; decisions in DESIGN-DECISIONS #419 to #424 and R453 to R455. The draft run, results, league, duel, challenges, collection, profile and quiz keep the layout of v2.3.15 (round 3), in the new colours.

### Changed
- **Colours: a night-blue floor with the RLCS blue and orange.** Boards keep a 1px hairline.
- **Home: Classic Draft and Road to Worlds are two equal cards, each with its own main button.** The daily challenge, the quiz, the challenges, the league and the duel are tiles with a picture.
- **Draft setup** shows three cards of the chosen region beside "Show overalls", with or without their numbers.
- **Career navigation: a rail on the left, in groups (Team, Season, Club), under the site's fixed bar.** It holds the club, the date, the balance and the clock's controls. Icons alone under 1024px; on a phone four pages and "More" at the bottom.
- **HQ is a set of boards of different shapes**: Operations beside the squad, the newsroom and the inbox under them. Every decision (a post, a talk, an offer, an event, the week's preparation, a series entry) is answered inside the main card, which keeps the week at its foot. A small balance chart opens the full one.
- **On an event's day the main card becomes a blue stage**: the club against its opponent, or the crests of the field, and the way in.
- **Career player cards are flat and wear a club's colour**: a squad player has his name on a band in the club's colour; a player in the market, or in an offer, has his overall and his club's logo on a slab in that club's colour. A click on a squad player opens his statistics. The coach is in the contracts table.
- **No gradients, glows or metal frames in the career**, notices included; boards and bars are flat across the site.
- **Training** leads with the plan; **the calendar** tells official events from smaller ones by colour; **the newsroom** is laid out as a news page with the 50/50 logo; mail and news notices carry their sender.
- **Market order**: the players you can sign first; the ones you cannot afford or cannot sign yet follow under their own headings.
- **Gentle Mates' colour is pink (#edb0e5).**
- **Career copy (EN and PT)**: shorter lines, secondary explanations behind a "?". Tabs and filters are in the URL.
- **A contract is renewed from the player's sheet only.** "Abandon career" is now "Delete", on Careers.
- **The market's "Available" filter also hides players who have just signed.** The lowest-overall and lowest-potential sorts are gone.

### Fixed
- **FURIA and other logos drawn in two tones lost their details on a club's colour.** Root cause: every logo was flattened to one shape. The colour script now lists the logos with more than one tone and they keep their colours.
- **The cash slider of a trade offer** (market): found and corrected during the review of the offer sheet.

### Removed
- Unused career copy keys, CSS rules, components and helpers.

## [2.4.0-rc.3] - 2026-12-23 - Better career crests (staging)

### Added
- **Crest creator**: 14 new shapes (two classic football shields, seal, kite, oval, horned, plaque, jousting, talon, clover, gothic, cog, crowned, slant), new symbols (lion, eagle, sun, cross, solid ball, castle, fleur-de-lis, Southern Cross), three new patterns (V, tricolour under a chief, old leather ball) and an azure pair in the palette.
- Now and then Randomize deals a crest in the shape, pattern and colours of a South American club. Nothing names it.

### Changed
- **Randomize deals by recipe**: colours chosen to go together, strong patterns only behind plain symbols. The quick start uses it too.
- Shapes that never read as a crest (bolt, flame, wing, crown, star, blade, orbit) and the weakest symbols left the creator. Saved careers keep theirs, drawn exactly as before.

### Fixed
- A symbol vanished on a pattern of its own colour, and stripes sat off centre with uneven margins. Root cause: symbol and pattern were painted in the same accent with nothing between them, and the pattern paths were not centred on the 64 grid. New crests carry a sixth id part (`:2`) that turns the corrected drawing on (R460).

## [2.4.0-rc.2] - 2026-12-22 - Player Career: things to play, people to answer, a clear next step

### Added
- **Key plays**: two moments a game (and one when you ask for the ball) with three ways out, their odds and a needle to time. Also in ranked nights, scrims, tryouts and a 1v1 against the rival once a split.
- **Training by hand**: five short games, graded C to S. The best grade of the season makes training on that attribute worth up to 12% more.
- **Goals** from the coach, the team or yourself, one ask a series, **orgs watching you** with tryouts and a dream org, **press** questions, **personality**, and ways to spend a rest or a stream.

### Changed
- Home asks one thing at a time; every block can be played or done with Quick. The Training tab is now Player.
- A cup picked for a weekend counts for that weekend only.

### Balance
- Ratings, studied favourites and fans retuned around the key plays (`PLAYER-CAREER.md`, Measured). Followers level off near four million.

### Fixed
- A form of exactly zero could be written as -0 and read back as 0. Root cause: `round2` kept the sign of a rounded negative.

## [2.4.0-rc.1] - 2026-12-22 - Player Career (staging flag, off in production)

### Added
- **Player Career**, a new mode at `/player`, written from scratch (`docs/PLAYER-CAREER.md`, #409). You are 13 in RLCS X: ranked, a trio of friends, small cups, an academy, the first contract, Regionals, Majors, Worlds, then decline and retirement. Own engine (`src/engine/player`), own save (`rocket-draft:player:v1`, three slots), EN and PT.
- **A routine that keeps going while you are away**: a block an hour, three weeks at most, the same gains as playing, always stopped before an RLCS event, an offer or a contract. Coming back after 4 hours gives one pick of three, once a day.
- **Matches you can steer**: posture, priority and one take over a game, on a live 2D pitch, in 3D or as a quick result with the coach's calls.
- A door on the home page and `NEXT_PUBLIC_PLAYER_CAREER` (1 forces it on, 0 off). `postexport.mjs` deletes `/player` from a build where it is off.
## [2.3.16] - 2026-12-24 - A Christmas gift: the North Pole MVP title and the Snow Day banner

### Added
- **Log in from 24 to 26 December 2026** (UTC days, as every daily in the game) and keep two epic cosmetics: the title **North Pole MVP** (red, cream and green, with a snow cap, a holly sprig and a snowflake) and the animated banner **Snow Day** (a Christmas-bauble ball, a braided red and green boost trail, pine trees, string lights, falling snow). Guests get it too; it syncs with the account on sign-in.
- A new cosmetic source, `login-window`, for dated gifts. Once earned it stays; players who do not have it never see it in the locker.
- A player whose login of the 24th was counted before this version went out gets the gift and its pop-up on the next visit.

## [2.3.15] - 2026-12-22 - The 3D match plays harder: stronger touches, real saves, play styles pushed

The match viewer's bundle 0.10.0 (career series and the Friends League broadcast; the result, the scorers and the box score stay the engine's).

### Changed
- **Touches are as hard as the car is fast.** A ball met at speed leaves at speed: touches that leave over 2500 uu/s went from 20 to 27 per 5 minutes (the pros: 40), touches in the air from 27.9 to 30.3 a team.
- **Defenders contest the goals.** A defender goes for a ball he is a little late to and jumps at a ball going into his goal that passes beside him: saves 3.05 to 3.60 a team per 5 minutes.
- **Play styles show more.** A pressing side shoots on sight, from further out and with men in the way (strikes 5.2 to 9.4 per 5 minutes in free play), and goes in on every ball in the last third with a second man. A counter side keeps its last man home, fakes the challenge up the field and goes in near its own box (a small effect). Possession and teamplay sides pass more (16 passes against a plain side's 11), demolishers demolish (13 to 16 a team), an aggressive or a safe series plan moves the whole line.
- **Players' mechanics from 150 pro games**: speed flips from 1450 uu/s and landing dodges, flights on one jump that keep the flip for the ball, a 50-50 decided by the two cars, men off the ball deeper when the rival has it, the flip reset three times as often for a mechanic.
- **A game loads sooner**: the search for each scripted goal costs half the attempts (42 to 22 a goal before the harder touches, 27 with them).

### Fixed
- The viewer's sources carry the 0.9.1 start fix (three.js `compileAsync`), so this build keeps it.

### Notes
- Not solved: the tempo against the pros (72 touches a team per 5 minutes, the pros 91). The whole gap is play off the walls, and four builds of it did not pay; they are in the viewer's sources, off.
- The league broadcast reads the same bundle internals as before (`seek`, `clipsCache`, `renderer.replays`): checked on the built bundle. Two screens on different bundle versions (a tab left open across the release) simulate different games: reload.

## [2.3.14] - 2026-12-22 - OCE Legacy back in line, the career page and the league open on their action

### Changed
- **The career landing shows both ways in on the first screen on a computer too** (#407). On a laptop the two buttons sat under the fold. Only the visual order changed: the text, headings, links and their order in the HTML are the same.
- **The league page on a phone starts with the names and "Create the league"** (#408); the draft and format settings follow. The button was about 1,760 px down.

### Balance
- **OCE Legacy, Region-only draft: rivals +2.65** (`DRAFT_UPSET_GUARD.boostDelta.OCE.legacy` 1.5 to 4.15, BALANCE_VERSION 82, #406). Root cause: strong OCE drafts are shown 8 to 9 above their rivals, where the upset guard removes most of the hidden lift that keeps the region level. Simulated title rate 26.8% to 14.3% (worldwide 12.2%), rating per run 24.6 to 14.1 (worldwide 13.7). Future runs only; no earned rating changes.

## [2.3.13] - 2026-12-22 - Steadier screens, a way out of a long event, the invite first

### Added
- **Sim to end inside a played event** (Road to Worlds, R452): on the plan and on the end of every series. A series in progress keeps its games. The first event of a player who takes over an org runs 6.8 series on average (1.6 for a founded club), and half of them never finished it.
- **How the pages feel on real devices** (`lib/pageFeel.ts`, `quality_page_feel`, #404): the visit's worst layout jump and slow tap, with the route and the element, on a quarter of the devices. One event per page load. The privacy page says so in the three languages.

### Changed
- **The league's room asks for a friend first** (#405): until one takes a seat, the filled button is "Invite a friend" (the phone's share sheet, else the link copied) and the start is secondary. 111 of 149 leagues had started with the organizer alone among bots.
- **The career landing on a phone** shows both ways in on the first screen, the org takeover first (two players in three pick it).

### Fixed
- **The page jumped on phones** (Google reads a layout shift of 0.36 on the home; the limit is 0.1). Root causes: the draft's tutorial moved its spotlight with `top` / `left` (0.618 in the lab, now `transform`), the tournament's match center grew as games came in and when a series opened (0.15 to 0.27, now it holds its places), the home's partner line wrapped to a second row in Portuguese and French once the font loaded (0.30, now 0.04), and the career's day card changed height with the day.
- **A 3D match could wait 15 seconds to start.** Root cause: three.js 0.170's `compileAsync` throws in its own timer when a material is thrown away while it compiles (a livery landing), so its promise never settled and the start waited for the limit. The shipped bundle is patched (0.9.1) and so is the viewer's source.
- **The HQ tour and the beta notice opened right before the first event** in a 2027 career on a computer, seven clicks between the player and the game. Root cause: "has played an event" counted any event of the season, and other clubs' cups come first. It counts the player's own.
- **A Regional Series stop said "Prize pool $0"** and had no rewards table. Root cause: the event has no layout of its own, and the lobby read the table from the layout. It always paid.
- **A news flash covered the event's title and Play button on a phone.** It goes when the event opens; the inbox keeps it.

## [2.3.12] - 2026-12-22 - The email sign-in checks for a person

### Security
- **Cloudflare Turnstile on the email sign-in** (`lib/turnstile.ts`, #403). A flood of code requests could use up the 30 emails an hour and block email sign-in for everyone. The form now sends a token with the request; nothing shows unless Cloudflare asks for a click. It protects once CAPTCHA is on in Supabase, which must wait for this version to be live.

## [2.3.11] - 2026-12-22 - Review: saves, sync, the league room, dead code

### Fixed
- **A second tab rolled a career back.** Root cause: the careers are one storage key, each tab kept its own copy in memory and wrote all of it, so a tab left open replaced newer days with old ones on its next click, and the account sync could upload them. Stores now follow the other tab and settle each slot apart (`store/slotStorage.ts`, #400).
- **A full browser lost progress in silence.** Root cause: the storage error was reported to analytics and thrown into the action that caused it: the player saw nothing, and a career day could stop at the XP it paid. The write now fails quietly, the game goes on, and a notice says so until every refused store has been written (`SaveFailedNotice`, #400). The first write that fits also sends what the other stores still owed.
- **The rankings showed "No entries yet" when the read failed.** Root cause: `fetchLeaderboard` answered an error with an empty list. An error now says so, with a retry.
- **The league waited on a dead connection.** Root cause: the page never looked at whether its pings were answered. Two without an answer now open a new connection (#402).
- **`.field-slot-glow` kept looping under "Reduce visual effects"**: it was missing from the list.

### Security
- The rooms Worker counts every message, caps the sockets of a seat and frees a full room from sockets with no seat; the room's state is bounded (#402). Deployed apart, with `npm run rooms:deploy`.
- A new account cannot write its own pre-season figures (#399): `docs/sql/v2311-profile-tidy.sql`, applied to production on 22/12.
- `docs/sql/v2.2-referrals.sql` applied to production on 22/12: the share links count the friends they bring, and the two calls that answered 404 now answer.

### Changed
- **Lighter saves and sync.** A career write turns only the changed slot into text (was all three); the season rollover resolves each player once, with identical worlds; the account sync no longer downloads the profile it just wrote (#401); a ranking read less than a minute ago is shown again without asking.
- **Dead code out**: the kickoff notice, unused exports, CSS classes and keyframes, 53 texts no screen shows.
- **Dependencies**: `npm audit fix` within the current ranges, 28 advisories down to 3 (Next, its postcss, sharp: they need a Next upgrade of their own).
- **Docs**: 296 finished files removed (all in git at `18ab31aa`), the changelog before 2.2.0 moved to `CHANGELOG-ARCHIVE.md`, new `BACKLOG.md` and an index in `docs/README.md`.

## [2.3.10] - 2026-12-19 - The legendary card on iPhone, the special cards in the share image

### Fixed
- **A legendary special drafted on iPhone showed washed out to white, with green streaks and a magenta band over the name plate** (Miguel's screenshot, Fairy Peak in a Renault Vitality offer). Root cause: since v2.3.2 the cut-corner cards (Mythic, Legendary, Hall of Fame tiers, FIFAe, Wings, Creator) carried their glow as a `filter: drop-shadow` on the card itself. WebKit renders everything under a `filter` in a separate layer, and the card's holo and polychrome layers (`mix-blend-mode: color-dodge`) then blended against the wrong backdrop under the sway animation's 3D transform. Same family as v2.3.3's flags, which lost their clip under that filter. The glow now sits on its own layer behind the card (`.sc-glow`, a copy of the cut shape with the drop-shadow), and the card itself carries no filter: the hover brightness and the disabled desaturation are gone from special cards (the holo already brightens on hover; disabled keeps its 40 % opacity). Chrome looks the same. Not reproduced here (no WebKit on this machine): verify on the iPhone.
- **The share image drew special cards in the old format, and Legacy Org cards as an org with no buff.** Root cause: the share canvas (`lib/share/canvasKit.ts`) predates the v8 skins: it laid the photo over a generic rarity frame, and an org card's figure came from the base org's buff level, which a Legacy Org special does not have ("-" on a plain frame). The canvas now draws the card in its v8 skin, the same layers as SpecialFace: the cut shape, border and glow, the palette's background, art and ornament, the photo with its face fade (or the crest), the rim and the plate, the rarity emblem, the overall in its gradient, the role, flag and crest, the name and season, the accent line, the title and org, the rarity and buff pills. A Legacy Org shows its +5, its crest and its region. The palettes come from `src/generated/card-skins.json`, which `npm run build:card-skins` now also writes (the same values as `cards.css`, gradients parsed), so the share image follows any palette change. The dev share bench (`window.__rdShare`) draws a legendary, a mythic, a Hall of Fame, a coach special and a Legacy Org.

## [2.3.9] - 2026-12-19 - Every team on its field at the reveal and before game 1, a header with room when signed in

### Changed
- **The reveal shows every team on its field** (Miguel, 19/12: "no lugar da tabela, em grid, todos os times, com o campo e as cartas"). The wide column is a grid of the teams, each with its crest, name, overall and cards on the field, the viewer's own first (`TeamsFieldGrid`), two teams a row on desktop; the groups (or the bracket) moved to a 16 rem right column, where the list of teams was, and stack there (`GroupsBoard side`). The cards keep their own proportions (Miguel, 19/12: "as cartas estão pequenas e o número enorme, deve mostrar a carta normal"): `TeamField cards="fixed"` lays the small card at its own 8 rem instead of stretching a medium card to the column (which shrank the card and kept the number's size), and the reveal shows the field at 85 % (`zoom`) so two teams fit the column. DESIGN-DECISIONS #397.
- **The matchup before game 1 shows both fields** (Miguel, 19/12): each side's three players as cards on the field at their own size (`TeamField bench={false} cards="fixed"`), from 1024 px where the stage has room; below it the names and overalls as before. The background is solid, so the viewer's countdown no longer shows through the "VS".

### Fixed
- **PROFILE touched the Discord icon in the header when signed in** (Miguel, screenshot at 1157 px). Root cause: the header is 1120 px wide at most and the six destinations nearly fill it; the account chip (name and rank badge, up to ~150 px) and the three language buttons did not fit beside them, so the nav, which may shrink, ran under the icons. Measured gaps before: about 0 px at 1157 signed in, -39 px at 1280 and above, -32 px on a 768 px tablet signed out. Now, beside the destinations, the account chip is the rank badge alone (the name is its title; it still shows at 640-767 px, where the bar has no destinations), the language is the one-button menu below 1280 px, the links are a little tighter at 1024-1279 px (`lg:px-2`, the NEW tag from 1280), and on a tablet the links are 13 px, the Log in button narrower and the Discord icon shows from 1024 px (it is on the Home and in the footer). Gaps now: 48-68 px at 768, 65-99 px at 1024, 35-69 px from 1280. DESIGN-DECISIONS #398.

## [2.3.8] - 2026-12-18 - Hall of Fame cards came in groups

### Fixed
- **Two or three Hall of Fame cards on the same offer** (a player pulled Kaydop, Turbopolsa and ViolentPanda from one Dignitas S5 offer, twice). Root cause: the Hall of Fame tiers roll from a stream derived from the draft's state without advancing it (`rollSpecial`, `engine/draft.ts`), and a hit returns before the draft's own stream moves, so every later card of that offer re-read the same number: one hit pulled every other Hall of Fame / Contender owner of the team with it. The derived stream now also mixes in the person (an FNV-1a hash of the id), so each card draws on its own. Measured over 40 000 free classic offers per rank: offers with 2+ Hall of Fame tier cards went from 38 to 0 per 100 000 at Diamond and from 130 to 7 at SSL; per 1000 offers at Diamond, Hall of Fame 0.8 → 0.5 and HoF Contender 1.4 → 1.2 (the grouped hits were inflating them), legendary unchanged at 2.7. Dailies and challenges never roll these tiers.

## [2.3.7] - 2026-12-19 - League names, back to the round with live scores, the other teams' cards, the matchup before game 1

### Added
- **The other teams' cards** (Miguel, 19/12: "depois de fechar o time, ver os times e as cartas das outras pessoas"). Once a friend's team is in, the lobby lists the teams already in (`TeamsList`), and a row opens that team on the field, whole cards. The room sends the teams in during the draft only in rooms where every seat drafts its own boards (`publicRoom(s, teamsIn)`, `L4` invites), so a shared-boards room still hides them until the reveal. The reveal's and the round's team lists open the same way. DESIGN-DECISIONS #395.
- **The matchup before game 1** (Miguel, 19/12: "seu time contra o time da pessoa"). Before a series' first game the two teams face each other: crest, name, overall and the three players with their overalls, for 8 s (`LEAGUE.show.introMs`, was 3). The series' friends can start sooner with "Start now", counted like the gap's skip (`go` for game 0). DESIGN-DECISIONS #396.

### Changed
- **Every league seat has a name** (Miguel, 19/12: friends joined without one, the chat showed "?"). Create, Join and Ready need a name; a signed-in player's starts from the account's name, a guest's field says "Required". A seat without a name (an old page) reads as `#N`, the chat included. `LeagueNameField.tsx`, DESIGN-DECISIONS #393.
- **A finished series goes back to the round** (Miguel, 19/12: whoever finished first waited). 4 s after its end (`LEAGUE.show.backToRoundMs`), or at once with "Back to the round". The round lists every series on air with its live score, from the viewer's own goal timeline placed on the room's clock (`leagueSeriesGoals`, `liveSeriesScore`); a single game shows its goals, a longer series its games won with the game on in the note. Bots against bots that nobody watches run on a guessed length (`replayGuessMs`). DESIGN-DECISIONS #394.
- **The quick chat shows every phrase**: small pills that wrap instead of a sideways strip that hid half of them.
- **Rerolls start at 5** in the league's setup (was 10; `LEAGUE.defaultRerolls`). The measurement from v2.3.6: a careful drafter used about 1.5 of 10 in the big regions.
- **The chat lets a burst through** (Miguel, 19/12): up to 5 lines in a row, then a short wait until 6 s have passed since the first of them (`LEAGUE.chat.burst`, `burstWindowMs`, `chatWaitMs`); the screen says so and keeps the typed line. The rooms Worker mirrors it (5 per 6 s, 30 a minute per socket; was one per 0.7 s and 20 a minute). Needs `npm run rooms:deploy`.
- BALANCE_VERSION 81 (`backToRoundMs`, `replayGuessMs`, `defaultRerolls`, `introMs`, the chat's burst).

## [2.3.6] - 2026-12-18 - League room chat, and each friend drafts their own boards of the same level

### Added
- **The room's chat** (Miguel, 18/12: "um chat de texto, somente para a sala"). A button on every screen of a league room (lobby, draft, the show) opens the chat: the room's lines, seven quick-chat phrases (each screen reads them in its own language) and a line to type (200 characters). Closed, it counts what is new and shows the newest line for a moment. A friend without a seat reads only; anyone can mute a friend on their own screen. The rooms Worker relays a seated friend's `say` straight to every screen, without the organizer's page, keeps the last 50 lines for whoever arrives (one storage row, written at most every 3 s) and paces each socket (one line per 0.7 s, 20 a minute). Needs `npm run rooms:deploy`; a site on the old Worker just has no chat. `LeagueChat.tsx`, `leagueChat.ts`, `leagueLive.ts` `say`/`onChat`, smoke checks in `workers/league-rooms/test/smoke.mjs` (34 pass on a local Worker). DESIGN-DECISIONS #392.

### Changed
- **Each friend drafts their own boards, all of the same level** (Miguel, 18/12: "os times estão ficando muito parecidos"). The room's seed still decides each board's level; each seat gets its own lineup from the 10 % of the pool nearest that level (`matchedLineup`, `LEAGUE.matchedBoards`). Measured on 40 rooms of 12: teams sharing a player 90-94 % → 6-18 % of pairs, the overall spread in a room up 0.5 to 0.8. Invites become `L4`; an `L3` invite keeps the shared boards. The duel is unchanged. DESIGN-DECISIONS #391. BALANCE_VERSION 79 (the fingerprint rule, #145): a link made before the update shows the lobby's "another version" note.

## [2.3.5] - 2026-12-18 - League series start without the long loading waits, 5 s between games, skip votes

### Changed
- **5 s between the games of a series** (was 7; `LEAGUE.show.nextGameMs`). Presentation only, the results don't change. BALANCE_VERSION 78 anyway, per the fingerprint rule (#145): a league or duel link made before the update shows the lobby's "another version" note.

### Added
- **Every fixed wait in a league can be skipped by a vote** (Miguel, 18/12). The teams' reveal and each results step have a "Skip" button. A majority of the friends with the room open moves the room on (alone in the room, one click). Between two games, the series' friends get "Start now", counted like a replay skip. The next game then starts 1 s later (`skipGoMs`), or, if a screen is still loading it, its load gate counts from the vote. Engine: `applyCtl` `next` (the room's entry `STEP_VOTE` in `live`, reset with the step) and `go` (a series' `sk`), `stepDueAt` and `gameBaseAt` honour them. A screen on an older build in the same room ignores the votes (its button is not there).

### Fixed
- **League series waited a long time for everyone to load, also between series** (Miguel, live league night). Root cause, two parts. (1) Each screen started simulating a game only when it became the next one: in the 7 s gap after a game, or when the round opened. The game's load gate then waited for the slowest screen, which on a phone can take 10 to 25 s, up to the 25 s cap (`loadCapMs`), on every game. The league never called the viewer's preload (`preloadViewerGame`), which the career uses. (2) The gate waits for every friend of the series with the room open. A friend who had closed their own series to watch another one, or to read the tables, never answered, so each of their games waited the full cap. Now (1) every screen simulates the next game ahead. While a game plays, that is the series' next game. With the last game on screen, it is the next round's first game (`LeagueMatch` `after`). During the reveal or the tables, `LeagueShow` preloads the next round's first game. The stage adopts the finished simulation, so the gate opens at once. (2) A screen whose own series is not open answers that series' gate with "do not wait for me" (`gateToAnswer` in `leagueRoom.ts`). It answers only once the previous game has a known end that has passed, because an earlier answer would fix the start on the game cap. Measured on a 4-team league: the round's first game was simulated during the reveal and the next round's first during the game. Every round opened with no simulation left to do. No balance number changed, and older screens in the same room stay compatible.

## [2.3.4] - 2026-12-18 - League invites open on a room, not an empty lobby

### Fixed
- **A league invite could open on an empty room** ("Waiting for the organizer", 0/12, the organizer's own seat missing). Root cause: the organizer's browser is the room's only source of state, and the rooms Worker relayed without keeping anything. A friend's `hello` reached an organizer page that was online but not running (a phone that had switched to the chat app to send the link, a tab the browser froze in the background), so no state came back until that page woke up. Reproduced on production with a silent organizer. The rooms Worker (`workers/league-rooms`) now keeps the organizer's last public state (no team before the reveal) and sends it to every friend right after `_ok`. It is kept in memory and written to storage in the lobby and on each phase change, so a hibernated room still has it and the free-plan row writes stay low. A friend now sees the lobby and the organizer's seat at once and can join. The join reaches the organizer when its page wakes, because the friend greets it again when it reconnects. No site change: deploy with `npm run rooms:deploy`. `test/smoke.mjs` gains the late-arrival checks.

## [2.3.3] - 2026-12-18 - Flags in Safari

### Fixed
- **Flags showed their neighbours on some browsers** (a Discord report: each flag with parts of the next ones). Root cause: in production every flag is a cell of one sprite, clipped by its 18 × 12 box with `overflow: hidden` and a border radius. WebKit (Safari) stops clipping an absolutely positioned child that way when an ancestor has a `filter`, and the v8 special card's corner has a drop-shadow, so the whole sprite row showed. The flag box (`CountryChip`, `components/ui/Badge.tsx`) now also clips with `clip-path`, which WebKit honours. Not reproduced here (no Safari); Chrome is unchanged.

## [2.3.2] - 2026-12-18 - Special card odds, Legacy Org unlocks, the FIFAe org card and the cards' outline

### Balance
- **Hall of Fame tiers rarer than legendary** (BALANCE_VERSION 77). Hall of Fame 0.4 % → 0.3 % and HoF Contender 0.7 % → 0.5 % per owner, so the two tiers together now show less than legendary. Measured on free classic drafts, per 1000 offers at Diamond: legendary 3.5, HoF Contender 1.9 (was 2.6), Hall of Fame 1.1 (was 1.3).
- **Legacy Orgs at the rare rate**: 3 % → 4.5 % on the org card, and they unlock at Silver with Rare (was Gold). Per 1000 offers: Silver 15.7 (rare 20.9), Diamond 21 (rare 23.9).
- **Fewer specials overall**: every rank's special chance ×0.8 (Silver to Platinum 4 % → 3.2 %, Diamond 5 % → 4 %, Champion 8 % → 6.4 %, Grand Champion 12 % → 9.6 %, SSL 16 % → 12.8 %). It scales free classic and quick drafts only.
- Dailies, challenges and replays are untouched: these tiers roll only on free classic and quick drafts.

### Fixed
- **Legacy Org cards never unlocked in the collection.** Root cause: the end-of-run unlock list (`compileResults`, `engine/results.ts`) read the specials of the three players, the coach and the sub, and skipped the org slot (the team's own list already counted it, so the card showed as fielded but was never collected nor paid its unlock XP). Cards drafted before 2.3.2 were not recorded and unlock the next time they are drafted.
- **The FIFAe national teams' org card had no buff and the old design.** Root cause: the org card of a national lineup was visual only (rc.33, COL-02b: "no national org has a buff"), so it gave its identity at `~` and kept the pre-v8 gold frame. It is now a derived special in play (`ntorg-<org>`, `@/data` `nationalOrgSpecialByOrgId`): the national skin and the Legacy Org +5 on its identity stat, shown on every draw of the lineup. It is no collectible: outside `specialCards`, never unlocked, no NEW tag (DESIGN-DECISIONS #390).
- **A dark rounded outline around the top cards.** Root cause: the tier 5 and 6 cards are clipped to a cut-corner polygon, but their glow and shadow were a box-shadow, drawn around the rounded box, so it traced a rounded ring outside the cut frame. Their glow is now a drop-shadow that follows the card's shape (the collection's cards are static, so it rasterises once).

## [2.3.1] - 2026-12-18 - musty, and the crests in the league's team view

### Added
- **musty** in the dataset as NRG Esports' official substitute in RLCS X (72) and RLCS 2021-22 (71), offered on free classic and quick drafts only (DESIGN-DECISIONS #388).
- **musty's Community card** ("The Musty Cow", 82, +2 team mechanics and experience; his setup photo) and **HoF Contender card** ("The Musty Flick", 96, +4 team mechanics and experience; the Figma catalog photo with the darkened background). 279 special cards. Both are `freeOnly`: free classic and quick drafts, never a daily or challenge.

### Changed
- `freeOnly` specials and `freeSubId` subs (#388): cards and subs added after the seeded calendars roll only on free drafts, so every daily, challenge and replay keeps its offers.

### Fixed
- **The crests filled the cards in the league's team view.** Root cause: the base card's crest took its size from the viewport (72 px from `md` up), not from the card, so the narrow cards of the league's team column got a crest almost as wide as the card. A fluid card's crest is now 52 % of the card's width, capped at the old size of each breakpoint (the results screen is unchanged).
- `npm run build:data` failed on the Org Legacy specials (kind `org`) since v2.2.16: its re-validation looked for a player card. It now resolves an org special against the orgs.

## [2.3.0] - 2026-12-18 - Rocket Draft 2.3: the Friends League and the new special cards

Ships the Friends League (the "Friends League" section below, built as
v2.3.0-league.1 to .11 on staging) and the v8 special cards (2.2.16-rc.1 to
rc.8 below) to production.

### Added
- **Friends League** (Online in the navigation): a private room for 2-12 friends. Everyone drafts the same boards against a 3-minute clock, the format follows the room (a final, one group and a final, or two groups, semifinals and a final), and every series plays as a live broadcast in the 3D match viewer, the same moment on every screen, with the speed, highlights and replays voted by the two friends. Groups, bracket, leaders, box scores, a champion screen and a share image. Exhibition only (no XP, rating or cards). The rooms run on the separate `rocket-draft-rooms` Worker; the site stays a static export.
- **Hall of Fame** (4 cards, white gold) and **HoF Contender** (11 cards, royal blue and gold) above Legendary; **Org Legacy** cards for the 20 organizations with a +3 identity, worth +5.
- **Collection as an album**: a page per rarity with its progress, and an Orgs tab beside the national teams.

### Changed
- **Every special card takes the v8 look**: rarity art per tier, a rarity emblem at the top, rims in the card's own colour, progressive polychrome and stronger foil on the rarer tiers, faces clear of every effect; Worlds MVP, Major MVP, Season MVP and Season Edition are labels inside the normal rarities. 236 card photos re-exported from the Figma catalog.
- `FEATURES.friendsLeague` is on in production (`NEXT_PUBLIC_FRIENDS_LEAGUE=0` turns it off).

### Fixed
- **The friend who answered a duel landed on "this duel link does not open"** (production since v2.0). Root cause: Next 16's router keeps the first visit's hash and appended the reply's, so the link read `/duel#c=A#c=B`.
- The card viewer no longer clips the card, and the rarity emblem stays under the sticky header.

### Balance
- `BALANCE_VERSION` 76 (main was 72): the `LEAGUE` block and the Hall of Fame / Org Legacy tiers. No simulation number moved; every existing seed, daily and challenge keeps its offers.

## [2.2.16-rc.8] - 2026-12-18 - Special cards: the rarity emblem stays under the header (staging)

### Fixed
- In the collection, the rarity emblems at the top of the cards rose above the sticky header while scrolling. Root cause: the emblem (`.sc::after`) has `z-index: 40`, the same as the header, and the card did not form its own stacking context, so the later card won. `.sc` now has `isolation: isolate`, which keeps every card layer inside the card.

## [2.2.16-rc.7] - 2026-12-18 - Special cards: no colour veil, a stronger rim (staging)

### Changed
- **The colour veil over the card is gone.** Miguel preferred the photo in its own colours: the soft-light veil of rc.6 (14 to 30 % over the whole card, face included) is removed, with its `wash` palette fields and the per-tier `--sc-wash-t`.
- **The rim fall-off is the card's colour layer now, and stronger close to the border:** clear to 56 %, 28 % at 72 %, 82 % at 89 %, full at the edge; opacity 0.92 by default (was 0.75), the Hall of Fame 0.66 (was 0.5) and the Contender 1 (was 0.92); the inner light of the card's colour a little tighter and brighter (18 px at 38 %). The middle of the card stays clear.
- **Hall of Fame Contender after Miguel's FIFA TOTY reference:** a vivid, luminous royal blue behind the player (`#5a86ff → #2456ff → #0c34c4`) that falls to near black at the corners (`#03186a → #010626 → #000208`), a near-black rim (`#00030f`, full) and a black shadow under the name plate; a solid polished gold frame (no blue in the metal); a light trail swirling around the player in the art (two curves, light blue and gold, static SVG, +0.3 KB); a light-blue inner light (`#8fb0ff`). The number stays gold.
- **The same recipe on Legendary and the editions:** the rarity's colour vivid behind the player, falling to near black at the corners, a near-black rim at full strength and a black shadow under the name plate. Legendary indigo with a teal inner light; FIFAe green, Wings orange, Creator magenta, Community emerald, Org Legacy navy with a gold inner light. The Hall of Fame keeps its white and gold.
- **Epic, Mythic, Specialist and Breakout take the blank-canvas palettes back** (Miguel's design file, which he found the prettiest): Epic violet nebula and turquoise, Mythic magma and magenta, Specialist arctic ice and chrome, Breakout teal and yellow bolt. Background, frame, aura, plate, holo, number and art lines come straight from the file (the rc.6 recolours are gone).
- **The dark rim takes each card's own colour** instead of near black: dark red on Mythic (`#5c0418`), light cyan on Specialist (`#0e7490`, 0.85, with a pale-cyan inner light), purple on Epic (`#2a0a63`).
- **Rare and Breakout keep the softer rc.6 rim** (0.75, clear to 50 %), without the black recipe.
- **The Hall of Fame's crown emblem in white gold** (`#ffffff → #fbf3dc → #e9d39e → #c2a05a`, was dark gold).
- **Frames a little thicker so they read:** 1.3 / 1.45 / 1.6 / 1.7 / 1.85 / 2 px from Rare to Hall of Fame (were 1 to 1.6).

## [2.2.16-rc.6] - 2026-12-18 - Special cards: the reference round (emblem per rarity, colour veil, faces clear) (staging)

### Changed
- **A rarity emblem replaces the ornament's top diamond** and evolves with the rarity: outlined gem (Rare), gem (Breakout), gem with shards (Epic), cut gem (Specialist), four-point star (Mythic), crown (Legendary), crown under a star (Hall of Fame Contender), crown in a laurel (Hall of Fame). Sized as a share of the card's width, so it sits on the frame's top line in the grid, the draft and the viewer alike.
- **Colours from Miguel's FIFA references, on the same drawings:** Breakout black with yellow and teal; Epic amethyst and lilac; Specialist ice blue on a deeper steel blue; Mythic garnet with champagne gold; Legendary indigo and white gold, the teal kept as a fine glow outside the frame; Contender navy with a marked gold frame and a gold overall; Hall of Fame white first with dark-gold accents (frame, overall, rim). The drawings keep their shapes; the generator recolours them hex for hex (`recolor`).
- **The card's colour over the whole card:** one light soft-light veil, even over the face too (14 % on Rare up to 30 % on the top tier), and a darker fall-off at the rim in the card's own dark tone with a faint inner light of its colour.
- Thin frames again (1 to 1.6 px) with a polished edge from Epic up; the outer glow grows with the rarity, in its colour.
- Hall of Fame: the dark-gold overall gets a light rim instead of a dark shadow, and the crest and flag a tight shadow (both read badly on the pale corner).

### Fixed
- **Faces looked washed out on the rarer cards.** Root cause: the holo, polychrome, foil and sweep masks still let 20 to 40 % through over the face, and the holo blends in color-dodge; every effect is now fully off the face, on wide eased ramps that draw no oval around it.

## [2.2.16-rc.5] - 2026-12-18 - Special cards: rarity looks only, progressive polychrome, album collection with an Orgs tab (staging)

### Changed
- The Worlds MVP, Major MVP, Season MVP and Season Edition skins are gone: every card wears its rarity's look, and the award stays a label on the card (DESIGN-DECISIONS #383). The 24 edition SVGs were deleted.
- Effects grow with the rarity: stronger holo, foil and sweep per step, and a polychrome layer from Epic up (Epic 0.12 → Specialist → Mythic → Legendary → Hall of Fame 0.44). In the collection grid (`lite`) only Specialist and up wear it, still (no cursor tracking).
- Mythic is redder (scarlet with an ember edge instead of crimson-magenta).
- "Legacy Org" is now "Org Legacy" (PT "Legado de Org", FR "Héritage d'org").
- Collection: an Orgs tab for the Org Legacy cards (like the national teams); album pages per rarity with the rarity's colour on the title and a progress line; bigger cards (two columns on phones, 184 px minimum on desktop).

### Fixed
- The card viewer clipped the card (top edge, tilt and glow). Root cause: the modal body scrolls (`overflow-y: auto`), which clips anything drawn past the card's own box; the card now sits in padding inside it.

## [2.2.16-rc.2] - 2026-12-17 - Special cards: thinner border, cleaner plate, flag and crest top right (staging)

### Changed
- Special cards: border ~40 % thinner, the line under the name is a faint hairline, and the flag and crest moved to the top-right corner on a dark plate (the design's option 2), so they read on any photo. DESIGN-DECISIONS #381.

- **Special cards follow the base card's layout** (Miguel: they are one set): the overall has the same size, leading and position as on a base card, the role tag is the base card's tag in the base card's role colours, and the name plate reads name, title, org · season. The cut-corner shapes no longer push the content inward.

- **Face focus (design v6):** the special photo is masked to the head and shoulders and fades at the edges and before the name plate, so the rarity's art shows around the player; a faint grey copy of the same photo sits underneath (no extra download, no blur or blend, off in lite mode). The ellipse is wider than the design's, which dimmed faces, and the rarity's art is drawn again over the photo, clear on the face, soft over the torso in the lower centre and stronger toward the edges, so the design shows without cutting the photo.
- **Name plate in two rows (design v6):** name and season, the accent line, title and org; flag and crest drop their plate and keep a shadow.

### Fixed
- **The Hall of Fame and Contender cards showed transparent cutouts.** Root cause: their photos were taken from the design's Downloads folder instead of the Figma frames; now exported from Figma with their background.

## [2.2.16-rc.1] - 2026-12-17 - Special cards v8: Hall of Fame, Legacy Orgs and the new look (staging)

### Added
- **Hall of Fame tiers** above legendary: 4 Hall of Fame cards (white-gold: Kronovi, Turbopolsa, Kaydop, jstn) and 11 HoF Contender cards (sapphire and gold, M0nkey M00n to Lethamyr, Ferra as a coach). Free classic and quick drafts only, Diamond and up. DESIGN-DECISIONS #379.
- **Legacy Org cards** for the 20 organizations with a +3 identity: the org card of an offer can show as its Legacy card, which gives +5 instead of +3. Free drafts only, Gold and up. DESIGN-DECISIONS #380.
- Collection album sections for the three new rarities; share-card frames and field effects for them.

### Changed
- **Special cards take the v8 look** (every rarity, FIFAe, Wings, Community and Creator included), with the Worlds MVP, Major MVP, Season MVP and Season Edition skins inside the normal rarities. Static SVG art per skin, CSS-only colours, light in dense grids. Base cards unchanged. DESIGN-DECISIONS #381.
- **Card photos from Miguel's Figma catalog** (236 cards re-exported at 512 px; duplicated photos replaced on the lower-rarity card; jstn and itachi reframed for the safety area).
- rw9's Worlds 2026 Grand Final MVP is a Worlds MVP card (was a moment); his Paris EWC MVP is a tournament MVP.

### Balance
- The new tiers roll from streams derived from the draft's state and never in a seeded daily or challenge, so every existing seed, daily optimum and challenge keeps its offers (the replay suites pass unchanged). The AI never fields a Hall of Fame card.

## [2.2.15] - 2026-12-17 - Search: "RLCS career mode" on the career landing

### Changed
- **Career landing (`/rocket-league-manager`, `/pt/manager-rocket-league`).** The intro's second sentence now names it an "RLCS career mode" ("modo carreira da RLCS" in PT); the first sentence, which Google uses as the snippet, the title, the headings and the FAQ are unchanged. Why: "rlcs career mode" had 278 impressions in 28 days (18/11–15/12) at position 3.3, and the guide also showed for it at 8.1, while the phrase appeared nowhere on the landing. French page unchanged (the search is English). Measure in GSC from ~31/12.

## [2.2.14] - 2026-12-16 - Security review: the boards, names and links

### Added
- **Server guard, 16/12 update** (`docs/sql/v225-profile-guard.sql`, Miguel runs it in the Supabase SQL editor; it also brings the #375 day checks live). Season totals are checked against what the game can pay on every write, a season only moves forward, a region's titles never pass the season's, rating per day and extreme pace are watched, profile fields have size limits, display names are cleaned and a few are kept (Rocket Draft, admin, staff…), and anon loses its rights on `profiles`. Calibrated on 1,645 Season 1 profiles: none trips a check. DESIGN-DECISIONS #378.

### Changed
- A display name is cleaned before it is saved: invisible and direction-control characters out, spaces collapsed, the same rule as the server. A kept name answers "taken".

### Fixed
- **A script could send +300 runs and +37k rating every few seconds unseen.** Root cause: a write bigger than play can make was taken for a sync of history and skipped every pace check, with no limit on how often.
- **Changing `season_id` back and forth turned off the jump check.** Root cause: every season change was treated as a new season's first write.
- **A new account's first write, or a region's title count, was never checked.** Root cause: the guard only compared a write with the row before it, and had no rule for region titles.
- **Rating and XP could climb with no runs at all,** just under the per-write slack (999 rating, 49,999 XP), every second. Root cause: the slack was per write, with no day total.
- **Unbounded profile fields.** Root cause: no size limit on the durable blob or the cosmetic columns, which every board visitor downloads.
- **A name could hide behind invisible characters or impersonate staff,** in the profile and in a hand-made duel link. Root cause: names were only trimmed, and a duel link's name was decoded without the typed name's cleaning.
- **The name lookup matched other names.** Root cause: `%` and `_` in a name were read as wildcards by `ilike`.
- **JSON-LD could be closed early by a database string.** Root cause: `JSON.stringify` leaves `</script>` intact; `<`, `>`, `&`, U+2028 and U+2029 are now escaped.
- **A forged equipped title could show a rank reward the account never reached.** Root cause: the board trusted `equipped_title` for the current season's rank rewards; it now checks the row's season XP.

## [2.2.13] - 2026-12-15 - Sharper, closer Vatira MVP photo

### Fixed
- **Vatira's Kick-Off MVP artwork looked soft.** Root cause: reducing the landscape photograph to 512 px before the card's portrait crop discarded most of the useful face pixels. The source now uses a full-colour 374×536 portrait crop from the original 900×600 photograph, approximately 12% closer, keeping his face centered in the upper third. The final WebP encode uses quality 92 for this photo. His real face, pose, kit and background remain intact; no generated facial content is used. Its lossless source has an explicit 512 KiB budget to prevent palette banding on future optimizer runs; browser delivery remains a small WebP. The new content hash invalidates cached art.

## [2.2.12] - 2026-12-15 - Search: the career landing's snippet says what the game is
## [2.3.0-league] - Friends League (built on staging, shipped in 2.3.0)

### Added
- **The room closes** (Miguel's fifth note, 18/12: "if the host leaves the league, it's over"; "once it started, it's closed"): the league lives in the organizer's tab, and the rooms Worker closes the room 15 s after the organizer's tab closes or leaves the league (3 min when the connection just dropped); every screen then shows "The league is over", unless the champion is already crowned. Opening the invite after the draft started says "This league has started". A reload keeps the league. DESIGN-DECISIONS #387 (#383-#386 are the special cards' on staging).
- **Online in the navigation** (flag-gated, beside the career): opens the league, the duel beside it.
- **A lobby, then one draft for everyone** (Miguel's fourth test, 18/12): the room page shows twelve seats (the empty ones dashed: more friends fit, two teams are enough), the invite link with Copy, and one action. Friends say Ready; the organizer adds bots and starts once every friend is ready ("Start with 4 teams"). Everyone then drafts at the same time against a 5-minute clock; at zero the screen finishes the draft with the best card left on each board, and the league is revealed once every team is in (a friend who left gets a bot's team 15 s later). DESIGN-DECISIONS #382.
- **The whole game, with highlights as a vote**: a series plays the whole game at 1.5x by default; the two friends vote highlights on or off, and the replays off or back on, like the speed.
- **The game's numbers, live**: the career's bars (points, shots, saves, demos, possession) and each player's line, under the viewer, as the game plays.
- **Your team on the field**, the whole cards as on the classic draft's results screen (the staff a size below the players), in the lobby, at the reveal and on the champion screen; a new champion hero with the champion's road and the final game by game.
- **A share image for the league** (post and story, the run's renderer): your place, your road, your team and its figures, with a link to the game (`utm_campaign=league`). A replay link shares the champion's.
- **Joining a room is a dialog**: the room's name, whose room it is, the seats taken, your name and Join.
- **The league's boards** (Miguel's third test, 17/12: "show the groups, the playoffs, a better champion and results screen, the career's stats"): a track of the league's stages under the title; the groups as drawn at the reveal; a bracket with its rounds joined and the champion's slot at the end (from the first playoff round on); the league's leaders (best player by mean rating among those who played most of the games, top scorer, assists, saves) at every results step; box scores in the match screen (each game, and the series once it is over), from the duel's box score, which is the career's. The champion screen adds the final as three figures (score, runner-up, final MVP), the leaders, the final standings and every player's line. Stats count only the series whose results are out.
- **Every series is a broadcast** (Miguel's second test, 17/12): a round's games play on every screen at the same moment, on the room's clock (the rooms Worker sends its time with the welcome). A screen that drifts, or comes back from a hidden tab, jumps to the room's moment. Highlights at 1.5x; the series' two friends set its speed (1x-4x) and vote replays away ("Skip replay 1/2", "Skip all replays 1/2"). Whoever has no series that round (a bye, knocked out) opens the one with the most friends in it and watches it live. The round list says which game is on air.
- **Series lengths** at creation: every match Bo1 or Bo3 (Bo1 by default), the final Bo1 to Bo7 (Bo3 by default). Invite code `L3`.
- **Each friend drafts the same boards in their own order** (seeded by the seat), so friends rarely end up with the same team. The room strip shows each friend's picks while they draft.
- **The league runs itself** (Miguel's first test, 15/12): whoever opens the invite drafts at once, inside the league page, under a strip of who is drafting and who is ready; once everyone is ready a 10 s countdown starts the league by itself (the organizer can hold it); each round everyone's own series opens in the 3D viewer, the next game starts on its own, and the round's results and table come once every connected friend has watched; then the next round.
- **The format follows the room**: no format, seat count or clock to choose (2 teams: the final; 3-5: one group and a final; 6-12: two groups, semifinals, final). Rerolls 0-10. A league draft has no reset.
- **Friends League** (`/league`, `FEATURES.friendsLeague`, off in production): an organizer sets the draft rules and a format (2-12 teams, one or two groups, playoffs, series lengths, an optional draft clock) and sends a private link. Everyone drafts the same boards for the seed, the teams are revealed together, then the league plays as a show the organizer moves step by step: matchdays with the table, playoff rounds watched before their result, a champion with a link to the whole league. Any series opens in the 3D match viewer with the broadcast HUD. Live rooms run on a Worker of their own, `rocket-draft-rooms` at rooms.rocketdraft.app (`workers/league-rooms`, one Durable Object per room, Workers Free: a league of 12 is ~30 of the 100k daily requests): it relays the room, keeps each seat id to the browser that claimed it, sends the friends' teams to the organizer alone and says who is online (DESIGN-DECISIONS #379; `NEXT_PUBLIC_LEAGUE_LIVE=0` turns the rooms off). Without a wire, teams travel as links; a friend whose organizer is gone after the reveal can continue alone. Bots fill empty seats, each with its own taste. On in dev and on the staging build, never on the external playtest. Design and limits: `docs/FRIENDS-LEAGUE.md`, DESIGN-DECISIONS #378.
- `/duel` shows the two ways to play with friends (Duel, League) when the flag is on.
- Analytics: `league_played` (created, joined, drafted, started, finished, invalid).

### Changed
- The league's draft clock is three minutes (it was five).
- The Home's league card lost its seat pips: the title, the line and the button.
- "Continue on my own" (a friend carrying the league on after the organizer left) is gone: the organizer leaving ends the league. So is the list of past leagues on the create page.

### Balance
- `BALANCE_VERSION` 75: the three-minute draft (`LEAGUE.draftMs`); no simulation change.
- `BALANCE_VERSION` 74: the draft's clock (`LEAGUE.draftMs`, `draftGraceMs`) and the load gate (`LEAGUE.show.goMs`, `loadCapMs`, `defaultHighlights`; `gameCapMs` 7 min for whole games); the start countdown is gone. No simulation number moved.
- `BALANCE_VERSION` 73 (72 on this branch before): the `LEAGUE` block (the automatic format, the series' lengths, 10 rerolls by default, the start countdown, the broadcast's pace and speeds, bot sharpness and taste) and `FEATURES.friendsLeague`. No simulation number moved. Duel links made on an older version will show the "another version" note once this ships.

### Fixed
- **Closing the league's tab left the league open.** Root cause: the organizer's room lived in the browser's league record (localStorage), so the invite reopened it later, and the rooms Worker never learned the organizer was gone.
- **A game could open mid-way on a slow screen.** Root cause: a game's start was a fixed time after the round began, so a screen still loading (simulating) it when that time came joined late at the room's moment. A game now starts once its friends' screens have it loaded (a 25 s cap), and a screen still simulating a game on air holds its picture until it can join.
- **Replays switched off could not be switched back on.** Root cause: "skip all" was a one-way event. Replays are now a vote both ways.
- **The speed votes broke the row** (the "1/2" made its option wider). The count now sits in the option's corner.
- **The friend who answered a duel landed on "this duel link does not open"** (production since v2.0). Root cause: Next 16's router keeps a route with the address of its first visit, hash included, and adds the new hash to it (`segment-cache/navigation.js`: `route.canonicalUrl + url.hash`). A friend who drafted from `/duel#c=<challenge>` was sent back to `/duel#c=<challenge>#c=<reply>`, which no duel parses. The return from the draft is now a full page load (`window.location.replace`), and `readDuelHash` reads the last code of a doubled link, so the links already sent open.
- **The score above the match viewer never moved.** It counted games seen, not the game on air; it is gone, and the viewer's scoreboard is the one score on screen.
- **The two friends of a series saw their games end at different times, and a hidden tab stopped the game.** Root cause: each screen played the series in its own viewer from its own start, at its own pace (load time, frame rate, tab throttling: the viewer advances on animation frames, which stop in a hidden tab), and the round waited for each screen to say it had finished. The series now plays on the room's clock: every screen computes the same moment from the game's track and corrects itself, and the round ends on time, not on the screens.
- **The game on screen reloaded from its kickoff after a speed change, a replay vote or a game's end** (seconds on 5:00 on the slower screen). Root cause: the league's teams were rebuilt from every new room state, so the league was played again and the viewer got a new script object, which reloads the game. The teams are now keyed on the seats alone.
- **A friend's first league draft opened the tutorial.** It is off in league drafts.
- **A production build with the league failed its post-export check.** Root cause: `/league` is noindex by design (like `/duel`) but was missing from `NOINDEX_BY_DESIGN` in `scripts/postexport.mjs`; staging passed only because a staging build is noindex everywhere.
- **The organizer's room went quiet while they drafted.** Root cause: the league draft left for /play, which unmounted the room (and its connection) on the organizer's screen, so friends' teams and the ready count waited until the organizer came back. The draft now plays inside the league page.
- **The league never started on its own.** Root cause: the reveal was an organizer button (and the show moved only on the organizer's clicks); it is now a countdown once everyone is ready, and the show is timed by the room.

### Changed
- **Setup in cards, the duel's and the league's alike**: the draft first (Classic or Quick, the overalls shown or hidden, each a card with a small figure), the rerolls as one number and the region; the league's format (groups and semis, the final) with what it becomes at 2, 3-5 and 6-12 teams; the names and the one action beside them. "Every match" is now "Groups and semis".
- **The league comes first**: the Home's friends card opens `/league`, and `/league` and `/duel` list the league first.
- **The reveal**: the groups on the left, the teams on the right; the results step puts the tables on the left.
- The speed, view and replay votes show their count in the option's corner, and the options keep their text width ("Highlights" was cut).
- The live numbers span the match screen: bars on the left, players on the right.
- **The speed is a vote**: a pick shows "1/2" on that speed and changes for both once both friends of the series pick it (one vote when the other is away). Picking the speed on air withdraws an open vote.
- **League setup is one board**: the names, then the rules as rows (draft, overalls, rerolls, region, each match, the final), each with its control and one line on what it does; then what the room size makes of the league.
- The group tables stack in a side column (names no longer cut), a series row is one line with its score box and Watch, and the team list under each step is a list of rows (mark, name, starters, overall) instead of every card.
- `duelMatch`: `simulateDuelSeries` / `playDuel` take a series length, a seed stream and a stage, so a league series is a duel on its own stream. The duel's own results do not move (same default stream and round key).

## [2.2.11] - 2026-12-15 - Search: the career landing's snippet says what the game is

### Changed
- **Career landing (`/rocket-league-manager`).** The meta description opens with "Rocket League career mode" (it said "manager career") and keeps the console line (EN). The first sentence of "Does Rocket League have a career mode?" now says Road to Worlds is the free career mode in the browser, instead of only "no career mode, fan-made projects fill the gap" (EN, PT, FR). Title, headings and FAQ unchanged. DESIGN-DECISIONS #377.

### Fixed
- **Google showed a "no" for "rocket league career mode".** Root cause: the meta description never used the searched words, so Google built the snippet from the answer passage, whose opening said Rocket League has no career mode and pointed at fan projects in general.

## [2.2.11] - 2026-12-15 - Kick-Off 2027 review and Vatira's tournament MVP

### Added
- **Vatira, Kick-Off 2027 MVP:** Epic, 98 OVR, +4 offense and consistency, based on his Gentle Mates 2027 card. A verified photograph from the London Kick-Off keeps his face in the upper third of the existing card layout. Source, framing and balance rationale: `docs/balance/2026-12-15-kickoff-update.md`.
- **Tournament MVP** special type (EN, PT, FR), separate from Major MVP. It uses the existing special-card rules and counts toward real-player career potential.

### Balance
- **13 RLCS 2027 base ratings reviewed after the completed LAN:** Ghaazi 84→90, Nwpo 92→94, trk511 91→92, Vatira 94→96, Oski 90→92, prozy 82→86, AtomiK 85→88, ajg 83→86, Motta 86→88, Tawk 89→90, Chronic 87→88, Daniel 93→92 and Atomic 93→92. Earlier seasons, coaches and org buffs keep their values. BALANCE_VERSION 72.

### Changed
- The 2027 roster names follow the LAN: NOT → **Team Vision**, Project Conquerors → **PCS Stride**. Every existing org, lineup, player, coach and substitute id stays intact, including Vision's separate 2025 archive. A season-scoped identity override prevents a new display name from renaming old cards.
- Team Vision's 2027 entry uses the current BLAST crest; the 2025 archive keeps its own logo.
- The career landing's lightweight takeover cache follows the new roster order and stature (including Gen.G ahead of SSG); it still avoids importing the dataset on the shared path. The logo audit now records Vision's imported crest.
- Rebuilt the data and image manifest; refreshed the 2027 audit and data guide.
- Refreshed dataset-dependent career and Daily replay references. The old career fingerprint was reproduced with the pre-review data before recording the retune's value; transfer and calendar assertions remain. Daily replay refresh now retains valid paths and searches fixed seeds before allowing future reseeds. Every past seed stays intact; only 29 January 2027 is reseeded after failing the updated win-and-bonus audit.

## [2.2.10] - 2026-12-15 - Road to Worlds: the org mode, calibrated (R451)

The 2027 takeover review (`docs/ORG-MODE-REVIEW-2026-12-15.md`) found the club-era board quoting chances that meant nothing, an economy that ran away at the top and stood still at the bottom, and a board that never dismissed anyone. Measured with `src/store/orgReview.probe.test.ts` (60 takeovers per battery: NA/EU/SAM, Normal and Hard, six orgs per region). ROAD-TO-WORLDS-DECISIONS R451 lists the four provisional choices, published as they are, each behind its own `balance.ts` switch.

### Added
- **The notice.** An established org whose board ends a season under the ultimatum line (25) puts the manager on notice (`boardNotice` mail): the next season opens without the fresh-season forgiveness, and its classification goal is the ultimatum (met: back to 45; missed: dismissed at the review). Never in the grace season. A passive manager was dismissed once in about 120 seasons in each battery (0 in 432 before); an engaged one never.
- **A League seat is kept.** A non-partner that finishes in the League's top half keeps its seat next season and skips the League Open (`CAREER_CLUB.pyramid.retainRankShare`, `ClubSeasonState.retained`, additive).
- **The owners' share.** At an established org's review the owners take half the cash above 24 weeks of the running bill (`CAREER_BOARD.dividend`, ledger kind `ownerDividend`, a mail with the amount; EN, PT and FR).
- **The favourite pressure.** In a club season an AI side far weaker than the user's raises its game: past `gap` it takes back `share` of the rest, at most `max` (`CAREER_CLUB.favouritePressure`, Normal and Hard only, no extra RNG draw).

### Changed
- An established org's grant follows today's running bill (wages up to the ceiling plus the structure), in weeks like the takeover's (`grantFollowsBill`), instead of the takeover's base on the money index. An elite now holds 2.3 to 3.4 M (6 to 17 M by its fourth season before) and still covers its wages.
- The mandate asks to sign a starter only when the market has someone over the weakest starter by `signOver`.
- The Challenger goal reads "...or a League seat" (EN, PT).

### Balance
- BALANCE_VERSION 71. The confidence budget multiplier moves 5 % a step between 0.85 and 1.15 (was 10 % between 0.6 and 1.3).
- The Regional Cup and Series prizes double (`pyramid.prizeLift` 2): the weakest org in a region now takes 0.95 to 1.3× its wages (0.85 to 1.0× before).
- Elite official series won: Normal 94 % → 92 %, Hard 91 % → 85 %.
- The club-era board states calibrated chances: `CAREER_BOARD.clubCalibration` (stature × difficulty) plus a per-goal correction, `clubGoalShift`, fitted on 10,443 goals (`ORG_FIT` in the probe), and its own Regional Cup curve, `CAREER_SEASON_GOAL.clubCupSeries`. On a fresh battery the mandate's classification goals stated at 39 / 55 / 70 % were met 42 / 54 / 64 % of the time.

### Fixed
- **A League seat failed the Challenger goal** (B1). Root cause: `clubGoalProgressOf` counted "top 4 / win the Challenger League" as missed when the side was in the League, so a club that went further than asked lost 18 confidence (22 of 23 such goals).
- **"Win the Regional Cup" was stated at ~70 % to mid orgs and came true 1 time in 34** (B2). Root cause: `clubGoalChance` used one flat tie chance from the first round to the final; it now reads the bracket round by round (every partner sits in the same half, R438).
- **The same missed goal came back every season** (B3). Root cause: the established board picked the goal nearest its aim with no memory; last season's missed classification goal is now skipped while another fits (`PackageInput.avoid`).
- **Club-era goals carried the classic calibration's chances** (B4). Root cause: the classic table was fitted on classic seasons and a club season stated the raw model (R297); the Regional Series and the Challenger were read against the region's whole field.
- **The board never dismissed** (P1). Root cause: the fresh-season forgiveness lifted any confidence over the ultimatum line, and the club-era ultimatum mission ("win k League rounds") was easy and put confidence back to 45.

## [2.2.9] - 2026-12-14 - Road to Worlds: the 2027 turquoise reaches the arena only at the events played in person

### Changed
- **The match viewer's arena wears the 2027 turquoise only at the events played in person** (Miguel, 14/12): the London Kick-Off, the Club Finale, and a Major or Worlds from 2027 on. The online regionals (Opens, league rounds, the Challenger League and its playoffs) keep the turquoise HUD and series card but play on the classic blue and orange arena. The seasons up to 2026 and the unofficial events are unchanged (`viewerFieldColors(id, def)`; DESIGN-DECISIONS #367).

## [2.2.8] - 2026-12-14 - Mobile UX redesign: Home, Road to Worlds, Challenges, and Classic Draft

Comprehensive phone-first (`<640px`) redesign across Home, all Road to Worlds screens, Challenges, and the Classic Draft flow while keeping desktop layouts intact.

### Changed

- **Home & onboarding.** Compact mobile hero so both Classic Draft and Road to Worlds sit high on the first screen, tightened Missions/Friends/Discord layout, and zero horizontal overflow at 375px. Removed the v2.2 "What's new" pop-up (`LaunchNotice`) on both mobile and desktop, and updated the 4-step initial tutorial (`FirstRunTutorial`, EN/PT/FR) to introduce Road to Worlds (Career Mode) alongside Classic Draft without adding extra steps.
- **Road to Worlds navigation and pop-ups (mobile).** Replaced the hidden "More" modal with 5 direct bottom pillars (`HQ`, `Team`, `Season`, `Inbox` with unread badge, `Club`) paired with inline contextual sub-bars (`Squad | Training | Market`, `Standings | Calendar`, `Club | Finances | Board | Careers`) and explicit Home / `← HQ` back navigation. Site header, footer, and global Draft/login modals stay out of `/career` on phones. Suppressed automatic mobile tour pop-ups, redundant Day-1 breaking-news recap modals (`clubRecap2026`), and routine mobile ladder-unlock modals; Day-1 board mandates and sponsor offers render inline in HQ's Decision Card instead of interrupting browsing with full-screen dialogs.
- **Road to Worlds screens (mobile).** Replaced stacked vertical panels with horizontal tab bars and KPI strips across HQ (`DayCard` + 2×3 KPI Dashboard on Screen 1 + `Inbox | Goals | Stats | News` desk), Squad (`Lineup | Contracts | Stats`), Training (`Plan | Growth | Attributes`), Market (inline Sort/Signable/Region chip strips and 12-card pagination), Standings (`Standings | Honors`), Calendar (`Month | Schedule`), Inbox (full-width `← Back` reading bar), Club (`Overview | Trophies | Achievements`), Finances (`Overview | Upgrades | Sponsors | Ledger`, compact 2-col Income/Commitments), Board (Confidence hero pinned at top + `Mandate | Standing | Terms`), Events, Season Review, Follow, Saves, Wizard, and Takeover Dossier.
- **Challenges (mobile).** Added a phone filter strip (`Playable | All | Common | Rare | Epic | Legend`, defaulting to `Playable`), surfaced twists directly on tiles and near the top of the briefing modal, added a head-to-head mobile pitch switcher (`Your Team | Boss`) on Challenge Match to prevent mini-pitch card clipping, and docked primary match/check CTAs at the bottom.
- **Classic Draft (mobile).** Compacted Setup so the primary "Start Draft" CTA sits above the fold, tightened the 6-card Draft board and added card OVRs to `TeamDock`, added a Rating+Chemistry header and `Ratings | Analysis` tabs on Review, added `Playoffs | Your Path | Standings` tabs below Match Center on Tournament, and added `Summary | Team | Details` tabs on Results.

## [2.2.7] - 2026-12-14 - Search: the career landing speaks to console players, the database pages lead with today's roster

Search Console, 30/11–14/12: the career landing is the first text result for "rocket league career mode" and the AI Overview's main source, but searches about consoles land on a page that never mentions them; the RLCS database pages show up about 5,000 times a day and get clicked 0.4 % of the time. DESIGN-DECISIONS #376.

### Changed

- **Career landing (EN, PT, FR).** The meta description and the opening say it runs in any browser with no mod, so console and phone players can play too. A new question, "Can I play it on PS5, Xbox or Switch?", sits after the one about mods. The matchday section, the calendar, the comparison table and the "player or manager" answer now name what 2.2.0 shipped and the page never said: the 3D match viewer (result, highlights or full match, goal replays) and the RLCS Club Championship of 2027. The title is unchanged (#321).
- **RLCS team pages.** A team with a roster in the newest season leads its title with that roster ("NRG Rocket League Roster: 2Piece, Wahvey, frosty (RLCS 2027)"), and its intro opens with the players, the coach and the substitute, then the history. A team from an older season keeps its title.
- **RLCS player pages.** A player on a roster of the newest season gets the team in the title ("zen Rocket League: Gentle Mates (RLCS 2027), Teams & Rating"), and the intro opens with the team, the teammates and the team before. A player from an older season keeps the old title, and the intro opens with the most recent roster.
- The French versions of those four database strings follow (FR baseline refreshed for those keys only).

### Added

- **The match viewer on the career landing.** The page opens on a goal in the 3D viewer (Team Vitality, the broadcast scoreboard, the GOAL banner) instead of the org picker, and the matchday section shows a row of three viewer captures: the kickoff, the goal replay and the end-of-game box score. Alt texts in EN, PT and FR. The landing's share image (EN, PT, FR) now shows the viewer too. Captures from the game by the new `scripts/capture-viewer-shots.mjs` (headless Chrome with the GPU on, a static export, 1600 × 900 and 900 px WebP).
- `/how-to-play` and `/quiz` get an H1: their page title was an H2 (`SectionTitle` takes `as="h1"`).

## [2.2.6] - 2026-12-14 - The game day comes from our host, not the device

The open item 2.2.5 left: changing the system date replayed or inflated the Daily, the quiz, missions and the login streak. DESIGN-DECISIONS #374 and #375.

### Added

- The server guard checks days too (#375, `docs/sql/v225-profile-guard.sql`, SQL only, Miguel runs it). `future_days`: a write that adds a day after tomorrow (UTC) to the login day, the daily missions, the Daily results or the quiz results; only days new in that write count, and it only lists the player for review. `impossible_days`: a login streak or login total longer than the days since 12/11, more Daily days than days since 15/06, or more missions than three a day and three a week allow; it hides the player until reviewed. Calibrated on production on 14/12: no profile tripped either.

### Fixed

- Moving the device's date replayed other days' Dailies and quizzes, started the day's missions over, counted extra logins and grew login and Daily streaks in minutes. Root cause: `todayKey()`, the mission period keys, `recordLogin` and `selectDailyStreak` all read the device clock, and a mission set or a login day accepted an EARLIER day than the one stored. The game day now comes from the `Date` header of a HEAD request for `/clock.txt` on our own origin (`lib/gameClock.ts`), then runs on the page's own clock, which a change of the system date does not move. Without a reading the device day applies, but never earlier than the latest day the profile holds. Mission sets and the login day only move forward. The day's login count and the Daily button wait for the check (2.5 s at most). No persisted field, key or version changed (#374).
- After a device with a clock running ahead synced, every reload on another device counted a new login. Root cause: the login merge keeps the latest day, so the future day came back with each sync and `recordLogin` counted any day that differed from it. A login day after today now counts nothing (#374).

## [2.2.5] - 2026-12-14 - The boards count what was played

A bot operator ran a headless-Chrome autoplayer on four accounts (12-13/12) and topped every board; he came forward with the script. Miguel deleted the three secondary accounts and reset the main one. DESIGN-DECISIONS #369-#373.

### Added

- Server guard on leaderboard writes (`docs/sql/v225-profile-guard.sql`, already applied in production): a private moderation row per player and a check on every client write to `profiles`. It looks for bot or script user agents, numbers that cannot be true together, rating or XP without runs, 50+ Legacy title streaks, and runs, rating, Worlds and XP pace per hour and per day. The public board hides banned players and players with hard evidence until they are reviewed; pace alone only lists a player for review. Review, clear and ban queries are at the end of the file (#373).
- A moderation reset that sticks: a profile reset on the server carries `resetAt`. The newer stamp wins the merge outright, the device rebuilds a fresh profile, and the server ignores writes stamped before it (#372).

### Fixed

- Quitting a tournament after a lost series erased the run. Root cause: Reset, Home and starting another run all called `clearRun()`, which dropped a tournament in progress without recording it, so a loss cost nothing and Legacy streaks and titles could be farmed. Once a round has been played, the run is now fast-forwarded and recorded exactly as if played on, and the reset dialog says so. A reset during the draft or before the first round stays free (#369).
- A finished draft decided its whole tournament. Root cause: the tournament drew from the RNG state the draft ended on, so a script could simulate a draft and reset it for free unless it won. Classic and quick tournaments now draw fresh randomness when they start; challenges and the Daily are unchanged (#371).
- Loading an older copy of a career paid its World Championships and career XP again. Root cause: rewards were the difference between the previous and the next write of the same save, so replaying a stretch from an exported file, a copied slot or an older cloud copy counted it twice. The profile now keeps, per career, the furthest point already paid, and a write behind it pays nothing (#370).
- A board row could show a grant-only title or badge (Creator, Staff, Pro) that the account does not own. Root cause: the board drew the equipped ids the client wrote. It now shows a grant-only cosmetic only when the row's server-side grants hold it.
- The server guard rejected a save it should only have flagged (14/12, SQL update). Root cause: `reasons || 'label'` made Postgres read the label as an array ("malformed array literal"), so every check that fired failed the write instead, and nothing was ever flagged. Yard, a legitimate player on a phone, had five saves refused by the rating-per-hour check. The checks now use `array_append`, and the rating limit for review is 6,000 an hour instead of 2,500. Tested in a local Postgres rebuilt from production's tables: runs twice cleanly, flags, hides, bans and keeps a reset as intended.

## [2.2.4] - 2026-12-12 - Road to Worlds: each season's RLCS broadcast HUD in the match viewer, the 2027 turquoise, skip replays, no way off a live series, play styles you can see

Viewer bundle 0.9.0 (`rocket-draft-match-viewer` main, 12/12): 0.8.1 plus the team palette, the cars' boost for the page, the replay skip, the page-HUD mode, full names on a phone's stage, gold counts and a 1:00 notice (its 0.8.2), and the match itself played and drawn better (below; a new worker file). The scripted result is unchanged: the career engine still settles every game before it is shown.

### Added
- **A broadcast HUD on the stage, cut like the RLCS one** (Miguel, 11/12, with reference frames): at the top, a small scoreboard (each side's crest beside its score, the clock between them, and the series as one short row of segments under it, in upright type; Miguel asked twice for it to cover less of the game); at the sides, each side's three players (blue on the left, as the camera has the blue goal there) in small rows, with their boost as a figure and a bar, a struck-through name while demolished, and for 3.2 s the icon of what the player just did (goal, shot, save, epic save, assist, demo) on a chip of the side's colour. The team names, with a bar of their HUD colour, and the event and round stay above the stage, in the HUD's order (DESIGN-DECISIONS #366). On a phone the players sit in a strip under the stage instead of on the pitch, and the scoreboard shows the tags.
- **Each season's broadcast look** (Miguel, 11/12, ten reference frames): the official events wear their season's HUD: Season X and 2021-22 (dark clock, gold strip), 2022-23, 2024 (its Worlds in blue and gold), 2025 split 1 (green and yellow), split 2 and the Worlds, 2026 split 1, and the compact cut of 2026 Paris (blue and red) and Worlds (blue and gold). The arena keeps the classic blue and orange in all of them except the 2026 Worlds. From the 2027 Kick-Off on, the league's events are turquoise and orange on the HUD, the cars, the arena's team paint, the goals, the ball's LEDs and the numbers on the series card. Unofficial cups, the club era's Regional Cup and Regional Series, 1v1/2v2 side events and invitationals keep the default blue and orange (`viewerThemeOf`, `MATCH_VIEWER.hudThemes`; DESIGN-DECISIONS #367).
- **The stage's counts in gold**: the 3-2-1, the last ten seconds and the time notices take the game's display face in a lighter weight, in gold; a "1 minute remaining" notice joins the 0:30 one.
- **"Skip replays"** beside the view switch: a goal goes straight to the next kickoff (a replay on screen ends at once when it is switched on). Kept in the career's prefs (`CareerPrefs.skipReplays`, optional, absent = off).

### Changed
- **No way off the event while a series plays in the viewer** (Miguel, 11/12: one could leave in the middle of a game or a series and come back later): the career bar hides its tabs (top and phone bottom bar), the club and main-menu links and the Continue / autoplay buttons, and shows "Live" and one line saying to finish or skip the series. The plan before each series is free again (`liveLock.ts`; DESIGN-DECISIONS #368).
- BALANCE_VERSION **70** (new `MATCH_VIEWER.hudThemes`, `leagueColoursFrom`, `k27UiBlue`, `actionShowMs`; presentation only, no game number moves).
- On a narrow stage the players' tags over the cars show the whole name, not three letters.
- The bundle's own feed of plays is off under the page's HUD (the side panels carry the actions), its time notices sit under the page's scoreboard, and its REPLAY tag is small, in the stage's bottom-left corner.
- **The match viewer's teams defend and play their style** (Miguel, from players' feedback, 11/12: defenders who did not contest the ball, easy touches missed, styles you could not feel). Before a goal the side scored against now contests, clears and goes home as in open play, and the scoring side passes or cuts past its man instead of walking the ball up. A ball going by a car is played, a keeper near his goal saves instead of blocking, wide strikes are taken on his car. The team styles show: a pressing side plays high with two men on the ball, shoots from further and wider and makes about three times the demos; a counter side keeps a man back and clears every ball in its own third at once and long; a passing side's men run to the passer's line. Players with the demolisher style make about 15 demos a team in five minutes (4 to 5 for anyone else); a mechanic tries the sidewall, the flip reset, the air dribble, the psycho and the double tap more often.
- **The match viewer's picture**: a light glow on what is bright, highlights that roll off, a grade per arena, darker corners; the cars' reflections no longer doubled in their team colour.

## [2.2.3] - 2026-12-11 - FIFAe starter ratings follow-up

### Balance
- FIFAe starters rated up to 84 after the initial FIFAe boost gain 2 more OVR. Starters rated 85–89 gain 1. This raises the floor for regional national teams.
- Atow. gains 1 OVR for Belgium in both editions. The 2024 cards for nass, trk511 and Kiileerrz, and the 2025 card for zen, gain 1 OVR for their specific tournament performances.

## [2.2.2] - 2026-12-11 - FIFAe national team card ratings

### Balance
- FIFAe special cards get an overall boost based on their role and base overall. Lower-rated starters can gain up to 10 OVR, and coaches and substitutes can gain up to 8. The strongest starters keep their existing ratings. The boost applies only to FIFAe specials.

## [2.2.1] - 2026-12-10 - Road to Worlds: a quicker, higher game, a win screen and a replay in the match viewer

2.2.1-rc.1 (staging) plus the end card's two buttons and a shorter slow motion in the goal replay (bundle 0.8.1), shipped to production. The number 2.2.1 was also used on 2026-11-30: in PostHog, filter on `release = 2.2.1` and the date.

Viewer bundle 0.8.1: 0.8.0 (`rocket-draft-match-viewer` commits `0bdd18a` and `a2858b9` on `feat/career-embed`) plus the replay's slow motion, on branch `feat/replay-slow-0.8.1` there. The 0.7.5 patch of the built bundle (`scripts/patch-match-viewer.mjs`: the goal replay, the highlights' cuts, the end at the whistle) is in the viewer's sources since 0.7.6, checked number for number: do not run that script on this bundle. The series room calls the viewer as in 2.2.0, plus `rewatch()` from the end card.

### Added
- **Replay on the end-of-game card** (Miguel, 10/12): beside the next game, it plays the whole game again from its kickoff with the viewer's own timeline on the stage; a click or a drag anywhere on it goes to that moment. At the whistle the end card comes back. Shown only when the bundle has `rewatch` (0.8 on); `MatchStageApi.rewatch` / `canRewatch`.
- **A win screen at the whistle**: the picture holds a beat, the winning side and the score come up over it, and the game's numbers follow 4.4 s after the whistle (3.4 s above 2x).
- **"30 seconds remaining"** on the stage and the last 10 s counted down in the middle; an icon beside each action in the feed; a white ring on the floor under the ball at every height.
- **Small cues as Rocket League draws them**: a puff for a jump and another for a flip, a small ring at the ball when a car takes a flip reset.

### Changed
- **A shorter slow motion after the scorer's last touch in the goal replay** (Miguel, 10/12: "muito longo"): it holds 0.2 s of game after the touch instead of 0.4 s (`REPLAY_PACE.slowAfter`), about 0.7 s less on screen; the build-up and the 0.3 s before the touch are unchanged.
- **"Next game" / "Series result" on the end card is the orange primary button** (it was the grey secondary).
- **The players are tuned on 100 pro games.** Reading a ball in the air, taking off for it and flying to it are one model now, and a player reads the play again in flight. Touches with the car in the air 24 to 28 a team per 5 min (pros 40), the ball high in the air (above 900 uu) 25% to 30% of the time (pros 42%), the ball's mean speed 1512 to 1539 uu/s (pros 1705). Results are untouched: every scripted goal is still scored at its time.
- **Cars roll in the air the way the pros do** (2.2 rad/s against 0.8 before; pros 2.4), back level before each touch and each landing, so no touch is lost to it.
- **More 50-50s**: a rival due on the same ball within 1 s and 1300 uu meets it.
- **A shot or a save counts only in front of the goal** (2500 uu deep, 2200 either side; the struck ball has to get there within 4 s): in the feed, the box score and the points. On 8 games that kept 78 of 124 shots and 24 of 61 saves.

## [2.2.0] - 2026-12-09 - Rocket Draft 2.2: the match viewer and the RLCS Club Championship

The staging line 2.3.0-rc.1 to rc.15 ships to production here, announced to players as "Rocket Draft 2.2". Every flag it ran behind (`clubEra`, `matchViewer`, the board front) is on in the release build. The release is numbered 2.2.0 by Miguel's choice (the player-facing "2.2"), although 2.2.1–2.2.15 were already live: in PostHog, filter on `release = 2.2.0` and the date, not on version order.

### Added

- **Match viewer.** Road to Worlds series can be followed as Results, Highlights or Full Match: a 3D arena, goal replays with their own camera and slow motion on the shot, and a final box score. Pick the view during career setup or in Training.
- **RLCS Club Championship.** From 2027 the career follows the new club format: the Kick-Off, regional Cups, Series, Opens and Leagues, with a regional pyramid, scouting and team talks before official series.
- **Specialist and Breakout cards**, the December 2026 special-card drop and a refreshed set of special-card portraits.
- **The 2.2 card in an existing career** (second 2.2.0 deploy, same day): on the career HQ, a career that never chose a match view (every save from before 2.2) gets one card: turn on the match viewer (Highlights, changeable in Training), start a new career (the RLCS Club Championship needs one; an existing save keeps its format), or Not now. Any answer stamps `update.2.2` on the save, so it shows once per career. It is a card in the page, not a dialog, and the career-saves card waits for a later visit while it shows.
- **The 2.2 announcement:** two captures from the match viewer and short release notes, once, for returning players. A new player is stamped as having seen it on the first load.
- **RLCS Club Kick-Off live notice** (Wednesday December 9 to Sunday December 13; the first deploy said the 10th, and the broadcast had already started on the 9th), for players in Latin America only (read from the device's time zone, so no network call): once per Brasília day, from the scheduled noon broadcast start, it links to the Duds Melow (PT) and Rocket Street (ES) Twitch streams with the official artwork. It opens 5 s after load at the earliest, waits behind any open dialog, held overlay or active match, and shares one slot with the 2.2 announcement. Clicks are counted per channel (`kickoff_stream_clicked`).

### Changed

- Duds Melow moves from the FURIA 2025 bench to FURIA 2026. His community card keeps its collection id and is titled "The Voice of SAM". Saved substitute ids still resolve. The roster move changed some fixed draft offers, so the affected Daily and Challenge solutions were re-verified on their original seeds.
- Shorter pre-series plan: the style wheel and squad fit beside the risk options on desktop, readable edge and spread meters, and each risk option shows its real effect on game-to-game spread against Normal.
- Play and Skip advance the career clock day by day and show the day's news. Career setup and the series room are lighter.
- The 50/50 logo and its card on Home open 5050rl.com. The Mexican flag joins the flag catalogue.

### Fixed

- The match viewer replays winning goals in overtime and at 0:00, and stops on the real end of the game (the ground touch at 0:00). Root cause: the replay builder needed a following kickoff, and playback ran to the last recorded frame, 2 s past the end event.
- The Kick-Off notice's "LIVE" tag was hard-coded English. Root cause: the string was written in the component instead of the copy files; it now reads `HOME.kickoffLive.live` (AO VIVO in Portuguese, EN DIRECT in French).
- `npm run build` failed on a fresh checkout at the `test:contract` prebuild step. Root cause: the persist-contract test imports `careerStore`, whose club-era module graph takes 10–17 s to transform on a cold cache, past vitest's 10 s hook default. The hook now has 60 s.

