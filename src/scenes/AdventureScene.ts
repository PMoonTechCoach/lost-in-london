import Phaser from 'phaser';
import { gameState } from '../state/gameState';
import { sound } from '../audio';
import { ITEMS, shuffleChoices } from '../data/storyData';
import {
  getCharacterTargetHeight,
  scaleForHeight,
  SCENE_SCALES,
} from '../scaleConfig';
import { DialogueChoice, LocationId } from '../types';
import type { HudOverlayController } from '../ui/hudOverlay';

interface Interactable {
  id: string;
  label: string;
  x: number;
  y: number;
  markerY: number;
  radius: number;
  sprite?: Phaser.GameObjects.Sprite | Phaser.GameObjects.Image | Phaser.GameObjects.Container;
  marker: Phaser.GameObjects.Arc;
  onInteract: () => void;
}

const WORLD_W = 2048;
const WORLD_H = 1024;
const PAN_SPEED = 520;
const EDGE_PAN_SPEED = 320;

export class AdventureScene extends Phaser.Scene {
  private viewX = 460;
  private targetViewX = 460;
  private groundY = 912;
  private minWalkX = 120;
  private maxWalkX = WORLD_W - 120;

  private isPointerDown = false;
  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private dragStartViewX = 460;
  private hasPointerMoved = false;
  private pointerScreenX = 0;
  private pointerScreenY = 0;

  private interactables: Interactable[] = [];
  private locationObjects: Phaser.GameObjects.GameObject[] = [];
  private promptContainer!: Phaser.GameObjects.Container;
  private promptBg!: Phaser.GameObjects.Graphics;
  private promptText!: Phaser.GameObjects.Text;
  private activePromptTarget: Interactable | null = null;
  private hoveredTarget: Interactable | null = null;

  private reticleContainer!: Phaser.GameObjects.Container;
  private reticleRing!: Phaser.GameObjects.Graphics;
  private reticleDot!: Phaser.GameObjects.Arc;
  private reticleX = 460;
  private reticleY = 560;

  private panLeftBtn: HTMLElement | null = null;
  private panRightBtn: HTMLElement | null = null;
  private onPanLeftClick?: () => void;
  private onPanRightClick?: () => void;

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keyA!: Phaser.Input.Keyboard.Key;
  private keyD!: Phaser.Input.Keyboard.Key;
  private keyE!: Phaser.Input.Keyboard.Key;
  private keySpace!: Phaser.Input.Keyboard.Key;
  private keyEnter!: Phaser.Input.Keyboard.Key;

  private stepTimer = 0;
  private snowDots: { sprite: Phaser.GameObjects.Image; vx: number; vy: number }[] = [];
  private lampGlows: Phaser.GameObjects.Image[] = [];
  private machineGearSprite: Phaser.GameObjects.Image | null = null;
  private machineGlowSprite: Phaser.GameObjects.Image | null = null;
  private steamTimer = 0;
  private steamPuffs: { sprite: Phaser.GameObjects.Image; vx: number; vy: number; life: number }[] = [];

  private hud!: HudOverlayController;
  private resizeHandler?: () => void;
  private locationListener?: (loc: LocationId, spawnX: number) => void;
  private stateListener?: () => void;

  constructor() {
    super({ key: 'AdventureScene' });
  }

  setHud(hud: HudOverlayController): void {
    this.hud = hud;
  }

  preload(): void {
    this.load.image('bg_study_2026', 'assets/backgrounds/bg_study_2026.png');
    this.load.image('bg_london_sky', 'assets/backgrounds/bg_london_sky.png');
    this.load.image('bg_london_street', 'assets/backgrounds/bg_london_street.png');
    this.load.image('bg_workshop', 'assets/backgrounds/bg_workshop.png');
    this.load.image('bg_general_store', 'assets/backgrounds/bg_general_store.png');
    this.load.image('bg_tailor_shop', 'assets/backgrounds/bg_tailor_shop.png');
    this.load.image('bg_london_square', 'assets/backgrounds/bg_london_square.png');

    // Diverse Victorian London NPCs
    this.load.image('npc_resident', 'assets/sprites/npc_resident.png');
    this.load.image('npc_clockmaker', 'assets/sprites/npc_clockmaker.png');
    this.load.image('npc_shopkeeper', 'assets/sprites/npc_shopkeeper.png');
    this.load.image('npc_newsboy', 'assets/sprites/npc_newsboy.png');
    this.load.image('npc_tailor', 'assets/sprites/npc_tailor.png');
    this.load.image('npc_customer', 'assets/sprites/npc_customer.png');
    this.load.image('npc_scholar', 'assets/sprites/npc_scholar.png');
    this.load.image('npc_bookstall', 'assets/sprites/npc_bookstall.png');
    this.load.image('npc_porter', 'assets/sprites/npc_porter.png');

    // Props & Items
    this.load.image('prop_antique_book', 'assets/sprites/prop_antique_book.png');
    this.load.image('prop_time_machine', 'assets/sprites/prop_time_machine.png');
    this.load.image('item_brass_gear', 'assets/sprites/item_brass_gear.png');
    this.load.image('icon_parcel', 'assets/sprites/icon_parcel.png');
    this.load.spritesheet('prop_store_items', 'assets/sprites/prop_store_items_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
  }

  create(): void {
    this.createProceduralTextures();

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keyA = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.keyD = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.keyE = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    this.keySpace = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.keyEnter = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);

    // Floating Victorian hotspot label
    this.promptContainer = this.add.container(0, 0).setDepth(52).setVisible(false);
    this.promptBg = this.add.graphics();
    this.promptText = this.add
      .text(0, 0, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#fff4d8',
      })
      .setOrigin(0.5, 0.5);
    this.promptContainer.add([this.promptBg, this.promptText]);

    // Subtle first-person brass focus reticle
    this.reticleContainer = this.add.container(0, 0).setDepth(48).setVisible(false);
    this.reticleRing = this.add.graphics();
    this.drawReticleRing(false);
    this.reticleDot = this.add.circle(0, 0, 3, 0xffe9a8, 0.9);
    this.reticleContainer.add([this.reticleRing, this.reticleDot]);

    // Edge-anchored DOM pan chevron buttons
    this.panLeftBtn = document.getElementById('btn-pan-left');
    this.panRightBtn = document.getElementById('btn-pan-right');
    this.onPanLeftClick = () => {
      if (this.isInputBlocked()) return;
      sound.unlock();
      this.targetViewX = Phaser.Math.Clamp(this.targetViewX - 420, this.minWalkX, this.maxWalkX);
    };
    this.onPanRightClick = () => {
      if (this.isInputBlocked()) return;
      sound.unlock();
      this.targetViewX = Phaser.Math.Clamp(this.targetViewX + 420, this.minWalkX, this.maxWalkX);
    };
    this.panLeftBtn?.addEventListener('click', this.onPanLeftClick);
    this.panRightBtn?.addEventListener('click', this.onPanRightClick);

    // First-person pointer navigation: drag to pan, click/tap directly on hotspots to interact
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.isInputBlocked()) return;
      sound.unlock();
      this.isPointerDown = true;
      this.isDragging = false;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.dragStartViewX = this.viewX;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      this.hasPointerMoved = true;
      this.pointerScreenX = pointer.x;
      this.pointerScreenY = pointer.y;
      if (this.isInputBlocked()) {
        this.isPointerDown = false;
        this.isDragging = false;
        return;
      }
      if (this.isPointerDown && pointer.isDown) {
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        if (!this.isDragging && Math.hypot(dx, dy) > 10) {
          this.isDragging = true;
        }
        if (this.isDragging) {
          const zoom = this.cameras.main.zoom || 1;
          const nextX = Phaser.Math.Clamp(this.dragStartViewX - dx / zoom, this.minWalkX, this.maxWalkX);
          this.viewX = nextX;
          this.targetViewX = nextX;
        }
      }
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      const wasDrag = this.isDragging;
      this.isPointerDown = false;
      this.isDragging = false;
      if (this.isInputBlocked() || wasDrag) return;

      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const clickedTarget = this.findInteractableAtWorldPoint(worldPt.x, worldPt.y);

      if (clickedTarget) {
        this.targetViewX = Phaser.Math.Clamp(clickedTarget.x, this.minWalkX, this.maxWalkX);
        clickedTarget.onInteract();
      } else {
        this.targetViewX = Phaser.Math.Clamp(worldPt.x, this.minWalkX, this.maxWalkX);
      }
    });

    this.input.on('pointerupoutside', () => {
      this.isPointerDown = false;
      this.isDragging = false;
    });

    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.updateCameraLayout();

    this.resizeHandler = () => this.updateCameraLayout();
    this.scale.on('resize', this.resizeHandler);

    this.buildLocation(gameState.screen === 'title' ? 'street' : gameState.location, gameState.playerX);

    this.locationListener = (loc: LocationId, spawnX: number) => {
      this.buildLocation(loc, spawnX);
    };
    this.stateListener = () => {
      this.syncDynamicLocationState();
    };
    gameState.on('locationChange', this.locationListener);
    gameState.on('stateChange', this.stateListener);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) this.scale.off('resize', this.resizeHandler);
      if (this.locationListener) gameState.off('locationChange', this.locationListener);
      if (this.stateListener) gameState.off('stateChange', this.stateListener);
      if (this.onPanLeftClick) this.panLeftBtn?.removeEventListener('click', this.onPanLeftClick);
      if (this.onPanRightClick) this.panRightBtn?.removeEventListener('click', this.onPanRightClick);
    });
  }

  private drawReticleRing(focused: boolean): void {
    const g = this.reticleRing;
    g.clear();
    const r = focused ? 22 : 13;
    const color = focused ? 0xf7d276 : 0xe8c780;
    const alpha = focused ? 0.92 : 0.42;
    g.lineStyle(focused ? 2.6 : 1.8, color, alpha);
    g.strokeCircle(0, 0, r);
    // Four subtle brass compass ticks
    const tickIn = r + 3;
    const tickOut = r + (focused ? 9 : 5);
    g.lineBetween(0, -tickIn, 0, -tickOut);
    g.lineBetween(0, tickIn, 0, tickOut);
    g.lineBetween(-tickIn, 0, -tickOut, 0);
    g.lineBetween(tickIn, 0, tickOut, 0);
  }

  private createProceduralTextures(): void {
    if (!this.textures.exists('snow_dot')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xfff9ee, 1);
      g.fillCircle(8, 8, 6);
      g.generateTexture('snow_dot', 16, 16);
      g.destroy();
    }
    if (!this.textures.exists('paper_scrap')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xf5e5c2, 1);
      g.lineStyle(3, 0x5c3c1e, 1);
      g.fillRoundedRect(4, 6, 44, 34, 4);
      g.strokeRoundedRect(4, 6, 44, 34, 4);
      g.lineStyle(2, 0x7c4f2b, 0.8);
      g.lineBetween(10, 16, 40, 16);
      g.lineBetween(10, 24, 36, 24);
      g.lineBetween(10, 32, 30, 32);
      g.generateTexture('paper_scrap', 52, 46);
      g.destroy();
    }
    if (!this.textures.exists('lamp_glow')) {
      const canvasTex = this.textures.createCanvas('lamp_glow', 256, 256);
      if (canvasTex) {
        const ctx = canvasTex.getContext();
        const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
        grad.addColorStop(0, 'rgba(255, 220, 125, 0.62)');
        grad.addColorStop(0.45, 'rgba(245, 175, 65, 0.24)');
        grad.addColorStop(1, 'rgba(245, 160, 45, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 256, 256);
        canvasTex.refresh();
      }
    }
  }

  private updateCameraLayout(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;
    const zoom = Math.max(vh / WORLD_H, vw / WORLD_W);
    cam.setZoom(zoom);
    cam.setBounds(0, 0, WORLD_W, WORLD_H);
    cam.centerOn(this.viewX, WORLD_H / 2);
  }

  private clearLocation(): void {
    for (const obj of this.locationObjects) obj.destroy();
    this.locationObjects = [];
    for (const item of this.interactables) item.marker.destroy();
    this.interactables = [];
    for (const s of this.snowDots) s.sprite.destroy();
    this.snowDots = [];
    for (const l of this.lampGlows) l.destroy();
    this.lampGlows = [];
    for (const st of this.steamPuffs) st.sprite.destroy();
    this.steamPuffs = [];
    this.machineGearSprite = null;
    this.machineGlowSprite = null;
    this.activePromptTarget = null;
    this.hoveredTarget = null;
    this.isPointerDown = false;
    this.isDragging = false;
    this.promptContainer.setVisible(false);
    this.reticleContainer.setVisible(false);
  }

  private addInteractable(
    id: string,
    label: string,
    x: number,
    y: number,
    radius: number,
    onInteract: () => void,
    sprite?: Phaser.GameObjects.Sprite | Phaser.GameObjects.Image | Phaser.GameObjects.Container,
    markerY?: number
  ): Interactable {
    const my = markerY ?? y - Math.min(340, Math.max(210, SCENE_SCALES[gameState.location]?.adultHeightPx ?? 275));
    const marker = this.add
      .circle(x, my, 9, 0xf7d276, 0.92)
      .setStrokeStyle(2.5, 0x3b220d)
      .setDepth(28);
    const entry: Interactable = { id, label, x, y, markerY: my, radius, sprite, marker, onInteract };
    this.interactables.push(entry);
    return entry;
  }

  private placeNpc(
    loc: LocationId,
    x: number,
    textureKey: string,
    role: 'adult' | 'child',
    heightMod = 1.0,
    depth = 16
  ): Phaser.GameObjects.Sprite {
    const targetH = getCharacterTargetHeight(loc, role, heightMod);
    const sc = scaleForHeight(textureKey, targetH);
    const sp = this.add
      .sprite(x, SCENE_SCALES[loc].groundY, textureKey)
      .setOrigin(0.5, 1)
      .setScale(sc)
      .setDepth(depth);
    this.locationObjects.push(sp);
    return sp;
  }

  public buildLocation(loc: LocationId, spawnX: number): void {
    this.clearLocation();
    const prof = SCENE_SCALES[loc];
    this.groundY = prof.groundY;
    this.minWalkX = prof.minX;
    this.maxWalkX = prof.maxX;

    if (loc === 'study') {
      sound.setAmbience('interior');
      this.buildStudy();
    } else if (loc === 'street') {
      sound.setAmbience('outdoor');
      this.buildStreet();
    } else if (loc === 'workshop') {
      sound.setAmbience('interior');
      this.buildWorkshop();
    } else if (loc === 'store') {
      sound.setAmbience('interior');
      this.buildStore();
    } else if (loc === 'tailor') {
      sound.setAmbience('interior');
      this.buildTailorShop();
    } else if (loc === 'square') {
      sound.setAmbience('outdoor');
      this.buildMarketSquare();
    }

    const clampedX = Phaser.Math.Clamp(spawnX, this.minWalkX, this.maxWalkX);
    this.viewX = clampedX;
    this.targetViewX = clampedX;
    this.reticleX = clampedX;
    this.reticleY = this.groundY - 220;
    this.cameras.main.centerOn(this.viewX, WORLD_H / 2);
    this.syncDynamicLocationState();
  }

  // ================= LOCATION BUILDERS (PROPERLY SCALED!) =================

  private buildStudy(): void {
    const bg = this.add.image(0, 0, 'bg_study_2026').setOrigin(0, 0).setDepth(0);
    this.locationObjects.push(bg);

    // Desk top sits around y = 605 in the regenerated study; book is ~56px tall (~10% adult height!)
    const bookScale = scaleForHeight('prop_antique_book', 56);
    const bookGlow = this.add
      .image(1635, 595, 'lamp_glow')
      .setScale(0.95)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(9);
    const book = this.add
      .image(1635, 602, 'prop_antique_book')
      .setOrigin(0.5, 1)
      .setScale(bookScale)
      .setDepth(10);
    this.locationObjects.push(bookGlow, book);
    this.lampGlows.push(bookGlow);

    this.addInteractable('study_shelves', 'Inspect Bookshelves', 620, this.groundY, 165, () =>
      this.inspectStudyShelves(), undefined, 500
    );
    this.addInteractable('study_window', 'Look out Snowy Window', 1245, this.groundY, 155, () =>
      this.inspectStudyWindow(), undefined, 480
    );
    this.addInteractable(
      'antique_book',
      gameState.stage === 'ch5_returned_2026'
        ? 'Admire Quiet 1843 Book'
        : 'Inspect Glowing Antique Book (1843)',
      1635,
      this.groundY,
      190,
      () => this.interactAntiqueBook(),
      book,
      515
    );
  }

  private buildStreet(): void {
    const sky = this.add
      .image(0, 0, 'bg_london_sky')
      .setOrigin(0, 0)
      .setScrollFactor(0.3, 1)
      .setDepth(0);
    const street = this.add.image(0, 0, 'bg_london_street').setOrigin(0, 0).setDepth(1);
    this.locationObjects.push(sky, street);

    for (const lx of [308, 1088]) {
      const glow = this.add
        .image(lx, 505, 'lamp_glow')
        .setScale(1.8)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(14);
      this.locationObjects.push(glow);
      this.lampGlows.push(glow);
    }

    this.spawnSnow(65);

    // Mr. Barnaby (100% adult height = 256px)
    const resident = this.placeNpc('street', 1015, 'npc_resident', 'adult', 1.0, 15);
    const lanternGlow = this.add
      .image(972, this.groundY - 96, 'lamp_glow')
      .setScale(0.72)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(16);
    this.locationObjects.push(lanternGlow);
    this.lampGlows.push(lanternGlow);

    // Toby the Newspaper Boy (70% adult height = 179px — clearly a young 10-year-old!)
    const newsboy = this.placeNpc('street', 445, 'npc_newsboy', 'child', 1.0, 16);

    // Chapter 2 scattered message scraps (proportionate ~34px paper scraps!)
    const scrapPositions: { id: string; x: number; label: string }[] = [
      { id: 'scrap_1', x: 255, label: 'Pick Up Torn Scrap (by Gaslamp)' },
      { id: 'scrap_2', x: 855, label: 'Pick Up Torn Scrap (by Clockmaker Window)' },
      { id: 'scrap_3', x: 1685, label: 'Pick Up Torn Scrap (by Store Window)' },
    ];
    for (const sc of scrapPositions) {
      const sp = this.add
        .image(sc.x, this.groundY - 6, 'paper_scrap')
        .setOrigin(0.5, 1)
        .setScale(0.75)
        .setDepth(17);
      this.locationObjects.push(sp);
      this.addInteractable(
        sc.id,
        sc.label,
        sc.x,
        this.groundY,
        125,
        () => this.collectStreetScrap(sc.id),
        sp,
        this.groundY - 75
      );
    }

    // Chapter 2 Hidden Brass-Bound Package under Bakery Awning
    const hiddenPkg = this.add
      .image(1825, this.groundY - 8, 'icon_parcel')
      .setOrigin(0.5, 1)
      .setScale(0.56)
      .setDepth(17);
    this.locationObjects.push(hiddenPkg);
    this.addInteractable(
      'ch2_hidden_package',
      'Pick Up Hidden Brass-Bound Package',
      1825,
      this.groundY,
      135,
      () => this.collectHiddenPackage(),
      hiddenPkg,
      this.groundY - 85
    );

    // Doors & Street Interactables
    this.addInteractable(
      'door_tailor',
      "Enter Mr. Osei's Tailor Shop",
      168,
      this.groundY,
      135,
      () => {
        sound.play('door_open', 0.65);
        sound.play('shop_bell', 0.58);
        gameState.setLocation('tailor', 270);
      },
      undefined,
      625
    );

    this.addInteractable(
      'npc_toby',
      'Speak with Toby (Newspaper Boy)',
      445,
      this.groundY,
      145,
      () => this.talkToNewsboy(),
      newsboy,
      this.groundY - 205
    );

    this.addInteractable(
      'door_workshop',
      "Enter Clockmaker's Workshop",
      685,
      this.groundY,
      135,
      () => {
        sound.play('door_open', 0.7);
        gameState.setLocation('workshop', 240);
      },
      undefined,
      625
    );

    this.addInteractable(
      'npc_barnaby',
      'Speak with Mr. Barnaby',
      1015,
      this.groundY,
      150,
      () => this.talkToBarnaby(),
      resident,
      this.groundY - 285
    );

    this.addInteractable(
      'door_store',
      'Enter Victorian General Store',
      1475,
      this.groundY,
      140,
      () => {
        sound.play('door_open', 0.65);
        sound.play('shop_bell', 0.62);
        gameState.setLocation('store', 1760);
      },
      undefined,
      635
    );

    this.addInteractable(
      'exit_to_square',
      'Walk East to Covent Market Square →',
      1935,
      this.groundY,
      135,
      () => {
        sound.play('ui_click');
        gameState.setLocation('square', 220);
      },
      undefined,
      670
    );
  }

  private buildWorkshop(): void {
    const bg = this.add.image(0, 0, 'bg_workshop').setOrigin(0, 0).setDepth(0);
    this.locationObjects.push(bg);

    for (const [lx, ly] of [
      [520, 230],
      [1075, 225],
      [1520, 225],
    ]) {
      const g = this.add
        .image(lx, ly, 'lamp_glow')
        .setScale(1.5)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(8);
      this.locationObjects.push(g);
      this.lampGlows.push(g);
    }

    // Properly scaled Time Machine (~425px tall = ~110% of Mr. Aldridge's 388px adult height!)
    const machineScale = scaleForHeight('prop_time_machine', 425);
    const machine = this.add
      .image(1080, this.groundY - 2, 'prop_time_machine')
      .setOrigin(0.5, 1)
      .setScale(machineScale)
      .setDepth(12);
    this.machineGlowSprite = this.add
      .image(1080, this.groundY - 205, 'lamp_glow')
      .setScale(1.7)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(13)
      .setVisible(false);
    this.machineGearSprite = this.add
      .image(1080, this.groundY - 210, 'item_brass_gear')
      .setScale(0.38)
      .setDepth(14)
      .setVisible(false);
    this.locationObjects.push(machine, this.machineGlowSprite, this.machineGearSprite);

    // Mr. Aldridge (100% adult height = 388px!)
    const clockmaker = this.placeNpc('workshop', 1480, 'npc_clockmaker', 'adult', 1.0, 15);

    this.addInteractable('exit_workshop', 'Exit to London Street', 190, this.groundY, 150, () => {
      sound.play('ui_click');
      gameState.setLocation('street', 685);
    }, undefined, 540);

    this.addInteractable(
      'time_machine',
      'Inspect Time Machine',
      1080,
      this.groundY,
      195,
      () => this.interactTimeMachine(),
      machine,
      440
    );

    this.addInteractable(
      'npc_clockmaker',
      'Speak with Mr. Aldridge',
      1480,
      this.groundY,
      165,
      () => this.talkToClockmaker(),
      clockmaker,
      this.groundY - 410
    );
  }

  private buildStore(): void {
    const bg = this.add.image(0, 0, 'bg_general_store').setOrigin(0, 0).setDepth(0);
    this.locationObjects.push(bg);

    const fireGlow = this.add
      .image(235, 700, 'lamp_glow')
      .setScale(2.1)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(8);
    this.locationObjects.push(fireGlow);
    this.lampGlows.push(fireGlow);

    // Properly scaled handheld store items (~62-74px tall = ~14% of adult height!)
    const itemScale = scaleForHeight('prop_store_items', 68);
    const scuttle = this.add
      .sprite(135, this.groundY - 62, 'prop_store_items', 1)
      .setOrigin(0.5, 1)
      .setScale(itemScale)
      .setDepth(12);
    const parcel = this.add
      .sprite(425, this.groundY - 65, 'prop_store_items', 0)
      .setOrigin(0.5, 1)
      .setScale(itemScale)
      .setDepth(12);
    const candle = this.add
      .sprite(815, 618, 'prop_store_items', 3)
      .setOrigin(0.5, 1)
      .setScale(itemScale * 0.95)
      .setDepth(12);
    const ledger = this.add
      .sprite(1545, 580, 'prop_store_items', 2)
      .setOrigin(0.5, 1)
      .setScale(itemScale)
      .setDepth(12);

    // Mrs. Whitaker (100% adult height = 472px — counter is right at her waist!)
    const shopkeeper = this.placeNpc('store', 1175, 'npc_shopkeeper', 'adult', 0.98, 15);
    this.locationObjects.push(scuttle, parcel, candle, ledger);

    this.addInteractable('store_scuttle', 'Inspect Coal Scuttle', 135, this.groundY, 130, () =>
      this.inspectStoreItem('scuttle'), scuttle, 750
    );
    this.addInteractable('store_parcel', 'Inspect Parcel by Hearth', 425, this.groundY, 135, () =>
      this.inspectStoreItem('parcel'), parcel, 750
    );
    this.addInteractable('store_candle', 'Inspect Brass Candlestick', 815, this.groundY, 140, () =>
      this.inspectStoreItem('candlestick'), candle, 520
    );
    this.addInteractable('npc_shopkeeper', 'Speak with Mrs. Whitaker', 1175, this.groundY, 165, () =>
      this.talkToShopkeeper(), shopkeeper, this.groundY - 490
    );
    this.addInteractable('store_ledger', 'Inspect Counting-House Ledger', 1545, this.groundY, 150, () =>
      this.inspectStoreItem('ledger'), ledger, 485
    );
    this.addInteractable('exit_store', 'Exit to London Street', 1865, this.groundY, 155, () => {
      sound.play('ui_click');
      gameState.setLocation('street', 1475);
    }, undefined, 420);
  }

  private buildTailorShop(): void {
    const bg = this.add.image(0, 0, 'bg_tailor_shop').setOrigin(0, 0).setDepth(0);
    this.locationObjects.push(bg);

    for (const [lx, ly] of [
      [515, 245],
      [1020, 245],
      [1520, 245],
    ]) {
      const g = this.add
        .image(lx, ly, 'lamp_glow')
        .setScale(1.4)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(8);
      this.locationObjects.push(g);
      this.lampGlows.push(g);
    }

    // Mr. Samuel Osei (Black British Master Tailor, 100% adult height = 478px)
    const tailor = this.placeNpc('tailor', 1245, 'npc_tailor', 'adult', 1.02, 16);
    // Lady Clara Pemberton (South Asian Victorian Gentlewoman, 97% adult height = 464px)
    const customer = this.placeNpc('tailor', 685, 'npc_customer', 'adult', 0.97, 16);

    // Inspectable Order Slip on the waist-high cutting table (y = 635)
    const orderSlip = this.add
      .image(965, 635, 'paper_scrap')
      .setOrigin(0.5, 1)
      .setScale(1.05)
      .setDepth(14);
    // Inspectable Swatch Ledger on right counter (y = 620)
    const swatchLedger = this.add
      .sprite(1600, 622, 'prop_store_items', 2)
      .setOrigin(0.5, 1)
      .setScale(scaleForHeight('prop_store_items', 66))
      .setDepth(14);
    this.locationObjects.push(orderSlip, swatchLedger);

    this.addInteractable('exit_tailor', 'Exit to London Street', 200, this.groundY, 150, () => {
      sound.play('ui_click');
      gameState.setLocation('street', 180);
    }, undefined, 430);

    this.addInteractable(
      'npc_customer',
      'Speak with Lady Clara Pemberton',
      685,
      this.groundY,
      165,
      () => this.talkToCustomer(),
      customer,
      this.groundY - 490
    );

    this.addInteractable(
      'tailor_order_slip',
      'Inspect Smudged Order Slip',
      965,
      this.groundY,
      140,
      () => this.inspectTailorClue('order_slip'),
      orderSlip,
      545
    );

    this.addInteractable(
      'npc_tailor',
      'Speak with Mr. Samuel Osei',
      1245,
      this.groundY,
      165,
      () => this.talkToTailor(),
      tailor,
      this.groundY - 505
    );

    this.addInteractable(
      'tailor_fabric_ledger',
      'Inspect Fabric Swatch Ledger',
      1600,
      this.groundY,
      145,
      () => this.inspectTailorClue('fabric_ledger'),
      swatchLedger,
      530
    );
  }

  private buildMarketSquare(): void {
    const bg = this.add.image(0, 0, 'bg_london_square').setOrigin(0, 0).setDepth(0);
    this.locationObjects.push(bg);

    for (const lx of [140, 1290, 1900]) {
      const g = this.add
        .image(lx, 515, 'lamp_glow')
        .setScale(1.6)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(10);
      this.locationObjects.push(g);
      this.lampGlows.push(g);
    }

    this.spawnSnow(70);

    // Three diverse London residents in Covent Market Square (all ~100% adult height = 274px)
    const maeve = this.placeNpc('square', 520, 'npc_bookstall', 'adult', 0.97, 16);
    const artie = this.placeNpc('square', 1050, 'npc_porter', 'adult', 1.03, 16);
    const evelyn = this.placeNpc('square', 1590, 'npc_scholar', 'adult', 0.99, 16);

    this.addInteractable(
      'exit_square_west',
      '← Return West to London Street',
      155,
      this.groundY,
      140,
      () => {
        sound.play('ui_click');
        gameState.setLocation('street', 1860);
      },
      undefined,
      670
    );

    this.addInteractable(
      'npc_maeve',
      "Speak with Maeve O'Connor (Bookstall)",
      520,
      this.groundY,
      155,
      () => this.talkToMaeve(),
      maeve,
      this.groundY - 295
    );

    this.addInteractable(
      'npc_artie',
      'Speak with Arthur "Artie" Finch (Porter)',
      1050,
      this.groundY,
      155,
      () => this.talkToArtie(),
      artie,
      this.groundY - 305
    );

    this.addInteractable(
      'npc_evelyn',
      'Speak with Dr. Evelyn Mensah (Scholar)',
      1590,
      this.groundY,
      160,
      () => this.talkToEvelyn(),
      evelyn,
      this.groundY - 300
    );
  }

  private spawnSnow(count: number): void {
    for (let i = 0; i < count; i++) {
      const flake = this.add
        .image(Math.random() * WORLD_W, Math.random() * WORLD_H, 'snow_dot')
        .setScale(0.25 + Math.random() * 0.45)
        .setAlpha(0.35 + Math.random() * 0.5)
        .setDepth(35);
      this.snowDots.push({
        sprite: flake,
        vx: -18 - Math.random() * 26,
        vy: 38 + Math.random() * 48,
      });
    }
  }

  private syncDynamicLocationState(): void {
    if (gameState.location === 'workshop') {
      const hasGear = gameState.isPartInstalled('brass_gear');
      if (this.machineGearSprite) this.machineGearSprite.setVisible(hasGear);
      if (this.machineGlowSprite) this.machineGlowSprite.setVisible(hasGear);
      const tm = this.interactables.find((i) => i.id === 'time_machine');
      if (tm) {
        if (gameState.stage === 'has_brass_gear') tm.label = 'Install Primary Brass Gear';
        else if (gameState.stage === 'ch2_has_screws') tm.label = 'Install & Tighten Brass Screws';
        else if (gameState.stage === 'ch3_has_crank') tm.label = 'Attach & Turn Crank Handle';
        else if (gameState.stage === 'ch4_has_regulator') tm.label = 'Install & Balance Power Regulator';
        else if (gameState.stage === 'ch5_final_calibration') tm.label = 'Begin Final Calibration (Back to 2026!)';
        else tm.label = 'Inspect Time Machine';
      }
    } else if (gameState.location === 'store') {
      const map: Record<string, string> = {
        store_parcel: 'parcel',
        store_scuttle: 'scuttle',
        store_ledger: 'ledger',
        store_candle: 'candlestick',
      };
      for (const it of this.interactables) {
        const itemId = map[it.id];
        if (!itemId) continue;
        const pastTask1 = !['study_inspect', 'street_arrive', 'street_talked_resident', 'workshop_met_clockmaker', 'store_task_1'].includes(gameState.stage);
        const pastTask2 = pastTask1 && gameState.stage !== 'store_task_2';
        const pastTask3 = pastTask2 && gameState.stage !== 'store_task_3';
        const picked =
          gameState.hasItem(itemId) ||
          (itemId === 'parcel' && pastTask1) ||
          (itemId === 'ledger' && pastTask2) ||
          (itemId === 'candlestick' && pastTask3);
        if (it.sprite) it.sprite.setVisible(!picked);
        it.marker.setVisible(!picked);
      }
    } else if (gameState.location === 'street') {
      const showScraps = gameState.stage === 'ch2_find_scraps';
      for (const scId of ['scrap_1', 'scrap_2', 'scrap_3']) {
        const it = this.interactables.find((x) => x.id === scId);
        if (!it) continue;
        const visible = showScraps && !gameState.collectedScraps.includes(scId);
        if (it.sprite) it.sprite.setVisible(visible);
        it.marker.setVisible(visible);
      }
      const pkg = this.interactables.find((x) => x.id === 'ch2_hidden_package');
      if (pkg) {
        const showPkg = gameState.stage === 'ch2_find_package' && !gameState.hasItem('hidden_package');
        if (pkg.sprite) pkg.sprite.setVisible(showPkg);
        pkg.marker.setVisible(showPkg);
      }
    }
  }

  private isInputBlocked(): boolean {
    return (
      gameState.screen !== 'playing' ||
      gameState.dialogueOpen ||
      gameState.repairOpen ||
      gameState.modalOpen ||
      gameState.customizerOpen ||
      gameState.puzzleOpen
    );
  }

  private findInteractableAtWorldPoint(wx: number, wy: number): Interactable | null {
    let best: Interactable | null = null;
    let bestScore = Infinity;

    for (const item of this.interactables) {
      if (!item.marker.visible) continue;

      let hit = false;
      if (item.sprite && 'getBounds' in item.sprite) {
        const b = item.sprite.getBounds();
        if (wx >= b.left - 24 && wx <= b.right + 24 && wy >= b.top - 24 && wy <= b.bottom + 24) {
          hit = true;
        }
      }

      // Check glowing marker circle hit
      const dMarker = Math.hypot(wx - item.x, wy - item.marker.y);
      if (dMarker <= 54) {
        hit = true;
      }

      // Check generous vertical column around doorways/shelves/objects
      const halfW = Math.min(115, Math.max(70, item.radius * 0.75));
      if (
        Math.abs(wx - item.x) <= halfW &&
        wy >= Math.min(item.markerY - 45, item.y - 340) &&
        wy <= item.y + 30
      ) {
        hit = true;
      }

      if (hit) {
        const midY = (item.markerY + item.y) * 0.5;
        const score = Math.hypot(wx - item.x, (wy - midY) * 0.6);
        if (score < bestScore) {
          bestScore = score;
          best = item;
        }
      }
    }
    return best;
  }

  update(_time: number, deltaMs: number): void {
    const dt = Math.min(0.05, deltaMs / 1000);
    this.stepAmbient(dt);

    if (this.isInputBlocked()) {
      this.promptContainer.setVisible(false);
      this.reticleContainer.setVisible(false);
      this.panLeftBtn?.classList.add('hidden');
      this.panRightBtn?.classList.add('hidden');
      this.hoveredTarget = null;
      this.setCanvasCursor('default');
      return;
    }

    const isTouch = Boolean(window.matchMedia?.('(pointer: coarse)').matches);
    const vw = this.scale.width;
    const vh = this.scale.height;

    // 1. Keyboard panning (A/D or Left/Right Arrows)
    let moveDir = 0;
    if (this.cursors.left.isDown || this.keyA.isDown) moveDir -= 1;
    if (this.cursors.right.isDown || this.keyD.isDown) moveDir += 1;

    if (moveDir !== 0) {
      const stepDx = moveDir * PAN_SPEED * dt;
      this.targetViewX = Phaser.Math.Clamp(this.targetViewX + stepDx, this.minWalkX, this.maxWalkX);
      this.stepTimer += Math.abs(stepDx);
      if (this.stepTimer >= 150) {
        this.stepTimer = 0;
        const outdoor = gameState.location === 'street' || gameState.location === 'square';
        sound.play(outdoor ? 'step_snow' : 'step_wood', 0.34, 260);
      }
    } else if (!this.isDragging && !isTouch && this.hasPointerMoved) {
      // 2. Gentle desktop edge-scrolling when pointer is near left/right viewport edges (outside HUD bars)
      if (
        this.pointerScreenY > 92 &&
        this.pointerScreenY < vh - 82 &&
        this.pointerScreenX > 0 &&
        this.pointerScreenX < vw
      ) {
        const edgeW = Math.min(110, vw * 0.085);
        if (this.pointerScreenX < edgeW) {
          const factor = 1 - this.pointerScreenX / edgeW;
          this.targetViewX = Phaser.Math.Clamp(
            this.targetViewX - EDGE_PAN_SPEED * factor * dt,
            this.minWalkX,
            this.maxWalkX
          );
        } else if (this.pointerScreenX > vw - edgeW) {
          const factor = 1 - (vw - this.pointerScreenX) / edgeW;
          this.targetViewX = Phaser.Math.Clamp(
            this.targetViewX + EDGE_PAN_SPEED * factor * dt,
            this.minWalkX,
            this.maxWalkX
          );
        }
      }
    }

    // Smooth camera pan interpolation
    const lerpAlpha = 1 - Math.exp(-10 * dt);
    this.viewX = Phaser.Math.Linear(this.viewX, this.targetViewX, lerpAlpha);
    const cam = this.cameras.main;
    cam.centerOn(this.viewX, WORLD_H / 2);

    gameState.playerX = this.viewX;
    gameState.playerY = this.groundY;

    // Update edge-anchored pan buttons accurately from camera worldView bounds
    const canPanLeft = cam.worldView.left > 8;
    const canPanRight = cam.worldView.right < WORLD_W - 8;
    this.panLeftBtn?.classList.toggle('hidden', !canPanLeft);
    this.panRightBtn?.classList.toggle('hidden', !canPanRight);

    // Hotspot hover detection (desktop mouse/trackpad)
    if (this.hasPointerMoved && !this.isDragging && !isTouch) {
      const wp = cam.getWorldPoint(this.pointerScreenX, this.pointerScreenY);
      this.hoveredTarget = this.findInteractableAtWorldPoint(wp.x, wp.y);
    } else {
      this.hoveredTarget = null;
    }

    if (this.isDragging) {
      this.setCanvasCursor('grabbing');
    } else if (this.hoveredTarget) {
      this.setCanvasCursor('pointer');
    } else {
      this.setCanvasCursor('default');
    }

    this.updateInteractablePrompt(dt, isTouch);

    if (
      Phaser.Input.Keyboard.JustDown(this.keyE) ||
      Phaser.Input.Keyboard.JustDown(this.keySpace) ||
      Phaser.Input.Keyboard.JustDown(this.keyEnter)
    ) {
      if (this.activePromptTarget) {
        sound.unlock();
        this.activePromptTarget.onInteract();
      }
    }
  }

  private setCanvasCursor(cursor: string): void {
    const canvas = this.game.canvas;
    if (canvas && canvas.style.cursor !== cursor) {
      canvas.style.cursor = cursor;
    }
  }

  public simStep(seconds: number): void {
    const steps = Math.max(1, Math.round(seconds * 60));
    const dt = seconds / steps;
    for (let i = 0; i < steps; i++) this.stepAmbient(dt);
  }

  private stepAmbient(dt: number): void {
    const t = this.time.now * 0.003;
    for (let i = 0; i < this.lampGlows.length; i++) {
      this.lampGlows[i].setAlpha(0.72 + Math.sin(t * 2.1 + i * 1.7) * 0.12);
    }
    for (const f of this.snowDots) {
      f.sprite.x += f.vx * dt;
      f.sprite.y += f.vy * dt;
      if (f.sprite.y > WORLD_H + 10) {
        f.sprite.y = -10;
        f.sprite.x = Math.random() * WORLD_W;
      }
      if (f.sprite.x < -10) f.sprite.x = WORLD_W + 10;
    }
    for (let i = 0; i < this.interactables.length; i++) {
      const it = this.interactables[i];
      it.marker.y = it.markerY + Math.sin(t * 1.8 + i) * 6;
    }

    if (gameState.location === 'workshop' && gameState.isPartInstalled('brass_gear')) {
      const speedMult = 1 + gameState.installedParts.length * 0.55;
      if (this.machineGearSprite) this.machineGearSprite.rotation += dt * 1.6 * speedMult;
      if (this.machineGlowSprite) this.machineGlowSprite.setAlpha(0.62 + Math.sin(t * 3.5) * 0.22);
      this.steamTimer += dt;
      if (this.steamTimer >= 0.48) {
        this.steamTimer = 0;
        const puff = this.add
          .image(1080 + (Math.random() - 0.5) * 80, this.groundY - 375, 'snow_dot')
          .setScale(0.8)
          .setAlpha(0.4)
          .setDepth(18);
        this.steamPuffs.push({ sprite: puff, vx: (Math.random() - 0.5) * 26, vy: -48 - Math.random() * 24, life: 0 });
      }
      for (let i = this.steamPuffs.length - 1; i >= 0; i--) {
        const p = this.steamPuffs[i];
        p.life += dt;
        p.sprite.x += p.vx * dt;
        p.sprite.y += p.vy * dt;
        p.sprite.setScale(0.8 + p.life * 1.4);
        p.sprite.setAlpha(Math.max(0, 0.4 * (1 - p.life / 1.4)));
        if (p.life >= 1.4) {
          p.sprite.destroy();
          this.steamPuffs.splice(i, 1);
        }
      }
    }
  }

  private updateInteractablePrompt(dt: number, isTouch: boolean): void {
    // Prefer directly hovered hotspot; otherwise focus nearest hotspot near the camera viewpoint
    let best: Interactable | null = this.hoveredTarget;
    if (!best) {
      let bestDist = Infinity;
      for (const it of this.interactables) {
        if (!it.marker.visible) continue;
        const d = Math.abs(this.viewX - it.x);
        if (d <= it.radius + 95 && d < bestDist) {
          bestDist = d;
          best = it;
        }
      }
    }

    this.activePromptTarget = best;

    // Highlight active hotspot marker subtly
    for (const it of this.interactables) {
      const isFocused = it === best;
      it.marker.setScale(isFocused ? 1.38 : 1.0);
      it.marker.setFillStyle(isFocused ? 0xfff0b3 : 0xf7d276, isFocused ? 1.0 : 0.88);
    }

    // Update subtle first-person brass focus reticle
    const targetRx = best ? best.x : this.viewX;
    const targetRy = best ? best.marker.y : this.groundY - 220;
    const rLerp = 1 - Math.exp(-16 * dt);
    this.reticleX = Phaser.Math.Linear(this.reticleX, targetRx, rLerp);
    this.reticleY = Phaser.Math.Linear(this.reticleY, targetRy, rLerp);
    this.reticleContainer.setPosition(this.reticleX, this.reticleY);
    this.drawReticleRing(Boolean(best));
    this.reticleRing.rotation += dt * (best ? 0.55 : 0.15);
    this.reticleDot.setVisible(Boolean(best));
    this.reticleContainer.setVisible(!isTouch);

    if (!best) {
      this.promptContainer.setVisible(false);
      return;
    }

    const prefix = isTouch ? 'Tap: ' : this.hoveredTarget === best ? 'Click / [E] ' : '[E] ';
    this.promptText.setText(`${prefix}${best.label}`);

    const padX = 16;
    const padY = 9;
    const bw = this.promptText.width + padX * 2;
    const bh = this.promptText.height + padY * 2;

    this.promptBg.clear();
    this.promptBg.fillStyle(0x23140b, 0.92);
    this.promptBg.lineStyle(2.5, 0xdca447, 1);
    this.promptBg.fillRoundedRect(-bw / 2, -bh / 2, bw, bh, 10);
    this.promptBg.strokeRoundedRect(-bw / 2, -bh / 2, bw, bh, 10);

    const px = Phaser.Math.Clamp(best.x, bw / 2 + 24, WORLD_W - bw / 2 - 24);
    this.promptContainer.setPosition(px, Math.max(120, best.markerY - 46));
    this.promptContainer.setVisible(true);
  }

  // ==================== CHAPTER 1 STORY ====================

  private inspectStudyWindow(): void {
    const pName = gameState.customization.name;
    gameState.openDialogue({
      speaker: pName,
      role: 'December 2026',
      textHtml:
        gameState.stage === 'ch5_returned_2026'
          ? 'Snow falls peacefully over 2026. Every word from 1843 London—and every friend I met along the way—feels closer than ever.'
          : 'Soft December snow drifts past the windowpane. Yesterday in 7th-grade English, we finished reading Charles Dickens\'s <em>A Christmas Carol</em>—written all the way back in 1843!',
      choices: [{ label: 'Keep looking around', onSelect: () => gameState.closeDialogue() }],
    });
  }

  private inspectStudyShelves(): void {
    gameState.openDialogue({
      speaker: gameState.customization.name,
      role: 'Home Library',
      textHtml:
        'Rows of modern novels, history books, and notebooks line the shelves. Wait—what is that warm golden glow coming from the desk on the right?',
      choices: [{ label: 'Look over at the desk', onSelect: () => gameState.closeDialogue() }],
    });
  }

  private interactAntiqueBook(): void {
    sound.play('book_chime', 0.7);
    if (gameState.stage === 'ch5_returned_2026') {
      gameState.openDialogue({
        speaker: 'Antique 1843 Edition',
        role: 'A Christmas Carol — Quiet at Last',
        portraitUrl: 'assets/sprites/prop_antique_book.png',
        textHtml:
          'The crimson leather copy of <em>A Christmas Carol</em> rests quietly under your desk lamp. Though language shifts across centuries, kindness, curiosity, and understanding still connect people across generations.',
        choices: [
          {
            label: 'View My 2026 Completion Certificate',
            onSelect: () => {
              gameState.closeDialogue();
              this.hud.openCompleteModal();
            },
          },
          {
            label: 'Revisit 1843 London Street to Explore',
            onSelect: () => {
              gameState.closeDialogue();
              this.hud.triggerPortalFlash(() => gameState.setLocation('street', 685));
            },
          },
          { label: 'Close', onSelect: () => gameState.closeDialogue() },
        ],
      });
      return;
    }

    gameState.openDialogue({
      speaker: 'Antique 1843 Edition',
      role: 'A Christmas Carol',
      portraitUrl: 'assets/sprites/prop_antique_book.png',
      textHtml:
        'Resting under the desk lamp is a crimson leather copy of <em>A Christmas Carol</em> stamped <strong>1843</strong>. Inlaid in the center of the cover is a tiny brass clockwork gear—pulsing with warm golden light!',
      clue: 'The tiny brass teeth are slowly turning on their own, humming like a pocket watch.',
      choices: [
        {
          label: 'Touch the glowing brass clockwork emblem',
          onSelect: () => {
            gameState.closeDialogue();
            this.hud.triggerPortalFlash(() => {
              gameState.setStage('street_arrive');
              gameState.setLocation('street', 360);
              gameState.showToast('December 1843 — You have arrived on a snowy London street!');
            });
          },
        },
        { label: 'Step back for a moment', onSelect: () => gameState.closeDialogue() },
      ],
    });
  }

  private talkToBarnaby(): void {
    if (gameState.stage === 'street_arrive') {
      this.barnabyPrayTellStep();
    } else {
      gameState.openDialogue({
        speaker: 'Mr. Barnaby',
        role: 'London Resident (1843)',
        portraitUrl: 'assets/sprites/npc_resident.png',
        textHtml:
          `"Good to see you again, ${gameState.customization.name}! Along this lane you'll find <strong>Mr. Osei's Tailor Shop</strong> to the left, <strong>Mr. Aldridge's Clockmaker Workshop</strong> under the clocks, <strong>Mrs. Whitaker's General Store</strong> to the right, and <strong>Covent Market Square</strong> past the far eastern corner!"`,
        choices: [{ label: 'Thank you, Mr. Barnaby!', onSelect: () => gameState.closeDialogue() }],
      });
    }
  }

  private barnabyPrayTellStep(retryHint?: string): void {
    const choices = shuffleChoices([
      {
        label: '"Please tell me? Oh—I\'m lost! I think I traveled here from 2026!"',
        onSelect: () => {
          gameState.unlockPhrase('pray_tell');
          this.barnabyHumbugStep();
        },
      },
      {
        label: '"Wait—are you asking me to kneel and say a prayer in the snow?"',
        onSelect: () => {
          this.barnabyPrayTellStep(
            'Mr. Barnaby chuckles warmly: "Ha! No church bell needed! When Londoners say \'Pray tell,\' we aren\'t asking for a prayer—we\'re politely asking \'please tell me!\' Try answering my question!"'
          );
        },
      },
      {
        label: '"Hey, don\'t tell me to leave—I just got here!"',
        onSelect: () => {
          this.barnabyPrayTellStep(
            'Mr. Barnaby shakes his head kindly: "Goodness, I\'m not chasing you off! Look at how I tipped my hat—\'Pray tell\' is a polite way of asking someone to explain!"'
          );
        },
      },
    ]);

    gameState.openDialogue({
      speaker: 'Mr. Barnaby',
      role: 'London Resident (1843)',
      portraitUrl: 'assets/sprites/npc_resident.png',
      textHtml:
        retryHint ||
        '"Good day to you, young traveller! <span class="vocab-highlight">Pray tell</span>, why do you wear such unusual modern clothes—and look so utterly bewildered in the snow?"',
      clue: 'He tips his top hat politely and follows "Pray tell" with a curious question asking you to explain.',
      choices,
    });
  }

  private barnabyHumbugStep(retryHint?: string): void {
    const choices = shuffleChoices([
      {
        label: '"It\'s not nonsense or a trick, I promise! My book brought me here."',
        onSelect: () => {
          gameState.unlockPhrase('humbug');
          gameState.setStage('street_talked_resident');
          gameState.openDialogue({
            speaker: 'Mr. Barnaby',
            role: 'London Resident (1843)',
            portraitUrl: 'assets/sprites/npc_resident.png',
            textHtml:
              `"Well bless my top hat, ${gameState.customization.name}—you truly aren't spinning a yarn! Step inside <strong>Mr. Aldridge's Clockmaker Workshop</strong> right behind you under the hanging clocks. He's been tinkering with a peculiar brass machine!"`,
            choices: [{ label: "I'll head into the Clockmaker's Workshop!", onSelect: () => gameState.closeDialogue() }],
          });
        },
      },
      {
        label: '"A humbug? Is that some kind of noisy winter beetle?"',
        onSelect: () => {
          this.barnabyHumbugStep(
            'Mr. Barnaby laughs heartily: "Not a beetle! Think of old Ebenezer Scrooge—when someone cries \'Humbug!\' about a street-trickster\'s story, they mean it\'s nonsense or a trick!"'
          );
        },
      },
      {
        label: '"Thank you for calling my story a wonderful gift!"',
        onSelect: () => {
          this.barnabyHumbugStep(
            'Mr. Barnaby raises an eyebrow: "Notice my skeptical frown! \'Humbug\' isn\'t praise at all; it means foolishness or a clever trick. Tell me straight if your 2026 tale is real!"'
          );
        },
      },
    ]);

    gameState.openDialogue({
      speaker: 'Mr. Barnaby',
      role: 'London Resident (1843)',
      portraitUrl: 'assets/sprites/npc_resident.png',
      textHtml:
        retryHint ||
        '"From the year 2026?! Come now—you haven\'t been coached by some <span class="vocab-highlight">humbug</span> street-trickster to pull my leg, have you?"',
      clue: 'He frowns skeptically and pairs "humbug" with "street-trickster"—the same word Scrooge uses in A Christmas Carol.',
      choices,
    });
  }

  private talkToClockmaker(): void {
    const st = gameState.stage;
    if (st === 'street_arrive' || st === 'street_talked_resident') {
      this.clockmakerNotionStep();
      return;
    }
    if (['has_brass_gear', 'ch2_has_screws', 'ch3_has_crank', 'ch4_has_regulator', 'ch5_final_calibration'].includes(st)) {
      const mode = gameState.inferRepairMode();
      const prompts: Record<string, string> = {
        has_brass_gear: '"Aha! You retrieved the <strong>Primary Brass Gear</strong>! Step up to the Time Machine to fit it onto the center shaft!"',
        ch2_has_screws: '"Splendid work bringing Toby\'s <strong>Set of Brass Screws</strong>! Open the housing and tighten all 4 screws by hand!"',
        ch3_has_crank: '"A genuine <strong>Brass Crank Handle</strong> from Mr. Osei! Fit it onto the spindle and turn the gears yourself!"',
        ch4_has_regulator: '"Dr. Mensah\'s <strong>Power Regulator</strong>! Seat it in the bay and carefully balance the energy dial!"',
        ch5_final_calibration: `"Every major component is installed, ${gameState.customization.name}! Open the Time Machine for our <strong>Final Calibration</strong> and open the portal home to 2026!"`,
      };
      gameState.openDialogue({
        speaker: 'Mr. Aldridge',
        role: 'Eccentric Clockmaker',
        portraitUrl: 'assets/sprites/npc_clockmaker.png',
        textHtml: prompts[st],
        choices: [
          {
            label: 'Open the Time Machine Repair Panel',
            onSelect: () => {
              gameState.closeDialogue();
              gameState.openRepairPanel(mode);
            },
          },
          { label: 'Just a moment', onSelect: () => gameState.closeDialogue() },
        ],
      });
      return;
    }

    const chapterHints: Record<number, string> = {
      1: '"Mrs. Whitaker at the <strong>Victorian General Store</strong> down the street still has our Primary Brass Gear. Lend her a hand!"',
      2: '"That Primary Gear is humming nicely! Next we need a <strong>Set of Brass Screws</strong>—go speak with <strong>Toby the newspaper boy</strong> out on London Street!"',
      3: '"Those Brass Screws locked the housing tight! Next we need a <strong>Brass Crank Handle</strong>—visit <strong>Mr. Samuel Osei\'s Tailor Shop</strong> on the left side of London Street!"',
      4: '"What a magnificent crank! Only one piece left: the <strong>Power Regulator</strong>. Walk past the far right of London Street to <strong>Covent Market Square</strong> and speak with the residents there!"',
      5: '"The Chronometer is ready to shine! Safe travels across time, my friend!"',
    };
    gameState.openDialogue({
      speaker: 'Mr. Aldridge',
      role: 'Eccentric Clockmaker',
      portraitUrl: 'assets/sprites/npc_clockmaker.png',
      textHtml: chapterHints[gameState.getChapterNumber()],
      choices: [{ label: "I'm on it, Mr. Aldridge!", onSelect: () => gameState.closeDialogue() }],
    });
  }

  private clockmakerNotionStep(retryHint?: string): void {
    const choices = shuffleChoices([
      {
        label: '"So you have no idea how it happened—can we fix the machine to send me home?"',
        onSelect: () => {
          gameState.unlockPhrase('faintest_notion');
          gameState.setStage('workshop_met_clockmaker');
          gameState.openDialogue({
            speaker: 'Mr. Aldridge',
            role: 'Eccentric Clockmaker',
            portraitUrl: 'assets/sprites/npc_clockmaker.png',
            textHtml:
              '"Precisely! My Chronometer scattered four vital parts across 1843 London: the <strong>Primary Brass Gear</strong>, <strong>Brass Screws</strong>, <strong>Crank Handle</strong>, and <strong>Power Regulator</strong>. First, visit <strong>Mrs. Whitaker at the Victorian General Store</strong> for the Brass Gear!"',
            choices: [{ label: "I'll visit the General Store right away!", onSelect: () => gameState.closeDialogue() }],
          });
        },
      },
      {
        label: '"You mean you have a tiny sewing needle?"',
        onSelect: () => {
          this.clockmakerNotionStep(
            'Mr. Aldridge taps his goggles: "Not sewing notions! Listen to how I\'m scratching my head in bewilderment—\'I haven\'t the faintest notion\' means I don\'t have the slightest idea!"'
          );
        },
      },
      {
        label: '"So you know the exact secret formula already?"',
        onSelect: () => {
          this.clockmakerNotionStep(
            'Mr. Aldridge waves his wrench: "Quite the opposite! Notice the word \'haven\'t\'—I haven\'t even the faintest idea how the book pulled you into 1843!"'
          );
        },
      },
    ]);

    gameState.openDialogue({
      speaker: 'Mr. Aldridge',
      role: 'Eccentric Clockmaker',
      portraitUrl: 'assets/sprites/npc_clockmaker.png',
      textHtml:
        retryHint ||
        '"Bless my escapement! A visitor from 2026? <span class="vocab-highlight">I haven\'t the faintest notion</span> how my broken Chronometer pulled you through a book, yet here you stand!"',
      clue: 'He scratches his head in puzzlement while admitting he cannot explain how the time-travel occurred.',
      choices,
    });
  }

  private interactTimeMachine(): void {
    const st = gameState.stage;
    if (['has_brass_gear', 'ch2_has_screws', 'ch3_has_crank', 'ch4_has_regulator', 'ch5_final_calibration'].includes(st)) {
      sound.play('gear_clunk', 0.55);
      gameState.openRepairPanel(gameState.inferRepairMode());
      return;
    }

    sound.play('clock_tick', 0.5);
    const installedCount = Math.min(4, gameState.installedParts.length);
    gameState.openDialogue({
      speaker: 'The Brass Chronometer',
      role: `Time Machine (${installedCount}/4 Parts Installed)`,
      portraitUrl: 'assets/sprites/prop_time_machine.png',
      textHtml:
        installedCount === 0
          ? 'An intricate brass-and-mahogany contraption with copper pipes and ivory gauges. Its central hexagonal drive shaft is empty—speak with Mr. Aldridge to begin finding the missing parts!'
          : `So far you have installed <strong>${installedCount} of 4</strong> major components. Check your Current Objective in the top-left to gather the next component from 1843 London!`,
      choices: [{ label: 'Step back', onSelect: () => gameState.closeDialogue() }],
    });
  }

  // ---- Chapter 1 General Store ----
  private talkToShopkeeper(): void {
    if (['study_inspect', 'street_arrive', 'street_talked_resident'].includes(gameState.stage)) {
      gameState.openDialogue({
        speaker: 'Mrs. Whitaker',
        role: 'General Store Shopkeeper',
        portraitUrl: 'assets/sprites/npc_shopkeeper.png',
        textHtml:
          '"Welcome in from the snow! If you\'re looking for Mr. Aldridge\'s brass gear, speak with the clockmaker next door first so you know what he needs!"',
        choices: [{ label: "I'll check with Mr. Aldridge first", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    if (gameState.stage === 'workshop_met_clockmaker') {
      gameState.setStage('store_task_1');
      gameState.openDialogue({
        speaker: 'Mrs. Whitaker',
        role: 'General Store Shopkeeper',
        portraitUrl: 'assets/sprites/npc_shopkeeper.png',
        textHtml:
          '"Ah, Mr. Aldridge sent you for his shiny brass gear! Help me pack three winter orders and it\'s yours. First, fetch the <strong>parcel beside the <span class="vocab-highlight">hearth</span></strong>—careful not to grab the heavy coal bucket next to it!"',
        clue: 'Look on the left side of the store where the warm fireplace embers glow.',
        choices: [{ label: "I'll look for the parcel by the hearth!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    const carriedStoreItems = ['parcel', 'scuttle', 'ledger', 'candlestick'].filter((id) =>
      gameState.hasItem(id)
    );

    if (gameState.stage === 'store_task_1') {
      if (gameState.hasItem('parcel')) {
        gameState.removeItem('parcel');
        gameState.unlockPhrase('hearth');
        gameState.setStage('store_task_2');
        gameState.openDialogue({
          speaker: 'Mrs. Whitaker',
          role: 'General Store Shopkeeper',
          portraitUrl: 'assets/sprites/npc_shopkeeper.png',
          textHtml:
            '"Splendid! You found the parcel beside the warm brick <strong>hearth</strong>! Second favor: please bring me the account book from my <span class="vocab-highlight">counting-house</span> desk, where I tally shillings and pence."',
          clue: 'Look on the right side of the shop for the slant-top writing desk where accounts are tallied.',
          choices: [{ label: "I'll fetch the counting-house ledger!", onSelect: () => gameState.closeDialogue() }],
        });
        return;
      }
      if (carriedStoreItems.length > 0) {
        const wrongId = carriedStoreItems[0];
        gameState.removeItem(wrongId);
        gameState.openDialogue({
          speaker: 'Mrs. Whitaker',
          role: 'General Store Shopkeeper',
          portraitUrl: 'assets/sprites/npc_shopkeeper.png',
          textHtml: `"That's the ${ITEMS[wrongId].name}, dear, not the parcel! Look on the left beside the glowing brick fireplace—that warm fireside area is called the <strong>hearth</strong>."`,
          choices: [{ label: "Got it, I'll look beside the hearth!", onSelect: () => gameState.closeDialogue() }],
        });
        return;
      }
      gameState.openDialogue({
        speaker: 'Mrs. Whitaker',
        role: 'General Store Shopkeeper',
        portraitUrl: 'assets/sprites/npc_shopkeeper.png',
        textHtml: '"Remember: fetch the <strong>parcel beside the <span class="vocab-highlight">hearth</span></strong> over on the left where the fire crackles!"',
        choices: [{ label: "I'll go grab it!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    if (gameState.stage === 'store_task_2') {
      if (gameState.hasItem('ledger')) {
        gameState.removeItem('ledger');
        gameState.unlockPhrase('counting_house');
        gameState.setStage('store_task_3');
        gameState.openDialogue({
          speaker: 'Mrs. Whitaker',
          role: 'General Store Shopkeeper',
          portraitUrl: 'assets/sprites/npc_shopkeeper.png',
          textHtml:
            '"Thank you kindly! One last errand: a family down the lane is <span class="vocab-highlight">destitute</span> this freezing winter, left with neither fuel nor light. Bring me something from my counter that will give them warm light tonight."',
          clue: 'Think about what someone with "neither fuel nor light" needs most to brighten a dark room.',
          choices: [{ label: "I'll find something to give them light!", onSelect: () => gameState.closeDialogue() }],
        });
        return;
      }
      if (carriedStoreItems.length > 0) {
        const wrongId = carriedStoreItems[0];
        gameState.removeItem(wrongId);
        gameState.openDialogue({
          speaker: 'Mrs. Whitaker',
          role: 'General Store Shopkeeper',
          portraitUrl: 'assets/sprites/npc_shopkeeper.png',
          textHtml: `"That's the ${ITEMS[wrongId].name}! I need the thick leather account book from my wooden writing desk on the right—my <strong>counting-house</strong> corner."`,
          choices: [{ label: "I'll check the wooden writing desk!", onSelect: () => gameState.closeDialogue() }],
        });
        return;
      }
      gameState.openDialogue({
        speaker: 'Mrs. Whitaker',
        role: 'General Store Shopkeeper',
        portraitUrl: 'assets/sprites/npc_shopkeeper.png',
        textHtml: '"Look on the slant-top wooden writing desk on the right—my <span class="vocab-highlight">counting-house</span> corner—and bring me the ledger!"',
        choices: [{ label: "I'll fetch it now!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    if (gameState.stage === 'store_task_3') {
      if (gameState.hasItem('candlestick')) {
        gameState.removeItem('candlestick');
        gameState.unlockPhrase('destitute');
        gameState.addItem('brass_gear');
        gameState.setStage('has_brass_gear');
        sound.play('discover', 0.85);
        gameState.openDialogue({
          speaker: 'Mrs. Whitaker',
          role: 'General Store Shopkeeper',
          portraitUrl: 'assets/sprites/npc_shopkeeper.png',
          textHtml:
            '"Bless your thoughtful heart! This fresh tallow candlestick will keep a <strong>destitute</strong> family\'s room bright tonight. Here is Mr. Aldridge\'s <strong>Primary Brass Gear</strong>—safely in your satchel!"',
          choices: [{ label: "Thank you! Back to the Clockmaker's Workshop!", onSelect: () => gameState.closeDialogue() }],
        });
        return;
      }
      if (carriedStoreItems.length > 0) {
        const wrongId = carriedStoreItems[0];
        gameState.removeItem(wrongId);
        gameState.openDialogue({
          speaker: 'Mrs. Whitaker',
          role: 'General Store Shopkeeper',
          portraitUrl: 'assets/sprites/npc_shopkeeper.png',
          textHtml: `"The ${ITEMS[wrongId].name} won't light a dark room! Look on the center wooden counter for a fresh candle!"`,
          choices: [{ label: "I'll check the counter!", onSelect: () => gameState.closeDialogue() }],
        });
        return;
      }
      gameState.openDialogue({
        speaker: 'Mrs. Whitaker',
        role: 'General Store Shopkeeper',
        portraitUrl: 'assets/sprites/npc_shopkeeper.png',
        textHtml: '"Find something on the center counter that will give warm light to a <span class="vocab-highlight">destitute</span> family left with neither fuel nor light."',
        choices: [{ label: "I'll look on the counter!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    gameState.openDialogue({
      speaker: 'Mrs. Whitaker',
      role: 'General Store Shopkeeper',
      portraitUrl: 'assets/sprites/npc_shopkeeper.png',
      textHtml: '"Always a pleasure to see you, young traveller! Keep warm out in the snow!"',
      choices: [{ label: 'Thank you, Mrs. Whitaker!', onSelect: () => gameState.closeDialogue() }],
    });
  }

  private inspectStoreItem(itemId: 'parcel' | 'scuttle' | 'ledger' | 'candlestick'): void {
    const item = ITEMS[itemId];
    const inStoreQuest = ['store_task_1', 'store_task_2', 'store_task_3'].includes(gameState.stage);
    const clues: Record<string, string> = {
      parcel: 'A brown paper parcel tied neatly with twine and sealed with red wax, resting right beside the glowing brick fireplace hearth.',
      scuttle: 'A heavy hammered-iron bucket brimming with dark lumps of coal, sitting on the left side of the fireplace.',
      ledger: 'A thick leather-bound account book with a feather quill resting on the slant-top counting-house desk, full of shillings and pence.',
      candlestick: 'A polished brass saucer candlestick holding a fresh tallow candle—just the thing to brighten a cold, dark room.',
    };
    const choices: DialogueChoice[] = [];
    if (inStoreQuest) {
      choices.push({
        label: `Pick up ${item.name} and bring to Mrs. Whitaker`,
        onSelect: () => {
          for (const k of ['parcel', 'scuttle', 'ledger', 'candlestick']) gameState.removeItem(k);
          gameState.addItem(itemId);
          sound.play('ui_click', 0.7);
          gameState.closeDialogue();
          gameState.showToast(`Picked up ${item.name} — bring it to Mrs. Whitaker!`);
        },
      });
    }
    choices.push({ label: 'Leave it here', onSelect: () => gameState.closeDialogue() });
    gameState.openDialogue({
      speaker: item.name,
      role: 'General Store Inspection',
      portraitUrl: item.iconPath,
      textHtml: clues[itemId],
      choices,
    });
  }

  // ==================== CHAPTER 2: THE NEWSPAPER BOY'S SECRET ====================

  private talkToNewsboy(): void {
    const st = gameState.stage;
    if (gameState.getChapterNumber() < 2) {
      gameState.openDialogue({
        speaker: 'Toby',
        role: 'London Newspaper Boy (1843)',
        portraitUrl: 'assets/sprites/npc_newsboy.png',
        textHtml:
          '"Extra! Extra! Snowstorms across Westminster! Help Mr. Aldridge with his first brass gear first—then come back, \'cause I\'ve got a real mystery message for you!"',
        choices: [{ label: "I'll be right back after Chapter 1, Toby!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    if (st === 'ch2_meet_newsboy') {
      gameState.setStage('ch2_find_scraps');
      gameState.openDialogue({
        speaker: 'Toby',
        role: 'London Newspaper Boy (1843)',
        portraitUrl: 'assets/sprites/npc_newsboy.png',
        textHtml:
          `"Oi, ${gameState.customization.name}! A gust of winter wind ripped a secret brass-stamped note right out of my hand! It mentions a hidden package AND I've got a <strong>Set of Brass Screws</strong> for Mr. Aldridge if you help me! Find the <strong>3 torn scraps</strong> blown along London Street and bring 'em back here!"`,
        clue: 'Look along the snowy cobblestones near the gaslamp, the clockmaker\'s window, and the general store window.',
        choices: [{ label: "I'll find all 3 torn scraps!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    if (st === 'ch2_find_scraps') {
      gameState.openDialogue({
        speaker: 'Toby',
        role: 'London Newspaper Boy (1843)',
        portraitUrl: 'assets/sprites/npc_newsboy.png',
        textHtml: `"You've found <strong>${gameState.collectedScraps.length} of 3</strong> torn message scraps so far! Check near the gaslamp, the clockmaker's window, and down by the general store!"`,
        choices: [{ label: "I'll keep searching!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    if (st === 'ch2_decode_message') {
      gameState.openDialogue({
        speaker: 'Toby',
        role: 'London Newspaper Boy (1843)',
        portraitUrl: 'assets/sprites/npc_newsboy.png',
        textHtml:
          '"Brilliant—you caught all 3 torn scraps! Trouble is, they\'re packed with tricky words like <em>post-haste</em>, <em>fortnight</em>, and <em>farthing</em>. Let\'s lay them out and piece the meaning together!"',
        choices: [
          {
            label: 'Reconstruct the Secret Message',
            onSelect: () => {
              gameState.closeDialogue();
              gameState.openLanguagePuzzle('ch2_message');
            },
          },
          { label: 'Give me a second', onSelect: () => gameState.closeDialogue() },
        ],
      });
      return;
    }

    if (st === 'ch2_find_package') {
      if (gameState.hasItem('hidden_package')) {
        gameState.removeItem('hidden_package');
        gameState.addItem('brass_screws');
        gameState.setStage('ch2_has_screws');
        sound.play('discover', 0.85);
        gameState.openDialogue({
          speaker: 'Toby',
          role: 'London Newspaper Boy (1843)',
          portraitUrl: 'assets/sprites/npc_newsboy.png',
          textHtml:
            '"Blimey—you found the brass-bound package right beneath the bakery awning! And look what was tucked inside for Mr. Aldridge: a complete <strong>Set of Brass Screws</strong>! Hurry back to his workshop to fasten them in!"',
          choices: [{ label: "Thanks, Toby! Back to Mr. Aldridge's Workshop!", onSelect: () => gameState.closeDialogue() }],
        });
        return;
      }
      gameState.openDialogue({
        speaker: 'Toby',
        role: 'London Newspaper Boy (1843)',
        portraitUrl: 'assets/sprites/npc_newsboy.png',
        textHtml: '"Remember what we decoded! Walk right to the <strong>Bakery Awning</strong> on the far right side of the street to grab the hidden package!"',
        choices: [{ label: "I'll check beneath the Bakery Awning!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    gameState.openDialogue({
      speaker: 'Toby',
      role: 'London Newspaper Boy (1843)',
      portraitUrl: 'assets/sprites/npc_newsboy.png',
      textHtml: `"Extra! Extra! ${gameState.customization.name} cracks the London code! Good luck fixing the rest of that Time Machine!"`,
      choices: [{ label: 'See you around, Toby!', onSelect: () => gameState.closeDialogue() }],
    });
  }

  private collectStreetScrap(scrapId: string): void {
    sound.play('paper_rustle', 0.78);
    gameState.collectScrap(scrapId);
    const n = gameState.collectedScraps.length;
    if (n >= 3) {
      sound.play('discover', 0.75);
      gameState.showToast('All 3 torn scraps collected! Return to Toby to decode the message!');
    } else {
      gameState.showToast(`Collected torn message scrap (${n}/3)!`);
    }
  }

  private collectHiddenPackage(): void {
    sound.play('discover', 0.8);
    gameState.addItem('hidden_package');
    gameState.showToast('Found the Hidden Brass-Bound Package! Bring it back to Toby!');
  }

  // ==================== CHAPTER 3: THE TAILOR'S TROUBLE ====================

  private talkToTailor(): void {
    const st = gameState.stage;
    if (gameState.getChapterNumber() < 3) {
      gameState.openDialogue({
        speaker: 'Mr. Samuel Osei',
        role: 'Master Tailor (1843)',
        portraitUrl: 'assets/sprites/npc_tailor.png',
        textHtml:
          '"Good evening, young friend! Welcome to Osei Bespoke Tailoring. Finish installing your Brass Screws at Mr. Aldridge\'s workshop first, then stop back—I have an antique brass crank handle you may need!"',
        choices: [{ label: "I'll return once the screws are installed!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    if (st === 'ch3_visit_tailor') {
      gameState.setStage('ch3_investigate_shop');
      gameState.openDialogue({
        speaker: 'Mr. Samuel Osei',
        role: 'Master Tailor (1843)',
        portraitUrl: 'assets/sprites/npc_tailor.png',
        textHtml:
          `"Ah, ${gameState.customization.name}! I do have Mr. Aldridge's <strong>Brass Crank Handle</strong>, but I'm caught in a dreadful misunderstanding with Lady Clara Pemberton. She grew quite <span class="vocab-highlight">indignant</span> thinking I forgot her winter coat, and worried I'd sound <span class="vocab-highlight">impertinent</span> if I argued back! Please inspect the <strong>Order Slip</strong> on my cutting table and the <strong>Fabric Ledger</strong> on the right counter!"`,
        clue: 'Inspect both written clues in the shop and speak with Lady Pemberton to see both sides.',
        choices: [{ label: "I'll inspect the Order Slip and Fabric Ledger!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    if (st === 'ch3_investigate_shop') {
      gameState.openDialogue({
        speaker: 'Mr. Samuel Osei',
        role: 'Master Tailor (1843)',
        portraitUrl: 'assets/sprites/npc_tailor.png',
        textHtml: `"You've checked <strong>${gameState.tailorCluesFound.length} of 2</strong> written clues. Be sure to inspect both the <strong>Smudged Order Slip</strong> on the center table and the <strong>Fabric Swatch Ledger</strong> on the right counter!"`,
        choices: [{ label: "I'll check both clues!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    if (st === 'ch3_resolve_dispute') {
      gameState.openDialogue({
        speaker: 'Mr. Samuel Osei',
        role: 'Master Tailor (1843)',
        portraitUrl: 'assets/sprites/npc_tailor.png',
        textHtml:
          '"You spotted the ink smudge! Help me phrase a respectful, clear explanation so Lady Pemberton feels heard and we can turn this tension back into warm <span class="vocab-highlight">mirth</span>!"',
        choices: [
          {
            label: 'Arrange a Respectful Response',
            onSelect: () => {
              gameState.closeDialogue();
              gameState.openLanguagePuzzle('ch3_tailor');
            },
          },
          { label: 'Let me think a moment', onSelect: () => gameState.closeDialogue() },
        ],
      });
      return;
    }

    gameState.openDialogue({
      speaker: 'Mr. Samuel Osei',
      role: 'Master Tailor (1843)',
      portraitUrl: 'assets/sprites/npc_tailor.png',
      textHtml: '"With patience and careful word choice, even a frosty misunderstanding melts into laughter! Best of luck with that Brass Crank Handle!"',
      choices: [{ label: 'Thank you, Mr. Osei!', onSelect: () => gameState.closeDialogue() }],
    });
  }

  private talkToCustomer(): void {
    const resolved = gameState.getChapterNumber() > 3 || gameState.stage === 'ch3_has_crank';
    gameState.openDialogue({
      speaker: 'Lady Clara Pemberton',
      role: 'Tailor Shop Customer',
      portraitUrl: 'assets/sprites/npc_customer.png',
      textHtml: resolved
        ? '"What a relief—and what exquisite stitching on my emerald wool cloak! Thank you for listening carefully instead of jumping to harsh words. Truly a moment of holiday mirth!"'
        : '"Hmph! I am rather <span class="vocab-highlight">indignant</span>—my receipt says the 12th, yet it seems nobody checked! Mind you, I appreciate polite manners; I simply want to know what happened to my emerald winter coat!"',
      clue: 'She is upset because she feels unheard—check the cutting table Order Slip and right-counter Fabric Ledger!',
      choices: [{ label: "We'll sort this out politely, Lady Pemberton!", onSelect: () => gameState.closeDialogue() }],
    });
  }

  private inspectTailorClue(clueId: 'order_slip' | 'fabric_ledger'): void {
    sound.play('paper_rustle', 0.72);
    if (gameState.stage === 'ch3_visit_tailor') gameState.setStage('ch3_investigate_shop');
    gameState.markTailorClue(clueId);

    const text =
      clueId === 'order_slip'
        ? 'A paper order slip on the cutting table. A stray drop of wet ink smudged the numeral <strong>"12th"</strong> so it looked like <strong>"17th"</strong>!'
        : 'Mr. Osei\'s neat fabric swatch ledger shows: <em>"Lady Clara Pemberton — Emerald Wool Winter Coat — FINISHED &amp; pressed on Dec. 11th, awaiting collection!"</em>';

    gameState.openDialogue({
      speaker: clueId === 'order_slip' ? 'Smudged Order Slip' : 'Fabric Swatch Ledger',
      role: `Tailor Shop Clue (${gameState.tailorCluesFound.length}/2)`,
      portraitUrl: clueId === 'order_slip' ? 'assets/sprites/icon_parcel.png' : 'assets/sprites/icon_ledger.png',
      textHtml: text,
      choices: [
        {
          label:
            gameState.tailorCluesFound.length >= 2
              ? 'Speak with Mr. Osei to resolve the dispute!'
              : 'Look for the other clue',
          onSelect: () => gameState.closeDialogue(),
        },
      ],
    });
  }

  // ==================== CHAPTER 4: THE VOICES OF LONDON ====================

  private talkToMaeve(): void {
    if (gameState.stage === 'ch4_visit_square') gameState.setStage('ch4_interview_locals');
    gameState.markInterviewed('maeve');
    gameState.openDialogue({
      speaker: "Maeve O'Connor",
      role: 'Bookstall Keeper (Irish-British Dialect)',
      portraitUrl: 'assets/sprites/npc_bookstall.png',
      voiceUrl: 'assets/audio/vo_maeve.mp3',
      textHtml:
        '"Bitterly cold out tonight, isn\'t it? Pull on a thick woollen <span class="vocab-highlight">jumper</span> and come warm yourself with a <span class="vocab-highlight">biscuit</span> by the stall!"<br/><br/><em>She smiles: "In 2026 America you might say \'sweater\' and \'cookie,\' while across Britain and Ireland people still say \'jumper\' and \'biscuit\'—and every region has its own lilting voice!"</em>',
      clue: 'Notice how everyday vocabulary differs between British and American English—and how regional accents vary across Britain.',
      choices: [{ label: 'Thank you, Maeve!', onSelect: () => gameState.closeDialogue() }],
    });
  }

  private talkToArtie(): void {
    if (gameState.stage === 'ch4_visit_square') gameState.setStage('ch4_interview_locals');
    gameState.markInterviewed('artie');
    gameState.openDialogue({
      speaker: 'Arthur "Artie" Finch',
      role: 'East London Porter (1843 Cockney Dialect)',
      portraitUrl: 'assets/sprites/npc_porter.png',
      voiceUrl: 'assets/audio/vo_artie.mp3',
      textHtml:
        '"Right you are, young friend! A <span class="vocab-highlight">queer</span> sight it is seeing snow this thick for just tuppence a loaf, eh?"<br/><br/><em>Artie chuckles: "Back here in 1843—just like in Dickens\'s books—folks say \'queer\' to mean strange or unusual! Even inside London alone, East End porters and Westminster scholars don\'t talk the same!"</em>',
      clue: 'In 1843 English, "queer" meant "strange or unusual"—showing how word meanings evolve over time.',
      choices: [{ label: 'Fascinating—thanks, Artie!', onSelect: () => gameState.closeDialogue() }],
    });
  }

  private talkToEvelyn(): void {
    const st = gameState.stage;
    if (gameState.getChapterNumber() < 4) {
      gameState.openDialogue({
        speaker: 'Dr. Evelyn Mensah',
        role: 'London Scholar & Antiquarian',
        portraitUrl: 'assets/sprites/npc_scholar.png',
        textHtml:
          '"Welcome to Covent Market Square! Finish installing your Brass Crank Handle at Mr. Aldridge\'s workshop first—then come back to investigate the Voices of London for the Power Regulator!"',
        choices: [{ label: "I'll be back in Chapter 4, Dr. Mensah!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    if (st === 'ch4_visit_square') gameState.setStage('ch4_interview_locals');
    gameState.markInterviewed('evelyn');

    if (gameState.stage === 'ch4_voice_challenge') {
      gameState.openDialogue({
        speaker: 'Dr. Evelyn Mensah',
        role: 'London Scholar & Antiquarian',
        portraitUrl: 'assets/sprites/npc_scholar.png',
        voiceUrl: 'assets/audio/vo_evelyn.mp3',
        textHtml:
          '"Language is never frozen in amber. Even across one city, every neighbourhood carries its own music—and true <span class="vocab-highlight">benevolence</span> speaks in every accent."<br/><br/>"You\'ve spoken with all three of us! Ready to complete the <strong>Voices of London Listening Lab</strong> to earn the <strong>Power Regulator</strong>?"',
        choices: [
          {
            label: 'Open the Voices of London Listening Lab',
            onSelect: () => {
              gameState.closeDialogue();
              gameState.openLanguagePuzzle('ch4_voices');
            },
          },
          { label: 'Let me replay the conversations first', onSelect: () => gameState.closeDialogue() },
        ],
      });
      return;
    }

    if (gameState.stage === 'ch4_interview_locals') {
      gameState.openDialogue({
        speaker: 'Dr. Evelyn Mensah',
        role: 'London Scholar & Antiquarian',
        portraitUrl: 'assets/sprites/npc_scholar.png',
        voiceUrl: 'assets/audio/vo_evelyn.mp3',
        textHtml:
          `"Language is never frozen in amber—and true <span class="vocab-highlight">benevolence</span> speaks in every accent! Before I hand over the <strong>Power Regulator</strong>, speak with Maeve and Artie too so you've heard all 3 voices (${gameState.interviewedLocals.length}/3 interviewed)!"`,
        choices: [{ label: "I'll speak with everyone in the square!", onSelect: () => gameState.closeDialogue() }],
      });
      return;
    }

    gameState.openDialogue({
      speaker: 'Dr. Evelyn Mensah',
      role: 'London Scholar & Antiquarian',
      portraitUrl: 'assets/sprites/npc_scholar.png',
      textHtml: '"Take that Power Regulator safely back to Mr. Aldridge\'s workshop—2026 is waiting for you!"',
      choices: [{ label: 'Thank you, Dr. Mensah!', onSelect: () => gameState.closeDialogue() }],
    });
  }
}
