import Phaser from 'phaser';
import { AdventureScene } from './scenes/AdventureScene';
import { HudOverlayController } from './ui/hudOverlay';
import { gameState } from './state/gameState';
import { sound } from './audio';
import { platform } from './platform';
import { LocationId, MissionStage, RepairMode } from './types';

async function boot(): Promise<void> {
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 600)),
    ]);
  } catch {
    // proceed
  }

  await gameState.hydrate();
  sound.updateSettings(gameState.audioSettings);

  const hud = new HudOverlayController();
  const adventureScene = new AdventureScene();
  adventureScene.setHud(hud);

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#140d0a',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    audio: {
      noAudio: true,
    },
    scene: [adventureScene],
  };

  const phaserGame = new Phaser.Game(config);

  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Safe audio cleanup on unload
  window.addEventListener('pagehide', () => {
    sound.close();
  });

  platform.registerAutoSave(() => ({
    lost_in_london_1843_v1: gameState.toSaveData(),
  }));

  window.game = {
    get state() {
      return {
        screen: gameState.screen,
        score: gameState.getScore(),
        lives: 3,
        chapter: gameState.getChapterNumber(),
        location: gameState.location,
        stage: gameState.stage,
        discoveredPhrases: gameState.discoveredPhrases.length,
        inventoryCount: gameState.inventoryIds.length,
        installedParts: gameState.installedParts.length,
        repairOpen: gameState.repairOpen,
        dialogueOpen: gameState.dialogueOpen,
        customizerOpen: gameState.customizerOpen,
        puzzleOpen: gameState.puzzleOpen,
        playerName: gameState.customization.name,
        player: {
          x: Math.round(gameState.playerX),
          y: Math.round(gameState.playerY),
        },
      };
    },
    sim(seconds: number) {
      adventureScene.simStep(seconds);
    },
    pause() {
      phaserGame.scene.pause('AdventureScene');
    },
    resume() {
      phaserGame.scene.resume('AdventureScene');
    },
    openRepairForTest(mode: RepairMode = 'gear') {
      gameState.screen = 'playing';
      gameState.setLocation('workshop', 1080);
      gameState.openRepairPanel(mode);
    },
    jumpToLocation(loc: LocationId) {
      gameState.screen = 'playing';
      gameState.setLocation(loc, loc === 'study' ? 460 : loc === 'store' ? 1200 : 720);
    },
    setStageForTest(stage: MissionStage) {
      gameState.setStage(stage);
    },
  };
}

void boot();
