/**
 * Road to Worlds, French (v2.2 FRENCH; docs/FRENCH-PLAN.md).
 *
 * Loaded on demand by `careerCopy.ts` only (career code), never statically.
 * Fragments in `src/content/fr/career.*.ts` own whole top-level groups;
 * anything they do not hold reads in English (the Pro career stays English).
 */

import type { CareerExtras } from "./careerCopy";
import { CAREER_EN, type CareerCopy } from "./copy.career.en";
import { frenchValue, withFallback, type DeepPartial } from "./i18n/fallback";
import { FR_CAREER_START } from "./fr/career.start";
import { FR_CAREER_HQ } from "./fr/career.hq";
import { FR_CAREER_SQUAD } from "./fr/career.squad";
import { FR_CAREER_MAIL } from "./fr/career.mail";
import { FR_CAREER_BOARD } from "./fr/career.board";
import { FR_CAREER_MONEY, SPONSOR_FLAVOR_FR } from "./fr/career.money";
import { FR_CAREER_NEWS, BEATS_FR } from "./fr/career.news";
import { FR_CAREER_FEED } from "./fr/career.feed";
import { FR_CAREER_LOCKER } from "./fr/career.locker";
import { FR_CAREER_CLUBERA } from "./fr/career.clubera";
import { FR_CAREER_DECISIONS } from "./fr/career.decisions";
import { FR_CAREER_MISC } from "./fr/career.misc";

/** Every fragment; they never share a top-level key (i18n.fr.test.ts). */
export const FR_CAREER_FRAGMENTS: Readonly<Record<string, DeepPartial<CareerCopy>>> = {
  "career.start": FR_CAREER_START,
  "career.hq": FR_CAREER_HQ,
  "career.squad": FR_CAREER_SQUAD,
  "career.mail": FR_CAREER_MAIL,
  "career.board": FR_CAREER_BOARD,
  "career.money": FR_CAREER_MONEY,
  "career.news": FR_CAREER_NEWS,
  "career.feed": FR_CAREER_FEED,
  "career.locker": FR_CAREER_LOCKER,
  "career.clubera": FR_CAREER_CLUBERA,
  "career.decisions": FR_CAREER_DECISIONS,
  "career.misc": FR_CAREER_MISC,
};

export const CAREER_FR_PARTIAL: DeepPartial<CareerCopy> = Object.assign({}, ...Object.values(FR_CAREER_FRAGMENTS));

/** The complete French career dictionary: French where translated, English elsewhere. */
export const CAREER_FR: CareerCopy = withFallback(CAREER_EN, CAREER_FR_PARTIAL, frenchValue);

/** The data-file text (news beats, sponsor flavour) in French, with French spacing. */
export const CAREER_FR_EXTRAS: CareerExtras = {
  beats: frenchValue(BEATS_FR) as CareerExtras["beats"],
  sponsorFlavor: frenchValue(SPONSOR_FLAVOR_FR) as CareerExtras["sponsorFlavor"],
};
