export type LocationId = 'study' | 'street' | 'workshop' | 'store' | 'tailor' | 'square';

export type MissionStage =
  // Chapter 1: A Stranger in London (Brass Gear)
  | 'study_inspect'
  | 'street_arrive'
  | 'street_talked_resident'
  | 'workshop_met_clockmaker'
  | 'store_task_1'
  | 'store_task_2'
  | 'store_task_3'
  | 'has_brass_gear'
  // Chapter 2: The Newspaper Boy's Secret (Brass Screws)
  | 'ch2_meet_newsboy'
  | 'ch2_find_scraps'
  | 'ch2_decode_message'
  | 'ch2_find_package'
  | 'ch2_has_screws'
  // Chapter 3: The Tailor's Trouble (Crank Handle)
  | 'ch3_visit_tailor'
  | 'ch3_investigate_shop'
  | 'ch3_resolve_dispute'
  | 'ch3_has_crank'
  // Chapter 4: The Voices of London (Power Regulator)
  | 'ch4_visit_square'
  | 'ch4_interview_locals'
  | 'ch4_voice_challenge'
  | 'ch4_has_regulator'
  // Chapter 5: The Final Repair — Back to 2026
  | 'ch5_final_calibration'
  | 'ch5_returned_2026';

export type RepairMode = 'gear' | 'screws' | 'crank' | 'regulator' | 'final';

export type LanguagePuzzleMode = 'ch2_message' | 'ch3_tailor' | 'ch4_voices' | 'ch5_cipher';

export type HairStyleId =
  | 'short'
  | 'straight'
  | 'wavy'
  | 'curly'
  | 'coily'
  | 'braided'
  | 'locs';

export type CharacterPresetId = 'boy' | 'girl';
export type FaceStyleId = 'warm' | 'curious' | 'freckles' | 'calm';
export type GlassesStyleId = 'none' | 'round_brass' | 'classic_dark';
export type OutfitStyleId = 'hoodie' | 'cardigan' | 'denim_jacket' | 'sweater_overalls';
export type PresentationId = 'neutral' | 'soft' | 'angular';

export interface PlayerCustomization {
  name: string;
  preset: CharacterPresetId;
  presentation: PresentationId;
  skinTone: string;
  hairStyle: HairStyleId;
  hairColor: string;
  faceStyle: FaceStyleId;
  glasses: GlassesStyleId;
  outfitStyle: OutfitStyleId;
  topColor: string;
  pantsColor: string;
  shoeColor: string;
}

export interface AudioSettings {
  masterVolume: number; // 0..1
  musicVolume: number; // 0..1
  dialogueVolume: number; // 0..1
  sfxVolume: number; // 0..1
  muted: boolean;
  subtitlesEnabled: boolean;
}

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  iconPath: string;
  spriteFrame?: number;
}

export interface PhrasebookEntry {
  id: string;
  term: string;
  modernMeaning: string;
  example: string;
  contextEvidence: string;
  sourceLabel: string;
  chapter: number;
  isDickensQuote: boolean;
}

export interface DialogueChoice {
  label: string;
  onSelect: () => void;
}

export interface DialoguePayload {
  speaker: string;
  role: string;
  portraitUrl?: string;
  voiceUrl?: string;
  speechText?: string;
  textHtml: string;
  clue?: string;
  choices: DialogueChoice[];
}

export interface SaveData {
  schemaVersion: number;
  location: LocationId;
  playerX: number;
  stage: MissionStage;
  inventoryIds: string[];
  installedParts: string[];
  discoveredPhrases: string[];
  inspectedObjects: string[];
  collectedScraps: string[];
  interviewedLocals: string[];
  tailorCluesFound: string[];
  customization: PlayerCustomization;
  hasCustomized: boolean;
  muted: boolean;
  audioSettings?: AudioSettings;
}

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    score: number;
    lives: number;
    chapter: number;
    location: LocationId;
    stage: MissionStage;
    discoveredPhrases: number;
    inventoryCount: number;
    installedParts: number;
    repairOpen: boolean;
    dialogueOpen: boolean;
    customizerOpen: boolean;
    puzzleOpen: boolean;
    playerName: string;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  openRepairForTest?: (mode?: RepairMode) => void;
  jumpToLocation?: (loc: LocationId) => void;
  setStageForTest?: (stage: MissionStage) => void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        get<T = unknown>(key: string, defaultValue?: T): Promise<T | null>;
        set<T>(key: string, value: T): Promise<T>;
        delete(key: string): Promise<void>;
        clear(): Promise<void>;
        keys(): Promise<string[]>;
        onAutoSave?(
          callback: (reason: string) => Record<string, unknown> | unknown | void,
          options?: { intervalMs?: number; key?: string }
        ): () => void;
      };
      gamepad?: {
        setControls(controls: Record<string, unknown> | null): void;
      };
    };
  }
}
