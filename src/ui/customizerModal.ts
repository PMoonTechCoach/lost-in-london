import {
  CHARACTER_PRESETS,
  FACE_STYLES,
  GLASSES_STYLES,
  HAIR_COLORS,
  HAIR_STYLES,
  OUTFIT_STYLES,
  PANTS_COLORS,
  SHOE_COLORS,
  SKIN_TONES,
  TOP_COLORS,
} from '../data/storyData';
import { drawPlayerPreview, ensureAvatarAssetsLoaded } from '../playerAvatar';
import { sound } from '../audio';
import { gameState } from '../state/gameState';
import { CharacterPresetId, PlayerCustomization } from '../types';

export class CustomizerModalController {
  private modalEl: HTMLElement;
  private previewCanvas: HTMLCanvasElement;
  private previewCtx: CanvasRenderingContext2D;
  private nameInput: HTMLInputElement;
  private confirmBtn: HTMLButtonElement;
  private cancelBtn: HTMLButtonElement;
  private optionsRoot: HTMLElement;

  private draft: PlayerCustomization = { ...gameState.customization };
  private startAfterSave = false;
  private active = false;
  private rafId = 0;
  private walkFrame = 0;
  private lastTs = 0;
  private previewWalking = true;

  constructor() {
    this.modalEl = document.getElementById('customizer-modal')!;
    this.previewCanvas = document.getElementById('customizer-preview-canvas') as HTMLCanvasElement;
    this.previewCtx = this.previewCanvas.getContext('2d')!;
    this.nameInput = document.getElementById('customizer-name-input') as HTMLInputElement;
    this.confirmBtn = document.getElementById('btn-customizer-confirm') as HTMLButtonElement;
    this.cancelBtn = document.getElementById('btn-customizer-cancel') as HTMLButtonElement;
    this.optionsRoot = document.getElementById('customizer-options')!;

    this.bindEvents();
  }

  private bindEvents(): void {
    this.nameInput.addEventListener('input', () => {
      this.draft.name = this.nameInput.value.slice(0, 18);
    });

    document.getElementById('btn-customizer-random')?.addEventListener('click', () => {
      sound.play('ui_click');
      const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
      const preset = pick(CHARACTER_PRESETS);
      this.draft = {
        ...this.draft,
        preset: preset.id,
        skinTone: pick(SKIN_TONES).hex,
        hairStyle: pick(HAIR_STYLES).id,
        hairColor: pick(HAIR_COLORS).hex,
        faceStyle: pick(FACE_STYLES).id,
        glasses: pick(GLASSES_STYLES).id,
        outfitStyle: pick(OUTFIT_STYLES).id,
        topColor: pick(TOP_COLORS).hex,
        pantsColor: pick(PANTS_COLORS).hex,
        shoeColor: pick(SHOE_COLORS).hex,
      };
      this.renderOptions();
    });

    document.getElementById('btn-customizer-toggle-walk')?.addEventListener('click', (e) => {
      sound.play('ui_click');
      this.previewWalking = !this.previewWalking;
      (e.currentTarget as HTMLButtonElement).textContent = this.previewWalking
        ? 'Pose: Walking'
        : 'Pose: Standing';
    });

    this.confirmBtn.addEventListener('click', () => {
      sound.unlock();
      sound.play('book_chime', 0.75);
      const fallbackName = this.draft.preset === 'girl' ? 'Maya' : 'Alex';
      gameState.setCustomization({
        ...this.draft,
        name: this.nameInput.value.trim() || fallbackName,
      });
      const shouldStart = this.startAfterSave;
      this.close();
      if (shouldStart) {
        gameState.startAdventure(false);
      } else {
        gameState.showToast(`Character appearance updated for ${gameState.customization.name}!`);
      }
    });

    this.cancelBtn.addEventListener('click', () => {
      sound.play('ui_click');
      this.close();
    });
  }

  open(startAfterSave: boolean): void {
    this.startAfterSave = startAfterSave;
    this.draft = { ...gameState.customization };
    this.nameInput.value = this.draft.name;
    this.confirmBtn.textContent = startAfterSave
      ? 'Begin My 1843 Adventure'
      : 'Save Appearance';
    this.cancelBtn.textContent = startAfterSave ? 'Back' : 'Cancel';
    this.renderOptions();
    this.active = true;
    this.modalEl.classList.remove('hidden');
    this.walkFrame = 0;
    this.lastTs = performance.now();
    void ensureAvatarAssetsLoaded();
    this.loop(this.lastTs);
  }

  close(): void {
    this.active = false;
    this.modalEl.classList.add('hidden');
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (gameState.customizerOpen) {
      gameState.closeCustomizer();
    }
  }

  private selectPreset(id: CharacterPresetId): void {
    const prevPreset = this.draft.preset;
    const targetMeta = CHARACTER_PRESETS.find((p) => p.id === id);
    const prevMeta = CHARACTER_PRESETS.find((p) => p.id === prevPreset);
    this.draft.preset = id;
    if (targetMeta) {
      // Gently switch default hair & default name only if still at the previous preset's default
      if (prevMeta && this.draft.hairStyle === prevMeta.defaultHair) {
        this.draft.hairStyle = targetMeta.defaultHair;
      }
      if (
        !this.draft.name.trim() ||
        (prevMeta && this.draft.name.trim() === prevMeta.defaultName)
      ) {
        this.draft.name = targetMeta.defaultName;
        this.nameInput.value = targetMeta.defaultName;
      }
    }
  }

  private renderOptions(): void {
    this.optionsRoot.innerHTML = '';

    // 1. Starting Character Selection (Boy / Girl illustrated presets)
    const presetSection = document.createElement('div');
    presetSection.className = 'preset-section';
    presetSection.innerHTML = '<div class="cust-label">Starting Character</div>';
    const presetCards = document.createElement('div');
    presetCards.className = 'preset-cards';

    for (const preset of CHARACTER_PRESETS) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `preset-card ${this.draft.preset === preset.id ? 'selected' : ''}`;
      card.dataset.preset = preset.id;
      const thumbSrc =
        preset.id === 'girl'
          ? 'assets/sprites/player_girl.png'
          : 'assets/sprites/player_student.png';
      const thumbStyle =
        preset.id === 'boy'
          ? 'style="transform:scale(1.46); transform-origin:center bottom;"'
          : '';
      card.innerHTML = `
        <div class="preset-thumb"><img src="${thumbSrc}" alt="${preset.label}" ${thumbStyle} /></div>
        <div class="preset-meta">
          <span class="preset-title">${preset.label}</span>
          <span class="preset-sub">${preset.subtitle}</span>
        </div>
      `;
      card.addEventListener('click', () => {
        sound.play('ui_click', 0.5);
        this.selectPreset(preset.id);
        this.renderOptions();
      });
      presetCards.appendChild(card);
    }
    presetSection.appendChild(presetCards);
    this.optionsRoot.appendChild(presetSection);

    const addSwatchRow = (
      title: string,
      items: { label: string; hex: string }[],
      current: string,
      onPick: (hex: string) => void
    ) => {
      const group = document.createElement('div');
      group.className = 'cust-group';
      group.innerHTML = `<div class="cust-label">${title}</div>`;
      const row = document.createElement('div');
      row.className = 'cust-swatches';
      for (const item of items) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cust-swatch ${current.toLowerCase() === item.hex.toLowerCase() ? 'selected' : ''}`;
        btn.style.background = item.hex;
        btn.title = item.label;
        btn.setAttribute('aria-label', item.label);
        btn.addEventListener('click', () => {
          sound.play('ui_click', 0.45);
          onPick(item.hex);
          this.renderOptions();
        });
        row.appendChild(btn);
      }
      group.appendChild(row);
      this.optionsRoot.appendChild(group);
    };

    const addChipRow = <T extends string>(
      title: string,
      items: { id: T; label: string }[],
      current: T,
      onPick: (id: T) => void
    ) => {
      const group = document.createElement('div');
      group.className = 'cust-group';
      group.innerHTML = `<div class="cust-label">${title}</div>`;
      const row = document.createElement('div');
      row.className = 'cust-chips';
      for (const item of items) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cust-chip ${current === item.id ? 'selected' : ''}`;
        btn.textContent = item.label;
        btn.addEventListener('click', () => {
          sound.play('ui_click', 0.45);
          onPick(item.id);
          this.renderOptions();
        });
        row.appendChild(btn);
      }
      group.appendChild(row);
      this.optionsRoot.appendChild(group);
    };

    addSwatchRow('Skin Tone', SKIN_TONES, this.draft.skinTone, (h) => (this.draft.skinTone = h));
    addChipRow('Hairstyle (All Available)', HAIR_STYLES, this.draft.hairStyle, (id) => (this.draft.hairStyle = id));
    addSwatchRow('Hair Color', HAIR_COLORS, this.draft.hairColor, (h) => (this.draft.hairColor = h));
    addChipRow('Clothing Style', OUTFIT_STYLES, this.draft.outfitStyle, (id) => (this.draft.outfitStyle = id));
    addSwatchRow('Top / Jacket Color', TOP_COLORS, this.draft.topColor, (h) => (this.draft.topColor = h));
    addSwatchRow('Pants / Jeans', PANTS_COLORS, this.draft.pantsColor, (h) => (this.draft.pantsColor = h));
    addSwatchRow('Footwear', SHOE_COLORS, this.draft.shoeColor, (h) => (this.draft.shoeColor = h));
    addChipRow('Glasses', GLASSES_STYLES, this.draft.glasses, (id) => (this.draft.glasses = id));
    addChipRow('Details', FACE_STYLES, this.draft.faceStyle, (id) => (this.draft.faceStyle = id));
  }

  private loop = (ts: number): void => {
    if (!this.active) return;
    const dt = Math.min(0.1, (ts - this.lastTs) / 1000);
    this.lastTs = ts;
    if (this.previewWalking) {
      this.walkFrame = (this.walkFrame + dt * 11) % 14;
    }

    const ctx = this.previewCtx;
    const w = this.previewCanvas.width;
    const h = this.previewCanvas.height;

    ctx.clearRect(0, 0, w, h);

    // Warm Victorian gaslight backdrop vignette
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.5, w * 0.72);
    grad.addColorStop(0, '#5a3b22');
    grad.addColorStop(0.65, '#2e1d12');
    grad.addColorStop(1, '#1a1009');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Floor band
    ctx.fillStyle = 'rgba(20, 12, 7, 0.55)';
    ctx.fillRect(0, h - 38, w, 38);
    ctx.strokeStyle = 'rgba(201, 146, 59, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, h - 38);
    ctx.lineTo(w, h - 38);
    ctx.stroke();

    // Render the exact illustrated player sprite (recolored + layered)
    drawPlayerPreview(ctx, w, h, this.draft, this.walkFrame, this.previewWalking);

    this.rafId = requestAnimationFrame(this.loop);
  };
}
