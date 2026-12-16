import { sound } from '../audio';
import { UK_US_COMPARISONS } from '../data/storyData';
import { gameState } from '../state/gameState';
import { LanguagePuzzleMode } from '../types';

interface CardItem {
  id: string;
  text: string;
  sub?: string;
}

interface SlotDef {
  id: string;
  label: string;
  promptHtml: string;
  correctCardId: string;
  voiceUrl?: string;
  speakerLabel?: string;
}

export class LanguagePuzzleController {
  private modalEl: HTMLElement;
  private titleEl: HTMLElement;
  private subtitleEl: HTMLElement;
  private bodyEl: HTMLElement;
  private feedbackEl: HTMLElement;
  private checkBtn: HTMLButtonElement;
  private closeBtn: HTMLButtonElement;

  private mode: LanguagePuzzleMode = 'ch2_message';
  private slots: SlotDef[] = [];
  private cards: CardItem[] = [];
  private placements = new Map<string, string>(); // slotId -> cardId
  private selectedCardId: string | null = null; // click-to-place support for Chromebooks!
  private onCipherSuccess: (() => void) | null = null;

  constructor() {
    this.modalEl = document.getElementById('puzzle-modal')!;
    this.titleEl = document.getElementById('puzzle-title')!;
    this.subtitleEl = document.getElementById('puzzle-subtitle')!;
    this.bodyEl = document.getElementById('puzzle-body')!;
    this.feedbackEl = document.getElementById('puzzle-feedback')!;
    this.checkBtn = document.getElementById('btn-puzzle-check') as HTMLButtonElement;
    this.closeBtn = document.getElementById('btn-close-puzzle') as HTMLButtonElement;

    this.checkBtn.addEventListener('click', () => this.evaluate());
    this.closeBtn.addEventListener('click', () => {
      sound.stopVoice();
      sound.play('ui_click');
      this.close();
    });
  }

  open(mode: LanguagePuzzleMode, onCipherSuccess?: () => void): void {
    this.mode = mode;
    this.onCipherSuccess = onCipherSuccess ?? null;
    this.placements.clear();
    this.selectedCardId = null;
    this.feedbackEl.className = 'puzzle-feedback hidden';
    this.feedbackEl.textContent = '';

    this.configureMode(mode);
    this.render();
    this.modalEl.classList.remove('hidden');
  }

  close(): void {
    sound.stopVoice();
    this.modalEl.classList.add('hidden');
    if (gameState.puzzleOpen) {
      gameState.closeLanguagePuzzle();
    }
  }

  private configureMode(mode: LanguagePuzzleMode): void {
    if (mode === 'ch2_message') {
      this.titleEl.textContent = "Chapter 2: Reconstruct Toby's Torn Message";
      this.subtitleEl.textContent =
        'Drag (or click to pick up, then click a slot) each modern meaning onto the matching 1843 torn scrap using its context clues.';
      this.checkBtn.textContent = 'Decode Secret Message';
      this.slots = [
        {
          id: 's1',
          label: 'Scrap 1 — Urgency',
          promptHtml:
            '"Deliver this brass-bound parcel <span class="vocab-highlight">post-haste</span> before the snow buries the lane!"',
          correctCardId: 'c_post_haste',
        },
        {
          id: 's2',
          label: 'Scrap 2 — Time Span',
          promptHtml:
            '"We cannot wait a <span class="vocab-highlight">fortnight</span>—the clockmaker needs it well before Christmas Eve!"',
          correctCardId: 'c_fortnight',
        },
        {
          id: 's3',
          label: 'Scrap 3 — Value & Location',
          promptHtml:
            '"Hidden beneath the <strong>bakery awning</strong>—worth far more than a <span class="vocab-highlight">farthing</span>!"',
          correctCardId: 'c_farthing',
        },
      ];
      this.cards = [
        { id: 'c_fortnight', text: 'Two weeks (fourteen nights)', sub: 'Time expression' },
        { id: 'c_farthing', text: 'A tiny coin worth 1/4 penny (very little value)', sub: '1843 currency' },
        { id: 'c_post_haste', text: 'With great speed; right away', sub: 'Urgency phrase' },
        { id: 'c_distractor', text: 'A heavy iron mailbox on a corner', sub: 'Context check' },
      ];
    } else if (mode === 'ch3_tailor') {
      this.titleEl.textContent = "Chapter 3: Bridge the Tailor's Disagreement";
      this.subtitleEl.textContent =
        'Word choice shapes tone! Drag or click fragments into the 3 speech slots to calm an indignant customer without sounding impertinent, then test how both characters react.';
      this.checkBtn.textContent = 'Speak This Response';
      this.slots = [
        {
          id: 't1',
          label: '1. Opening Tone',
          promptHtml: 'How should we begin so Lady Pemberton feels heard rather than dismissed?',
          correctCardId: 't_polite',
        },
        {
          id: 't2',
          label: '2. Context Evidence',
          promptHtml: 'What evidence from the shop desk & fabric ledger explains the mix-up?',
          correctCardId: 't_evidence',
        },
        {
          id: 't3',
          label: '3. Warm Resolution',
          promptHtml: 'How can we turn frustration back into goodwill and mirth?',
          correctCardId: 't_resolve',
        },
      ];
      this.cards = [
        {
          id: 't_rude',
          text: '"Stop being so indignant! You obviously misread your own receipt."',
          sub: 'Blunt / Impertinent tone',
        },
        {
          id: 't_polite',
          text: '"Pray do not think us impertinent, Lady Pemberton—we respect your time and checked both records."',
          sub: 'Respectful Victorian tone',
        },
        {
          id: 't_evidence',
          text: '"Ink smudged the 12th into the 17th on the order slip, yet Mr. Osei already stitched your emerald wool coat!"',
          sub: 'Factual clue from shop',
        },
        {
          id: 't_guess',
          text: '"Perhaps a snowy owl stole your coat from the window."',
          sub: 'Unhelpful guess',
        },
        {
          id: 't_resolve',
          text: '"Let us fetch your finished coat by the lamp and share a warm cup of tea in good mirth!"',
          sub: 'Kind & unifying closing',
        },
      ];
    } else if (mode === 'ch4_voices') {
      this.titleEl.textContent = 'Chapter 4: The Voices of London Listening Lab';
      this.subtitleEl.textContent =
        'Listen to each Londoner (with subtitles & replay!), then drag the matching language insight onto each voice card.';
      this.checkBtn.textContent = 'Confirm Language Findings';
      this.slots = [
        {
          id: 'v1',
          label: "Maeve O'Connor (Irish-British Bookstall Keeper)",
          speakerLabel: 'Play / Replay Maeve',
          voiceUrl: 'assets/audio/vo_maeve.mp3',
          promptHtml:
            '"Bitterly cold out tonight, isn\'t it? Pull on a thick woollen <span class="vocab-highlight">jumper</span> and come warm yourself with a <span class="vocab-highlight">biscuit</span> by the stall!"',
          correctCardId: 'v_uk_us',
        },
        {
          id: 'v2',
          label: 'Arthur "Artie" Finch (East London Porter)',
          speakerLabel: 'Play / Replay Artie',
          voiceUrl: 'assets/audio/vo_artie.mp3',
          promptHtml:
            '"Right you are, young friend! A <span class="vocab-highlight">queer</span> sight it is seeing snow this thick for just tuppence a loaf, eh?"',
          correctCardId: 'v_1843_shift',
        },
        {
          id: 'v3',
          label: 'Dr. Evelyn Mensah (London Scholar & Antiquarian)',
          speakerLabel: 'Play / Replay Dr. Mensah',
          voiceUrl: 'assets/audio/vo_evelyn.mp3',
          promptHtml:
            '"Language is never frozen in amber. Even across one city, every neighbourhood carries its own music—and true <span class="vocab-highlight">benevolence</span> speaks in every accent."',
          correctCardId: 'v_accents',
        },
      ];
      this.cards = [
        {
          id: 'v_1843_shift',
          text: '1843 Word Shift: "Queer" meant "strange or unusual" in Victorian London (and in A Christmas Carol).',
          sub: 'Historical meaning change',
        },
        {
          id: 'v_uk_us',
          text: 'Modern UK vs. US Vocabulary: "Jumper" = sweater and "biscuit" = cookie—everyday regional words!',
          sub: 'British vs. American English',
        },
        {
          id: 'v_accents',
          text: 'Regional Diversity & Benevolence: Britain has many accents across neighborhoods, and kindness transcends how someone speaks.',
          sub: 'Social context & diversity',
        },
        {
          id: 'v_myth',
          text: 'Myth: Every British person speaks with one single accent that never changed since 1843.',
          sub: 'Common misconception',
        },
      ];
    } else {
      // ch5_cipher
      this.titleEl.textContent = 'Chapter 5: Temporal Phrasebook Cipher Lock';
      this.subtitleEl.textContent =
        'Use the Victorian & A Christmas Carol vocabulary from your Phrasebook to complete the final 4 context seals and unlock the 2026 Portal Switch!';
      this.checkBtn.textContent = 'Unlock Temporal Seal';
      this.slots = [
        {
          id: 'f1',
          label: 'Seal 1 — Warmth & Home',
          promptHtml:
            '"We gathered close to the glowing brick _________ as December snow fell outside."',
          correctCardId: 'f_hearth',
        },
        {
          id: 'f2',
          label: 'Seal 2 — Compassion',
          promptHtml:
            '"In A Christmas Carol, Scrooge learns to care for _________ families who lack fuel and light."',
          correctCardId: 'f_destitute',
        },
        {
          id: 'f3',
          label: 'Seal 3 — Goodwill Across Generations',
          promptHtml:
            '"Jacob Marley declared that charity, mercy, and _________ are humanity\'s true business."',
          correctCardId: 'f_benevolence',
        },
        {
          id: 'f4',
          label: 'Seal 4 — Joyful Spirit',
          promptHtml:
            '"When misunderstandings fade, cold silence gives way to laughter and warm _________."',
          correctCardId: 'f_mirth',
        },
      ];
      this.cards = [
        { id: 'f_benevolence', text: 'benevolence', sub: 'Kindness & goodwill' },
        { id: 'f_hearth', text: 'hearth', sub: 'Fireside floor' },
        { id: 'f_mirth', text: 'mirth', sub: 'Joyful cheerfulness' },
        { id: 'f_destitute', text: 'destitute', sub: 'Lacking basic necessities' },
        { id: 'f_humbug', text: 'humbug', sub: 'Nonsense or trickery' },
      ];
    }
  }

  private render(): void {
    this.bodyEl.innerHTML = '';

    if (this.mode === 'ch4_voices') {
      const compSec = document.createElement('div');
      compSec.className = 'uk-us-section';
      compSec.innerHTML = `
        <div class="uk-us-header">Compare Modern British &amp; American English (Replay Anytime)</div>
        <p class="uk-us-note">
          Accents vary widely across Britain and have changed over time since 1843. Click any button below to compare modern British (UK) and American (US) vocabulary and pronunciation—modern synthesized voices are used for comparison, not historical 1843 recordings.
        </p>
      `;
      const grid = document.createElement('div');
      grid.className = 'uk-us-grid';

      for (const item of UK_US_COMPARISONS) {
        const card = document.createElement('div');
        card.className = 'uk-us-card';

        const topic = document.createElement('div');
        topic.className = 'uk-us-topic';
        topic.textContent = item.topic;

        const btnRow = document.createElement('div');
        btnRow.className = 'uk-us-btns';

        const ukBtn = document.createElement('button');
        ukBtn.type = 'button';
        ukBtn.className = 'vic-btn brass compact';
        ukBtn.textContent = `🔊 ${item.ukWord}`;
        ukBtn.addEventListener('click', () => {
          ukBtn.textContent = '🔊 Speaking...';
          sound.speakComparison(item.ukExample, 'en-GB', () => {
            ukBtn.textContent = `🔊 ${item.ukWord}`;
          });
        });

        const usBtn = document.createElement('button');
        usBtn.type = 'button';
        usBtn.className = 'vic-btn secondary compact';
        usBtn.textContent = `🔊 ${item.usWord}`;
        usBtn.addEventListener('click', () => {
          usBtn.textContent = '🔊 Speaking...';
          sound.speakComparison(item.usExample, 'en-US', () => {
            usBtn.textContent = `🔊 ${item.usWord}`;
          });
        });

        btnRow.appendChild(ukBtn);
        btnRow.appendChild(usBtn);

        const note = document.createElement('div');
        note.className = 'uk-us-card-note';
        note.textContent = item.note;

        card.appendChild(topic);
        card.appendChild(btnRow);
        card.appendChild(note);
        grid.appendChild(card);
      }

      compSec.appendChild(grid);
      this.bodyEl.appendChild(compSec);
    }

    // Slots section
    const slotsWrap = document.createElement('div');
    slotsWrap.className = 'puzzle-slots';

    for (const slot of this.slots) {
      const box = document.createElement('div');
      box.className = 'puzzle-slot-card';
      box.dataset.slotId = slot.id;

      const header = document.createElement('div');
      header.className = 'puzzle-slot-header';
      header.innerHTML = `<strong>${slot.label}</strong>`;

      if (slot.voiceUrl) {
        const audioBtn = document.createElement('button');
        audioBtn.type = 'button';
        audioBtn.className = 'vic-btn brass compact';
        audioBtn.textContent = `🔊 ${slot.speakerLabel || 'Play Voice'}`;
        audioBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          audioBtn.textContent = '🔊 Playing...';
          sound.playVoice(slot.voiceUrl!, () => {
            audioBtn.textContent = `🔊 ${slot.speakerLabel || 'Replay Voice'}`;
          });
        });
        header.appendChild(audioBtn);
      }

      const prompt = document.createElement('p');
      prompt.className = 'puzzle-slot-prompt';
      prompt.innerHTML = slot.promptHtml;

      const dropZone = document.createElement('div');
      const placedCardId = this.placements.get(slot.id);
      const placedCard = this.cards.find((c) => c.id === placedCardId);
      dropZone.className = `puzzle-dropzone ${placedCard ? 'filled' : ''} ${
        this.selectedCardId ? 'awaiting' : ''
      }`;
      dropZone.textContent = placedCard
        ? `${placedCard.text}  (click to remove)`
        : this.selectedCardId
          ? 'Click here to place selected fragment'
          : 'Drag a fragment here — or click a fragment below, then click here';

      // HTML5 Drag & Drop + Click-to-Place for Chromebook trackpads
      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
      });
      dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('drag-over');
      });
      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        const cid = e.dataTransfer?.getData('text/plain');
        if (cid) this.placeCardInSlot(slot.id, cid);
      });
      dropZone.addEventListener('click', () => {
        if (this.selectedCardId) {
          this.placeCardInSlot(slot.id, this.selectedCardId);
        } else if (placedCard) {
          sound.play('ui_click', 0.45);
          this.placements.delete(slot.id);
          this.render();
        }
      });

      box.appendChild(header);
      box.appendChild(prompt);
      box.appendChild(dropZone);
      slotsWrap.appendChild(box);
    }

    // Bank of draggable/clickable cards
    const bankTitle = document.createElement('div');
    bankTitle.className = 'puzzle-bank-title';
    bankTitle.textContent = 'Available Fragments (Drag into a slot, or click to select):';

    const bank = document.createElement('div');
    bank.className = 'puzzle-bank';

    const usedIds = new Set(this.placements.values());
    for (const card of this.cards) {
      if (usedIds.has(card.id)) continue;
      const el = document.createElement('button');
      el.type = 'button';
      el.draggable = true;
      el.className = `puzzle-card ${this.selectedCardId === card.id ? 'selected' : ''}`;
      el.innerHTML = `<span class="puzzle-card-main">${card.text}</span>${
        card.sub ? `<span class="puzzle-card-sub">${card.sub}</span>` : ''
      }`;
      el.addEventListener('dragstart', (e) => {
        e.dataTransfer?.setData('text/plain', card.id);
        this.selectedCardId = card.id;
      });
      el.addEventListener('click', () => {
        sound.play('ui_click', 0.45);
        this.selectedCardId = this.selectedCardId === card.id ? null : card.id;
        this.render();
      });
      bank.appendChild(el);
    }

    this.bodyEl.appendChild(slotsWrap);
    this.bodyEl.appendChild(bankTitle);
    this.bodyEl.appendChild(bank);
  }

  private placeCardInSlot(slotId: string, cardId: string): void {
    sound.play('ui_click', 0.55);
    // Remove card from any other slot first
    for (const [k, v] of this.placements.entries()) {
      if (v === cardId) this.placements.delete(k);
    }
    this.placements.set(slotId, cardId);
    this.selectedCardId = null;
    this.render();
  }

  private evaluate(): void {
    if (this.placements.size < this.slots.length) {
      sound.play('clock_tick', 0.6);
      this.showFeedback(
        'Place a fragment into every slot first so we can check your full interpretation!',
        false
      );
      return;
    }

    const allCorrect = this.slots.every((s) => this.placements.get(s.id) === s.correctCardId);

    if (!allCorrect) {
      sound.play('clock_tick', 0.7);
      if (this.mode === 'ch3_tailor') {
        const usedRude = this.placements.get('t1') === 't_rude';
        const usedGuess = this.placements.get('t2') === 't_guess';
        if (usedRude) {
          this.showFeedback(
            'Lady Pemberton gasps, looking even more indignant: "How impertinent! Accusing a customer solves nothing!" — Mr. Osei whispers: "Try an opening tone that shows respect and acknowledges both records."',
            false
          );
        } else if (usedGuess) {
          this.showFeedback(
            'Mr. Osei chuckles nervously: "A snowy owl? Lady Pemberton wants real facts from the order slip and fabric ledger!" Try matching the factual clue.',
            false
          );
        } else {
          this.showFeedback(
            'Almost! Check that each fragment sits in the right step: 1) Respectful Opening, 2) Shop Ledger Evidence, 3) Warm Resolution.',
            false
          );
        }
      } else if (this.mode === 'ch4_voices') {
        const usedMyth = Array.from(this.placements.values()).includes('v_myth');
        if (usedMyth) {
          this.showFeedback(
            'Watch out for that misconception! Listen again to Maeve, Artie, and Dr. Mensah—Britain has many distinct regional accents, and English in 1843 differed from modern British speech.',
            false
          );
        } else {
          this.showFeedback(
            'Not quite matched! Replay each voice clip and check which speaker used "jumper & biscuit," which used "queer" (1843), and which spoke about "benevolence."',
            false
          );
        }
      } else {
        this.showFeedback(
          'One or more fragments do not match the context clues. Re-read the highlighted words carefully and click any placed card to swap it!',
          false
        );
      }
      return;
    }

    // SUCCESS!
    sound.play('discover', 0.85);
    if (this.mode === 'ch2_message') {
      gameState.unlockPhrase('post_haste');
      gameState.unlockPhrase('fortnight');
      gameState.unlockPhrase('farthing');
      gameState.setStage('ch2_find_package');
      this.showFeedback(
        'Message Decoded! "Deliver the brass-bound parcel right away—hidden beneath the bakery awning, worth far more than a quarter-penny!" Go check beneath the Bakery Awning!',
        true
      );
      setTimeout(() => this.close(), 1500);
    } else if (this.mode === 'ch3_tailor') {
      gameState.unlockPhrase('indignant');
      gameState.unlockPhrase('impertinent');
      gameState.unlockPhrase('mirth');
      gameState.addItem('crank_handle');
      gameState.setStage('ch3_has_crank');
      this.showFeedback(
        'Lady Pemberton smiles warmly: "Oh! An ink smudge—and my emerald coat is already finished! What joyful mirth!" Mr. Osei hands you the Brass Crank Handle!',
        true
      );
      setTimeout(() => this.close(), 1800);
    } else if (this.mode === 'ch4_voices') {
      gameState.unlockPhrase('jumper_biscuit');
      gameState.unlockPhrase('queer_1843');
      gameState.unlockPhrase('benevolence');
      gameState.addItem('power_regulator');
      gameState.setStage('ch4_has_regulator');
      this.showFeedback(
        'Dr. Evelyn Mensah beams: "Brilliant linguistic detective work! You\'ve earned the Power Regulator—hurry back to Mr. Aldridge\'s workshop!"',
        true
      );
      setTimeout(() => this.close(), 1800);
    } else if (this.mode === 'ch5_cipher') {
      this.showFeedback(
        'Temporal Phrasebook Seal UNLOCKED! Pull the Master Portal Switch to return to 2026!',
        true
      );
      const cb = this.onCipherSuccess;
      setTimeout(() => {
        this.close();
        cb?.();
      }, 1100);
    }
  }

  private showFeedback(msg: string, success: boolean): void {
    this.feedbackEl.textContent = msg;
    this.feedbackEl.className = `puzzle-feedback ${success ? 'success' : 'error'}`;
  }
}
