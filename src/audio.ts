import { AudioSettings } from './types';
import { DEFAULT_AUDIO_SETTINGS } from './data/storyData';

export type SfxKey =
  | 'step_wood'
  | 'step_snow'
  | 'book_chime'
  | 'dialogue_blip'
  | 'discover'
  | 'gear_clunk'
  | 'clock_tick'
  | 'steam_hiss'
  | 'time_portal'
  | 'ui_click'
  | 'door_open'
  | 'shop_bell'
  | 'paper_rustle'
  | 'screw_turn'
  | 'crank_ratchet'
  | 'lever_clunk'
  | 'energy_hum';

export type AmbienceZone = 'none' | 'outdoor' | 'interior';

const SFX_URLS: Record<SfxKey, string> = {
  step_wood: 'assets/audio/sfx_step_wood.wav',
  step_snow: 'assets/audio/sfx_step_snow.wav',
  book_chime: 'assets/audio/sfx_book_chime.wav',
  dialogue_blip: 'assets/audio/sfx_dialogue_blip.wav',
  discover: 'assets/audio/sfx_discover.wav',
  gear_clunk: 'assets/audio/sfx_gear_clunk.wav',
  clock_tick: 'assets/audio/sfx_clock_tick.wav',
  steam_hiss: 'assets/audio/sfx_steam_hiss.wav',
  time_portal: 'assets/audio/sfx_time_portal.wav',
  ui_click: 'assets/audio/sfx_ui_click.wav',
  door_open: 'assets/audio/sfx_door_open.wav',
  shop_bell: 'assets/audio/sfx_shop_bell.wav',
  paper_rustle: 'assets/audio/sfx_paper_rustle.wav',
  screw_turn: 'assets/audio/sfx_screw_turn.wav',
  crank_ratchet: 'assets/audio/sfx_crank_ratchet.wav',
  lever_clunk: 'assets/audio/sfx_lever_clunk.wav',
  energy_hum: 'assets/audio/sfx_energy_hum.wav',
};

const AMBIENCE_URLS: Record<Exclude<AmbienceZone, 'none'>, string> = {
  outdoor: 'assets/audio/amb_london_street.mp3',
  interior: 'assets/audio/amb_victorian_interior.mp3',
};

interface VoiceProfile {
  lang: 'en-GB' | 'en-US';
  gender: 'male' | 'female' | 'youth';
  pitch: number;
  rate: number;
}

const CHARACTER_VOICE_PROFILES: Record<string, VoiceProfile> = {
  'Mr. Aldridge': { lang: 'en-GB', gender: 'male', pitch: 0.90, rate: 0.96 },
  'Mrs. Whitaker': { lang: 'en-GB', gender: 'female', pitch: 1.08, rate: 1.04 },
  Toby: { lang: 'en-GB', gender: 'youth', pitch: 1.24, rate: 1.12 },
  'Mr. Samuel Osei': { lang: 'en-GB', gender: 'male', pitch: 0.86, rate: 0.94 },
  'Lady Clara Pemberton': { lang: 'en-GB', gender: 'female', pitch: 1.14, rate: 0.97 },
  'Mr. Barnaby': { lang: 'en-GB', gender: 'male', pitch: 0.82, rate: 0.90 },
  "Maeve O'Connor": { lang: 'en-GB', gender: 'female', pitch: 1.10, rate: 1.02 },
  'Arthur "Artie" Finch': { lang: 'en-GB', gender: 'male', pitch: 0.96, rate: 1.05 },
  'Dr. Evelyn Mensah': { lang: 'en-GB', gender: 'female', pitch: 1.00, rate: 0.95 },
};

export function stripHtmlForSpeech(html: string): string {
  const withoutTags = html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, 'and')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return withoutTags;
}

class SoundManager {
  private ctx: AudioContext | null = null;
  private closing = false;
  private buffers = new Map<SfxKey, AudioBuffer>();
  private bgmEl: HTMLAudioElement | null = null;
  private ambEl: HTMLAudioElement | null = null;
  private activeAmbZone: AmbienceZone = 'none';
  private voiceEl: HTMLAudioElement | null = null;
  private isSpeaking = false;

  private settings: AudioSettings = { ...DEFAULT_AUDIO_SETTINGS };
  private unlocked = false;
  private loadingStarted = false;
  private lastPlayed = new Map<string, number>();

  private cachedVoices: SpeechSynthesisVoice[] = [];
  private lastDialogue: { speaker: string; text: string; voiceUrl?: string } | null = null;

  constructor() {
    this.initSpeechVoices();
  }

  private initSpeechVoices(): void {
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      const load = () => {
        try {
          this.cachedVoices = window.speechSynthesis.getVoices() || [];
        } catch {
          this.cachedVoices = [];
        }
      };
      load();
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', load);
      } else {
        window.speechSynthesis.onvoiceschanged = load;
      }
    } catch {
      // Speech synthesis not available
    }
  }

  private ensureContext(): AudioContext | null {
    if (this.closing) return null;
    if (this.ctx && this.ctx.state !== 'closed') {
      return this.ctx;
    }
    this.ctx = null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    } catch {
      this.ctx = null;
    }
    return this.ctx;
  }

  unlock(): void {
    this.closing = false;
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    if (this.unlocked) {
      this.applyVolumes();
      if (this.bgmEl && !this.settings.muted && this.bgmEl.paused) {
        void this.bgmEl.play().catch(() => {});
      }
      if (this.ambEl && !this.settings.muted && this.activeAmbZone !== 'none' && this.ambEl.paused) {
        void this.ambEl.play().catch(() => {});
      }
      return;
    }
    this.unlocked = true;

    if (!this.bgmEl) {
      this.bgmEl = new Audio('assets/audio/bgm_victorian.mp3');
      this.bgmEl.loop = true;
      this.applyVolumes();
      if (!this.settings.muted) {
        void this.bgmEl.play().catch(() => {});
      }
    }

    if (this.activeAmbZone !== 'none') {
      this.startAmbienceElement(this.activeAmbZone);
    }

    if (!this.loadingStarted) {
      this.loadingStarted = true;
      void this.preloadSfx();
    }
  }

  private async preloadSfx(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state === 'closed') return;
    const entries = Object.entries(SFX_URLS) as [SfxKey, string][];
    await Promise.all(
      entries.map(async ([key, url]) => {
        try {
          const res = await fetch(url);
          if (!res.ok) return;
          const arr = await res.arrayBuffer();
          if (this.ctx && this.ctx.state !== 'closed') {
            const buf = await this.ctx.decodeAudioData(arr);
            this.buffers.set(key, buf);
          }
        } catch {
          // ignore individual decode failures or closed context
        }
      })
    );
  }

  getSettings(): AudioSettings {
    return { ...this.settings };
  }

  updateSettings(partial: Partial<AudioSettings>): AudioSettings {
    this.settings = {
      ...this.settings,
      ...partial,
      masterVolume: clamp01(partial.masterVolume ?? this.settings.masterVolume),
      musicVolume: clamp01(partial.musicVolume ?? this.settings.musicVolume),
      dialogueVolume: clamp01(partial.dialogueVolume ?? this.settings.dialogueVolume),
      sfxVolume: clamp01(partial.sfxVolume ?? this.settings.sfxVolume),
    };
    this.applyVolumes();
    if (this.settings.muted) {
      this.stopVoice();
    } else if (this.unlocked) {
      if (this.bgmEl && this.bgmEl.paused) void this.bgmEl.play().catch(() => {});
      if (this.ambEl && this.activeAmbZone !== 'none' && this.ambEl.paused) {
        void this.ambEl.play().catch(() => {});
      }
    }
    return this.getSettings();
  }

  setMuted(muted: boolean): void {
    this.updateSettings({ muted });
  }

  isMuted(): boolean {
    return this.settings.muted;
  }

  private effectiveMusicVolume(): number {
    if (this.settings.muted) return 0;
    const base = 0.28 * this.settings.masterVolume * this.settings.musicVolume;
    return this.isSpeaking ? base * 0.34 : base;
  }

  private effectiveAmbienceVolume(): number {
    if (this.settings.muted) return 0;
    const base = 0.22 * this.settings.masterVolume * this.settings.sfxVolume;
    return this.isSpeaking ? base * 0.45 : base;
  }

  private effectiveDialogueVolume(): number {
    if (this.settings.muted) return 0;
    return Math.min(1, this.settings.masterVolume * this.settings.dialogueVolume);
  }

  private effectiveSfxVolume(scale: number): number {
    if (this.settings.muted) return 0;
    return Math.min(1, scale * this.settings.masterVolume * this.settings.sfxVolume);
  }

  private applyVolumes(): void {
    if (this.bgmEl) {
      this.bgmEl.volume = clamp01(this.effectiveMusicVolume());
    }
    if (this.ambEl) {
      this.ambEl.volume = clamp01(this.effectiveAmbienceVolume());
    }
    if (this.voiceEl) {
      this.voiceEl.volume = clamp01(this.effectiveDialogueVolume());
    }
  }

  setAmbience(zone: AmbienceZone): void {
    if (this.activeAmbZone === zone && this.ambEl) return;
    this.activeAmbZone = zone;
    if (!this.unlocked) return;
    if (zone === 'none') {
      this.stopAmbience();
      return;
    }
    this.startAmbienceElement(zone);
  }

  private startAmbienceElement(zone: Exclude<AmbienceZone, 'none'>): void {
    const url = AMBIENCE_URLS[zone];
    if (this.ambEl && this.ambEl.src.endsWith(url)) {
      this.applyVolumes();
      if (!this.settings.muted && this.ambEl.paused) {
        void this.ambEl.play().catch(() => {});
      }
      return;
    }
    this.stopAmbience();
    try {
      const el = new Audio(url);
      el.loop = true;
      el.volume = clamp01(this.effectiveAmbienceVolume());
      this.ambEl = el;
      if (!this.settings.muted) {
        void el.play().catch(() => {});
      }
    } catch {
      this.ambEl = null;
    }
  }

  private stopAmbience(): void {
    if (this.ambEl) {
      try {
        this.ambEl.pause();
        this.ambEl.currentTime = 0;
      } catch {
        // ignore
      }
      this.ambEl = null;
    }
  }

  play(key: SfxKey, volume = 0.65, minIntervalMs = 40): void {
    if (this.settings.muted || !this.unlocked) return;
    const effVol = this.effectiveSfxVolume(volume);
    if (effVol <= 0.005) return;

    const ctx = this.ctx;
    if (!ctx || ctx.state === 'closed') return;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    const now = performance.now();
    const prev = this.lastPlayed.get(key) ?? 0;
    if (now - prev < minIntervalMs) return;
    this.lastPlayed.set(key, now);

    const buf = this.buffers.get(key);
    if (!buf) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const gain = ctx.createGain();
      gain.gain.value = effVol;
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start(0);
    } catch {
      // ignore if context closed mid-call
    }
  }

  /**
   * Plays a pre-recorded voice clip (e.g. Chapter 4 voices) with BGM ducking.
   */
  playVoice(url: string, onEnd?: () => void): void {
    this.unlock();
    this.stopVoice();
    const vol = this.effectiveDialogueVolume();
    if (this.settings.muted || vol <= 0.01) {
      onEnd?.();
      return;
    }
    try {
      const el = new Audio(url);
      el.volume = vol;
      this.isSpeaking = true;
      this.applyVolumes();
      const finish = () => {
        if (this.voiceEl === el) {
          this.voiceEl = null;
          this.isSpeaking = false;
          this.applyVolumes();
        }
        onEnd?.();
      };
      el.onended = finish;
      el.onerror = finish;
      this.voiceEl = el;
      void el.play().catch(finish);
    } catch {
      this.isSpeaking = false;
      this.applyVolumes();
      onEnd?.();
    }
  }

  /**
   * Speaks character dialogue using pre-recorded audio if provided, or Web Speech API
   * with distinct age-appropriate character voice profiles. Gracefully falls back to
   * silent subtitles if Web Speech API is unavailable.
   */
  speakDialogue(
    speaker: string,
    text: string,
    voiceUrl?: string,
    onEnd?: () => void,
    playerPreset: 'boy' | 'girl' = 'boy'
  ): void {
    const cleanText = stripHtmlForSpeech(text);
    this.lastDialogue = { speaker, text: cleanText, voiceUrl };

    if (voiceUrl) {
      this.playVoice(voiceUrl, onEnd);
      return;
    }

    this.unlock();
    this.stopVoice();

    const vol = this.effectiveDialogueVolume();
    if (this.settings.muted || vol <= 0.01 || !cleanText) {
      onEnd?.();
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      onEnd?.();
      return;
    }

    try {
      const profile = this.getVoiceProfileForSpeaker(speaker, playerPreset);
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = profile.lang;
      utter.pitch = profile.pitch;
      utter.rate = profile.rate;
      utter.volume = vol;

      const selectedVoice = this.pickSpeechVoice(profile);
      if (selectedVoice) {
        utter.voice = selectedVoice;
      }

      this.isSpeaking = true;
      this.applyVolumes();

      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        this.isSpeaking = false;
        this.applyVolumes();
        onEnd?.();
      };
      utter.onend = finish;
      utter.onerror = finish;

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    } catch {
      this.isSpeaking = false;
      this.applyVolumes();
      onEnd?.();
    }
  }

  /**
   * Speaks a short comparison clip in modern British (en-GB) or American (en-US) English
   * for Chapter 4 ("The Voices of London").
   */
  speakComparison(text: string, accent: 'en-GB' | 'en-US', onEnd?: () => void): void {
    this.unlock();
    this.stopVoice();
    const vol = this.effectiveDialogueVolume();
    if (this.settings.muted || vol <= 0.01) {
      onEnd?.();
      return;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      onEnd?.();
      return;
    }
    try {
      const profile: VoiceProfile = {
        lang: accent,
        gender: accent === 'en-GB' ? 'female' : 'male',
        pitch: accent === 'en-GB' ? 1.04 : 0.98,
        rate: 0.95,
      };
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = accent;
      utter.pitch = profile.pitch;
      utter.rate = profile.rate;
      utter.volume = vol;
      const v = this.pickSpeechVoice(profile);
      if (v) utter.voice = v;

      this.isSpeaking = true;
      this.applyVolumes();

      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        this.isSpeaking = false;
        this.applyVolumes();
        onEnd?.();
      };
      utter.onend = finish;
      utter.onerror = finish;

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    } catch {
      this.isSpeaking = false;
      this.applyVolumes();
      onEnd?.();
    }
  }

  hasLastDialogue(): boolean {
    return this.lastDialogue !== null;
  }

  replayLastDialogue(onEnd?: () => void, playerPreset: 'boy' | 'girl' = 'boy'): void {
    if (!this.lastDialogue) {
      onEnd?.();
      return;
    }
    this.speakDialogue(
      this.lastDialogue.speaker,
      this.lastDialogue.text,
      this.lastDialogue.voiceUrl,
      onEnd,
      playerPreset
    );
  }

  private getVoiceProfileForSpeaker(speaker: string, playerPreset: 'boy' | 'girl'): VoiceProfile {
    if (CHARACTER_VOICE_PROFILES[speaker]) {
      return CHARACTER_VOICE_PROFILES[speaker];
    }
    // Props / narrator / antique book
    if (
      speaker.includes('Book') ||
      speaker.includes('Edition') ||
      speaker.includes('Chronometer') ||
      speaker.includes('Ledger') ||
      speaker.includes('Parcel') ||
      speaker.includes('Scuttle') ||
      speaker.includes('Candlestick') ||
      speaker.includes('Order Slip')
    ) {
      return { lang: 'en-GB', gender: 'female', pitch: 0.98, rate: 0.96 };
    }
    // Default: player character (modern 2026 middle schooler)
    return {
      lang: 'en-US',
      gender: playerPreset === 'girl' ? 'female' : 'youth',
      pitch: playerPreset === 'girl' ? 1.15 : 1.08,
      rate: 1.02,
    };
  }

  private pickSpeechVoice(profile: VoiceProfile): SpeechSynthesisVoice | null {
    if (this.cachedVoices.length === 0 && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        this.cachedVoices = window.speechSynthesis.getVoices() || [];
      } catch {
        return null;
      }
    }
    if (this.cachedVoices.length === 0) return null;

    const langPrefix = profile.lang.toLowerCase();
    const exactLang = this.cachedVoices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
    const english = this.cachedVoices.filter((v) => v.lang.toLowerCase().startsWith('en'));
    const pool = exactLang.length > 0 ? exactLang : english.length > 0 ? english : this.cachedVoices;

    const femaleHints = /female|woman|kate|serena|martha|samantha|victoria|karen|fiona|moira|libby|sonia|hazel|susan|zira|google uk english female|google us english/i;
    const maleHints = /male|man|daniel|arthur|oliver|george|alex|david|mark|james|ryan|google uk english male/i;

    if (profile.gender === 'female') {
      const match = pool.find((v) => femaleHints.test(v.name));
      if (match) return match;
    } else if (profile.gender === 'male') {
      const match = pool.find((v) => maleHints.test(v.name) && !femaleHints.test(v.name));
      if (match) return match;
    }

    return pool[0] || null;
  }

  stopVoice(): void {
    if (this.voiceEl) {
      try {
        this.voiceEl.pause();
        this.voiceEl.currentTime = 0;
      } catch {
        // ignore
      }
      this.voiceEl = null;
    }
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
    this.isSpeaking = false;
    this.applyVolumes();
  }

  close(): void {
    if (this.closing) return;
    this.closing = true;
    this.stopVoice();
    this.stopAmbience();
    if (this.bgmEl) {
      try {
        this.bgmEl.pause();
      } catch {
        // ignore
      }
    }
    const target = this.ctx;
    this.ctx = null;
    if (target && target.state !== 'closed') {
      try {
        const p = target.close();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      } catch {
        // Guard against InvalidStateError if already closing/closed
      }
    }
  }
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0.8));
}

export const sound = new SoundManager();
