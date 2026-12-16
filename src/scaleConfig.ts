import { LocationId } from './types';

/**
 * Unified world scale system anchored to each scene's architectural proportions
 * (doors = 115-130% of adult height, desks/tables = 40-48%, counters = 48-58%,
 * middle school player = 89% of adult height, young child = 70% of adult height).
 */
export interface SceneScaleProfile {
  groundY: number;
  adultHeightPx: number;
  playerRatio: number; // ~0.89 of adult
  childRatio: number;  // ~0.70 of adult
  minX: number;
  maxX: number;
}

export const SCENE_SCALES: Record<LocationId, SceneScaleProfile> = {
  study: {
    groundY: 912,
    adultHeightPx: 540,
    playerRatio: 0.89, // 481 px — desk (270px) sits at waist height, door (675px) is 125% adult!
    childRatio: 0.70,
    minX: 165,
    maxX: 1920,
  },
  street: {
    groundY: 942,
    adultHeightPx: 256,
    playerRatio: 0.89, // 228 px — doors (295-315px) are 115-123% adult!
    childRatio: 0.70,  // 179 px — Toby the newspaper boy!
    minX: 110,
    maxX: 1940,
  },
  workshop: {
    groundY: 892,
    adultHeightPx: 388,
    playerRatio: 0.89, // 345 px — back lower cabinets (~185px eq.) are waist height!
    childRatio: 0.70,
    minX: 160,
    maxX: 1890,
  },
  store: {
    groundY: 905,
    adultHeightPx: 472,
    playerRatio: 0.89, // 420 px — counter (~215px) at waist height, door (605px) is 128% adult!
    childRatio: 0.70,
    minX: 165,
    maxX: 1900,
  },
  tailor: {
    groundY: 905,
    adultHeightPx: 478,
    playerRatio: 0.89, // 425 px — cutting table (225px) is 47% adult, door (605px) is 126% adult!
    childRatio: 0.70,
    minX: 165,
    maxX: 1900,
  },
  square: {
    groundY: 918,
    adultHeightPx: 274,
    playerRatio: 0.89, // 244 px — matches London Street exterior scale cleanly!
    childRatio: 0.70,
    minX: 110,
    maxX: 1940,
  },
};

/**
 * Exact measured opaque vertical pixel height of each character/prop sprite
 * (from PIL getbbox()) so scaling always produces exact world heights without
 * distortion from transparent padding.
 */
export const SPRITE_OPAQUE_HEIGHT: Record<string, number> = {
  npc_resident: 320,
  npc_clockmaker: 318,
  npc_shopkeeper: 320,
  npc_newsboy: 360,
  npc_tailor: 458,
  npc_customer: 460,
  npc_scholar: 458,
  npc_bookstall: 448,
  npc_porter: 468,
  prop_time_machine: 479,
  prop_antique_book: 248,
  prop_store_items: 272,
  custom_player: 440, // our procedural illustrated avatar's exact drawn height inside 512px canvas
};

export function scaleForHeight(spriteKey: string, targetHeightPx: number): number {
  const opaqueH = SPRITE_OPAQUE_HEIGHT[spriteKey] ?? 320;
  return targetHeightPx / opaqueH;
}

export function getCharacterTargetHeight(
  loc: LocationId,
  role: 'adult' | 'player' | 'child',
  heightMod = 1.0
): number {
  const prof = SCENE_SCALES[loc];
  if (role === 'player') return prof.adultHeightPx * prof.playerRatio * heightMod;
  if (role === 'child') return prof.adultHeightPx * prof.childRatio * heightMod;
  return prof.adultHeightPx * heightMod;
}
