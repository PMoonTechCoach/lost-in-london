import Phaser from 'phaser';
import { CharacterPresetId, PlayerCustomization } from './types';

export const CUSTOM_PLAYER_SHEET_KEY = 'custom_player_sheet';

const FRAME_W = 256;
const FRAME_H = 512;
const SHEET_COLS = 8;
const SHEET_ROWS = 2;
const SHEET_W = FRAME_W * SHEET_COLS; // 2048 (power-of-two for WebGL mipmaps)
const SHEET_H = FRAME_H * SHEET_ROWS; // 1024 (power-of-two for WebGL mipmaps)
const TARGET_CHAR_H = 440;
const FEET_Y = 504;

// Clean 14-frame full stride cycle (plus idle frame 0 and frame 15)
const WALK_SOURCE_FRAMES = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

interface PresetSheetMeta {
  url: string;
  textureKey: string;
  srcCell: number;
  srcCols: number;
  srcFootY: number;
  srcOpaqueH: number;
  srcCenterX: number;
  // Normalized head/eye/torso anchor positions inside the 256x512 output cell (y=64..504)
  headX: number;
  headY: number;
  eyeX: number;
  eyeY: number;
  torsoX: number;
  torsoY: number;
  defaultHair: PlayerCustomization['hairStyle'];
}

const PRESET_META: Record<CharacterPresetId, PresetSheetMeta> = {
  boy: {
    url: 'assets/sprites/player_walk_8x4.png',
    textureKey: 'player_walk_8x4',
    srcCell: 512,
    srcCols: 8,
    srcFootY: 508,
    srcOpaqueH: 311,
    srcCenterX: 250,
    headX: 134,
    headY: 132,
    eyeX: 162,
    eyeY: 126,
    torsoX: 132,
    torsoY: 225,
    defaultHair: 'short',
  },
  girl: {
    url: 'assets/sprites/player_girl_walk_8x4.png',
    textureKey: 'player_girl_walk_8x4',
    srcCell: 512,
    srcCols: 8,
    srcFootY: 508,
    srcOpaqueH: 484,
    srcCenterX: 244,
    headX: 130,
    headY: 128,
    eyeX: 160,
    eyeY: 124,
    torsoX: 128,
    torsoY: 226,
    defaultHair: 'wavy',
  },
};

const loadedImages: Partial<Record<CharacterPresetId, HTMLImageElement>> = {};
const loadPromises: Partial<Record<CharacterPresetId, Promise<HTMLImageElement | null>>> = {};

let cachedKey = '';
let cachedSheetCanvas: HTMLCanvasElement | null = null;
let cachedPortraitUrl = '';

function loadHtmlImage(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

export function ensureAvatarAssetsLoaded(scene?: Phaser.Scene | null): Promise<void> {
  const presets: CharacterPresetId[] = ['boy', 'girl'];
  const tasks = presets.map((preset) => {
    const meta = PRESET_META[preset];
    if (loadedImages[preset] && loadedImages[preset]!.complete && loadedImages[preset]!.naturalWidth > 0) {
      return Promise.resolve(loadedImages[preset]!);
    }
    if (scene && scene.textures.exists(meta.textureKey)) {
      const src = scene.textures.get(meta.textureKey).getSourceImage() as HTMLImageElement | undefined;
      if (src && src.naturalWidth > 0) {
        loadedImages[preset] = src;
        return Promise.resolve(src);
      }
    }
    if (!loadPromises[preset]) {
      loadPromises[preset] = loadHtmlImage(meta.url).then((img) => {
        if (img) loadedImages[preset] = img;
        return img;
      });
    }
    return loadPromises[preset]!;
  });
  return Promise.all(tasks).then(() => {});
}

function getSourceImage(preset: CharacterPresetId, scene?: Phaser.Scene | null): HTMLImageElement | null {
  const meta = PRESET_META[preset];
  if (loadedImages[preset] && loadedImages[preset]!.naturalWidth > 0) {
    return loadedImages[preset]!;
  }
  if (scene && scene.textures.exists(meta.textureKey)) {
    const src = scene.textures.get(meta.textureKey).getSourceImage() as HTMLImageElement | undefined;
    if (src && src.naturalWidth > 0) {
      loadedImages[preset] = src;
      return src;
    }
  }
  // Trigger background load for next render
  void ensureAvatarAssetsLoaded(scene);
  return null;
}

// ---- Color conversion helpers ----

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) * 0.5;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return [h * 60, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = ((h % 360) + 360) % 360 / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (hp < 1) [r1, g1, b1] = [c, x, 0];
  else if (hp < 2) [r1, g1, b1] = [x, c, 0];
  else if (hp < 3) [r1, g1, b1] = [0, c, x];
  else if (hp < 4) [r1, g1, b1] = [0, x, c];
  else if (hp < 5) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];
  const m = l - c * 0.5;
  return [
    Math.round(Math.max(0, Math.min(255, (r1 + m) * 255))),
    Math.round(Math.max(0, Math.min(255, (g1 + m) * 255))),
    Math.round(Math.max(0, Math.min(255, (b1 + m) * 255))),
  ];
}

function shadeHex(hex: string, pct: number): string {
  const [r, g, b] = hexToRgb(hex);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return `rgb(${clamp(r * (1 + pct))}, ${clamp(g * (1 + pct))}, ${clamp(b * (1 + pct))})`;
}

/**
 * Remaps a pixel's HSL toward a target color while preserving the original
 * hand-painted luminance contrast (watercolor shading, fabric folds, highlights).
 */
function remapPixel(
  origL: number,
  origS: number,
  refL: number,
  targetH: number,
  targetS: number,
  targetL: number,
  satBlend = 0.82
): [number, number, number] {
  const relL = origL / Math.max(0.12, refL);
  const newL = Math.max(0.08, Math.min(0.94, targetL * (0.28 + 0.72 * relL)));
  const newS = Math.max(0.02, Math.min(0.92, targetS * satBlend + origS * (1 - satBlend)));
  return hslToRgb(targetH, newS, newL);
}

/**
 * Performs region-aware painterly recoloring on a single 256x512 illustrated frame,
 * keeping dark-brown ink outlines, eye whites, white shoe soles, and the tan leather backpack intact.
 */
function recolorIllustratedFrame(
  ctx: CanvasRenderingContext2D,
  custom: PlayerCustomization
): void {
  const imgData = ctx.getImageData(0, 0, FRAME_W, FRAME_H);
  const data = imgData.data;

  const [skinH, skinS, skinL] = rgbToHsl(...hexToRgb(custom.skinTone));
  const [hairH, hairS, hairL] = rgbToHsl(...hexToRgb(custom.hairColor));
  const [topH, topS, topL] = rgbToHsl(...hexToRgb(custom.topColor));
  const [pantsH, pantsS, pantsL] = rgbToHsl(...hexToRgb(custom.pantsColor));
  const [shoeH, shoeS, shoeL] = rgbToHsl(...hexToRgb(custom.shoeColor));

  const charTopY = FEET_Y - TARGET_CHAR_H; // 64

  for (let y = 0; y < FRAME_H; y++) {
    const ny = (y - charTopY) / TARGET_CHAR_H; // 0 = head top, 1 = feet
    if (ny < -0.05 || ny > 1.04) continue;

    for (let x = 0; x < FRAME_W; x++) {
      const idx = (y * FRAME_W + x) * 4;
      const a = data[idx + 3];
      if (a < 28) continue;

      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const [h, s, l] = rgbToHsl(r, g, b);

      // Preserve dark-brown storybook ink outlines
      if (l < 0.17) continue;

      let out: [number, number, number] | null = null;

      // 1. TOP / HOODIE (teal-green hue 92..192 in torso/upper-arm zone)
      if (ny >= 0.21 && ny <= 0.67 && h >= 92 && h <= 194 && s >= 0.12) {
        out = remapPixel(l, s, 0.44, topH, topS, topL, 0.88);
      }
      // 2. PANTS / JEANS (blue denim hue 190..255 in leg zone)
      else if (ny >= 0.56 && ny <= 0.95 && h >= 188 && h <= 255 && s >= 0.11) {
        out = remapPixel(l, s, 0.42, pantsH, pantsS, pantsL, 0.85);
      }
      // 3. SHOES (warm brown leather at bottom 90..101%, keeping white soles & laces untouched)
      else if (ny >= 0.90 && ny <= 1.02 && h <= 50 && s >= 0.16 && l >= 0.19 && l <= 0.64) {
        out = remapPixel(l, s, 0.38, shoeH, shoeS, shoeL, 0.86);
      }
      // 4. HEAD REGION: SKIN vs HAIR (ny 0..0.33)
      else if (ny >= -0.02 && ny <= 0.34) {
        // Keep eye whites (bright low-saturation)
        if (l > 0.82 && s < 0.22) continue;

        // Skin: warm peach (lightness >= 0.55, hue 6..44, right/center face & neck)
        if (ny >= 0.08 && h >= 5 && h <= 46 && s >= 0.22 && l >= 0.55 && x >= 106) {
          out = remapPixel(l, s, 0.74, skinH, skinS, skinL, 0.88);
        }
        // Hair: warm medium-dark brown (lightness 0.18..0.55, hue 5..48)
        else if (ny <= 0.33 && h >= 4 && h <= 50 && s >= 0.14 && l >= 0.18 && l < 0.56) {
          out = remapPixel(l, s, 0.34, hairH, hairS, hairL, 0.90);
        }
      }
      // 5. HANDS (ny 0.48..0.68, right side away from tan leather backpack on left)
      else if (ny >= 0.48 && ny <= 0.68 && x >= 112 && h >= 6 && h <= 44 && s >= 0.24 && l >= 0.54) {
        out = remapPixel(l, s, 0.72, skinH, skinS, skinL, 0.88);
      }

      if (out) {
        data[idx] = out[0];
        data[idx + 1] = out[1];
        data[idx + 2] = out[2];
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

/**
 * Draws painterly hair extension behind the head for hairstyles that extend past the base silhouette.
 */
function drawHairExtensionBack(
  ctx: CanvasRenderingContext2D,
  custom: PlayerCustomization,
  meta: PresetSheetMeta,
  bobY: number
): void {
  if (custom.hairStyle === meta.defaultHair) return;
  if (custom.hairStyle === 'short') return;

  const ink = '#3c2415';
  const hair = custom.hairColor;
  const hairShadow = shadeHex(hair, -0.25);
  const hairHighlight = shadeHex(hair, 0.22);

  ctx.save();
  ctx.translate(meta.headX, meta.headY + bobY);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const grad = ctx.createLinearGradient(-56, -24, 0, 92);
  grad.addColorStop(0, hairHighlight);
  grad.addColorStop(0.55, hair);
  grad.addColorStop(1, hairShadow);
  ctx.fillStyle = grad;

  if (custom.hairStyle === 'straight') {
    ctx.beginPath();
    ctx.moveTo(-22, -26);
    ctx.quadraticCurveTo(-52, 8, -48, 86);
    ctx.quadraticCurveTo(-30, 96, -14, 82);
    ctx.lineTo(-10, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (custom.hairStyle === 'wavy') {
    ctx.beginPath();
    ctx.moveTo(-20, -24);
    ctx.bezierCurveTo(-54, 4, -44, 44, -52, 74);
    ctx.quadraticCurveTo(-32, 88, -12, 68);
    ctx.lineTo(-10, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (custom.hairStyle === 'curly') {
    for (const [bx, by, r] of [
      [-38, -16, 19],
      [-46, 6, 20],
      [-44, 30, 19],
      [-36, 52, 17],
    ]) {
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (custom.hairStyle === 'coily') {
    for (const [bx, by, r] of [
      [-32, -48, 26],
      [-50, -28, 24],
      [-48, -2, 22],
      [-10, -54, 24],
    ]) {
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (custom.hairStyle === 'braided') {
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? hair : hairShadow;
      ctx.beginPath();
      ctx.ellipse(-32 - i * 3, 12 + i * 15, 13, 11, -0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#c9923b';
    ctx.fillRect(-54, 96, 15, 6);
    ctx.strokeRect(-54, 96, 15, 6);
  } else if (custom.hairStyle === 'locs') {
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 === 0 ? hair : hairShadow;
      ctx.beginPath();
      ctx.roundRect(-54 + i * 8, -12, 11, 96 - i * 5, 5);
      ctx.fill();
      ctx.stroke();
    }
  }

  ctx.restore();
}

/**
 * Draws painterly foreground accents (hair crown texture, outfit accents, freckles, glasses)
 * on top of the recolored illustrated character.
 */
function drawForegroundAccents(
  ctx: CanvasRenderingContext2D,
  custom: PlayerCustomization,
  meta: PresetSheetMeta,
  bobY: number
): void {
  const ink = '#3c2415';
  const hair = custom.hairColor;
  const hairHighlight = shadeHex(hair, 0.25);
  const hairShadow = shadeHex(hair, -0.25);

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // ---- OUTFIT STYLE ACCENTS (on torso) ----
  ctx.save();
  ctx.translate(meta.torsoX, meta.torsoY + bobY);
  if (custom.outfitStyle === 'cardigan') {
    // Cream inner shirt placket + brass cardigan buttons
    ctx.fillStyle = '#f5ecd8';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(12, -16);
    ctx.lineTo(26, -16);
    ctx.lineTo(28, 76);
    ctx.lineTo(14, 76);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e5bd67';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(11, 8 + i * 24, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (custom.outfitStyle === 'denim_jacket') {
    // Structured jacket collar lapel & brass snap buttons
    ctx.fillStyle = shadeHex(custom.topColor, 0.16);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(2, -18);
    ctx.lineTo(24, -4);
    ctx.lineTo(14, 14);
    ctx.lineTo(-4, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e5bd67';
    ctx.beginPath();
    ctx.arc(18, 22, 3.2, 0, Math.PI * 2);
    ctx.arc(18, 46, 3.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (custom.outfitStyle === 'sweater_overalls') {
    // Overalls strap & bib in matching pantsColor with brass button
    ctx.fillStyle = custom.pantsColor;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-8, 28, 36, 54, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(-2, -16, 12, 48);
    ctx.strokeRect(-2, -16, 12, 48);
    ctx.fillStyle = '#e5bd67';
    ctx.beginPath();
    ctx.arc(4, 34, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // ---- HAIR CROWN / TEXTURE OVERLAY FOR NON-DEFAULT HAIRSTYLES ----
  if (custom.hairStyle !== meta.defaultHair) {
    ctx.save();
    ctx.translate(meta.headX, meta.headY + bobY);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    if (custom.hairStyle === 'curly' || custom.hairStyle === 'coily') {
      const puffs =
        custom.hairStyle === 'coily'
          ? [
              [-20, -44, 17],
              [0, -48, 18],
              [18, -42, 16],
              [30, -28, 12],
            ]
          : [
              [-24, -36, 16],
              [-4, -44, 17],
              [16, -40, 16],
              [28, -26, 13],
            ];
      for (const [bx, by, r] of puffs) {
        const g = ctx.createRadialGradient(bx + 4, by - 4, 2, bx, by, r);
        g.addColorStop(0, hairHighlight);
        g.addColorStop(0.65, hair);
        g.addColorStop(1, hairShadow);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else if (custom.hairStyle === 'braided') {
      // Neat crown braid ridges
      ctx.strokeStyle = hairHighlight;
      ctx.lineWidth = 2.4;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-26 + i * 11, -28 - i * 4);
        ctx.quadraticCurveTo(-2 + i * 9, -40, 22, -28 + i * 3);
        ctx.stroke();
      }
    } else if (custom.hairStyle === 'locs') {
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 === 0 ? hair : hairShadow;
        ctx.beginPath();
        ctx.roundRect(-24 + i * 13, -48 + i * 3, 12, 32, 5);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ---- OPTIONAL FRECKLES ----
  if (custom.faceStyle === 'freckles') {
    ctx.fillStyle = 'rgba(130, 68, 36, 0.45)';
    for (const [dx, dy] of [
      [-4, 15],
      [2, 18],
      [7, 14],
      [-1, 21],
    ]) {
      ctx.beginPath();
      ctx.arc(meta.eyeX + dx, meta.eyeY + dy, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ---- OPTIONAL GLASSES ----
  if (custom.glasses !== 'none') {
    const ex = meta.eyeX;
    const ey = meta.eyeY + bobY;
    const frameColor = custom.glasses === 'round_brass' ? '#c9923b' : '#2c221f';
    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 2.6;
    ctx.fillStyle = 'rgba(255, 248, 225, 0.22)';
    ctx.beginPath();
    if (custom.glasses === 'round_brass') {
      ctx.arc(ex, ey, 11.5, 0, Math.PI * 2);
    } else {
      ctx.roundRect(ex - 11, ey - 9, 23, 17, 4);
    }
    ctx.fill();
    ctx.stroke();

    // Specular lens glint
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(ex - 5, ey - 5);
    ctx.lineTo(ex - 1, ey - 1);
    ctx.stroke();

    // Temple arm back to ear
    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ex - 11, ey - 1);
    ctx.lineTo(ex - 36, ey + 4);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Renders one normalized 256x512 illustrated frame from the base raster spritesheet,
 * recolored to match `custom` with layered hair/outfit/glasses accents.
 */
function renderIllustratedFrame(
  srcImg: HTMLImageElement,
  srcFrameIndex: number,
  custom: PlayerCustomization,
  meta: PresetSheetMeta,
  bobY: number
): HTMLCanvasElement {
  const frameCanvas = document.createElement('canvas');
  frameCanvas.width = FRAME_W;
  frameCanvas.height = FRAME_H;
  const fctx = frameCanvas.getContext('2d')!;

  const srcCol = srcFrameIndex % meta.srcCols;
  const srcRow = Math.floor(srcFrameIndex / meta.srcCols);
  const sx = srcCol * meta.srcCell;
  const sy = srcRow * meta.srcCell;

  const scale = TARGET_CHAR_H / meta.srcOpaqueH;
  const drawW = meta.srcCell * scale;
  const drawH = meta.srcCell * scale;
  const dx = FRAME_W * 0.5 - meta.srcCenterX * scale;
  const dy = FEET_Y - meta.srcFootY * scale;

  fctx.imageSmoothingEnabled = true;
  fctx.imageSmoothingQuality = 'high';
  fctx.drawImage(srcImg, sx, sy, meta.srcCell, meta.srcCell, dx, dy, drawW, drawH);

  // Pixel-level painterly recoloring (preserves all shading, fabric folds & dark-brown ink outlines!)
  recolorIllustratedFrame(fctx, custom);

  // Back hair extension behind character
  fctx.save();
  fctx.globalCompositeOperation = 'destination-over';
  drawHairExtensionBack(fctx, custom, meta, bobY);
  fctx.restore();

  // Foreground accents (outfit style details, crown hair texture, freckles, glasses)
  drawForegroundAccents(fctx, custom, meta, bobY);

  return frameCanvas;
}

/**
 * Builds (or returns cached) 2048x1024 illustrated player spritesheet (8x2 grid of 256x512 frames).
 * Frame 0 = Idle, Frames 1..14 = Smooth Walk Cycle, Frame 15 = Idle/Interact.
 */
function buildSheetCanvas(
  custom: PlayerCustomization,
  scene?: Phaser.Scene | null
): HTMLCanvasElement | null {
  const preset: CharacterPresetId = custom.preset === 'girl' ? 'girl' : 'boy';
  const key = JSON.stringify({ ...custom, preset });
  if (cachedSheetCanvas && cachedKey === key) {
    return cachedSheetCanvas;
  }

  const srcImg = getSourceImage(preset, scene);
  if (!srcImg) return null;

  const meta = PRESET_META[preset];
  const sheet = document.createElement('canvas');
  sheet.width = SHEET_W;
  sheet.height = SHEET_H;
  const sctx = sheet.getContext('2d')!;

  // 16 frames: [0 (idle), ...14 walk frames, 0 (idle)]
  const frameIndices = [0, ...WALK_SOURCE_FRAMES, 0];

  for (let i = 0; i < frameIndices.length; i++) {
    const col = i % SHEET_COLS;
    const row = Math.floor(i / SHEET_COLS);
    const bobY = i >= 1 && i <= 14 ? Math.sin(((i - 1) / 14) * Math.PI * 4) * 3.5 : 0;
    const frameCanvas = renderIllustratedFrame(srcImg, frameIndices[i], custom, meta, bobY);
    sctx.drawImage(frameCanvas, col * FRAME_W, row * FRAME_H);
  }

  cachedKey = key;
  cachedSheetCanvas = sheet;

  // Generate crisp dialogue portrait data URL (head + shoulders crop from Frame 0)
  const portCanvas = document.createElement('canvas');
  portCanvas.width = 180;
  portCanvas.height = 220;
  const pctx = portCanvas.getContext('2d')!;
  pctx.drawImage(sheet, 26, 48, 204, 250, 0, 0, 180, 220);
  cachedPortraitUrl = portCanvas.toDataURL('image/png');

  return sheet;
}

/**
 * Builds the customized illustrated player spritesheet and registers it in Phaser's TextureManager
 * + animation manager. Returns the updated portrait data URL.
 */
export function buildCustomPlayerTextures(
  scene: Phaser.Scene | null,
  custom: PlayerCustomization
): string {
  const sheetCanvas = buildSheetCanvas(custom, scene);

  if (scene && sheetCanvas) {
    if (scene.textures.exists(CUSTOM_PLAYER_SHEET_KEY)) {
      scene.textures.remove(CUSTOM_PLAYER_SHEET_KEY);
    }
    const tex = scene.textures.addCanvas(CUSTOM_PLAYER_SHEET_KEY, sheetCanvas);
    if (tex) {
      for (let i = 0; i < 16; i++) {
        const col = i % SHEET_COLS;
        const row = Math.floor(i / SHEET_COLS);
        tex.add(i, 0, col * FRAME_W, row * FRAME_H, FRAME_W, FRAME_H);
      }
    }
    if (scene.anims.exists('custom_student_walk')) {
      scene.anims.remove('custom_student_walk');
    }
    scene.anims.create({
      key: 'custom_student_walk',
      frames: Array.from({ length: 14 }, (_, k) => ({
        key: CUSTOM_PLAYER_SHEET_KEY,
        frame: k + 1,
      })),
      frameRate: 12,
      repeat: -1,
    });
  }

  return getCustomPlayerPortraitUrl(custom.preset);
}

/**
 * Draws the exact customized illustrated character onto the Customizer preview canvas.
 */
export function drawPlayerPreview(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  custom: PlayerCustomization,
  walkFrameOffset: number, // 0..13
  isWalking: boolean
): void {
  const sheet = buildSheetCanvas(custom, null);
  if (!sheet) return;

  const frameIdx = isWalking ? 1 + (Math.floor(walkFrameOffset) % 14) : 0;
  const col = frameIdx % SHEET_COLS;
  const row = Math.floor(frameIdx / SHEET_COLS);

  const scale = Math.min((w - 16) / FRAME_W, (h - 18) / FRAME_H);
  const dw = FRAME_W * scale;
  const dh = FRAME_H * scale;
  const dx = (w - dw) * 0.5;
  const dy = h - 18 - dh;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(sheet, col * FRAME_W, row * FRAME_H, FRAME_W, FRAME_H, dx, dy, dw, dh);
}

export function getCustomPlayerPortraitUrl(preset: CharacterPresetId = 'boy'): string {
  if (cachedPortraitUrl) return cachedPortraitUrl;
  return preset === 'girl' ? 'assets/sprites/player_girl.png' : 'assets/sprites/player_student.png';
}
