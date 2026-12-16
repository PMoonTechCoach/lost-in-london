import { gameState } from '../state/gameState';
import { sound } from '../audio';
import { ITEMS, PHRASEBOOK_ENTRIES } from '../data/storyData';
import { DialoguePayload, LanguagePuzzleMode, PhrasebookEntry, RepairMode } from '../types';
import { RepairPanelController } from './repairPanel';
import { LanguagePuzzleController } from './languagePuzzleModal';

export class HudOverlayController {
  private titleOverlay: HTMLElement;
  private titleNameInput: HTMLInputElement | null;
  private objectiveCard: HTMLElement;
  private objectiveText: HTMLElement;
  private chapterPill: HTMLElement;
  private locationPill: HTMLElement;
  private hudActions: HTMLElement;
  private inventoryBar: HTMLElement;
  private inventorySlots: HTMLElement;
  private controlsChip: HTMLElement;
  private phraseBadge: HTMLElement;
  private btnAudio: HTMLElement;
  private btnContinue: HTMLElement;

  private dialogueOverlay: HTMLElement;
  private dialoguePortraitWrap: HTMLElement;
  private dialoguePortraitImg: HTMLImageElement;
  private dialogueSpeakerName: HTMLElement;
  private dialogueSpeakerRole: HTMLElement;
  private dialogueVoiceBtn: HTMLButtonElement;
  private dialogueStopBtn: HTMLButtonElement;
  private dialogueText: HTMLElement;
  private dialogueSubtitlesOff: HTMLElement;
  private dialogueClue: HTMLElement;
  private dialogueChoices: HTMLElement;
  private activeDialoguePayload: DialoguePayload | null = null;

  private phrasebookModal: HTMLElement;
  private phrasebookList: HTMLElement;
  private helpModal: HTMLElement;
  private audioModal: HTMLElement;
  private completeModal: HTMLElement;
  private completeSummary: HTMLElement;
  private toastBanner: HTMLElement;
  private portalFlash: HTMLElement;

  // Audio settings controls
  private sliderMaster: HTMLInputElement;
  private sliderMusic: HTMLInputElement;
  private sliderDialogue: HTMLInputElement;
  private sliderSfx: HTMLInputElement;
  private valMaster: HTMLElement;
  private valMusic: HTMLElement;
  private valDialogue: HTMLElement;
  private valSfx: HTMLElement;
  private btnAudioMute: HTMLButtonElement;
  private btnAudioSubtitles: HTMLButtonElement;
  private btnAudioReplayLast: HTMLButtonElement;

  private toastTimer = 0;
  public repairPanel: RepairPanelController;
  public languagePuzzle: LanguagePuzzleController;

  constructor() {
    this.titleOverlay = document.getElementById('title-overlay')!;
    this.titleNameInput = document.getElementById('title-name-input') as HTMLInputElement | null;
    this.objectiveCard = document.getElementById('objective-card')!;
    this.objectiveText = document.getElementById('objective-text')!;
    this.chapterPill = document.getElementById('chapter-pill')!;
    this.locationPill = document.getElementById('location-pill')!;
    this.hudActions = document.getElementById('hud-actions')!;
    this.inventoryBar = document.getElementById('inventory-bar')!;
    this.inventorySlots = document.getElementById('inventory-slots')!;
    this.controlsChip = document.getElementById('controls-chip')!;
    this.phraseBadge = document.getElementById('phrase-badge')!;
    this.btnAudio = document.getElementById('btn-audio-settings')!;
    this.btnContinue = document.getElementById('btn-continue-game')!;

    this.dialogueOverlay = document.getElementById('dialogue-overlay')!;
    this.dialoguePortraitWrap = document.getElementById('dialogue-portrait-wrap')!;
    this.dialoguePortraitImg = document.getElementById('dialogue-portrait-img') as HTMLImageElement;
    this.dialogueSpeakerName = document.getElementById('dialogue-speaker-name')!;
    this.dialogueSpeakerRole = document.getElementById('dialogue-speaker-role')!;
    this.dialogueVoiceBtn = document.getElementById('btn-dialogue-voice') as HTMLButtonElement;
    this.dialogueStopBtn = document.getElementById('btn-dialogue-stop') as HTMLButtonElement;
    this.dialogueText = document.getElementById('dialogue-text')!;
    this.dialogueSubtitlesOff = document.getElementById('dialogue-subtitles-off')!;
    this.dialogueClue = document.getElementById('dialogue-clue')!;
    this.dialogueChoices = document.getElementById('dialogue-choices')!;

    this.phrasebookModal = document.getElementById('phrasebook-modal')!;
    this.phrasebookList = document.getElementById('phrasebook-list')!;
    this.helpModal = document.getElementById('help-modal')!;
    this.audioModal = document.getElementById('audio-settings-modal')!;
    this.completeModal = document.getElementById('complete-modal')!;
    this.completeSummary = document.getElementById('complete-summary')!;
    this.toastBanner = document.getElementById('toast-banner')!;
    this.portalFlash = document.getElementById('portal-flash')!;

    this.sliderMaster = document.getElementById('slider-master-vol') as HTMLInputElement;
    this.sliderMusic = document.getElementById('slider-music-vol') as HTMLInputElement;
    this.sliderDialogue = document.getElementById('slider-dialogue-vol') as HTMLInputElement;
    this.sliderSfx = document.getElementById('slider-sfx-vol') as HTMLInputElement;
    this.valMaster = document.getElementById('val-master-vol')!;
    this.valMusic = document.getElementById('val-music-vol')!;
    this.valDialogue = document.getElementById('val-dialogue-vol')!;
    this.valSfx = document.getElementById('val-sfx-vol')!;
    this.btnAudioMute = document.getElementById('btn-audio-mute-toggle') as HTMLButtonElement;
    this.btnAudioSubtitles = document.getElementById('btn-audio-subtitles-toggle') as HTMLButtonElement;
    this.btnAudioReplayLast = document.getElementById('btn-audio-replay-last') as HTMLButtonElement;

    this.repairPanel = new RepairPanelController();
    this.languagePuzzle = new LanguagePuzzleController();

    this.repairPanel.setCipherCallback((onSuccess) => {
      this.languagePuzzle.open('ch5_cipher', onSuccess);
    });

    if (this.titleNameInput && gameState.hasCustomized) {
      this.titleNameInput.value = gameState.customization.name;
    }

    this.bindUiEvents();
    this.bindStateEvents();
    this.syncAudioSettingsUi();
    this.updateAll();
  }

  private commitTitleName(): void {
    if (!this.titleNameInput) return;
    const val = this.titleNameInput.value.trim();
    if (val) {
      gameState.setPlayerName(val);
    }
  }

  private bindUiEvents(): void {
    document.getElementById('btn-start-game')?.addEventListener('click', () => {
      sound.unlock();
      sound.play('book_chime', 0.7);
      this.commitTitleName();
      this.titleOverlay.classList.add('hidden');
      gameState.startAdventure(false);
    });

    this.titleNameInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('btn-start-game')?.click();
      }
    });

    this.btnContinue.addEventListener('click', () => {
      sound.unlock();
      sound.play('book_chime', 0.7);
      this.commitTitleName();
      this.titleOverlay.classList.add('hidden');
      gameState.startAdventure(true);
    });

    document.getElementById('btn-phrasebook')?.addEventListener('click', () => {
      sound.unlock();
      sound.play('paper_rustle', 0.65);
      this.openPhrasebook();
    });

    document.getElementById('btn-close-phrasebook')?.addEventListener('click', () => {
      sound.play('ui_click');
      this.closeModals();
    });

    document.getElementById('btn-help')?.addEventListener('click', () => {
      sound.unlock();
      sound.play('ui_click');
      this.openHelp();
    });

    document.getElementById('btn-close-help')?.addEventListener('click', () => {
      sound.play('ui_click');
      this.closeModals();
    });

    document.getElementById('btn-help-ok')?.addEventListener('click', () => {
      sound.play('ui_click');
      this.closeModals();
    });

    document.getElementById('btn-reset-save')?.addEventListener('click', async () => {
      sound.play('ui_click');
      this.closeModals();
      await gameState.resetFresh(true);
      gameState.startAdventure(false);
    });

    // Audio Settings modal
    this.btnAudio.addEventListener('click', () => {
      sound.unlock();
      sound.play('ui_click');
      this.openAudioSettings();
    });

    document.getElementById('btn-close-audio')?.addEventListener('click', () => {
      sound.play('ui_click');
      this.closeModals();
    });

    const onSliderInput = () => {
      sound.unlock();
      const next = sound.updateSettings({
        masterVolume: Number(this.sliderMaster.value) / 100,
        musicVolume: Number(this.sliderMusic.value) / 100,
        dialogueVolume: Number(this.sliderDialogue.value) / 100,
        sfxVolume: Number(this.sliderSfx.value) / 100,
      });
      gameState.setAudioSettings(next);
      this.syncAudioSettingsUi();
    };
    this.sliderMaster.addEventListener('input', onSliderInput);
    this.sliderMusic.addEventListener('input', onSliderInput);
    this.sliderDialogue.addEventListener('input', onSliderInput);
    this.sliderSfx.addEventListener('input', onSliderInput);

    this.btnAudioMute.addEventListener('click', () => {
      sound.unlock();
      const next = sound.updateSettings({ muted: !sound.isMuted() });
      gameState.setAudioSettings(next);
      this.syncAudioSettingsUi();
    });

    this.btnAudioSubtitles.addEventListener('click', () => {
      sound.play('ui_click');
      const cur = gameState.audioSettings.subtitlesEnabled;
      const next = sound.updateSettings({ subtitlesEnabled: !cur });
      gameState.setAudioSettings(next);
      this.syncAudioSettingsUi();
      this.applySubtitleVisibility();
    });

    document.getElementById('btn-show-subtitles-inline')?.addEventListener('click', () => {
      sound.play('ui_click');
      const next = sound.updateSettings({ subtitlesEnabled: true });
      gameState.setAudioSettings(next);
      this.syncAudioSettingsUi();
      this.applySubtitleVisibility();
    });

    this.btnAudioReplayLast.addEventListener('click', () => {
      sound.unlock();
      if (!sound.hasLastDialogue()) {
        this.showToast('Speak with a character first to replay their dialogue!');
        return;
      }
      this.btnAudioReplayLast.textContent = '🔊 Speaking...';
      sound.replayLastDialogue(() => {
        this.btnAudioReplayLast.textContent = '🔊 Replay Last Dialogue';
      }, gameState.customization.preset);
    });

    document.getElementById('btn-audio-test-voice')?.addEventListener('click', () => {
      sound.unlock();
      sound.speakDialogue(
        'Mr. Aldridge',
        'Splendid! The Brass Chronometer acoustics are tuned and ready for 1843 London!',
        undefined,
        undefined,
        gameState.customization.preset
      );
    });

    // Dialogue Voice Replay & Stop
    this.dialogueVoiceBtn.addEventListener('click', () => {
      if (!this.activeDialoguePayload) return;
      this.playActiveDialogueVoice(this.activeDialoguePayload);
    });

    this.dialogueStopBtn.addEventListener('click', () => {
      sound.stopVoice();
      this.dialogueVoiceBtn.textContent = '🔊 Replay';
    });

    document.getElementById('btn-close-complete')?.addEventListener('click', () => {
      sound.play('ui_click');
      this.closeModals();
    });

    document.getElementById('btn-complete-explore')?.addEventListener('click', () => {
      sound.play('ui_click');
      this.closeModals();
    });

    document.getElementById('btn-complete-phrasebook')?.addEventListener('click', () => {
      sound.play('paper_rustle', 0.65);
      this.closeModals();
      this.openPhrasebook();
    });

    document.getElementById('btn-complete-replay')?.addEventListener('click', async () => {
      sound.play('book_chime');
      this.closeModals();
      await gameState.resetFresh(true);
      gameState.startAdventure(false);
    });

    window.addEventListener('keydown', (e) => {
      if (gameState.screen !== 'playing') return;
      if (e.code === 'Escape') {
        if (gameState.puzzleOpen) {
          this.languagePuzzle.close();
        } else if (gameState.repairOpen) {
          gameState.closeRepairPanel();
        } else if (gameState.modalOpen) {
          this.closeModals();
        }
        return;
      }
      if (gameState.repairOpen || gameState.dialogueOpen || gameState.puzzleOpen) {
        return;
      }
      if (e.code === 'KeyP') {
        sound.play('paper_rustle', 0.6);
        if (this.phrasebookModal.classList.contains('hidden')) this.openPhrasebook();
        else this.closeModals();
      } else if (e.code === 'KeyH') {
        sound.play('ui_click');
        if (this.helpModal.classList.contains('hidden')) this.openHelp();
        else this.closeModals();
      } else if (e.code === 'KeyM') {
        const next = sound.updateSettings({ muted: !sound.isMuted() });
        gameState.setAudioSettings(next);
        this.syncAudioSettingsUi();
        this.showToast(next.muted ? 'Audio Muted (Subtitles Active)' : 'Audio Unmuted');
      }
    });
  }

  private bindStateEvents(): void {
    gameState.on('stateChange', () => this.updateAll());
    gameState.on('audioSettingsChanged', () => this.syncAudioSettingsUi());
    gameState.on('toast', (msg: string) => this.showToast(msg));
    gameState.on('phraseUnlocked', (entry: PhrasebookEntry) => {
      sound.play('discover', 0.75);
      this.showToast(`Phrasebook Unlocked: "${entry.term}" — ${entry.modernMeaning}`);
    });
    gameState.on('openDialogue', (payload: DialoguePayload) => this.showDialogue(payload));
    gameState.on('closeDialogue', () => {
      sound.stopVoice();
      this.activeDialoguePayload = null;
      this.dialogueOverlay.classList.add('hidden');
    });
    gameState.on('openPuzzle', (mode: LanguagePuzzleMode) => {
      this.languagePuzzle.open(mode);
    });
    gameState.on('openRepair', (mode: RepairMode) => {
      this.closeModals();
      this.repairPanel.open(mode);
    });
    gameState.on('closeRepair', () => {
      this.repairPanel.close();
    });
    gameState.on('triggerReturnTo2026', () => {
      this.triggerPortalFlash(() => {
        gameState.setLocation('study', 960);
        this.openCompleteModal();
      });
    });
  }

  private syncAudioSettingsUi(): void {
    const s = gameState.audioSettings;
    this.sliderMaster.value = String(Math.round(s.masterVolume * 100));
    this.sliderMusic.value = String(Math.round(s.musicVolume * 100));
    this.sliderDialogue.value = String(Math.round(s.dialogueVolume * 100));
    this.sliderSfx.value = String(Math.round(s.sfxVolume * 100));

    this.valMaster.textContent = `${Math.round(s.masterVolume * 100)}%`;
    this.valMusic.textContent = `${Math.round(s.musicVolume * 100)}%`;
    this.valDialogue.textContent = `${Math.round(s.dialogueVolume * 100)}%`;
    this.valSfx.textContent = `${Math.round(s.sfxVolume * 100)}%`;

    this.btnAudioMute.textContent = s.muted ? '🔇 Muted (Click to Unmute)' : '🔊 Mute All';
    this.btnAudioSubtitles.textContent = s.subtitlesEnabled ? 'Subtitles: On' : 'Subtitles: Off';
    this.btnAudio.textContent = s.muted ? '🔇 Audio' : '🔊 Audio';
  }

  private applySubtitleVisibility(): void {
    const subsOn = gameState.audioSettings.subtitlesEnabled;
    this.dialogueText.classList.toggle('hidden', !subsOn);
    this.dialogueSubtitlesOff.classList.toggle('hidden', subsOn);
  }

  triggerPortalFlash(onMidpoint: () => void): void {
    sound.play('time_portal', 0.85);
    this.portalFlash.classList.add('active');
    setTimeout(() => {
      onMidpoint();
      setTimeout(() => {
        this.portalFlash.classList.remove('active');
      }, 320);
    }, 680);
  }

  private updateAll(): void {
    const playing = gameState.screen === 'playing';
    this.objectiveCard.classList.toggle('hidden', !playing);
    this.hudActions.classList.toggle('hidden', !playing);
    this.inventoryBar.classList.toggle('hidden', !playing);
    this.controlsChip.classList.toggle('hidden', !playing);

    if (!playing) {
      this.titleOverlay.classList.remove('hidden');
      this.btnContinue.classList.toggle('hidden', !gameState.hasSavedProgress);
    } else {
      this.titleOverlay.classList.add('hidden');
    }

    this.chapterPill.textContent = gameState.getChapterTitle();
    this.locationPill.textContent = gameState.getLocationLabel();
    this.objectiveText.textContent = gameState.getObjectiveText();
    this.phraseBadge.textContent = `${gameState.discoveredPhrases.length}/${PHRASEBOOK_ENTRIES.length}`;
    this.btnAudio.textContent = sound.isMuted() ? '🔇 Audio' : '🔊 Audio';

    if (window.matchMedia?.('(pointer: coarse)').matches) {
      this.controlsChip.textContent = 'Drag to look around  |  Tap glowing hotspots to interact';
    }

    this.renderInventory();
  }

  private renderInventory(): void {
    this.inventorySlots.innerHTML = '';
    if (gameState.inventoryIds.length === 0) {
      const span = document.createElement('span');
      span.className = 'inv-empty';
      span.textContent =
        gameState.installedParts.length > 0
          ? `Installed: ${Math.min(4, gameState.installedParts.length)}/4 machine parts`
          : 'Empty — explore to gather items';
      this.inventorySlots.appendChild(span);
      return;
    }

    for (const id of gameState.inventoryIds) {
      const item = ITEMS[id];
      if (!item) continue;
      const slot = document.createElement('button');
      slot.className = 'inv-slot';
      slot.type = 'button';
      slot.title = item.description;
      slot.innerHTML = `<img src="${item.iconPath}" alt="${item.name}" /><span>${item.name}</span>`;
      slot.addEventListener('click', () => {
        sound.play('ui_click');
        this.showToast(`${item.name}: ${item.description}`);
      });
      this.inventorySlots.appendChild(slot);
    }
  }

  private playActiveDialogueVoice(payload: DialoguePayload): void {
    const speechSource = payload.speechText || payload.textHtml;
    this.dialogueVoiceBtn.textContent = '🔊 Speaking...';
    sound.speakDialogue(
      payload.speaker,
      speechSource,
      payload.voiceUrl,
      () => {
        this.dialogueVoiceBtn.textContent = '🔊 Replay';
      },
      gameState.customization.preset
    );
  }

  private showDialogue(payload: DialoguePayload): void {
    sound.play('dialogue_blip', 0.35);
    this.activeDialoguePayload = payload;
    this.dialogueSpeakerName.textContent = payload.speaker;
    this.dialogueSpeakerRole.textContent = payload.role;
    this.dialogueSpeakerRole.classList.toggle('hidden', !payload.role);
    this.dialogueText.innerHTML = payload.textHtml;
    this.applySubtitleVisibility();

    // Always provide spoken dialogue & Replay / Stop controls
    this.dialogueVoiceBtn.classList.remove('hidden');
    this.dialogueStopBtn.classList.remove('hidden');
    this.playActiveDialogueVoice(payload);

    if (payload.portraitUrl) {
      this.dialoguePortraitWrap.classList.remove('hidden');
      this.dialoguePortraitImg.src = payload.portraitUrl;
      this.dialoguePortraitImg.alt = payload.speaker;
    } else {
      this.dialoguePortraitWrap.classList.add('hidden');
    }

    if (payload.clue) {
      this.dialogueClue.textContent = `Context Clue: ${payload.clue}`;
      this.dialogueClue.classList.remove('hidden');
    } else {
      this.dialogueClue.classList.add('hidden');
    }

    this.dialogueChoices.innerHTML = '';
    for (const choice of payload.choices) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = choice.label;
      btn.addEventListener('click', () => {
        sound.stopVoice();
        sound.play('ui_click', 0.5);
        choice.onSelect();
      });
      this.dialogueChoices.appendChild(btn);
    }

    this.dialogueOverlay.classList.remove('hidden');
  }

  private openPhrasebook(): void {
    gameState.modalOpen = true;
    this.helpModal.classList.add('hidden');
    this.audioModal.classList.add('hidden');
    this.completeModal.classList.add('hidden');
    this.phrasebookList.innerHTML = '';

    for (const entry of PHRASEBOOK_ENTRIES) {
      const unlocked = gameState.discoveredPhrases.includes(entry.id);
      const card = document.createElement('div');
      card.className = `phrase-card ${unlocked ? '' : 'locked'}`;
      if (unlocked) {
        card.innerHTML = `
          <div class="phrase-word">
            <span>${entry.term}</span>
            <span class="source-tag">Ch. ${entry.chapter} · ${entry.sourceLabel}</span>
          </div>
          <p class="phrase-meaning">${entry.modernMeaning}</p>
          <p class="phrase-detail"><strong>In 1843 London:</strong> ${entry.example}</p>
          <p class="phrase-detail"><strong>Context Clue:</strong> ${entry.contextEvidence}</p>
        `;
      } else {
        card.innerHTML = `
          <div class="phrase-word">
            <span>??? (Chapter ${entry.chapter})</span>
            <span class="source-tag">Undiscovered</span>
          </div>
          <p class="phrase-detail">Explore Chapter ${entry.chapter} in 1843 London and investigate context clues to unlock this expression.</p>
        `;
      }
      this.phrasebookList.appendChild(card);
    }

    this.phrasebookModal.classList.remove('hidden');
  }

  private openHelp(): void {
    gameState.modalOpen = true;
    this.phrasebookModal.classList.add('hidden');
    this.audioModal.classList.add('hidden');
    this.completeModal.classList.add('hidden');
    this.helpModal.classList.remove('hidden');
  }

  private openAudioSettings(): void {
    gameState.modalOpen = true;
    this.phrasebookModal.classList.add('hidden');
    this.helpModal.classList.add('hidden');
    this.completeModal.classList.add('hidden');
    this.syncAudioSettingsUi();
    this.audioModal.classList.remove('hidden');
  }

  public openCompleteModal(): void {
    gameState.modalOpen = true;
    this.phrasebookModal.classList.add('hidden');
    this.helpModal.classList.add('hidden');
    this.audioModal.classList.add('hidden');

    const count = gameState.discoveredPhrases.length;
    const playerName = gameState.customization.name;
    this.completeSummary.innerHTML = `
      <strong>Time Traveler:</strong> ${playerName} (7th Grade Scholar)<br/>
      <strong>All 5 Chapters Completed:</strong> Primary Brass Gear, Brass Screws, Brass Crank Handle, Power Regulator, and Final 2026 Calibration!<br/>
      <strong>Phrasebook Mastery:</strong> ${count} of ${PHRASEBOOK_ENTRIES.length} expressions &amp; <em>A Christmas Carol</em> vocabulary entries unlocked!
    `;
    this.completeModal.classList.remove('hidden');
  }

  private closeModals(): void {
    gameState.modalOpen = false;
    this.phrasebookModal.classList.add('hidden');
    this.helpModal.classList.add('hidden');
    this.audioModal.classList.add('hidden');
    this.completeModal.classList.add('hidden');
  }

  private showToast(msg: string): void {
    this.toastBanner.textContent = msg;
    this.toastBanner.classList.add('visible');
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove('visible');
    }, 4000);
  }
}
