import EventEmitter from 'eventemitter3';
import {
  AudioSettings,
  DialoguePayload,
  LanguagePuzzleMode,
  LocationId,
  MissionStage,
  PlayerCustomization,
  RepairMode,
  SaveData,
} from '../types';
import { platform } from '../platform';
import {
  DEFAULT_AUDIO_SETTINGS,
  DEFAULT_CUSTOMIZATION,
  PHRASEBOOK_ENTRIES,
} from '../data/storyData';

const SAVE_KEY = 'lost_in_london_1843_v1';

const VALID_STAGES: MissionStage[] = [
  'study_inspect',
  'street_arrive',
  'street_talked_resident',
  'workshop_met_clockmaker',
  'store_task_1',
  'store_task_2',
  'store_task_3',
  'has_brass_gear',
  'ch2_meet_newsboy',
  'ch2_find_scraps',
  'ch2_decode_message',
  'ch2_find_package',
  'ch2_has_screws',
  'ch3_visit_tailor',
  'ch3_investigate_shop',
  'ch3_resolve_dispute',
  'ch3_has_crank',
  'ch4_visit_square',
  'ch4_interview_locals',
  'ch4_voice_challenge',
  'ch4_has_regulator',
  'ch5_final_calibration',
  'ch5_returned_2026',
];

const DEFAULT_SAVE: SaveData = {
  schemaVersion: 3,
  location: 'study',
  playerX: 460,
  stage: 'study_inspect',
  inventoryIds: [],
  installedParts: [],
  discoveredPhrases: [],
  inspectedObjects: [],
  collectedScraps: [],
  interviewedLocals: [],
  tailorCluesFound: [],
  customization: { ...DEFAULT_CUSTOMIZATION },
  hasCustomized: false,
  muted: false,
  audioSettings: { ...DEFAULT_AUDIO_SETTINGS },
};

export class GameStateStore extends EventEmitter {
  public screen: 'title' | 'playing' | 'gameover' = 'title';
  public location: LocationId = 'study';
  public playerX = 460;
  public playerY = 912;
  public stage: MissionStage = 'study_inspect';
  public inventoryIds: string[] = [];
  public installedParts: string[] = [];
  public discoveredPhrases: string[] = [];
  public inspectedObjects: string[] = [];
  public collectedScraps: string[] = [];
  public interviewedLocals: string[] = [];
  public tailorCluesFound: string[] = [];
  public customization: PlayerCustomization = { ...DEFAULT_CUSTOMIZATION };
  public hasCustomized = false;
  public muted = false;
  public audioSettings: AudioSettings = { ...DEFAULT_AUDIO_SETTINGS };
  public hasSavedProgress = false;

  public repairOpen = false;
  public activeRepairMode: RepairMode = 'gear';
  public dialogueOpen = false;
  public modalOpen = false;
  public customizerOpen = false;
  public puzzleOpen = false;
  public activePuzzleMode: LanguagePuzzleMode = 'ch2_message';

  async hydrate(): Promise<void> {
    const raw = await platform.load<Partial<SaveData> | null>(SAVE_KEY, null);
    if (!raw || typeof raw !== 'object') {
      this.hasSavedProgress = false;
      return;
    }
    const validLocs: LocationId[] = ['study', 'street', 'workshop', 'store', 'tailor', 'square'];
    this.location = validLocs.includes(raw.location as LocationId)
      ? (raw.location as LocationId)
      : 'study';
    this.playerX = Number.isFinite(raw.playerX) ? (raw.playerX as number) : 460;

    // Migrate legacy v1 'machine_repaired' stage seamlessly into Chapter 2!
    const rawStage = String(raw.stage || 'study_inspect');
    if (rawStage === 'machine_repaired') {
      this.stage = 'ch2_meet_newsboy';
      this.installedParts = ['brass_gear'];
    } else if (VALID_STAGES.includes(rawStage as MissionStage)) {
      this.stage = rawStage as MissionStage;
      this.installedParts = Array.isArray(raw.installedParts) ? [...raw.installedParts] : [];
    } else {
      this.stage = 'study_inspect';
      this.installedParts = [];
    }

    this.inventoryIds = Array.isArray(raw.inventoryIds) ? [...raw.inventoryIds] : [];
    this.discoveredPhrases = Array.isArray(raw.discoveredPhrases)
      ? raw.discoveredPhrases.filter((id) => PHRASEBOOK_ENTRIES.some((p) => p.id === id))
      : [];
    this.inspectedObjects = Array.isArray(raw.inspectedObjects) ? [...raw.inspectedObjects] : [];
    this.collectedScraps = Array.isArray(raw.collectedScraps) ? [...raw.collectedScraps] : [];
    this.interviewedLocals = Array.isArray(raw.interviewedLocals) ? [...raw.interviewedLocals] : [];
    this.tailorCluesFound = Array.isArray(raw.tailorCluesFound) ? [...raw.tailorCluesFound] : [];

    if (raw.customization && typeof raw.customization === 'object') {
      this.customization = {
        ...DEFAULT_CUSTOMIZATION,
        ...raw.customization,
        preset: raw.customization.preset === 'girl' ? 'girl' : 'boy',
        name:
          typeof raw.customization.name === 'string' && raw.customization.name.trim()
            ? raw.customization.name.trim().slice(0, 18)
            : DEFAULT_CUSTOMIZATION.name,
      };
    }
    this.hasCustomized = Boolean(raw.hasCustomized);
    this.muted = Boolean(raw.muted);
    if (raw.audioSettings && typeof raw.audioSettings === 'object') {
      this.audioSettings = {
        ...DEFAULT_AUDIO_SETTINGS,
        ...raw.audioSettings,
        muted: Boolean(raw.audioSettings.muted ?? raw.muted),
        subtitlesEnabled: raw.audioSettings.subtitlesEnabled !== false,
      };
      this.muted = this.audioSettings.muted;
    } else {
      this.audioSettings = {
        ...DEFAULT_AUDIO_SETTINGS,
        muted: this.muted,
      };
    }

    this.hasSavedProgress =
      this.stage !== 'study_inspect' ||
      this.discoveredPhrases.length > 0 ||
      this.installedParts.length > 0;
    this.emit('stateChange');
  }

  setAudioSettings(next: AudioSettings): void {
    this.audioSettings = { ...next };
    this.muted = next.muted;
    this.persist();
    this.emit('audioSettingsChanged', this.audioSettings);
    this.emit('stateChange');
  }

  toSaveData(): SaveData {
    return {
      schemaVersion: 3,
      location: this.location,
      playerX: Math.round(this.playerX),
      stage: this.stage,
      inventoryIds: [...this.inventoryIds],
      installedParts: [...this.installedParts],
      discoveredPhrases: [...this.discoveredPhrases],
      inspectedObjects: [...this.inspectedObjects],
      collectedScraps: [...this.collectedScraps],
      interviewedLocals: [...this.interviewedLocals],
      tailorCluesFound: [...this.tailorCluesFound],
      customization: { ...this.customization },
      hasCustomized: this.hasCustomized,
      muted: this.muted,
      audioSettings: { ...this.audioSettings },
    };
  }

  persist(): void {
    this.hasSavedProgress =
      this.stage !== 'study_inspect' ||
      this.discoveredPhrases.length > 0 ||
      this.installedParts.length > 0;
    void platform.save(SAVE_KEY, this.toSaveData());
  }

  async resetFresh(keepCustomization = true): Promise<void> {
    const prevCustom = { ...this.customization };
    const prevHasCustom = this.hasCustomized;
    this.location = DEFAULT_SAVE.location;
    this.playerX = DEFAULT_SAVE.playerX;
    this.stage = DEFAULT_SAVE.stage;
    this.inventoryIds = [];
    this.installedParts = [];
    this.discoveredPhrases = [];
    this.inspectedObjects = [];
    this.collectedScraps = [];
    this.interviewedLocals = [];
    this.tailorCluesFound = [];
    this.hasSavedProgress = false;
    this.repairOpen = false;
    this.dialogueOpen = false;
    this.puzzleOpen = false;
    if (keepCustomization) {
      this.customization = prevCustom;
      this.hasCustomized = prevHasCustom;
    } else {
      this.customization = { ...DEFAULT_CUSTOMIZATION };
      this.hasCustomized = false;
    }
    await platform.clear(SAVE_KEY);
    if (keepCustomization && prevHasCustom) {
      this.persist();
    }
    this.emit('stateChange');
  }

  setCustomization(custom: PlayerCustomization): void {
    this.customization = {
      ...custom,
      name: custom.name.trim() ? custom.name.trim().slice(0, 18) : DEFAULT_CUSTOMIZATION.name,
    };
    this.hasCustomized = true;
    this.persist();
    this.emit('customizationChanged', this.customization);
    this.emit('stateChange');
  }

  setPlayerName(rawName: string): void {
    const cleaned = rawName.trim().slice(0, 18) || DEFAULT_CUSTOMIZATION.name;
    if (this.customization.name === cleaned) return;
    this.customization = {
      ...this.customization,
      name: cleaned,
    };
    this.hasCustomized = true;
    this.persist();
    this.emit('stateChange');
  }

  startAdventure(useSaved: boolean): void {
    if (!useSaved) {
      this.location = 'study';
      this.playerX = 460;
      this.stage = 'study_inspect';
      this.inventoryIds = [];
      this.installedParts = [];
      this.discoveredPhrases = [];
      this.inspectedObjects = [];
      this.collectedScraps = [];
      this.interviewedLocals = [];
      this.tailorCluesFound = [];
    }
    this.screen = 'playing';
    this.emit('stateChange');
    this.emit('locationChange', this.location, this.playerX);
  }

  setLocation(loc: LocationId, spawnX: number): void {
    this.location = loc;
    this.playerX = spawnX;
    this.persist();
    this.emit('stateChange');
    this.emit('locationChange', loc, spawnX);
  }

  setStage(stage: MissionStage): void {
    this.stage = stage;
    this.persist();
    this.emit('stateChange');
  }

  addItem(itemId: string): void {
    if (!this.inventoryIds.includes(itemId)) {
      this.inventoryIds.push(itemId);
      this.persist();
      this.emit('stateChange');
    }
  }

  removeItem(itemId: string): void {
    const idx = this.inventoryIds.indexOf(itemId);
    if (idx !== -1) {
      this.inventoryIds.splice(idx, 1);
      this.persist();
      this.emit('stateChange');
    }
  }

  hasItem(itemId: string): boolean {
    return this.inventoryIds.includes(itemId);
  }

  installPart(partId: string): void {
    this.removeItem(partId);
    if (!this.installedParts.includes(partId)) {
      this.installedParts.push(partId);
      this.persist();
      this.emit('stateChange');
    }
  }

  isPartInstalled(partId: string): boolean {
    return this.installedParts.includes(partId);
  }

  collectScrap(scrapId: string): void {
    if (!this.collectedScraps.includes(scrapId)) {
      this.collectedScraps.push(scrapId);
      if (this.collectedScraps.length >= 3 && this.stage === 'ch2_find_scraps') {
        this.stage = 'ch2_decode_message';
      }
      this.persist();
      this.emit('stateChange');
    }
  }

  markTailorClue(clueId: string): void {
    if (!this.tailorCluesFound.includes(clueId)) {
      this.tailorCluesFound.push(clueId);
      if (this.tailorCluesFound.length >= 2 && this.stage === 'ch3_investigate_shop') {
        this.stage = 'ch3_resolve_dispute';
      }
      this.persist();
      this.emit('stateChange');
    }
  }

  markInterviewed(localId: string): void {
    if (!this.interviewedLocals.includes(localId)) {
      this.interviewedLocals.push(localId);
      if (this.interviewedLocals.length >= 3 && this.stage === 'ch4_interview_locals') {
        this.stage = 'ch4_voice_challenge';
      }
      this.persist();
      this.emit('stateChange');
    }
  }

  unlockPhrase(phraseId: string): boolean {
    if (this.discoveredPhrases.includes(phraseId)) return false;
    const entry = PHRASEBOOK_ENTRIES.find((p) => p.id === phraseId);
    if (!entry) return false;
    this.discoveredPhrases.push(phraseId);
    this.persist();
    this.emit('phraseUnlocked', entry);
    this.emit('stateChange');
    return true;
  }

  openDialogue(payload: DialoguePayload): void {
    this.dialogueOpen = true;
    this.emit('openDialogue', payload);
    this.emit('stateChange');
  }

  closeDialogue(): void {
    this.dialogueOpen = false;
    this.emit('closeDialogue');
    this.emit('stateChange');
  }

  openCustomizer(startAfterSave: boolean): void {
    this.customizerOpen = true;
    this.emit('openCustomizer', startAfterSave);
    this.emit('stateChange');
  }

  closeCustomizer(): void {
    this.customizerOpen = false;
    this.emit('closeCustomizer');
    this.emit('stateChange');
  }

  openLanguagePuzzle(mode: LanguagePuzzleMode): void {
    this.activePuzzleMode = mode;
    this.puzzleOpen = true;
    this.emit('openPuzzle', mode);
    this.emit('stateChange');
  }

  closeLanguagePuzzle(): void {
    this.puzzleOpen = false;
    this.emit('closePuzzle');
    this.emit('stateChange');
  }

  openRepairPanel(mode?: RepairMode): void {
    this.activeRepairMode = mode ?? this.inferRepairMode();
    this.repairOpen = true;
    this.emit('openRepair', this.activeRepairMode);
    this.emit('stateChange');
  }

  closeRepairPanel(): void {
    this.repairOpen = false;
    this.emit('closeRepair');
    this.emit('stateChange');
  }

  inferRepairMode(): RepairMode {
    if (this.stage === 'has_brass_gear') return 'gear';
    if (this.stage === 'ch2_has_screws') return 'screws';
    if (this.stage === 'ch3_has_crank') return 'crank';
    if (this.stage === 'ch4_has_regulator') return 'regulator';
    return 'final';
  }

  completeRepair(mode: RepairMode): void {
    this.repairOpen = false;
    this.emit('closeRepair');

    if (mode === 'gear') {
      this.installPart('brass_gear');
      this.stage = 'ch2_meet_newsboy';
      this.persist();
      this.emit('stateChange');
      this.showToast('Chapter 1 Complete! Primary Brass Gear installed — Chapter 2 Unlocked!');
      this.emit('chapterBanner', 2, "The Newspaper Boy's Secret");
    } else if (mode === 'screws') {
      this.installPart('brass_screws');
      this.stage = 'ch3_visit_tailor';
      this.persist();
      this.emit('stateChange');
      this.showToast('Chapter 2 Complete! Brass Screws secured — Tailor Shop now open!');
      this.emit('chapterBanner', 3, "The Tailor's Trouble");
    } else if (mode === 'crank') {
      this.installPart('crank_handle');
      this.stage = 'ch4_visit_square';
      this.persist();
      this.emit('stateChange');
      this.showToast('Chapter 3 Complete! Crank Handle active — Covent Market Square unlocked!');
      this.emit('chapterBanner', 4, 'The Voices of London');
    } else if (mode === 'regulator') {
      this.installPart('power_regulator');
      this.stage = 'ch5_final_calibration';
      this.persist();
      this.emit('stateChange');
      this.showToast('Chapter 4 Complete! Power Regulator balanced — Ready for Final Calibration!');
      this.emit('chapterBanner', 5, 'The Final Repair — Back to 2026');
    } else if (mode === 'final') {
      this.installPart('final_calibration');
      this.stage = 'ch5_returned_2026';
      this.persist();
      this.emit('stateChange');
      this.emit('triggerReturnTo2026');
    }
  }

  showToast(message: string): void {
    this.emit('toast', message);
  }

  getChapterNumber(): number {
    if (
      [
        'study_inspect',
        'street_arrive',
        'street_talked_resident',
        'workshop_met_clockmaker',
        'store_task_1',
        'store_task_2',
        'store_task_3',
        'has_brass_gear',
      ].includes(this.stage)
    ) {
      return 1;
    }
    if (
      [
        'ch2_meet_newsboy',
        'ch2_find_scraps',
        'ch2_decode_message',
        'ch2_find_package',
        'ch2_has_screws',
      ].includes(this.stage)
    ) {
      return 2;
    }
    if (
      ['ch3_visit_tailor', 'ch3_investigate_shop', 'ch3_resolve_dispute', 'ch3_has_crank'].includes(
        this.stage
      )
    ) {
      return 3;
    }
    if (
      [
        'ch4_visit_square',
        'ch4_interview_locals',
        'ch4_voice_challenge',
        'ch4_has_regulator',
      ].includes(this.stage)
    ) {
      return 4;
    }
    return 5;
  }

  getChapterTitle(): string {
    switch (this.getChapterNumber()) {
      case 1:
        return 'Ch. 1: A Stranger in London';
      case 2:
        return "Ch. 2: The Newspaper Boy's Secret";
      case 3:
        return "Ch. 3: The Tailor's Trouble";
      case 4:
        return 'Ch. 4: The Voices of London';
      default:
        return 'Ch. 5: Back to 2026';
    }
  }

  getLocationLabel(): string {
    switch (this.location) {
      case 'study':
        return '2026 Study';
      case 'street':
        return 'London Street, 1843';
      case 'workshop':
        return "Clockmaker's Workshop";
      case 'store':
        return 'Victorian General Store';
      case 'tailor':
        return "Mr. Osei's Tailor Shop";
      case 'square':
        return 'Covent Market Square';
    }
  }

  getObjectiveText(): string {
    switch (this.stage) {
      case 'study_inspect':
        return 'Look right toward your desk and inspect the glowing antique copy of A Christmas Carol.';
      case 'street_arrive':
        return 'Speak with Mr. Barnaby (holding a brass lantern) on snowy London Street.';
      case 'street_talked_resident':
        return this.location === 'workshop'
          ? 'Speak with Mr. Aldridge the clockmaker and inspect the Time Machine.'
          : "Enter the Clockmaker's Workshop (under the hanging clocks sign).";
      case 'workshop_met_clockmaker':
        return this.location === 'store'
          ? 'Speak with Mrs. Whitaker about the Primary Brass Gear.'
          : 'Visit the Victorian General Store on London Street for the Brass Gear.';
      case 'store_task_1':
        return this.location === 'store'
          ? 'Store Task 1/3: Fetch the parcel beside the hearth for Mrs. Whitaker.'
          : 'Return to the Victorian General Store to help Mrs. Whitaker.';
      case 'store_task_2':
        return this.location === 'store'
          ? 'Store Task 2/3: Fetch the ledger from the counting-house desk.'
          : 'Return to the Victorian General Store to help Mrs. Whitaker.';
      case 'store_task_3':
        return this.location === 'store'
          ? 'Store Task 3/3: Bring Mrs. Whitaker something to give warm light to a destitute family.'
          : 'Return to the Victorian General Store to help Mrs. Whitaker.';
      case 'has_brass_gear':
        return this.location === 'workshop'
          ? 'Inspect the Time Machine to install the Primary Brass Gear!'
          : "Return to the Clockmaker's Workshop to install the Brass Gear.";

      // Chapter 2
      case 'ch2_meet_newsboy':
        return this.location === 'street'
          ? 'Speak with Toby the newspaper boy on London Street about his mysterious message.'
          : 'Head out to London Street and speak with Toby the newspaper boy.';
      case 'ch2_find_scraps':
        return this.location === 'street'
          ? `Search London Street for torn message scraps (${this.collectedScraps.length}/3 found).`
          : `Return to London Street to collect torn message scraps (${this.collectedScraps.length}/3).`;
      case 'ch2_decode_message':
        return this.location === 'street'
          ? 'Bring all 3 torn scraps back to Toby to reconstruct the secret message!'
          : 'Return to Toby on London Street to decode the message.';
      case 'ch2_find_package':
        return this.location === 'street'
          ? this.hasItem('hidden_package')
            ? 'Bring the Hidden Brass-Bound Package back to Toby!'
            : 'Check beneath the Bakery Awning on the right side of London Street for the hidden package!'
          : 'Return to London Street to find the hidden package beneath the Bakery Awning.';
      case 'ch2_has_screws':
        return this.location === 'workshop'
          ? 'Inspect the Time Machine to drag and tighten the 4 Brass Screws!'
          : "Return to the Clockmaker's Workshop to install the Set of Brass Screws.";

      // Chapter 3
      case 'ch3_visit_tailor':
        return this.location === 'tailor'
          ? 'Speak with Mr. Samuel Osei and Lady Clara Pemberton to learn what caused their dispute.'
          : "Enter Mr. Osei's Tailor Shop (left wooden door on London Street).";
      case 'ch3_investigate_shop':
        return this.location === 'tailor'
          ? `Inspect the Order Slip and Fabric Ledger in the Tailor Shop (${this.tailorCluesFound.length}/2 clues).`
          : "Return to Mr. Osei's Tailor Shop to inspect the order clues.";
      case 'ch3_resolve_dispute':
        return this.location === 'tailor'
          ? 'Speak with Mr. Osei to arrange a respectful response and resolve the misunderstanding!'
          : "Return to Mr. Osei's Tailor Shop to resolve the disagreement.";
      case 'ch3_has_crank':
        return this.location === 'workshop'
          ? 'Inspect the Time Machine to attach and turn the Brass Crank Handle!'
          : "Return to the Clockmaker's Workshop to install the Brass Crank Handle.";

      // Chapter 4
      case 'ch4_visit_square':
        return this.location === 'square'
          ? 'Speak with Maeve, Artie, and Dr. Evelyn Mensah in Covent Market Square.'
          : 'Pan to the far right of London Street to enter Covent Market Square.';
      case 'ch4_interview_locals':
        return this.location === 'square'
          ? `Speak with Londoners in Covent Market Square (${this.interviewedLocals.length}/3 interviewed).`
          : `Return to Covent Market Square to speak with residents (${this.interviewedLocals.length}/3).`;
      case 'ch4_voice_challenge':
        return this.location === 'square'
          ? 'Speak with Dr. Evelyn Mensah to complete the Voices of London listening challenge!'
          : 'Return to Dr. Mensah in Covent Market Square to complete the language challenge.';
      case 'ch4_has_regulator':
        return this.location === 'workshop'
          ? 'Inspect the Time Machine to install and balance the Power Regulator!'
          : "Return to the Clockmaker's Workshop to install the Power Regulator.";

      // Chapter 5
      case 'ch5_final_calibration':
        return this.location === 'workshop'
          ? 'Inspect the Time Machine for the Final Calibration and open the portal to 2026!'
          : "Return to the Clockmaker's Workshop for the Final Calibration!";
      case 'ch5_returned_2026':
        return 'Welcome back to 2026! Inspect the antique book or review your completed Phrasebook.';
    }
  }

  getScore(): number {
    return this.discoveredPhrases.length * 100 + this.installedParts.length * 250;
  }
}

export const gameState = new GameStateStore();
