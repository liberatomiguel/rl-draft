/**
 * Player Career, French: a lazy chunk loaded by `playerCopy.ts`, never statically. Fragments in `src/content/fr/player.*.ts`
 * own whole top-level groups; anything they lack reads in English.
 */

import { PLAYER_EN, type PlayerCopy } from "./copy.player.en";
import { frenchValue, withFallback, type DeepPartial } from "./i18n/fallback";
import { FR_PLAYER_CHAT } from "./fr/player.chat";
import { FR_PLAYER_CORE } from "./fr/player.core";
import { FR_PLAYER_LIFE } from "./fr/player.life";
import { FR_PLAYER_PLAY } from "./fr/player.play";
import { FR_PLAYER_STORY } from "./fr/player.story";
import { FR_PLAYER_WIRE } from "./fr/player.wire";

export const FR_PLAYER_FRAGMENTS: Readonly<Record<string, DeepPartial<PlayerCopy>>> = {
  "player.core": FR_PLAYER_CORE,
  "player.play": FR_PLAYER_PLAY,
  "player.life": FR_PLAYER_LIFE,
  "player.chat": FR_PLAYER_CHAT,
  "player.story": FR_PLAYER_STORY,
  "player.wire": FR_PLAYER_WIRE,
};

export const PLAYER_FR_PARTIAL: DeepPartial<PlayerCopy> = Object.assign({}, ...Object.values(FR_PLAYER_FRAGMENTS));

export const PLAYER_FR: PlayerCopy = withFallback(PLAYER_EN, PLAYER_FR_PARTIAL, frenchValue);
