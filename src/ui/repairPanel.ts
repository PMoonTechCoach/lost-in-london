import { sound } from '../audio';
import { gameState } from '../state/gameState';
import { RepairMode } from '../types';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  kind: 'spark' | 'steam';
}

interface ScrewState {
  id: number;
  holeRx: number;
  holeRy: number;
  trayIdx: number;
  x: number;
  y: number;
  placed: boolean;
  angle: number;
  turnsRad: number;
  targetRad: number;
  tightened: boolean;
}

interface LeverState {
  id: string;
  label: string;
  targetLabel: string;
  rx: number;
  topRy: number;
  botRy: number;
  value: number; // 0 (top) .. 1 (bottom)
  targetValue: number; // 0..1
  tolerance: number;
  locked: boolean;
}

export class RepairPanelController {
  private modalEl: HTMLElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private titleEl: HTMLElement;
  private stepPill: HTMLElement;
  private hintEl: HTMLElement;

  private gearImg = new Image();
  private crankImg = new Image();
  private regulatorImg = new Image();

  private active = false;
  private mode: RepairMode = 'gear';
  private rafId = 0;
  private lastTs = 0;
  private width = 900;
  private height = 500;

  // Shared pointer / Chromebook click-to-grab state
  private pointerX = 0;
  private pointerY = 0;
  private lastPointerAngle = 0;
  private tickAccum = 0;
  private feedbackMsg = '';
  private feedbackTimer = 0;
  private shakeTimer = 0;
  private particles: Particle[] = [];
  private keysHeld = new Set<string>();

  // --- Mode 1 (Gear) + Shared Gear ---
  private gearStep: 'drag' | 'align' | 'crank' | 'done' = 'drag';
  private gearX = 110;
  private gearY = 260;
  private gearAngle = 2.15;
  private gearGrabbed = false; // works for hold-drag AND trackpad click-to-grab
  private gearRotating = false;
  private grabStartedAt = 0;

  // --- Mode 2 (Screws) ---
  private screws: ScrewState[] = [];
  private activeScrewId: number | null = null; // dragging or tightening
  private screwAction: 'none' | 'drag' | 'tighten' = 'none';

  // --- Mode 3 (Crank) ---
  private crankStep: 'drag' | 'turn' | 'done' = 'drag';
  private crankItemX = 110;
  private crankItemY = 260;
  private crankGrabbed = false;
  private crankAngle = 0;
  private crankTotalRad = 0;
  private targetCrankRad = Math.PI * 2 * 3;
  private lastCrankMilestone = 0;
  private crankTurning = false;

  // --- Mode 4 (Regulator) ---
  private regStep: 'drag' | 'dial' | 'done' = 'drag';
  private regX = 110;
  private regY = 260;
  private regGrabbed = false;
  private dialAngle = -1.6;
  private dialTurning = false;
  private energyLevel = 0.25; // 0..1
  private balanceHoldTime = 0;
  private driftPhase = 0;

  // --- Mode 5 (Final Calibration) ---
  private finalPhase: 'gear' | 'screws' | 'levers' | 'crank' | 'dial' | 'cipher' | 'switch' | 'done' = 'gear';
  private levers: LeverState[] = [];
  private activeLeverId: string | null = null;
  private portalSwitchVal = 0; // 0 (top) -> 1 (bottom)
  private portalSwitchGrabbed = false;
  private onOpenCipher: ((onSuccess: () => void) => void) | null = null;

  constructor() {
    this.modalEl = document.getElementById('repair-modal')!;
    this.canvas = document.getElementById('repair-canvas') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;
    this.titleEl = document.getElementById('repair-title')!;
    this.stepPill = document.getElementById('repair-step-pill')!;
    this.hintEl = document.getElementById('repair-hint')!;

    this.gearImg.src = 'assets/sprites/item_brass_gear.png';
    this.crankImg.src = 'assets/sprites/item_crank_handle.png';
    this.regulatorImg.src = 'assets/sprites/item_power_regulator.png';

    this.bindEvents();
  }

  setCipherCallback(cb: (onSuccess: () => void) => void): void {
    this.onOpenCipher = cb;
  }

  private bindEvents(): void {
    document.getElementById('btn-close-repair')?.addEventListener('click', () => {
      sound.play('ui_click');
      gameState.closeRepairPanel();
    });

    document.getElementById('btn-repair-replay-hint')?.addEventListener('click', () => {
      sound.play('ui_click');
      this.showFeedback(this.hintEl.textContent || 'Follow the step indicator above!');
    });

    this.canvas.addEventListener('pointerdown', (e) => this.onPointerDown(e));
    window.addEventListener('pointermove', (e) => this.onPointerMove(e));
    window.addEventListener('pointerup', (e) => this.onPointerUp(e));
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.keysHeld.delete(e.code));
    window.addEventListener('resize', () => {
      if (this.active) this.resize();
    });
  }

  open(mode: RepairMode = 'gear'): void {
    this.mode = mode;
    this.active = true;
    this.modalEl.classList.remove('hidden');
    this.resize();
    this.resetMechanism();
    this.lastTs = performance.now();
    this.loop(this.lastTs);
  }

  close(): void {
    this.active = false;
    this.modalEl.classList.add('hidden');
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    this.clearGrabStates();
    this.keysHeld.clear();
  }

  private clearGrabStates(): void {
    this.gearGrabbed = false;
    this.gearRotating = false;
    this.activeScrewId = null;
    this.screwAction = 'none';
    this.crankGrabbed = false;
    this.crankTurning = false;
    this.regGrabbed = false;
    this.dialTurning = false;
    this.activeLeverId = null;
    this.portalSwitchGrabbed = false;
  }

  private resetMechanism(): void {
    this.clearGrabStates();
    this.particles = [];
    this.feedbackMsg = '';
    this.feedbackTimer = 0;
    this.shakeTimer = 0;

    const tray = this.getTrayCenter();
    const center = this.getMainShaft();

    // Reset gear
    this.gearStep = 'drag';
    this.gearX = tray.x;
    this.gearY = tray.y;
    this.gearAngle = 2.15;

    // Reset screws
    this.screws = [
      { id: 0, holeRx: 0.36, holeRy: 0.28, trayIdx: 0, x: 0, y: 0, placed: false, angle: 0, turnsRad: 0, targetRad: Math.PI * 4.5, tightened: false },
      { id: 1, holeRx: 0.72, holeRy: 0.28, trayIdx: 1, x: 0, y: 0, placed: false, angle: 0.5, turnsRad: 0, targetRad: Math.PI * 4.5, tightened: false },
      { id: 2, holeRx: 0.36, holeRy: 0.76, trayIdx: 2, x: 0, y: 0, placed: false, angle: 1.0, turnsRad: 0, targetRad: Math.PI * 4.5, tightened: false },
      { id: 3, holeRx: 0.72, holeRy: 0.76, trayIdx: 3, x: 0, y: 0, placed: false, angle: 1.5, turnsRad: 0, targetRad: Math.PI * 4.5, tightened: false },
    ];
    this.positionTrayScrews();

    // Reset crank
    this.crankStep = 'drag';
    this.crankItemX = tray.x;
    this.crankItemY = tray.y;
    this.crankAngle = 0;
    this.crankTotalRad = 0;
    this.lastCrankMilestone = 0;
    this.targetCrankRad = this.mode === 'crank' ? Math.PI * 2 * 4 : Math.PI * 2 * 2;

    // Reset regulator
    this.regStep = 'drag';
    this.regX = tray.x;
    this.regY = tray.y;
    this.dialAngle = -1.6;
    this.energyLevel = 0.25;
    this.balanceHoldTime = 0;

    // Reset Final Calibration
    this.finalPhase = 'gear';
    this.portalSwitchVal = 0;
    this.levers = [
      { id: 'era', label: 'ERA', targetLabel: '2026', rx: 0.31, topRy: 0.28, botRy: 0.72, value: 0.85, targetValue: 0.18, tolerance: 0.11, locked: false },
      { id: 'flux', label: 'FLUX', targetLabel: 'MID', rx: 0.40, topRy: 0.28, botRy: 0.72, value: 0.12, targetValue: 0.50, tolerance: 0.11, locked: false },
      { id: 'lock', label: 'SEAL', targetLabel: 'LOCK', rx: 0.49, topRy: 0.28, botRy: 0.72, value: 0.20, targetValue: 0.82, tolerance: 0.11, locked: false },
    ];

    if (this.mode === 'final') {
      this.gearX = center.x;
      this.gearY = center.y;
      this.gearAngle = 1.9;
      // 2 loose screws in final calibration
      this.screws = [
        { id: 0, holeRx: 0.36, holeRy: 0.28, trayIdx: 0, x: this.width * 0.36, y: this.height * 0.28, placed: true, angle: 0.4, turnsRad: 0, targetRad: Math.PI * 3.5, tightened: false },
        { id: 1, holeRx: 0.72, holeRy: 0.76, trayIdx: 1, x: this.width * 0.72, y: this.height * 0.76, placed: true, angle: 1.2, turnsRad: 0, targetRad: Math.PI * 3.5, tightened: false },
      ];
    }

    this.updatePrompts();
  }

  private positionTrayScrews(): void {
    const tray = this.getTrayCenter();
    for (const s of this.screws) {
      if (!s.placed) {
        s.x = tray.x;
        s.y = this.height * (0.25 + s.trayIdx * 0.17);
      } else {
        s.x = this.width * s.holeRx;
        s.y = this.height * s.holeRy;
      }
    }
  }

  private resize(): void {
    const rect = this.canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(320, Math.floor(rect.width));
    this.height = Math.max(260, Math.floor(rect.height));
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const tray = this.getTrayCenter();
    const center = this.getMainShaft();
    if (this.mode === 'gear') {
      if (this.gearStep === 'drag' && !this.gearGrabbed) {
        this.gearX = tray.x;
        this.gearY = tray.y;
      } else if (this.gearStep !== 'drag') {
        this.gearX = center.x;
        this.gearY = center.y;
      }
    } else if (this.mode === 'screws') {
      this.positionTrayScrews();
    } else if (this.mode === 'crank' && this.crankStep === 'drag' && !this.crankGrabbed) {
      this.crankItemX = tray.x;
      this.crankItemY = tray.y;
    } else if (this.mode === 'regulator' && this.regStep === 'drag' && !this.regGrabbed) {
      this.regX = tray.x;
      this.regY = tray.y;
    } else if (this.mode === 'final') {
      this.gearX = center.x;
      this.gearY = center.y;
      this.positionTrayScrews();
    }
  }

  private getTrayCenter(): { x: number; y: number } {
    return { x: Math.max(82, this.width * 0.115), y: this.height * 0.52 };
  }

  private getMainShaft(): { x: number; y: number } {
    return { x: this.width * 0.54, y: this.height * 0.52 };
  }

  private getCrankPivot(): { x: number; y: number; armLen: number } {
    return {
      x: this.width * 0.83,
      y: this.height * 0.55,
      armLen: Math.min(78, this.height * 0.165),
    };
  }

  private getRegulatorBay(): { x: number; y: number; r: number } {
    return {
      x: this.width * 0.58,
      y: this.height * 0.54,
      r: Math.min(76, Math.min(this.width, this.height) * 0.16),
    };
  }

  private getGearRadius(): number {
    return Math.min(78, Math.min(this.width, this.height) * 0.155);
  }

  private canvasCoords(e: PointerEvent): { x: number; y: number } {
    const rect = this.canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  private normalizeAngle(a: number): number {
    let r = a % (Math.PI * 2);
    if (r > Math.PI) r -= Math.PI * 2;
    if (r < -Math.PI) r += Math.PI * 2;
    return r;
  }

  private isGearAligned(): boolean {
    return Math.abs(this.normalizeAngle(this.gearAngle)) < 0.24;
  }

  // ==================== POINTER INPUT (Mouse Drag + Trackpad Click-to-Grab) ====================

  private onPointerDown(e: PointerEvent): void {
    if (!this.active) return;
    sound.unlock();
    const { x, y } = this.canvasCoords(e);
    this.pointerX = x;
    this.pointerY = y;
    const now = performance.now();

    if (this.mode === 'gear') {
      this.handleGearPointerDown(x, y, now, e.pointerId);
    } else if (this.mode === 'screws') {
      this.handleScrewsPointerDown(x, y, now, e.pointerId);
    } else if (this.mode === 'crank') {
      this.handleCrankPointerDown(x, y, now, e.pointerId);
    } else if (this.mode === 'regulator') {
      this.handleRegulatorPointerDown(x, y, now, e.pointerId);
    } else if (this.mode === 'final') {
      this.handleFinalPointerDown(x, y, now, e.pointerId);
    }
  }

  private onPointerMove(e: PointerEvent): void {
    if (!this.active) return;
    const { x, y } = this.canvasCoords(e);
    this.pointerX = x;
    this.pointerY = y;

    if (this.mode === 'gear') {
      if (this.gearStep === 'drag' && this.gearGrabbed) {
        this.gearX = Math.max(40, Math.min(this.width - 40, x));
        this.gearY = Math.max(40, Math.min(this.height - 40, y));
      } else if (this.gearStep === 'align' && this.gearRotating) {
        const c = this.getMainShaft();
        const ang = Math.atan2(y - c.y, x - c.x);
        const delta = this.normalizeAngle(ang - this.lastPointerAngle);
        this.lastPointerAngle = ang;
        this.rotateGearBy(delta);
      } else if (this.gearStep === 'crank' && this.crankTurning) {
        this.turnCrankFromPointer(x, y);
      }
    } else if (this.mode === 'screws') {
      if (this.activeScrewId !== null) {
        const sc = this.screws.find((s) => s.id === this.activeScrewId);
        if (!sc) return;
        if (this.screwAction === 'drag') {
          sc.x = Math.max(36, Math.min(this.width - 36, x));
          sc.y = Math.max(36, Math.min(this.height - 36, y));
        } else if (this.screwAction === 'tighten') {
          const ang = Math.atan2(y - sc.y, x - sc.x);
          const delta = this.normalizeAngle(ang - this.lastPointerAngle);
          this.lastPointerAngle = ang;
          if (Math.abs(delta) > 0.003 && Math.abs(delta) < 1.2) {
            this.tightenScrew(sc, Math.abs(delta), Math.sign(delta) || 1);
          }
        }
      }
    } else if (this.mode === 'crank') {
      if (this.crankStep === 'drag' && this.crankGrabbed) {
        this.crankItemX = Math.max(40, Math.min(this.width - 40, x));
        this.crankItemY = Math.max(40, Math.min(this.height - 40, y));
      } else if (this.crankStep === 'turn' && this.crankTurning) {
        this.turnCrankFromPointer(x, y);
      }
    } else if (this.mode === 'regulator') {
      if (this.regStep === 'drag' && this.regGrabbed) {
        this.regX = Math.max(40, Math.min(this.width - 40, x));
        this.regY = Math.max(40, Math.min(this.height - 40, y));
      } else if (this.regStep === 'dial' && this.dialTurning) {
        const bay = this.getRegulatorBay();
        const ang = Math.atan2(y - bay.y, x - bay.x);
        const delta = this.normalizeAngle(ang - this.lastPointerAngle);
        this.lastPointerAngle = ang;
        if (Math.abs(delta) < 1.1) {
          this.adjustDial(delta);
        }
      }
    } else if (this.mode === 'final') {
      this.handleFinalPointerMove(x, y);
    }
  }

  private onPointerUp(e: PointerEvent): void {
    if (!this.active) return;
    if (this.canvas.hasPointerCapture?.(e.pointerId)) {
      this.canvas.releasePointerCapture(e.pointerId);
    }
    const elapsed = performance.now() - this.grabStartedAt;
    // Chromebook Trackpad support: a quick click (<230ms) keeps the item grabbed so the user can move and click again to release!
    const isQuickClick = elapsed < 230;

    if (this.mode === 'gear') {
      if (this.gearStep === 'drag' && this.gearGrabbed && !isQuickClick) {
        this.gearGrabbed = false;
        this.evaluateGearDrop();
      } else if (this.gearStep === 'align' && this.gearRotating) {
        this.gearRotating = false;
        if (this.isGearAligned()) this.seatAlignedGear();
        else this.showFeedback('Keep turning until the crimson arrow points straight up at the brass notch!');
      } else if (this.gearStep === 'crank' && this.crankTurning) {
        this.crankTurning = false;
      }
    } else if (this.mode === 'screws') {
      if (this.screwAction === 'drag' && !isQuickClick) {
        this.evaluateScrewDrop();
      } else if (this.screwAction === 'tighten') {
        this.activeScrewId = null;
        this.screwAction = 'none';
      }
    } else if (this.mode === 'crank') {
      if (this.crankStep === 'drag' && this.crankGrabbed && !isQuickClick) {
        this.crankGrabbed = false;
        this.evaluateCrankDrop();
      } else if (this.crankStep === 'turn' && this.crankTurning) {
        this.crankTurning = false;
      }
    } else if (this.mode === 'regulator') {
      if (this.regStep === 'drag' && this.regGrabbed && !isQuickClick) {
        this.regGrabbed = false;
        this.evaluateRegulatorDrop();
      } else if (this.regStep === 'dial' && this.dialTurning) {
        this.dialTurning = false;
      }
    } else if (this.mode === 'final') {
      this.handleFinalPointerUp();
    }
  }

  // ---- Mode 1: Gear Handlers ----
  private handleGearPointerDown(x: number, y: number, now: number, pointerId: number): void {
    const gearR = this.getGearRadius();
    if (this.gearStep === 'drag') {
      if (this.gearGrabbed) {
        this.gearGrabbed = false;
        this.evaluateGearDrop();
        return;
      }
      if (Math.hypot(x - this.gearX, y - this.gearY) <= gearR * 1.2) {
        this.gearGrabbed = true;
        this.grabStartedAt = now;
        this.canvas.setPointerCapture?.(pointerId);
        sound.play('ui_click', 0.5);
      }
    } else if (this.gearStep === 'align') {
      const c = this.getMainShaft();
      if (Math.hypot(x - c.x, y - c.y) <= gearR * 1.4) {
        this.gearRotating = true;
        this.lastPointerAngle = Math.atan2(y - c.y, x - c.x);
        this.canvas.setPointerCapture?.(pointerId);
      }
    } else if (this.gearStep === 'crank') {
      const p = this.getCrankPivot();
      if (Math.hypot(x - p.x, y - p.y) <= p.armLen + 55) {
        this.crankTurning = true;
        this.lastPointerAngle = Math.atan2(y - p.y, x - p.x);
        this.canvas.setPointerCapture?.(pointerId);
      }
    }
  }

  private evaluateGearDrop(): void {
    const center = this.getMainShaft();
    if (Math.hypot(this.gearX - center.x, this.gearY - center.y) < 88) {
      this.gearX = center.x;
      this.gearY = center.y;
      this.gearStep = 'align';
      sound.play('gear_clunk', 0.7);
      this.spawnSparks(center.x, center.y, 10);
      this.showFeedback('Good fit! Now rotate the gear until its crimson arrow aligns with the top brass notch.');
      this.updatePrompts();
      return;
    }
    sound.play('clock_tick', 0.6);
    this.shakeTimer = 0.2;
    this.showFeedback('Drop the Brass Gear directly onto the hexagonal Center Main Drive Shaft!');
    const tray = this.getTrayCenter();
    this.gearX = tray.x;
    this.gearY = tray.y;
  }

  private rotateGearBy(delta: number): void {
    this.gearAngle += delta;
    this.tickAccum += Math.abs(delta);
    if (this.tickAccum >= 0.34) {
      this.tickAccum = 0;
      sound.play('clock_tick', 0.45, 55);
    }
  }

  private seatAlignedGear(): void {
    this.gearAngle = 0;
    sound.play('gear_clunk', 0.9);
    const c = this.getMainShaft();
    this.spawnSparks(c.x, c.y, 18);
    if (this.mode === 'gear') {
      this.gearStep = 'crank';
      this.showFeedback('Locked in! Now turn the brass test crank in circles for 2 full revolutions!');
    } else if (this.mode === 'final') {
      this.finalPhase = 'screws';
      this.showFeedback('Gear aligned! Now tighten the 2 loose brass screws using circular pointer motions!');
    }
    this.updatePrompts();
  }

  // ---- Mode 2: Screws Handlers ----
  private handleScrewsPointerDown(x: number, y: number, now: number, pointerId: number): void {
    if (this.screwAction === 'drag' && this.activeScrewId !== null) {
      this.evaluateScrewDrop();
      return;
    }
    // First check if clicking an untightened placed screw to tighten it
    for (const sc of this.screws) {
      if (sc.placed && !sc.tightened && Math.hypot(x - sc.x, y - sc.y) <= 44) {
        this.activeScrewId = sc.id;
        this.screwAction = 'tighten';
        this.lastPointerAngle = Math.atan2(y - sc.y, x - sc.x);
        this.canvas.setPointerCapture?.(pointerId);
        return;
      }
    }
    // Otherwise pick up an unplaced screw from tray
    for (const sc of this.screws) {
      if (!sc.placed && Math.hypot(x - sc.x, y - sc.y) <= 40) {
        this.activeScrewId = sc.id;
        this.screwAction = 'drag';
        this.grabStartedAt = now;
        this.canvas.setPointerCapture?.(pointerId);
        sound.play('ui_click', 0.5);
        return;
      }
    }
  }

  private evaluateScrewDrop(): void {
    const sc = this.screws.find((s) => s.id === this.activeScrewId);
    this.activeScrewId = null;
    this.screwAction = 'none';
    if (!sc) return;

    // Snap into ANY unoccupied threaded hole
    for (const hole of this.screws) {
      const hx = this.width * hole.holeRx;
      const hy = this.height * hole.holeRy;
      const occupied = this.screws.some((o) => o.placed && Math.hypot(o.x - hx, o.y - hy) < 18);
      if (!occupied && Math.hypot(sc.x - hx, sc.y - hy) < 58) {
        sc.placed = true;
        sc.holeRx = hole.holeRx;
        sc.holeRy = hole.holeRy;
        sc.x = hx;
        sc.y = hy;
        sound.play('gear_clunk', 0.65);
        this.spawnSparks(hx, hy, 8);
        this.showFeedback('Screw seated! Now move your pointer in circles around the screw head to tighten it!');
        this.updatePrompts();
        return;
      }
    }
    sound.play('clock_tick', 0.5);
    this.positionTrayScrews();
  }

  private tightenScrew(sc: ScrewState, absDelta: number, dir: number): void {
    if (sc.tightened) return;
    sc.angle += absDelta * dir;
    sc.turnsRad = Math.min(sc.targetRad, sc.turnsRad + absDelta);
    this.tickAccum += absDelta;
    if (this.tickAccum >= 0.42) {
      this.tickAccum = 0;
      sound.play('screw_turn', 0.58, 55);
    }
    if (sc.turnsRad >= sc.targetRad) {
      sc.tightened = true;
      this.activeScrewId = null;
      this.screwAction = 'none';
      sound.play('gear_clunk', 0.85);
      this.spawnSparks(sc.x, sc.y, 14);
      this.checkScrewsComplete();
    }
  }

  private checkScrewsComplete(): void {
    const allTight = this.screws.every((s) => s.tightened);
    if (!allTight) {
      this.updatePrompts();
      return;
    }
    if (this.mode === 'screws') {
      sound.play('discover', 0.85);
      sound.play('steam_hiss', 0.6);
      this.spawnSteam(this.width * 0.54, this.height * 0.2, 18);
      this.stepPill.textContent = 'Bronze Housing Secured!';
      this.showFeedback('All 4 Brass Screws tightened flush! The secondary flywheel is humming!');
      setTimeout(() => {
        if (this.active) gameState.completeRepair('screws');
      }, 1250);
    } else if (this.mode === 'final') {
      this.finalPhase = 'levers';
      sound.play('discover', 0.65);
      this.showFeedback('Loose screws tightened! Now drag all 3 Mechanical Levers into their golden detents!');
      this.updatePrompts();
    }
  }

  // ---- Mode 3: Crank Handlers ----
  private handleCrankPointerDown(x: number, y: number, now: number, pointerId: number): void {
    if (this.crankStep === 'drag') {
      if (this.crankGrabbed) {
        this.crankGrabbed = false;
        this.evaluateCrankDrop();
        return;
      }
      if (Math.hypot(x - this.crankItemX, y - this.crankItemY) <= 75) {
        this.crankGrabbed = true;
        this.grabStartedAt = now;
        this.canvas.setPointerCapture?.(pointerId);
        sound.play('ui_click', 0.5);
      }
    } else if (this.crankStep === 'turn') {
      const p = this.getCrankPivot();
      if (Math.hypot(x - p.x, y - p.y) <= p.armLen + 60) {
        this.crankTurning = true;
        this.lastPointerAngle = Math.atan2(y - p.y, x - p.x);
        this.canvas.setPointerCapture?.(pointerId);
      }
    }
  }

  private evaluateCrankDrop(): void {
    const p = this.getCrankPivot();
    if (Math.hypot(this.crankItemX - p.x, this.crankItemY - p.y) < 95) {
      this.crankStep = 'turn';
      sound.play('gear_clunk', 0.85);
      this.spawnSparks(p.x, p.y, 14);
      this.showFeedback('Crank secured on the drive spindle! Now physically turn it in circles (4 full turns)!');
      this.updatePrompts();
      return;
    }
    const tray = this.getTrayCenter();
    this.crankItemX = tray.x;
    this.crankItemY = tray.y;
    this.showFeedback('Drag the Brass Crank Handle onto the square spindle on the right side!');
  }

  private turnCrankFromPointer(x: number, y: number): void {
    const p = this.getCrankPivot();
    const ang = Math.atan2(y - p.y, x - p.x);
    const delta = this.normalizeAngle(ang - this.lastPointerAngle);
    this.lastPointerAngle = ang;
    if (Math.abs(delta) > 0.002 && Math.abs(delta) < 1.2) {
      this.advanceCrank(Math.abs(delta), Math.sign(delta) || 1);
    }
  }

  private advanceCrank(absDelta: number, dir: number): void {
    this.crankAngle += absDelta * dir;
    this.crankTotalRad = Math.min(this.targetCrankRad, this.crankTotalRad + absDelta);
    this.gearAngle -= absDelta * dir * 0.85;

    this.tickAccum += absDelta;
    if (this.tickAccum >= 0.38) {
      this.tickAccum = 0;
      sound.play('crank_ratchet', 0.56, 55);
      const center = this.getMainShaft();
      this.spawnSparks(center.x + (Math.random() - 0.5) * 55, center.y + (Math.random() - 0.5) * 55, 2);
    }

    const milestone = Math.floor((this.crankTotalRad / this.targetCrankRad) * 3);
    if (milestone > this.lastCrankMilestone) {
      this.lastCrankMilestone = milestone;
      sound.play('steam_hiss', 0.6);
      this.spawnSteam(this.width * 0.54, this.height * 0.18, 12);
    }

    if (this.crankTotalRad >= this.targetCrankRad) {
      this.crankTurning = false;
      sound.play('discover', 0.8);
      if (this.mode === 'gear' && this.gearStep === 'crank') {
        this.gearStep = 'done';
        this.updatePrompts();
        setTimeout(() => {
          if (this.active) gameState.completeRepair('gear');
        }, 1150);
      } else if (this.mode === 'crank' && this.crankStep === 'turn') {
        this.crankStep = 'done';
        this.updatePrompts();
        setTimeout(() => {
          if (this.active) gameState.completeRepair('crank');
        }, 1150);
      } else if (this.mode === 'final' && this.finalPhase === 'crank') {
        this.finalPhase = 'dial';
        this.balanceHoldTime = 0;
        this.showFeedback('Capacitor charged! Now rotate the Power Regulator Dial to stabilize the energy gauge!');
        this.updatePrompts();
      }
    }
  }

  // ---- Mode 4: Power Regulator Handlers ----
  private handleRegulatorPointerDown(x: number, y: number, now: number, pointerId: number): void {
    if (this.regStep === 'drag') {
      if (this.regGrabbed) {
        this.regGrabbed = false;
        this.evaluateRegulatorDrop();
        return;
      }
      if (Math.hypot(x - this.regX, y - this.regY) <= 72) {
        this.regGrabbed = true;
        this.grabStartedAt = now;
        this.canvas.setPointerCapture?.(pointerId);
        sound.play('ui_click', 0.5);
      }
    } else if (this.regStep === 'dial') {
      const bay = this.getRegulatorBay();
      if (Math.hypot(x - bay.x, y - bay.y) <= bay.r + 45) {
        this.dialTurning = true;
        this.lastPointerAngle = Math.atan2(y - bay.y, x - bay.x);
        this.canvas.setPointerCapture?.(pointerId);
      }
    }
  }

  private evaluateRegulatorDrop(): void {
    const bay = this.getRegulatorBay();
    if (Math.hypot(this.regX - bay.x, this.regY - bay.y) < 95) {
      this.regStep = 'dial';
      this.energyLevel = 0.25;
      this.balanceHoldTime = 0;
      sound.play('gear_clunk', 0.85);
      this.spawnSparks(bay.x, bay.y, 16);
      this.showFeedback('Regulator seated! Rotate the brass dial smoothly to hold the gauge needle in the Golden Zone!');
      this.updatePrompts();
      return;
    }
    const tray = this.getTrayCenter();
    this.regX = tray.x;
    this.regY = tray.y;
    this.showFeedback('Drag the Power Regulator into the glowing Regulator Bay in the center!');
  }

  private adjustDial(delta: number): void {
    this.dialAngle += delta;
    this.energyLevel = Math.max(0.05, Math.min(0.98, this.energyLevel + delta * 0.14));
    this.tickAccum += Math.abs(delta);
    if (this.tickAccum >= 0.35) {
      this.tickAccum = 0;
      sound.play('clock_tick', 0.35, 55);
    }
  }

  // ---- Mode 5: Final Calibration Handlers ----
  private handleFinalPointerDown(x: number, y: number, _now: number, pointerId: number): void {
    if (this.finalPhase === 'gear') {
      const c = this.getMainShaft();
      if (Math.hypot(x - c.x, y - c.y) <= this.getGearRadius() * 1.4) {
        this.gearRotating = true;
        this.lastPointerAngle = Math.atan2(y - c.y, x - c.x);
        this.canvas.setPointerCapture?.(pointerId);
      }
    } else if (this.finalPhase === 'screws') {
      for (const sc of this.screws) {
        if (!sc.tightened && Math.hypot(x - sc.x, y - sc.y) <= 46) {
          this.activeScrewId = sc.id;
          this.screwAction = 'tighten';
          this.lastPointerAngle = Math.atan2(y - sc.y, x - sc.x);
          this.canvas.setPointerCapture?.(pointerId);
          return;
        }
      }
    } else if (this.finalPhase === 'levers') {
      for (const lv of this.levers) {
        if (lv.locked) continue;
        const lx = this.width * lv.rx;
        const ly = this.height * (lv.topRy + (lv.botRy - lv.topRy) * lv.value);
        if (Math.hypot(x - lx, y - ly) <= 42 || (Math.abs(x - lx) < 28 && y >= this.height * lv.topRy && y <= this.height * lv.botRy)) {
          this.activeLeverId = lv.id;
          this.canvas.setPointerCapture?.(pointerId);
          sound.play('ui_click', 0.45);
          return;
        }
      }
    } else if (this.finalPhase === 'crank') {
      const p = this.getCrankPivot();
      if (Math.hypot(x - p.x, y - p.y) <= p.armLen + 60) {
        this.crankTurning = true;
        this.lastPointerAngle = Math.atan2(y - p.y, x - p.x);
        this.canvas.setPointerCapture?.(pointerId);
      }
    } else if (this.finalPhase === 'dial') {
      const bay = this.getRegulatorBay();
      if (Math.hypot(x - bay.x, y - bay.y) <= bay.r + 50) {
        this.dialTurning = true;
        this.lastPointerAngle = Math.atan2(y - bay.y, x - bay.x);
        this.canvas.setPointerCapture?.(pointerId);
      }
    } else if (this.finalPhase === 'cipher') {
      // Clicking the glowing Phrasebook Cipher Seal opens the interactive language puzzle
      if (Math.hypot(x - this.width * 0.54, y - this.height * 0.52) <= 130) {
        sound.play('book_chime', 0.7);
        this.onOpenCipher?.(() => {
          this.finalPhase = 'switch';
          this.showFeedback('Phrasebook Seal unlocked! Pull the Master Portal Switch all the way down!');
          this.updatePrompts();
        });
      }
    } else if (this.finalPhase === 'switch') {
      const sx = this.width * 0.54;
      const topY = this.height * 0.26;
      const botY = this.height * 0.76;
      if (Math.abs(x - sx) <= 65 && y >= topY - 30 && y <= botY + 30) {
        this.portalSwitchGrabbed = true;
        this.canvas.setPointerCapture?.(pointerId);
        sound.play('ui_click', 0.5);
      }
    }
  }

  private handleFinalPointerMove(x: number, y: number): void {
    if (this.finalPhase === 'gear' && this.gearRotating) {
      const c = this.getMainShaft();
      const ang = Math.atan2(y - c.y, x - c.x);
      const delta = this.normalizeAngle(ang - this.lastPointerAngle);
      this.lastPointerAngle = ang;
      this.rotateGearBy(delta);
    } else if (this.finalPhase === 'screws' && this.activeScrewId !== null) {
      const sc = this.screws.find((s) => s.id === this.activeScrewId);
      if (sc) {
        const ang = Math.atan2(y - sc.y, x - sc.x);
        const delta = this.normalizeAngle(ang - this.lastPointerAngle);
        this.lastPointerAngle = ang;
        if (Math.abs(delta) > 0.003 && Math.abs(delta) < 1.2) {
          this.tightenScrew(sc, Math.abs(delta), Math.sign(delta) || 1);
        }
      }
    } else if (this.finalPhase === 'levers' && this.activeLeverId) {
      const lv = this.levers.find((l) => l.id === this.activeLeverId);
      if (lv) {
        const topY = this.height * lv.topRy;
        const botY = this.height * lv.botRy;
        lv.value = Math.max(0, Math.min(1, (y - topY) / (botY - topY)));
      }
    } else if (this.finalPhase === 'crank' && this.crankTurning) {
      this.turnCrankFromPointer(x, y);
    } else if (this.finalPhase === 'dial' && this.dialTurning) {
      const bay = this.getRegulatorBay();
      const ang = Math.atan2(y - bay.y, x - bay.x);
      const delta = this.normalizeAngle(ang - this.lastPointerAngle);
      this.lastPointerAngle = ang;
      if (Math.abs(delta) < 1.1) this.adjustDial(delta);
    } else if (this.finalPhase === 'switch' && this.portalSwitchGrabbed) {
      const topY = this.height * 0.26;
      const botY = this.height * 0.76;
      this.portalSwitchVal = Math.max(0, Math.min(1, (y - topY) / (botY - topY)));
      if (this.portalSwitchVal >= 0.94) {
        this.portalSwitchVal = 1;
        this.portalSwitchGrabbed = false;
        this.finalPhase = 'done';
        sound.play('time_portal', 0.9);
        this.spawnSparks(this.width * 0.54, this.height * 0.52, 36);
        this.updatePrompts();
        setTimeout(() => {
          if (this.active) gameState.completeRepair('final');
        }, 1050);
      }
    }
  }

  private handleFinalPointerUp(): void {
    if (this.finalPhase === 'gear' && this.gearRotating) {
      this.gearRotating = false;
      if (this.isGearAligned()) this.seatAlignedGear();
      else this.showFeedback('Keep turning until the crimson arrow lines up with the top notch!');
    } else if (this.finalPhase === 'screws') {
      this.activeScrewId = null;
      this.screwAction = 'none';
    } else if (this.finalPhase === 'levers' && this.activeLeverId) {
      const lv = this.levers.find((l) => l.id === this.activeLeverId);
      this.activeLeverId = null;
      if (lv && Math.abs(lv.value - lv.targetValue) <= lv.tolerance) {
        lv.value = lv.targetValue;
        lv.locked = true;
        sound.play('lever_clunk', 0.85);
        this.spawnSparks(
          this.width * lv.rx,
          this.height * (lv.topRy + (lv.botRy - lv.topRy) * lv.value),
          12
        );
        if (this.levers.every((l) => l.locked)) {
          this.finalPhase = 'crank';
          this.crankTotalRad = 0;
          this.targetCrankRad = Math.PI * 2 * 2;
          this.showFeedback('All 3 levers locked! Now turn the Brass Crank in circles (2 full turns)!');
          this.updatePrompts();
        }
      } else if (lv) {
        this.showFeedback(`Slide the ${lv.label} lever right onto its glowing golden "${lv.targetLabel}" mark!`);
      }
    } else if (this.finalPhase === 'crank') {
      this.crankTurning = false;
    } else if (this.finalPhase === 'dial') {
      this.dialTurning = false;
    } else if (this.finalPhase === 'switch') {
      this.portalSwitchGrabbed = false;
      if (this.portalSwitchVal < 0.94) {
        this.portalSwitchVal = Math.max(0, this.portalSwitchVal - 0.15);
        this.showFeedback('Pull the Master Portal Switch all the way down to the 2026 latch!');
      }
    }
  }

  // ==================== KEYBOARD FALLBACK (Chromebook Accessibility) ====================

  private onKeyDown(e: KeyboardEvent): void {
    if (!this.active) return;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space', 'KeyQ', 'KeyE'].includes(e.code)) {
      e.preventDefault();
    }
    this.keysHeld.add(e.code);

    if (
      (this.mode === 'gear' && this.gearStep === 'align') ||
      (this.mode === 'final' && this.finalPhase === 'gear')
    ) {
      if ((e.code === 'Space' || e.code === 'Enter') && this.isGearAligned()) {
        this.seatAlignedGear();
      }
    }
  }

  private updateKeyboard(dt: number): void {
    if (
      (this.mode === 'gear' && this.gearStep === 'align') ||
      (this.mode === 'final' && this.finalPhase === 'gear')
    ) {
      if (this.keysHeld.has('KeyQ') || this.keysHeld.has('ArrowLeft')) this.rotateGearBy(-2.0 * dt);
      if (this.keysHeld.has('KeyE') || this.keysHeld.has('ArrowRight')) this.rotateGearBy(2.0 * dt);
    } else if (
      (this.mode === 'gear' && this.gearStep === 'crank') ||
      (this.mode === 'crank' && this.crankStep === 'turn') ||
      (this.mode === 'final' && this.finalPhase === 'crank')
    ) {
      if (this.keysHeld.has('ArrowRight') || this.keysHeld.has('KeyE')) {
        this.advanceCrank(3.0 * dt, 1);
      }
    } else if (
      (this.mode === 'regulator' && this.regStep === 'dial') ||
      (this.mode === 'final' && this.finalPhase === 'dial')
    ) {
      if (this.keysHeld.has('ArrowLeft') || this.keysHeld.has('KeyQ')) this.adjustDial(-1.6 * dt);
      if (this.keysHeld.has('ArrowRight') || this.keysHeld.has('KeyE')) this.adjustDial(1.6 * dt);
    }
  }

  private showFeedback(msg: string): void {
    this.feedbackMsg = msg;
    this.feedbackTimer = 4.4;
  }

  private updatePrompts(): void {
    if (this.mode === 'gear') {
      this.titleEl.textContent = 'Chapter 1 Repair — Primary Brass Gear';
      if (this.gearStep === 'drag') {
        this.stepPill.textContent = 'Step 1/3: Place Brass Gear on Center Shaft';
        this.hintEl.textContent =
          'Drag (or click to grab, move, and click to drop) the Brass Gear onto the hexagonal Center Shaft.';
      } else if (this.gearStep === 'align') {
        this.stepPill.textContent = 'Step 2/3: Rotate Gear to Align Marks';
        this.hintEl.textContent =
          'Drag in an arc around the gear until the crimson arrow meets the top brass notch, then release.';
      } else if (this.gearStep === 'crank') {
        this.stepPill.textContent = 'Step 3/3: Turn Test Crank (2 Circles)';
        this.hintEl.textContent =
          'Grab the right-hand test crank and move your pointer in circles to spin the drive train.';
      } else {
        this.stepPill.textContent = 'Primary Gear Installed!';
        this.hintEl.textContent = 'The Primary Brass Gear is turning smoothly!';
      }
    } else if (this.mode === 'screws') {
      const done = this.screws.filter((s) => s.tightened).length;
      this.titleEl.textContent = 'Chapter 2 Repair — Fasten Brass Screws';
      this.stepPill.textContent = `Screws Tightened: ${done} / 4`;
      this.hintEl.textContent =
        'Drag (or click-grab/click-drop) each Brass Screw into a corner hole, then circle your pointer around each screw head to tighten it!';
    } else if (this.mode === 'crank') {
      this.titleEl.textContent = 'Chapter 3 Repair — Attach & Turn Crank Handle';
      if (this.crankStep === 'drag') {
        this.stepPill.textContent = 'Step 1/2: Fit Crank Handle onto Spindle';
        this.hintEl.textContent =
          'Drag (or click-grab/click-drop) the Brass Crank Handle onto the square drive spindle on the right.';
      } else if (this.crankStep === 'turn') {
        this.stepPill.textContent = 'Step 2/2: Physically Turn Crank (4 Full Circles)';
        this.hintEl.textContent =
          'Grab the crank grip and move your pointer in full circles around the pivot—every gear rotates directly with your hand!';
      } else {
        this.stepPill.textContent = 'Flywheel Powered!';
        this.hintEl.textContent = 'The Brass Crank Handle and gear train are running in harmony!';
      }
    } else if (this.mode === 'regulator') {
      this.titleEl.textContent = 'Chapter 4 Repair — Balance Power Regulator';
      if (this.regStep === 'drag') {
        this.stepPill.textContent = 'Step 1/2: Seat Power Regulator Module';
        this.hintEl.textContent =
          'Drag (or click-grab/click-drop) the Power Regulator from the tray into the glowing Regulator Bay.';
      } else if (this.regStep === 'dial') {
        this.stepPill.textContent = 'Step 2/2: Rotate Dial into Golden Band';
        this.hintEl.textContent =
          'Drag in an arc around the brass dial to steer the energy needle into the Golden Zone (68%–82%) and hold steady!';
      } else {
        this.stepPill.textContent = 'Temporal Energy Stabilized!';
        this.hintEl.textContent = 'The Power Regulator is holding steady in the golden operating band!';
      }
    } else {
      this.titleEl.textContent = 'Chapter 5 — Final Calibration: Back to 2026';
      const labels: Record<typeof this.finalPhase, [string, string]> = {
        gear: ['Calibration 1/7: Align Main Gear', 'Rotate the Primary Gear around its center until the crimson arrow meets the top notch.'],
        screws: ['Calibration 2/7: Tighten 2 Loose Screws', 'Move your pointer in circles around both vibrating corner screws until flush!'],
        levers: ['Calibration 3/7: Set 3 Mechanical Levers', 'Drag each brass lever along its vertical track onto its glowing target detent.'],
        crank: ['Calibration 4/7: Crank to Build Power', 'Turn the Brass Crank in 2 full circular motions to charge the temporal coils!'],
        dial: ['Calibration 5/7: Balance Power Dial', 'Rotate the brass Regulator Dial to hold the energy needle in the Golden Target Zone!'],
        cipher: ['Calibration 6/7: Phrasebook Cipher Lock', 'Click the glowing Phrasebook Seal in the center to unlock the final vocabulary lock!'],
        switch: ['Calibration 7/7: Pull Master Portal Switch!', 'Drag the golden Master Portal Switch all the way down its track to return to 2026!'],
        done: ['Portal to 2026 Open!', 'Hold tight—stepping through the golden clockwork portal back to 2026!'],
      };
      this.stepPill.textContent = labels[this.finalPhase][0];
      this.hintEl.textContent = labels[this.finalPhase][1];
    }
  }

  private spawnSparks(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 140;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.35,
        size: 2.5 + Math.random() * 3,
        kind: 'spark',
      });
    }
  }

  private spawnSteam(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 30,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 36,
        vy: -35 - Math.random() * 52,
        life: 0,
        maxLife: 0.7 + Math.random() * 0.65,
        size: 10 + Math.random() * 14,
        kind: 'steam',
      });
    }
  }

  // ==================== LOOP & SIMULATION ====================

  private loop = (ts: number): void => {
    if (!this.active) return;
    const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
    this.lastTs = ts;

    this.updateKeyboard(dt);
    if (this.feedbackTimer > 0) this.feedbackTimer = Math.max(0, this.feedbackTimer - dt);
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);

    // Live regulator energy stabilization check
    const inDialMode =
      (this.mode === 'regulator' && this.regStep === 'dial') ||
      (this.mode === 'final' && this.finalPhase === 'dial');
    if (inDialMode) {
      this.driftPhase += dt * 1.6;
      // Gentle natural oscillation so player actively balances the dial
      if (!this.dialTurning) {
        this.energyLevel = Math.max(
          0.08,
          Math.min(0.95, this.energyLevel + Math.sin(this.driftPhase) * 0.025 * dt)
        );
      }
      if (this.energyLevel >= 0.68 && this.energyLevel <= 0.82) {
        sound.play('energy_hum', 0.45, 750);
        this.balanceHoldTime += dt;
        if (this.balanceHoldTime >= 1.75) {
          this.dialTurning = false;
          sound.play('discover', 0.85);
          sound.play('steam_hiss', 0.6);
          const bay = this.getRegulatorBay();
          this.spawnSparks(bay.x, bay.y, 22);
          if (this.mode === 'regulator') {
            this.regStep = 'done';
            this.updatePrompts();
            setTimeout(() => {
              if (this.active) gameState.completeRepair('regulator');
            }, 1150);
          } else {
            this.finalPhase = 'cipher';
            this.showFeedback('Energy stabilized! Click the glowing Phrasebook Cipher Seal in the center!');
            this.updatePrompts();
          }
        }
      } else {
        this.balanceHoldTime = Math.max(0, this.balanceHoldTime - dt * 0.9);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 'spark') p.vy += 220 * dt;
      else p.size += 14 * dt;
    }

    this.render();
    this.rafId = requestAnimationFrame(this.loop);
  };

  // ==================== RENDERING ====================

  private drawProceduralGear(
    x: number,
    y: number,
    radius: number,
    teeth: number,
    angle: number,
    fill: string,
    stroke: string
  ): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    const outerR = radius + 7;
    const innerR = radius - 2;
    for (let i = 0; i < teeth; i++) {
      const a0 = (i / teeth) * Math.PI * 2;
      const a1 = ((i + 0.35) / teeth) * Math.PI * 2;
      const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
      const a3 = ((i + 0.85) / teeth) * Math.PI * 2;
      if (i === 0) ctx.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
      else ctx.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
      ctx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
      ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
      ctx.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = stroke;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.62, 0, Math.PI * 2);
    ctx.fillStyle = '#1b110b';
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = fill;
    ctx.lineWidth = 6;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * radius * 0.62, Math.sin(a) * radius * 0.62);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.2, 0, Math.PI * 2);
    ctx.fillStyle = stroke;
    ctx.fill();
    ctx.restore();
  }

  private drawBrassScrew(sc: ScrewState): void {
    const ctx = this.ctx;
    const progress = Math.min(1, sc.turnsRad / sc.targetRad);
    const scale = sc.placed ? 1.15 - progress * 0.25 : 1.05;
    const r = 20 * scale;

    ctx.save();
    ctx.translate(sc.x, sc.y);

    // Circular tightening guide ring when placed and untightened
    if (sc.placed && !sc.tightened) {
      ctx.beginPath();
      ctx.arc(0, 0, 32, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
      ctx.strokeStyle = '#5ee88b';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(242, 193, 90, 0.45)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.rotate(sc.angle);
    if (!sc.tightened) {
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 10 * (1 - progress);
      ctx.shadowOffsetY = 5 * (1 - progress);
    }

    const grad = ctx.createRadialGradient(-5, -5, 2, 0, 0, r);
    grad.addColorStop(0, '#fff0b8');
    grad.addColorStop(0.55, '#d69d3b');
    grad.addColorStop(1, '#7a4e15');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = sc.tightened ? '#5ee88b' : '#2d1a0b';
    ctx.stroke();

    // Screw slot
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.strokeStyle = '#3c220c';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(-r * 0.72, 0);
    ctx.lineTo(r * 0.72, 0);
    ctx.stroke();
    ctx.restore();
  }

  private drawCrankAssembly(interactive: boolean, showInstalled: boolean): void {
    const ctx = this.ctx;
    const p = this.getCrankPivot();
    const progress = Math.min(1, this.crankTotalRad / this.targetCrankRad);

    // Square spindle socket
    ctx.save();
    ctx.beginPath();
    ctx.arc(p.x, p.y, 28, 0, Math.PI * 2);
    ctx.fillStyle = '#24150c';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = interactive ? '#f2c15a' : '#8a5d22';
    ctx.stroke();

    ctx.fillStyle = '#c9923b';
    ctx.fillRect(p.x - 10, p.y - 10, 20, 20);
    ctx.strokeRect(p.x - 10, p.y - 10, 20, 20);

    if (showInstalled) {
      if (interactive) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.armLen + 14, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
        ctx.strokeStyle = '#5ee88b';
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.armLen + 14, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(242, 193, 90, 0.38)';
        ctx.setLineDash([7, 6]);
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      const hx = p.x + Math.cos(this.crankAngle) * p.armLen;
      const hy = p.y + Math.sin(this.crankAngle) * p.armLen;
      ctx.strokeStyle = '#d8a245';
      ctx.lineWidth = 13;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(hx, hy, 19, 0, Math.PI * 2);
      ctx.fillStyle = interactive ? '#8f2c34' : '#652228';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#f4d182';
      ctx.stroke();

      ctx.fillStyle = '#f4dfb4';
      ctx.font = '700 13px Spectral, Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(`CRANK ${Math.round(progress * 100)}%`, p.x, p.y + p.armLen + 36);
    } else {
      ctx.fillStyle = '#f4dfb4';
      ctx.font = '700 13px Spectral, Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('DRIVE SPINDLE', p.x, p.y + 46);
    }
    ctx.restore();
  }

  private drawEnergyGauge(x: number, y: number, r: number): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = '#f3e5c7';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#c9923b';
    ctx.stroke();

    // Golden Target Band (0.68..0.82)
    const startA = Math.PI * 0.75 + 0.68 * Math.PI * 1.5;
    const endA = Math.PI * 0.75 + 0.82 * Math.PI * 1.5;
    ctx.beginPath();
    ctx.arc(x, y, r - 9, startA, endA);
    ctx.strokeStyle = '#38a85c';
    ctx.lineWidth = 10;
    ctx.stroke();

    // Needle
    const needleA = Math.PI * 0.75 + this.energyLevel * Math.PI * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(needleA) * (r - 12), y + Math.sin(needleA) * (r - 12));
    ctx.strokeStyle = '#8b1e26';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#2d1c0d';
    ctx.fill();

    // Hold stabilization ring
    if (this.balanceHoldTime > 0) {
      ctx.beginPath();
      ctx.arc(x, y, r + 8, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, this.balanceHoldTime / 1.75));
      ctx.strokeStyle = '#5ee88b';
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    ctx.fillStyle = '#f6e1b2';
    ctx.font = '700 12px Spectral, Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(`OUTPUT ${Math.round(this.energyLevel * 100)}%`, x, y + r + 24);
    ctx.restore();
  }

  private render(): void {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.save();
    if (this.shakeTimer > 0) {
      ctx.translate((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
    }

    // Background brass housing
    const bgGrad = ctx.createRadialGradient(w * 0.54, h * 0.5, 40, w * 0.54, h * 0.5, w * 0.65);
    bgGrad.addColorStop(0, '#362315');
    bgGrad.addColorStop(1, '#140c08');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Copper pipes
    ctx.strokeStyle = '#9a5b32';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.25, h * 0.13);
    ctx.lineTo(w * 0.82, h * 0.13);
    ctx.moveTo(w * 0.25, h * 0.89);
    ctx.lineTo(w * 0.82, h * 0.89);
    ctx.stroke();

    // Satchel Tray (shown in modes 1-4)
    if (this.mode !== 'final') {
      const trayW = Math.max(125, w * 0.2);
      ctx.fillStyle = 'rgba(20, 12, 7, 0.84)';
      ctx.strokeStyle = '#c9923b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(14, 22, trayW, h - 44, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ecc56f';
      ctx.font = '700 13px Spectral, Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('SATCHEL TRAY', 14 + trayW / 2, 46);
    }

    const center = this.getMainShaft();
    const gearR = this.getGearRadius();

    // Mode-specific workspace rendering
    if (this.mode === 'gear' || this.mode === 'crank') {
      // Chamber & meshed gears
      ctx.beginPath();
      ctx.arc(center.x, center.y, Math.min(w * 0.23, h * 0.39), 0, Math.PI * 2);
      ctx.fillStyle = '#180f09';
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#a47028';
      ctx.stroke();

      const meshedAngle = -this.gearAngle * 1.15;
      this.drawProceduralGear(center.x, center.y - gearR * 1.42, 40, 10, meshedAngle, '#b88232', '#5b3b12');
      this.drawProceduralGear(center.x + gearR * 1.32, center.y + gearR * 0.5, 34, 9, -meshedAngle * 1.1, '#a9752a', '#533510');

      // Hexagonal center shaft
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        const px = center.x + Math.cos(a) * 19;
        const py = center.y + Math.sin(a) * 19;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = '#c89b49';
      ctx.fill();
      ctx.strokeStyle = '#2d1c0d';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (this.mode === 'gear') {
        if (this.gearStep === 'align' || this.gearStep === 'crank' || this.gearStep === 'done') {
          this.drawAlignmentNotch(center.x, center.y - gearR - 12, this.gearStep !== 'align' || this.isGearAligned());
        }
        this.drawGearSprite(this.gearX, this.gearY, gearR, this.gearAngle, this.gearGrabbed);
        this.drawCrankAssembly(this.gearStep === 'crank', true);
      } else {
        // Mode 3: Crank — gear already installed in center
        this.drawGearSprite(center.x, center.y, gearR, this.gearAngle, false);
        this.drawCrankAssembly(this.crankStep === 'turn', this.crankStep !== 'drag');
        if (this.crankStep === 'drag') {
          ctx.save();
          ctx.translate(this.crankItemX, this.crankItemY);
          if (this.crankImg.complete && this.crankImg.naturalWidth > 0) {
            ctx.drawImage(this.crankImg, -68, -34, 136, 68);
          }
          ctx.restore();
        }
      }
    } else if (this.mode === 'screws') {
      // Bronze housing plate with 4 corner holes
      const px = w * 0.30;
      const py = h * 0.20;
      const pw = w * 0.48;
      const ph = h * 0.64;
      ctx.fillStyle = '#2b1b11';
      ctx.strokeStyle = '#c9923b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 16);
      ctx.fill();
      ctx.stroke();

      // Background gear turning slightly as screws lock
      const lockedCount = this.screws.filter((s) => s.tightened).length;
      this.drawGearSprite(w * 0.54, h * 0.52, gearR * 0.9, lockedCount * 0.55, false);

      // Threaded holes
      for (const sc of this.screws) {
        const hx = w * sc.holeRx;
        const hy = h * sc.holeRy;
        ctx.beginPath();
        ctx.arc(hx, hy, 22, 0, Math.PI * 2);
        ctx.fillStyle = '#120a06';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#d69d3b';
        ctx.stroke();
      }
      // Draw all 4 screws
      for (const sc of this.screws) {
        this.drawBrassScrew(sc);
      }
    } else if (this.mode === 'regulator') {
      const bay = this.getRegulatorBay();
      // Bay outline
      ctx.beginPath();
      ctx.arc(bay.x, bay.y, bay.r + 12, 0, Math.PI * 2);
      ctx.fillStyle = '#1a1009';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = this.regStep === 'drag' ? '#f2c15a' : '#5ee88b';
      ctx.stroke();

      if (this.regStep === 'drag') {
        ctx.fillStyle = '#f6dfb0';
        ctx.font = '700 14px Spectral, Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('REGULATOR BAY', bay.x, bay.y + 5);

        ctx.save();
        ctx.translate(this.regX, this.regY);
        if (this.regulatorImg.complete && this.regulatorImg.naturalWidth > 0) {
          ctx.drawImage(this.regulatorImg, -56, -56, 112, 112);
        }
        ctx.restore();
      } else {
        this.drawRegulatorDial(bay.x, bay.y, bay.r);
        this.drawEnergyGauge(w * 0.84, h * 0.44, Math.min(58, h * 0.13));
      }
    } else if (this.mode === 'final') {
      this.renderFinalCalibration(w, h);
    }

    // Particles
    for (const p of this.particles) {
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.fillStyle = p.kind === 'spark' ? `rgba(255, 222, 110, ${alpha})` : `rgba(240, 232, 215, ${alpha * 0.45})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Feedback toast inside canvas
    if (this.feedbackTimer > 0 && this.feedbackMsg) {
      ctx.save();
      ctx.font = '700 14px Spectral, Georgia, serif';
      const tw = Math.min(w - 40, ctx.measureText(this.feedbackMsg).width + 32);
      ctx.fillStyle = 'rgba(28, 16, 9, 0.94)';
      ctx.strokeStyle = '#ecc56f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(w / 2 - tw / 2, h - 52, tw, 36, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff5dc';
      ctx.textAlign = 'center';
      ctx.fillText(this.feedbackMsg, w / 2, h - 29, w - 56);
      ctx.restore();
    }

    ctx.restore();
  }

  private renderFinalCalibration(w: number, h: number): void {
    const ctx = this.ctx;
    const center = this.getMainShaft();
    const gearR = this.getGearRadius();

    // Left progress checklist
    const steps: { id: typeof this.finalPhase; label: string }[] = [
      { id: 'gear', label: '1. Align Gear' },
      { id: 'screws', label: '2. Tighten Screws' },
      { id: 'levers', label: '3. Set 3 Levers' },
      { id: 'crank', label: '4. Turn Crank' },
      { id: 'dial', label: '5. Balance Dial' },
      { id: 'cipher', label: '6. Phrase Cipher' },
      { id: 'switch', label: '7. Portal Switch' },
    ];
    const order = steps.map((s) => s.id);
    const curIdx = this.finalPhase === 'done' ? 99 : order.indexOf(this.finalPhase);

    ctx.fillStyle = 'rgba(20, 12, 7, 0.85)';
    ctx.strokeStyle = '#c9923b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(14, 22, Math.max(150, w * 0.2), h - 44, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ecc56f';
    ctx.font = '700 13px Spectral, Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('CALIBRATION', 28, 48);
    steps.forEach((st, idx) => {
      const done = idx < curIdx;
      const active = idx === curIdx;
      ctx.fillStyle = done ? '#7df2a5' : active ? '#fff4d4' : '#9c866b';
      ctx.font = active ? '700 13px Spectral, Georgia, serif' : '12.5px Spectral, Georgia, serif';
      ctx.fillText(`${done ? '✓ ' : active ? '▶ ' : '○ '}${st.label}`, 26, 78 + idx * 38);
    });

    if (this.finalPhase === 'gear') {
      this.drawAlignmentNotch(center.x, center.y - gearR - 12, this.isGearAligned());
      this.drawGearSprite(center.x, center.y, gearR, this.gearAngle, false);
    } else if (this.finalPhase === 'screws') {
      this.drawGearSprite(center.x, center.y, gearR * 0.85, 0, false);
      for (const sc of this.screws) this.drawBrassScrew(sc);
    } else if (this.finalPhase === 'levers') {
      for (const lv of this.levers) {
        const lx = w * lv.rx;
        const topY = h * lv.topRy;
        const botY = h * lv.botRy;
        const targetY = topY + (botY - topY) * lv.targetValue;
        const handleY = topY + (botY - topY) * lv.value;

        // Track slot
        ctx.strokeStyle = '#140b06';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(lx, topY);
        ctx.lineTo(lx, botY);
        ctx.stroke();

        // Target detent glow
        ctx.fillStyle = lv.locked ? 'rgba(94, 232, 139, 0.35)' : 'rgba(242, 193, 90, 0.4)';
        ctx.beginPath();
        ctx.roundRect(lx - 26, targetY - 12, 52, 24, 6);
        ctx.fill();
        ctx.fillStyle = '#fff1cc';
        ctx.font = '700 11px Spectral, Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(lv.targetLabel, lx + 42, targetY + 4);

        // Handle knob
        ctx.fillStyle = lv.locked ? '#3ca862' : '#9b2a33';
        ctx.strokeStyle = '#f5d282';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(lx - 22, handleY - 14, 44, 28, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f2c15a';
        ctx.font = '700 13px Spectral, Georgia, serif';
        ctx.fillText(lv.label, lx, topY - 22);
      }
    } else if (this.finalPhase === 'crank') {
      this.drawGearSprite(center.x, center.y, gearR, this.gearAngle, false);
      this.drawCrankAssembly(true, true);
    } else if (this.finalPhase === 'dial') {
      const bay = this.getRegulatorBay();
      this.drawRegulatorDial(bay.x, bay.y, bay.r);
      this.drawEnergyGauge(w * 0.84, h * 0.44, Math.min(58, h * 0.13));
    } else if (this.finalPhase === 'cipher') {
      ctx.save();
      ctx.beginPath();
      ctx.arc(center.x, center.y, 118, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(214, 157, 59, 0.22)';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#f5d282';
      ctx.stroke();

      ctx.fillStyle = '#fff4d4';
      ctx.font = '700 20px Spectral, Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('PHRASEBOOK SEAL', center.x, center.y - 12);
      ctx.fillStyle = '#f5d282';
      ctx.font = '700 15px Spectral, Georgia, serif';
      ctx.fillText('Click to Unlock Final Cipher', center.x, center.y + 18);
      ctx.restore();
    } else if (this.finalPhase === 'switch' || this.finalPhase === 'done') {
      const sx = center.x;
      const topY = h * 0.26;
      const botY = h * 0.76;
      const hy = topY + (botY - topY) * this.portalSwitchVal;

      ctx.strokeStyle = '#120a06';
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, topY);
      ctx.lineTo(sx, botY);
      ctx.stroke();

      ctx.fillStyle = '#f5d282';
      ctx.font = '700 15px Spectral, Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('1843 LONDON', sx, topY - 24);
      ctx.fillStyle = '#7df2a5';
      ctx.fillText('▼ 2026 HOME PORTAL ▼', sx, botY + 34);

      ctx.fillStyle = this.finalPhase === 'done' ? '#5ee88b' : '#dca447';
      ctx.strokeStyle = '#fff5d6';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(sx - 46, hy - 20, 92, 40, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#231409';
      ctx.font = '700 14px Spectral, Georgia, serif';
      ctx.fillText('PULL DOWN', sx, hy + 5);
    }
  }

  private drawGearSprite(x: number, y: number, r: number, angle: number, lifted: boolean): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    if (lifted) {
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 8;
    }
    if (this.gearImg.complete && this.gearImg.naturalWidth > 0) {
      ctx.drawImage(this.gearImg, -r, -r, r * 2, r * 2);
    } else {
      this.drawProceduralGear(0, 0, r * 0.85, 12, 0, '#d8a245', '#684312');
    }
    ctx.restore();
  }

  private drawAlignmentNotch(x: number, y: number, aligned: boolean): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y + 14);
    ctx.lineTo(x - 10, y - 4);
    ctx.lineTo(x + 10, y - 4);
    ctx.closePath();
    ctx.fillStyle = aligned ? '#5ee88b' : '#f2c15a';
    ctx.fill();
    ctx.strokeStyle = '#221409';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = aligned ? '#9effbc' : '#f7dca0';
    ctx.font = '700 13px Spectral, Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(aligned ? 'ALIGNED — Release!' : 'ALIGN CRIMSON ARROW HERE', x, y - 12);
    ctx.restore();
  }

  private drawRegulatorDial(x: number, y: number, r: number): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    if (this.regulatorImg.complete && this.regulatorImg.naturalWidth > 0) {
      ctx.drawImage(this.regulatorImg, -r, -r, r * 2, r * 2);
    }
    // Rotatable foreground brass dial knob
    ctx.rotate(this.dialAngle);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = '#c9923b';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#fff0b8';
    ctx.stroke();

    // Pointer ridge on knob
    ctx.fillStyle = '#7c1f27';
    ctx.beginPath();
    ctx.roundRect(-5, -r * 0.42, 10, r * 0.45, 4);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#f6e1b2';
    ctx.font = '700 13px Spectral, Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('DRAG AROUND DIAL TO TURN', x, y + r + 28);
  }
}
