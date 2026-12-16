(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-1f0zLU/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-1f0zLU/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/scenes/AdventureScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/platform.ts
  var memoryFallback = /* @__PURE__ */ new Map();
  function tryLocalGet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return memoryFallback.get(key) ?? null;
    }
  }
  function tryLocalSet(key, value) {
    memoryFallback.set(key, value);
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
    return value;
  }
  function tryLocalDelete(key) {
    memoryFallback.delete(key);
    try {
      window.localStorage.removeItem(key);
    } catch {
    }
  }
  var platform = {
    async load(key, defaultValue) {
      const pf = window.pillowfort?.storage;
      if (pf) {
        try {
          const res = await Promise.race([
            pf.get(key, defaultValue),
            new Promise((resolve) => setTimeout(() => resolve(defaultValue), 800))
          ]);
          return res ?? defaultValue;
        } catch {
          return defaultValue;
        }
      }
      const local = tryLocalGet(key);
      return local ?? defaultValue;
    },
    async save(key, value) {
      const pf = window.pillowfort?.storage;
      if (pf) {
        try {
          await pf.set(key, value);
          return;
        } catch {
        }
      }
      tryLocalSet(key, value);
    },
    async clear(key) {
      const pf = window.pillowfort?.storage;
      if (pf) {
        try {
          await pf.delete(key);
          return;
        } catch {
        }
      }
      tryLocalDelete(key);
    },
    registerAutoSave(getter) {
      const pf = window.pillowfort?.storage;
      if (pf?.onAutoSave) {
        try {
          return pf.onAutoSave(() => getter(), { intervalMs: 12e3 });
        } catch {
          return () => {
          };
        }
      }
      return () => {
      };
    },
    setTouchControls(active) {
      const gp = window.pillowfort?.gamepad;
      if (!gp) return;
      if (!active) {
        gp.setControls(null);
        return;
      }
      gp.setControls({
        dpad: "arrows",
        a: { label: "Interact", key: "KeyE" }
      });
    }
  };

  // src/data/storyData.ts
  var DEFAULT_AUDIO_SETTINGS = {
    masterVolume: 0.85,
    musicVolume: 0.55,
    dialogueVolume: 0.95,
    sfxVolume: 0.8,
    muted: false,
    subtitlesEnabled: true
  };
  var DEFAULT_CUSTOMIZATION = {
    name: "Alex",
    preset: "boy",
    presentation: "neutral",
    skinTone: "#eac09d",
    hairStyle: "short",
    hairColor: "#6c3e22",
    faceStyle: "warm",
    glasses: "none",
    outfitStyle: "hoodie",
    topColor: "#2e6f6b",
    pantsColor: "#334d6e",
    shoeColor: "#5c4033"
  };
  var UK_US_COMPARISONS = [
    {
      id: "jumper",
      topic: "Warm Clothing",
      ukWord: "Jumper (UK)",
      ukExample: "Pull on a warm woollen jumper before stepping into the snow.",
      usWord: "Sweater (US)",
      usExample: "Put on a warm wool sweater before stepping into the snow.",
      note: "Everyday clothing vocabulary differs across English-speaking regions."
    },
    {
      id: "biscuit",
      topic: "Baked Treat",
      ukWord: "Biscuit (UK)",
      ukExample: "Would you care for a sweet ginger biscuit with your tea?",
      usWord: "Cookie (US)",
      usExample: "Would you like a sweet ginger cookie with your tea?",
      note: "In Britain, a sweet baked treat is a biscuit; in the US, a biscuit is savory."
    },
    {
      id: "fortnight",
      topic: "Time Span",
      ukWord: "Fortnight (UK & 1843)",
      ukExample: "The parcel will arrive in a fortnight, not tomorrow.",
      usWord: "Two Weeks (US)",
      usExample: "The package will arrive in two weeks, not tomorrow.",
      note: 'Short for "fourteen nights"\u2014common in 1843 London and still used in modern Britain.'
    },
    {
      id: "schedule",
      topic: "Pronunciation Shift",
      ukWord: "Schedule (Modern UK)",
      ukExample: "Let us check the train schedule at the station.",
      usWord: "Schedule (Modern US)",
      usExample: "Let us check the train schedule at the station.",
      note: "Even the exact same spelling can sound different across British and American speakers\u2014and accents vary across Britain itself!"
    }
  ];
  var PHRASEBOOK_ENTRIES = [
    // Chapter 1
    {
      id: "pray_tell",
      term: "Pray tell",
      modernMeaning: "Please tell me (a polite way of asking for an explanation).",
      example: '"Good day to you, young traveller! Pray tell, why do you look so bewildered?"',
      contextEvidence: "Mr. Barnaby tipped his hat warmly and followed the phrase with a direct question asking why you looked confused.",
      sourceLabel: "1843 London Expression",
      chapter: 1,
      isDickensQuote: false
    },
    {
      id: "humbug",
      term: "Humbug",
      modernMeaning: "Nonsense, trickery, or a sham meant to fool someone.",
      example: '"Bah! Humbug!" \u2014 and Mr. Barnaby warned against "humbug street-tricksters."',
      contextEvidence: 'Used alongside "street-trickster" with a skeptical frown\u2014and famously spoken by Scrooge when dismissing things he calls foolish.',
      sourceLabel: "From A Christmas Carol (1843)",
      chapter: 1,
      isDickensQuote: true
    },
    {
      id: "faintest_notion",
      term: "I haven't the faintest notion",
      modernMeaning: "I have no idea at all.",
      example: `"I haven't the faintest notion how my Chronometer pulled you through a storybook!"`,
      contextEvidence: "Mr. Aldridge scratched his head in puzzlement while admitting he could not explain how the time-travel happened.",
      sourceLabel: "1843 London Expression",
      chapter: 1,
      isDickensQuote: false
    },
    {
      id: "hearth",
      term: "Hearth",
      modernMeaning: "The brick or stone floor of a fireplace, and the warm fireside area beside it.",
      example: '"Fetch the parcel beside the hearth\u2014careful not to grab the coal bucket next to it!"',
      contextEvidence: "Warm crackling flames and glowing embers sat on the brick fireplace floor right next to the twine-wrapped parcel.",
      sourceLabel: "From A Christmas Carol (1843)",
      chapter: 1,
      isDickensQuote: true
    },
    {
      id: "counting_house",
      term: "Counting-house",
      modernMeaning: "An office or business desk where accounts, ledgers, and money are tallied.",
      example: '"Bring me the ledger from the counting-house desk\u2014where accounts and shillings are tallied."',
      contextEvidence: "The tall wooden slant-top writing desk held an ink quill and thick account ledger for recording shillings and pence.",
      sourceLabel: "From A Christmas Carol (1843)",
      chapter: 1,
      isDickensQuote: true
    },
    {
      id: "destitute",
      term: "Destitute",
      modernMeaning: "Extremely poor; lacking basic necessities such as warmth, light, food, or shelter.",
      example: '"A family down the lane is destitute this freezing winter, left with neither fuel nor light."',
      contextEvidence: 'Mrs. Whitaker explained they had "neither fuel nor light" in the freezing winter, showing they lacked basic essentials.',
      sourceLabel: "From A Christmas Carol (1843)",
      chapter: 1,
      isDickensQuote: true
    },
    // Chapter 2: The Newspaper Boy's Secret
    {
      id: "post_haste",
      term: "Post-haste",
      modernMeaning: "With great speed or urgency; right away.",
      example: '"Deliver this brass-bound package post-haste before the snow buries the lane!"',
      contextEvidence: 'The urgent warning "before the snow buries the lane" shows the delivery must happen as quickly as possible.',
      sourceLabel: "1843 London Expression",
      chapter: 2,
      isDickensQuote: false
    },
    {
      id: "fortnight",
      term: "Fortnight",
      modernMeaning: "A period of two weeks (fourteen nights).",
      example: '"We cannot wait a fortnight\u2014the clockmaker needs his parcel before Christmas Eve!"',
      contextEvidence: "Contrasted with needing the parcel immediately, and still used in modern British English to mean two weeks.",
      sourceLabel: "Victorian & Modern British",
      chapter: 2,
      isDickensQuote: false
    },
    {
      id: "farthing",
      term: "Farthing",
      modernMeaning: "A tiny British coin worth one-quarter of a penny\u2014used to mean something of very little value.",
      example: '"Worth far more than a farthing\u2014guard it carefully beneath the bakery awning!"',
      contextEvidence: 'Toby explained that even a single penny buys four farthings, so "more than a farthing" signals real value.',
      sourceLabel: "From A Christmas Carol (1843)",
      chapter: 2,
      isDickensQuote: true
    },
    // Chapter 3: The Tailor's Trouble
    {
      id: "indignant",
      term: "Indignant",
      modernMeaning: "Feeling angry or annoyed because something seems unfair or disrespectful.",
      example: '"Lady Pemberton grew indignant when she thought her winter coat had been forgotten."',
      contextEvidence: "Her stiff posture, raised eyebrows, and sharp tone showed she felt unfairly treated over her missing order.",
      sourceLabel: "1843 Tone & Connotation",
      chapter: 3,
      isDickensQuote: false
    },
    {
      id: "impertinent",
      term: "Impertinent",
      modernMeaning: "Rude, disrespectful, or speaking out of turn.",
      example: '"Pray do not think me impertinent, Madam\u2014the ledger simply had a smudged date!"',
      contextEvidence: "Mr. Osei used the word while apologizing and trying to sound respectful rather than rude.",
      sourceLabel: "1843 Tone & Connotation",
      chapter: 3,
      isDickensQuote: false
    },
    {
      id: "mirth",
      term: "Mirth",
      modernMeaning: "Joyful amusement, laughter, and warm cheerfulness.",
      example: '"Once the smudged date was cleared up, their frustration gave way to genuine mirth."',
      contextEvidence: 'In A Christmas Carol, Dickens contrasts gloom and coldness with the "mirth" and laughter of festive gatherings.',
      sourceLabel: "From A Christmas Carol (1843)",
      chapter: 3,
      isDickensQuote: true
    },
    // Chapter 4: The Voices of London
    {
      id: "jumper_biscuit",
      term: "Jumper & Biscuit (UK)",
      modernMeaning: 'Modern British English for "sweater" (jumper) and "cookie" (biscuit).',
      example: '"Pull on a thick woollen jumper and come warm yourself with a biscuit by the stall!"',
      contextEvidence: "Maeve pointed to a warm knit sweater and a tin of sweet baked cookies, showing everyday UK vs. US vocabulary differences.",
      sourceLabel: "Modern British vs. US",
      chapter: 4,
      isDickensQuote: false
    },
    {
      id: "queer_1843",
      term: "Queer (1843 usage)",
      modernMeaning: 'In 1843 English, meant "strange, unusual, or surprising."',
      example: '"A queer sight it is seeing snow this thick for just tuppence a loaf!"',
      contextEvidence: "Artie shook his head in amazement at the unusual December snowstorm\u2014showing how word meanings shift over centuries.",
      sourceLabel: "From A Christmas Carol (1843)",
      chapter: 4,
      isDickensQuote: true
    },
    {
      id: "benevolence",
      term: "Benevolence",
      modernMeaning: "Kindness, goodwill, and the desire to help others.",
      example: '"True benevolence speaks in every accent across London."',
      contextEvidence: `In A Christmas Carol, Jacob Marley reminds Scrooge that "charity, mercy, forbearance, and benevolence" are humanity's true business.`,
      sourceLabel: "From A Christmas Carol (1843)",
      chapter: 4,
      isDickensQuote: true
    }
  ];
  var ITEMS = {
    // Chapter 1 store items & gear
    parcel: {
      id: "parcel",
      name: "Twine-Wrapped Parcel",
      description: "A brown paper parcel sealed with red wax, found resting beside the warm brick hearth.",
      iconPath: "assets/sprites/icon_parcel.png",
      spriteFrame: 0
    },
    scuttle: {
      id: "scuttle",
      name: "Iron Coal Scuttle",
      description: "A heavy hammered-iron bucket filled with lumps of coal for feeding the fire.",
      iconPath: "assets/sprites/icon_scuttle.png",
      spriteFrame: 1
    },
    ledger: {
      id: "ledger",
      name: "Counting-House Ledger",
      description: "A leather-bound account book with a white feather quill, full of neat columns of shillings and pence.",
      iconPath: "assets/sprites/icon_ledger.png",
      spriteFrame: 2
    },
    candlestick: {
      id: "candlestick",
      name: "Brass Tallow Candlestick",
      description: "A sturdy brass saucer candlestick holding a fresh cream tallow candle to brighten a cold, dark room.",
      iconPath: "assets/sprites/icon_candle.png",
      spriteFrame: 3
    },
    brass_gear: {
      id: "brass_gear",
      name: "Primary Brass Gear",
      description: "A precision 12-tooth Victorian brass cogwheel with a crimson alignment arrow on its top spoke.",
      iconPath: "assets/sprites/item_brass_gear.png"
    },
    // Chapter 2 items
    hidden_package: {
      id: "hidden_package",
      name: "Hidden Brass-Bound Package",
      description: "A wax-sealed parcel hidden beneath the bakery awning, decoded from Toby's torn message!",
      iconPath: "assets/sprites/icon_parcel.png"
    },
    brass_screws: {
      id: "brass_screws",
      name: "Set of Brass Screws",
      description: "Four precision-machined Victorian slotted brass screws needed to fasten the Time Machine housing.",
      iconPath: "assets/sprites/item_brass_screws.png"
    },
    // Chapter 3 item
    crank_handle: {
      id: "crank_handle",
      name: "Brass Crank Handle",
      description: "An ornate brass-and-mahogany hand crank gifted by Mr. Osei to drive the Time Machine flywheel.",
      iconPath: "assets/sprites/item_crank_handle.png"
    },
    // Chapter 4 item
    power_regulator: {
      id: "power_regulator",
      name: "Power Regulator",
      description: "A Victorian brass-and-glass pressure dial module from Dr. Mensah to balance temporal energy.",
      iconPath: "assets/sprites/item_power_regulator.png"
    }
  };
  function shuffleChoices(choices) {
    const arr = [...choices];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // src/state/gameState.ts
  var SAVE_KEY = "lost_in_london_1843_v1";
  var VALID_STAGES = [
    "study_inspect",
    "street_arrive",
    "street_talked_resident",
    "workshop_met_clockmaker",
    "store_task_1",
    "store_task_2",
    "store_task_3",
    "has_brass_gear",
    "ch2_meet_newsboy",
    "ch2_find_scraps",
    "ch2_decode_message",
    "ch2_find_package",
    "ch2_has_screws",
    "ch3_visit_tailor",
    "ch3_investigate_shop",
    "ch3_resolve_dispute",
    "ch3_has_crank",
    "ch4_visit_square",
    "ch4_interview_locals",
    "ch4_voice_challenge",
    "ch4_has_regulator",
    "ch5_final_calibration",
    "ch5_returned_2026"
  ];
  var DEFAULT_SAVE = {
    schemaVersion: 3,
    location: "study",
    playerX: 460,
    stage: "study_inspect",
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
    audioSettings: { ...DEFAULT_AUDIO_SETTINGS }
  };
  var GameStateStore = class extends eventemitter3_default {
    screen = "title";
    location = "study";
    playerX = 460;
    playerY = 912;
    stage = "study_inspect";
    inventoryIds = [];
    installedParts = [];
    discoveredPhrases = [];
    inspectedObjects = [];
    collectedScraps = [];
    interviewedLocals = [];
    tailorCluesFound = [];
    customization = { ...DEFAULT_CUSTOMIZATION };
    hasCustomized = false;
    muted = false;
    audioSettings = { ...DEFAULT_AUDIO_SETTINGS };
    hasSavedProgress = false;
    repairOpen = false;
    activeRepairMode = "gear";
    dialogueOpen = false;
    modalOpen = false;
    customizerOpen = false;
    puzzleOpen = false;
    activePuzzleMode = "ch2_message";
    async hydrate() {
      const raw = await platform.load(SAVE_KEY, null);
      if (!raw || typeof raw !== "object") {
        this.hasSavedProgress = false;
        return;
      }
      const validLocs = ["study", "street", "workshop", "store", "tailor", "square"];
      this.location = validLocs.includes(raw.location) ? raw.location : "study";
      this.playerX = Number.isFinite(raw.playerX) ? raw.playerX : 460;
      const rawStage = String(raw.stage || "study_inspect");
      if (rawStage === "machine_repaired") {
        this.stage = "ch2_meet_newsboy";
        this.installedParts = ["brass_gear"];
      } else if (VALID_STAGES.includes(rawStage)) {
        this.stage = rawStage;
        this.installedParts = Array.isArray(raw.installedParts) ? [...raw.installedParts] : [];
      } else {
        this.stage = "study_inspect";
        this.installedParts = [];
      }
      this.inventoryIds = Array.isArray(raw.inventoryIds) ? [...raw.inventoryIds] : [];
      this.discoveredPhrases = Array.isArray(raw.discoveredPhrases) ? raw.discoveredPhrases.filter((id) => PHRASEBOOK_ENTRIES.some((p) => p.id === id)) : [];
      this.inspectedObjects = Array.isArray(raw.inspectedObjects) ? [...raw.inspectedObjects] : [];
      this.collectedScraps = Array.isArray(raw.collectedScraps) ? [...raw.collectedScraps] : [];
      this.interviewedLocals = Array.isArray(raw.interviewedLocals) ? [...raw.interviewedLocals] : [];
      this.tailorCluesFound = Array.isArray(raw.tailorCluesFound) ? [...raw.tailorCluesFound] : [];
      if (raw.customization && typeof raw.customization === "object") {
        this.customization = {
          ...DEFAULT_CUSTOMIZATION,
          ...raw.customization,
          preset: raw.customization.preset === "girl" ? "girl" : "boy",
          name: typeof raw.customization.name === "string" && raw.customization.name.trim() ? raw.customization.name.trim().slice(0, 18) : DEFAULT_CUSTOMIZATION.name
        };
      }
      this.hasCustomized = Boolean(raw.hasCustomized);
      this.muted = Boolean(raw.muted);
      if (raw.audioSettings && typeof raw.audioSettings === "object") {
        this.audioSettings = {
          ...DEFAULT_AUDIO_SETTINGS,
          ...raw.audioSettings,
          muted: Boolean(raw.audioSettings.muted ?? raw.muted),
          subtitlesEnabled: raw.audioSettings.subtitlesEnabled !== false
        };
        this.muted = this.audioSettings.muted;
      } else {
        this.audioSettings = {
          ...DEFAULT_AUDIO_SETTINGS,
          muted: this.muted
        };
      }
      this.hasSavedProgress = this.stage !== "study_inspect" || this.discoveredPhrases.length > 0 || this.installedParts.length > 0;
      this.emit("stateChange");
    }
    setAudioSettings(next) {
      this.audioSettings = { ...next };
      this.muted = next.muted;
      this.persist();
      this.emit("audioSettingsChanged", this.audioSettings);
      this.emit("stateChange");
    }
    toSaveData() {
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
        audioSettings: { ...this.audioSettings }
      };
    }
    persist() {
      this.hasSavedProgress = this.stage !== "study_inspect" || this.discoveredPhrases.length > 0 || this.installedParts.length > 0;
      void platform.save(SAVE_KEY, this.toSaveData());
    }
    async resetFresh(keepCustomization = true) {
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
      this.emit("stateChange");
    }
    setCustomization(custom) {
      this.customization = {
        ...custom,
        name: custom.name.trim() ? custom.name.trim().slice(0, 18) : DEFAULT_CUSTOMIZATION.name
      };
      this.hasCustomized = true;
      this.persist();
      this.emit("customizationChanged", this.customization);
      this.emit("stateChange");
    }
    setPlayerName(rawName) {
      const cleaned = rawName.trim().slice(0, 18) || DEFAULT_CUSTOMIZATION.name;
      if (this.customization.name === cleaned) return;
      this.customization = {
        ...this.customization,
        name: cleaned
      };
      this.hasCustomized = true;
      this.persist();
      this.emit("stateChange");
    }
    startAdventure(useSaved) {
      if (!useSaved) {
        this.location = "study";
        this.playerX = 460;
        this.stage = "study_inspect";
        this.inventoryIds = [];
        this.installedParts = [];
        this.discoveredPhrases = [];
        this.inspectedObjects = [];
        this.collectedScraps = [];
        this.interviewedLocals = [];
        this.tailorCluesFound = [];
      }
      this.screen = "playing";
      this.emit("stateChange");
      this.emit("locationChange", this.location, this.playerX);
    }
    setLocation(loc, spawnX) {
      this.location = loc;
      this.playerX = spawnX;
      this.persist();
      this.emit("stateChange");
      this.emit("locationChange", loc, spawnX);
    }
    setStage(stage) {
      this.stage = stage;
      this.persist();
      this.emit("stateChange");
    }
    addItem(itemId) {
      if (!this.inventoryIds.includes(itemId)) {
        this.inventoryIds.push(itemId);
        this.persist();
        this.emit("stateChange");
      }
    }
    removeItem(itemId) {
      const idx = this.inventoryIds.indexOf(itemId);
      if (idx !== -1) {
        this.inventoryIds.splice(idx, 1);
        this.persist();
        this.emit("stateChange");
      }
    }
    hasItem(itemId) {
      return this.inventoryIds.includes(itemId);
    }
    installPart(partId) {
      this.removeItem(partId);
      if (!this.installedParts.includes(partId)) {
        this.installedParts.push(partId);
        this.persist();
        this.emit("stateChange");
      }
    }
    isPartInstalled(partId) {
      return this.installedParts.includes(partId);
    }
    collectScrap(scrapId) {
      if (!this.collectedScraps.includes(scrapId)) {
        this.collectedScraps.push(scrapId);
        if (this.collectedScraps.length >= 3 && this.stage === "ch2_find_scraps") {
          this.stage = "ch2_decode_message";
        }
        this.persist();
        this.emit("stateChange");
      }
    }
    markTailorClue(clueId) {
      if (!this.tailorCluesFound.includes(clueId)) {
        this.tailorCluesFound.push(clueId);
        if (this.tailorCluesFound.length >= 2 && this.stage === "ch3_investigate_shop") {
          this.stage = "ch3_resolve_dispute";
        }
        this.persist();
        this.emit("stateChange");
      }
    }
    markInterviewed(localId) {
      if (!this.interviewedLocals.includes(localId)) {
        this.interviewedLocals.push(localId);
        if (this.interviewedLocals.length >= 3 && this.stage === "ch4_interview_locals") {
          this.stage = "ch4_voice_challenge";
        }
        this.persist();
        this.emit("stateChange");
      }
    }
    unlockPhrase(phraseId) {
      if (this.discoveredPhrases.includes(phraseId)) return false;
      const entry = PHRASEBOOK_ENTRIES.find((p) => p.id === phraseId);
      if (!entry) return false;
      this.discoveredPhrases.push(phraseId);
      this.persist();
      this.emit("phraseUnlocked", entry);
      this.emit("stateChange");
      return true;
    }
    openDialogue(payload) {
      this.dialogueOpen = true;
      this.emit("openDialogue", payload);
      this.emit("stateChange");
    }
    closeDialogue() {
      this.dialogueOpen = false;
      this.emit("closeDialogue");
      this.emit("stateChange");
    }
    openCustomizer(startAfterSave) {
      this.customizerOpen = true;
      this.emit("openCustomizer", startAfterSave);
      this.emit("stateChange");
    }
    closeCustomizer() {
      this.customizerOpen = false;
      this.emit("closeCustomizer");
      this.emit("stateChange");
    }
    openLanguagePuzzle(mode) {
      this.activePuzzleMode = mode;
      this.puzzleOpen = true;
      this.emit("openPuzzle", mode);
      this.emit("stateChange");
    }
    closeLanguagePuzzle() {
      this.puzzleOpen = false;
      this.emit("closePuzzle");
      this.emit("stateChange");
    }
    openRepairPanel(mode) {
      this.activeRepairMode = mode ?? this.inferRepairMode();
      this.repairOpen = true;
      this.emit("openRepair", this.activeRepairMode);
      this.emit("stateChange");
    }
    closeRepairPanel() {
      this.repairOpen = false;
      this.emit("closeRepair");
      this.emit("stateChange");
    }
    inferRepairMode() {
      if (this.stage === "has_brass_gear") return "gear";
      if (this.stage === "ch2_has_screws") return "screws";
      if (this.stage === "ch3_has_crank") return "crank";
      if (this.stage === "ch4_has_regulator") return "regulator";
      return "final";
    }
    completeRepair(mode) {
      this.repairOpen = false;
      this.emit("closeRepair");
      if (mode === "gear") {
        this.installPart("brass_gear");
        this.stage = "ch2_meet_newsboy";
        this.persist();
        this.emit("stateChange");
        this.showToast("Chapter 1 Complete! Primary Brass Gear installed \u2014 Chapter 2 Unlocked!");
        this.emit("chapterBanner", 2, "The Newspaper Boy's Secret");
      } else if (mode === "screws") {
        this.installPart("brass_screws");
        this.stage = "ch3_visit_tailor";
        this.persist();
        this.emit("stateChange");
        this.showToast("Chapter 2 Complete! Brass Screws secured \u2014 Tailor Shop now open!");
        this.emit("chapterBanner", 3, "The Tailor's Trouble");
      } else if (mode === "crank") {
        this.installPart("crank_handle");
        this.stage = "ch4_visit_square";
        this.persist();
        this.emit("stateChange");
        this.showToast("Chapter 3 Complete! Crank Handle active \u2014 Covent Market Square unlocked!");
        this.emit("chapterBanner", 4, "The Voices of London");
      } else if (mode === "regulator") {
        this.installPart("power_regulator");
        this.stage = "ch5_final_calibration";
        this.persist();
        this.emit("stateChange");
        this.showToast("Chapter 4 Complete! Power Regulator balanced \u2014 Ready for Final Calibration!");
        this.emit("chapterBanner", 5, "The Final Repair \u2014 Back to 2026");
      } else if (mode === "final") {
        this.installPart("final_calibration");
        this.stage = "ch5_returned_2026";
        this.persist();
        this.emit("stateChange");
        this.emit("triggerReturnTo2026");
      }
    }
    showToast(message) {
      this.emit("toast", message);
    }
    getChapterNumber() {
      if ([
        "study_inspect",
        "street_arrive",
        "street_talked_resident",
        "workshop_met_clockmaker",
        "store_task_1",
        "store_task_2",
        "store_task_3",
        "has_brass_gear"
      ].includes(this.stage)) {
        return 1;
      }
      if ([
        "ch2_meet_newsboy",
        "ch2_find_scraps",
        "ch2_decode_message",
        "ch2_find_package",
        "ch2_has_screws"
      ].includes(this.stage)) {
        return 2;
      }
      if (["ch3_visit_tailor", "ch3_investigate_shop", "ch3_resolve_dispute", "ch3_has_crank"].includes(
        this.stage
      )) {
        return 3;
      }
      if ([
        "ch4_visit_square",
        "ch4_interview_locals",
        "ch4_voice_challenge",
        "ch4_has_regulator"
      ].includes(this.stage)) {
        return 4;
      }
      return 5;
    }
    getChapterTitle() {
      switch (this.getChapterNumber()) {
        case 1:
          return "Ch. 1: A Stranger in London";
        case 2:
          return "Ch. 2: The Newspaper Boy's Secret";
        case 3:
          return "Ch. 3: The Tailor's Trouble";
        case 4:
          return "Ch. 4: The Voices of London";
        default:
          return "Ch. 5: Back to 2026";
      }
    }
    getLocationLabel() {
      switch (this.location) {
        case "study":
          return "2026 Study";
        case "street":
          return "London Street, 1843";
        case "workshop":
          return "Clockmaker's Workshop";
        case "store":
          return "Victorian General Store";
        case "tailor":
          return "Mr. Osei's Tailor Shop";
        case "square":
          return "Covent Market Square";
      }
    }
    getObjectiveText() {
      switch (this.stage) {
        case "study_inspect":
          return "Look right toward your desk and inspect the glowing antique copy of A Christmas Carol.";
        case "street_arrive":
          return "Speak with Mr. Barnaby (holding a brass lantern) on snowy London Street.";
        case "street_talked_resident":
          return this.location === "workshop" ? "Speak with Mr. Aldridge the clockmaker and inspect the Time Machine." : "Enter the Clockmaker's Workshop (under the hanging clocks sign).";
        case "workshop_met_clockmaker":
          return this.location === "store" ? "Speak with Mrs. Whitaker about the Primary Brass Gear." : "Visit the Victorian General Store on London Street for the Brass Gear.";
        case "store_task_1":
          return this.location === "store" ? "Store Task 1/3: Fetch the parcel beside the hearth for Mrs. Whitaker." : "Return to the Victorian General Store to help Mrs. Whitaker.";
        case "store_task_2":
          return this.location === "store" ? "Store Task 2/3: Fetch the ledger from the counting-house desk." : "Return to the Victorian General Store to help Mrs. Whitaker.";
        case "store_task_3":
          return this.location === "store" ? "Store Task 3/3: Bring Mrs. Whitaker something to give warm light to a destitute family." : "Return to the Victorian General Store to help Mrs. Whitaker.";
        case "has_brass_gear":
          return this.location === "workshop" ? "Inspect the Time Machine to install the Primary Brass Gear!" : "Return to the Clockmaker's Workshop to install the Brass Gear.";
        // Chapter 2
        case "ch2_meet_newsboy":
          return this.location === "street" ? "Speak with Toby the newspaper boy on London Street about his mysterious message." : "Head out to London Street and speak with Toby the newspaper boy.";
        case "ch2_find_scraps":
          return this.location === "street" ? `Search London Street for torn message scraps (${this.collectedScraps.length}/3 found).` : `Return to London Street to collect torn message scraps (${this.collectedScraps.length}/3).`;
        case "ch2_decode_message":
          return this.location === "street" ? "Bring all 3 torn scraps back to Toby to reconstruct the secret message!" : "Return to Toby on London Street to decode the message.";
        case "ch2_find_package":
          return this.location === "street" ? this.hasItem("hidden_package") ? "Bring the Hidden Brass-Bound Package back to Toby!" : "Check beneath the Bakery Awning on the right side of London Street for the hidden package!" : "Return to London Street to find the hidden package beneath the Bakery Awning.";
        case "ch2_has_screws":
          return this.location === "workshop" ? "Inspect the Time Machine to drag and tighten the 4 Brass Screws!" : "Return to the Clockmaker's Workshop to install the Set of Brass Screws.";
        // Chapter 3
        case "ch3_visit_tailor":
          return this.location === "tailor" ? "Speak with Mr. Samuel Osei and Lady Clara Pemberton to learn what caused their dispute." : "Enter Mr. Osei's Tailor Shop (left wooden door on London Street).";
        case "ch3_investigate_shop":
          return this.location === "tailor" ? `Inspect the Order Slip and Fabric Ledger in the Tailor Shop (${this.tailorCluesFound.length}/2 clues).` : "Return to Mr. Osei's Tailor Shop to inspect the order clues.";
        case "ch3_resolve_dispute":
          return this.location === "tailor" ? "Speak with Mr. Osei to arrange a respectful response and resolve the misunderstanding!" : "Return to Mr. Osei's Tailor Shop to resolve the disagreement.";
        case "ch3_has_crank":
          return this.location === "workshop" ? "Inspect the Time Machine to attach and turn the Brass Crank Handle!" : "Return to the Clockmaker's Workshop to install the Brass Crank Handle.";
        // Chapter 4
        case "ch4_visit_square":
          return this.location === "square" ? "Speak with Maeve, Artie, and Dr. Evelyn Mensah in Covent Market Square." : "Pan to the far right of London Street to enter Covent Market Square.";
        case "ch4_interview_locals":
          return this.location === "square" ? `Speak with Londoners in Covent Market Square (${this.interviewedLocals.length}/3 interviewed).` : `Return to Covent Market Square to speak with residents (${this.interviewedLocals.length}/3).`;
        case "ch4_voice_challenge":
          return this.location === "square" ? "Speak with Dr. Evelyn Mensah to complete the Voices of London listening challenge!" : "Return to Dr. Mensah in Covent Market Square to complete the language challenge.";
        case "ch4_has_regulator":
          return this.location === "workshop" ? "Inspect the Time Machine to install and balance the Power Regulator!" : "Return to the Clockmaker's Workshop to install the Power Regulator.";
        // Chapter 5
        case "ch5_final_calibration":
          return this.location === "workshop" ? "Inspect the Time Machine for the Final Calibration and open the portal to 2026!" : "Return to the Clockmaker's Workshop for the Final Calibration!";
        case "ch5_returned_2026":
          return "Welcome back to 2026! Inspect the antique book or review your completed Phrasebook.";
      }
    }
    getScore() {
      return this.discoveredPhrases.length * 100 + this.installedParts.length * 250;
    }
  };
  var gameState = new GameStateStore();

  // src/audio.ts
  var SFX_URLS = {
    step_wood: "assets/audio/sfx_step_wood.wav",
    step_snow: "assets/audio/sfx_step_snow.wav",
    book_chime: "assets/audio/sfx_book_chime.wav",
    dialogue_blip: "assets/audio/sfx_dialogue_blip.wav",
    discover: "assets/audio/sfx_discover.wav",
    gear_clunk: "assets/audio/sfx_gear_clunk.wav",
    clock_tick: "assets/audio/sfx_clock_tick.wav",
    steam_hiss: "assets/audio/sfx_steam_hiss.wav",
    time_portal: "assets/audio/sfx_time_portal.wav",
    ui_click: "assets/audio/sfx_ui_click.wav",
    door_open: "assets/audio/sfx_door_open.wav",
    shop_bell: "assets/audio/sfx_shop_bell.wav",
    paper_rustle: "assets/audio/sfx_paper_rustle.wav",
    screw_turn: "assets/audio/sfx_screw_turn.wav",
    crank_ratchet: "assets/audio/sfx_crank_ratchet.wav",
    lever_clunk: "assets/audio/sfx_lever_clunk.wav",
    energy_hum: "assets/audio/sfx_energy_hum.wav"
  };
  var AMBIENCE_URLS = {
    outdoor: "assets/audio/amb_london_street.mp3",
    interior: "assets/audio/amb_victorian_interior.mp3"
  };
  var CHARACTER_VOICE_PROFILES = {
    "Mr. Aldridge": { lang: "en-GB", gender: "male", pitch: 0.9, rate: 0.96 },
    "Mrs. Whitaker": { lang: "en-GB", gender: "female", pitch: 1.08, rate: 1.04 },
    Toby: { lang: "en-GB", gender: "youth", pitch: 1.24, rate: 1.12 },
    "Mr. Samuel Osei": { lang: "en-GB", gender: "male", pitch: 0.86, rate: 0.94 },
    "Lady Clara Pemberton": { lang: "en-GB", gender: "female", pitch: 1.14, rate: 0.97 },
    "Mr. Barnaby": { lang: "en-GB", gender: "male", pitch: 0.82, rate: 0.9 },
    "Maeve O'Connor": { lang: "en-GB", gender: "female", pitch: 1.1, rate: 1.02 },
    'Arthur "Artie" Finch': { lang: "en-GB", gender: "male", pitch: 0.96, rate: 1.05 },
    "Dr. Evelyn Mensah": { lang: "en-GB", gender: "female", pitch: 1, rate: 0.95 }
  };
  function stripHtmlForSpeech(html) {
    const withoutTags = html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "and").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    return withoutTags;
  }
  var SoundManager = class {
    ctx = null;
    closing = false;
    buffers = /* @__PURE__ */ new Map();
    bgmEl = null;
    ambEl = null;
    activeAmbZone = "none";
    voiceEl = null;
    isSpeaking = false;
    settings = { ...DEFAULT_AUDIO_SETTINGS };
    unlocked = false;
    loadingStarted = false;
    lastPlayed = /* @__PURE__ */ new Map();
    cachedVoices = [];
    lastDialogue = null;
    constructor() {
      this.initSpeechVoices();
    }
    initSpeechVoices() {
      try {
        if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
        const load = () => {
          try {
            this.cachedVoices = window.speechSynthesis.getVoices() || [];
          } catch {
            this.cachedVoices = [];
          }
        };
        load();
        if (typeof window.speechSynthesis.addEventListener === "function") {
          window.speechSynthesis.addEventListener("voiceschanged", load);
        } else {
          window.speechSynthesis.onvoiceschanged = load;
        }
      } catch {
      }
    }
    ensureContext() {
      if (this.closing) return null;
      if (this.ctx && this.ctx.state !== "closed") {
        return this.ctx;
      }
      this.ctx = null;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      } catch {
        this.ctx = null;
      }
      return this.ctx;
    }
    unlock() {
      this.closing = false;
      const ctx = this.ensureContext();
      if (ctx && ctx.state === "suspended") {
        void ctx.resume().catch(() => {
        });
      }
      if (this.unlocked) {
        this.applyVolumes();
        if (this.bgmEl && !this.settings.muted && this.bgmEl.paused) {
          void this.bgmEl.play().catch(() => {
          });
        }
        if (this.ambEl && !this.settings.muted && this.activeAmbZone !== "none" && this.ambEl.paused) {
          void this.ambEl.play().catch(() => {
          });
        }
        return;
      }
      this.unlocked = true;
      if (!this.bgmEl) {
        this.bgmEl = new Audio("assets/audio/bgm_victorian.mp3");
        this.bgmEl.loop = true;
        this.applyVolumes();
        if (!this.settings.muted) {
          void this.bgmEl.play().catch(() => {
          });
        }
      }
      if (this.activeAmbZone !== "none") {
        this.startAmbienceElement(this.activeAmbZone);
      }
      if (!this.loadingStarted) {
        this.loadingStarted = true;
        void this.preloadSfx();
      }
    }
    async preloadSfx() {
      const ctx = this.ensureContext();
      if (!ctx || ctx.state === "closed") return;
      const entries = Object.entries(SFX_URLS);
      await Promise.all(
        entries.map(async ([key, url]) => {
          try {
            const res = await fetch(url);
            if (!res.ok) return;
            const arr = await res.arrayBuffer();
            if (this.ctx && this.ctx.state !== "closed") {
              const buf = await this.ctx.decodeAudioData(arr);
              this.buffers.set(key, buf);
            }
          } catch {
          }
        })
      );
    }
    getSettings() {
      return { ...this.settings };
    }
    updateSettings(partial) {
      this.settings = {
        ...this.settings,
        ...partial,
        masterVolume: clamp01(partial.masterVolume ?? this.settings.masterVolume),
        musicVolume: clamp01(partial.musicVolume ?? this.settings.musicVolume),
        dialogueVolume: clamp01(partial.dialogueVolume ?? this.settings.dialogueVolume),
        sfxVolume: clamp01(partial.sfxVolume ?? this.settings.sfxVolume)
      };
      this.applyVolumes();
      if (this.settings.muted) {
        this.stopVoice();
      } else if (this.unlocked) {
        if (this.bgmEl && this.bgmEl.paused) void this.bgmEl.play().catch(() => {
        });
        if (this.ambEl && this.activeAmbZone !== "none" && this.ambEl.paused) {
          void this.ambEl.play().catch(() => {
          });
        }
      }
      return this.getSettings();
    }
    setMuted(muted) {
      this.updateSettings({ muted });
    }
    isMuted() {
      return this.settings.muted;
    }
    effectiveMusicVolume() {
      if (this.settings.muted) return 0;
      const base = 0.28 * this.settings.masterVolume * this.settings.musicVolume;
      return this.isSpeaking ? base * 0.34 : base;
    }
    effectiveAmbienceVolume() {
      if (this.settings.muted) return 0;
      const base = 0.22 * this.settings.masterVolume * this.settings.sfxVolume;
      return this.isSpeaking ? base * 0.45 : base;
    }
    effectiveDialogueVolume() {
      if (this.settings.muted) return 0;
      return Math.min(1, this.settings.masterVolume * this.settings.dialogueVolume);
    }
    effectiveSfxVolume(scale) {
      if (this.settings.muted) return 0;
      return Math.min(1, scale * this.settings.masterVolume * this.settings.sfxVolume);
    }
    applyVolumes() {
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
    setAmbience(zone) {
      if (this.activeAmbZone === zone && this.ambEl) return;
      this.activeAmbZone = zone;
      if (!this.unlocked) return;
      if (zone === "none") {
        this.stopAmbience();
        return;
      }
      this.startAmbienceElement(zone);
    }
    startAmbienceElement(zone) {
      const url = AMBIENCE_URLS[zone];
      if (this.ambEl && this.ambEl.src.endsWith(url)) {
        this.applyVolumes();
        if (!this.settings.muted && this.ambEl.paused) {
          void this.ambEl.play().catch(() => {
          });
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
          void el.play().catch(() => {
          });
        }
      } catch {
        this.ambEl = null;
      }
    }
    stopAmbience() {
      if (this.ambEl) {
        try {
          this.ambEl.pause();
          this.ambEl.currentTime = 0;
        } catch {
        }
        this.ambEl = null;
      }
    }
    play(key, volume = 0.65, minIntervalMs = 40) {
      if (this.settings.muted || !this.unlocked) return;
      const effVol = this.effectiveSfxVolume(volume);
      if (effVol <= 5e-3) return;
      const ctx = this.ctx;
      if (!ctx || ctx.state === "closed") return;
      if (ctx.state === "suspended") {
        void ctx.resume().catch(() => {
        });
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
      }
    }
    /**
     * Plays a pre-recorded voice clip (e.g. Chapter 4 voices) with BGM ducking.
     */
    playVoice(url, onEnd) {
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
    speakDialogue(speaker, text, voiceUrl, onEnd, playerPreset = "boy") {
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
      if (typeof window === "undefined" || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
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
    speakComparison(text, accent, onEnd) {
      this.unlock();
      this.stopVoice();
      const vol = this.effectiveDialogueVolume();
      if (this.settings.muted || vol <= 0.01) {
        onEnd?.();
        return;
      }
      if (typeof window === "undefined" || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
        onEnd?.();
        return;
      }
      try {
        const profile = {
          lang: accent,
          gender: accent === "en-GB" ? "female" : "male",
          pitch: accent === "en-GB" ? 1.04 : 0.98,
          rate: 0.95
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
    hasLastDialogue() {
      return this.lastDialogue !== null;
    }
    replayLastDialogue(onEnd, playerPreset = "boy") {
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
    getVoiceProfileForSpeaker(speaker, playerPreset) {
      if (CHARACTER_VOICE_PROFILES[speaker]) {
        return CHARACTER_VOICE_PROFILES[speaker];
      }
      if (speaker.includes("Book") || speaker.includes("Edition") || speaker.includes("Chronometer") || speaker.includes("Ledger") || speaker.includes("Parcel") || speaker.includes("Scuttle") || speaker.includes("Candlestick") || speaker.includes("Order Slip")) {
        return { lang: "en-GB", gender: "female", pitch: 0.98, rate: 0.96 };
      }
      return {
        lang: "en-US",
        gender: playerPreset === "girl" ? "female" : "youth",
        pitch: playerPreset === "girl" ? 1.15 : 1.08,
        rate: 1.02
      };
    }
    pickSpeechVoice(profile) {
      if (this.cachedVoices.length === 0 && typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          this.cachedVoices = window.speechSynthesis.getVoices() || [];
        } catch {
          return null;
        }
      }
      if (this.cachedVoices.length === 0) return null;
      const langPrefix = profile.lang.toLowerCase();
      const exactLang = this.cachedVoices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
      const english = this.cachedVoices.filter((v) => v.lang.toLowerCase().startsWith("en"));
      const pool = exactLang.length > 0 ? exactLang : english.length > 0 ? english : this.cachedVoices;
      const femaleHints = /female|woman|kate|serena|martha|samantha|victoria|karen|fiona|moira|libby|sonia|hazel|susan|zira|google uk english female|google us english/i;
      const maleHints = /male|man|daniel|arthur|oliver|george|alex|david|mark|james|ryan|google uk english male/i;
      if (profile.gender === "female") {
        const match = pool.find((v) => femaleHints.test(v.name));
        if (match) return match;
      } else if (profile.gender === "male") {
        const match = pool.find((v) => maleHints.test(v.name) && !femaleHints.test(v.name));
        if (match) return match;
      }
      return pool[0] || null;
    }
    stopVoice() {
      if (this.voiceEl) {
        try {
          this.voiceEl.pause();
          this.voiceEl.currentTime = 0;
        } catch {
        }
        this.voiceEl = null;
      }
      try {
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
      } catch {
      }
      this.isSpeaking = false;
      this.applyVolumes();
    }
    close() {
      if (this.closing) return;
      this.closing = true;
      this.stopVoice();
      this.stopAmbience();
      if (this.bgmEl) {
        try {
          this.bgmEl.pause();
        } catch {
        }
      }
      const target = this.ctx;
      this.ctx = null;
      if (target && target.state !== "closed") {
        try {
          const p = target.close();
          if (p && typeof p.catch === "function") {
            p.catch(() => {
            });
          }
        } catch {
        }
      }
    }
  };
  function clamp01(v) {
    return Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0.8));
  }
  var sound = new SoundManager();

  // src/scaleConfig.ts
  var SCENE_SCALES = {
    study: {
      groundY: 912,
      adultHeightPx: 540,
      playerRatio: 0.89,
      // 481 px — desk (270px) sits at waist height, door (675px) is 125% adult!
      childRatio: 0.7,
      minX: 165,
      maxX: 1920
    },
    street: {
      groundY: 942,
      adultHeightPx: 256,
      playerRatio: 0.89,
      // 228 px — doors (295-315px) are 115-123% adult!
      childRatio: 0.7,
      // 179 px — Toby the newspaper boy!
      minX: 110,
      maxX: 1940
    },
    workshop: {
      groundY: 892,
      adultHeightPx: 388,
      playerRatio: 0.89,
      // 345 px — back lower cabinets (~185px eq.) are waist height!
      childRatio: 0.7,
      minX: 160,
      maxX: 1890
    },
    store: {
      groundY: 905,
      adultHeightPx: 472,
      playerRatio: 0.89,
      // 420 px — counter (~215px) at waist height, door (605px) is 128% adult!
      childRatio: 0.7,
      minX: 165,
      maxX: 1900
    },
    tailor: {
      groundY: 905,
      adultHeightPx: 478,
      playerRatio: 0.89,
      // 425 px — cutting table (225px) is 47% adult, door (605px) is 126% adult!
      childRatio: 0.7,
      minX: 165,
      maxX: 1900
    },
    square: {
      groundY: 918,
      adultHeightPx: 274,
      playerRatio: 0.89,
      // 244 px — matches London Street exterior scale cleanly!
      childRatio: 0.7,
      minX: 110,
      maxX: 1940
    }
  };
  var SPRITE_OPAQUE_HEIGHT = {
    npc_resident: 320,
    npc_clockmaker: 318,
    npc_shopkeeper: 320,
    npc_newsboy: 360,
    npc_tailor: 458,
    npc_customer: 460,
    npc_scholar: 458,
    npc_bookstall: 448,
    npc_porter: 468,
    prop_time_machine: 479,
    prop_antique_book: 248,
    prop_store_items: 272,
    custom_player: 440
    // our procedural illustrated avatar's exact drawn height inside 512px canvas
  };
  function scaleForHeight(spriteKey, targetHeightPx) {
    const opaqueH = SPRITE_OPAQUE_HEIGHT[spriteKey] ?? 320;
    return targetHeightPx / opaqueH;
  }
  function getCharacterTargetHeight(loc, role, heightMod = 1) {
    const prof = SCENE_SCALES[loc];
    if (role === "player") return prof.adultHeightPx * prof.playerRatio * heightMod;
    if (role === "child") return prof.adultHeightPx * prof.childRatio * heightMod;
    return prof.adultHeightPx * heightMod;
  }

  // src/scenes/AdventureScene.ts
  var WORLD_W = 2048;
  var WORLD_H = 1024;
  var PAN_SPEED = 520;
  var EDGE_PAN_SPEED = 320;
  var AdventureScene = class extends import_phaser.default.Scene {
    viewX = 460;
    targetViewX = 460;
    groundY = 912;
    minWalkX = 120;
    maxWalkX = WORLD_W - 120;
    isPointerDown = false;
    isDragging = false;
    dragStartX = 0;
    dragStartY = 0;
    dragStartViewX = 460;
    hasPointerMoved = false;
    pointerScreenX = 0;
    pointerScreenY = 0;
    interactables = [];
    locationObjects = [];
    promptContainer;
    promptBg;
    promptText;
    activePromptTarget = null;
    hoveredTarget = null;
    reticleContainer;
    reticleRing;
    reticleDot;
    reticleX = 460;
    reticleY = 560;
    panLeftBtn = null;
    panRightBtn = null;
    onPanLeftClick;
    onPanRightClick;
    cursors;
    keyA;
    keyD;
    keyE;
    keySpace;
    keyEnter;
    stepTimer = 0;
    snowDots = [];
    lampGlows = [];
    machineGearSprite = null;
    machineGlowSprite = null;
    steamTimer = 0;
    steamPuffs = [];
    hud;
    resizeHandler;
    locationListener;
    stateListener;
    constructor() {
      super({ key: "AdventureScene" });
    }
    setHud(hud) {
      this.hud = hud;
    }
    preload() {
      this.load.image("bg_study_2026", "assets/backgrounds/bg_study_2026.png");
      this.load.image("bg_london_sky", "assets/backgrounds/bg_london_sky.png");
      this.load.image("bg_london_street", "assets/backgrounds/bg_london_street.png");
      this.load.image("bg_workshop", "assets/backgrounds/bg_workshop.png");
      this.load.image("bg_general_store", "assets/backgrounds/bg_general_store.png");
      this.load.image("bg_tailor_shop", "assets/backgrounds/bg_tailor_shop.png");
      this.load.image("bg_london_square", "assets/backgrounds/bg_london_square.png");
      this.load.image("npc_resident", "assets/sprites/npc_resident.png");
      this.load.image("npc_clockmaker", "assets/sprites/npc_clockmaker.png");
      this.load.image("npc_shopkeeper", "assets/sprites/npc_shopkeeper.png");
      this.load.image("npc_newsboy", "assets/sprites/npc_newsboy.png");
      this.load.image("npc_tailor", "assets/sprites/npc_tailor.png");
      this.load.image("npc_customer", "assets/sprites/npc_customer.png");
      this.load.image("npc_scholar", "assets/sprites/npc_scholar.png");
      this.load.image("npc_bookstall", "assets/sprites/npc_bookstall.png");
      this.load.image("npc_porter", "assets/sprites/npc_porter.png");
      this.load.image("prop_antique_book", "assets/sprites/prop_antique_book.png");
      this.load.image("prop_time_machine", "assets/sprites/prop_time_machine.png");
      this.load.image("item_brass_gear", "assets/sprites/item_brass_gear.png");
      this.load.image("icon_parcel", "assets/sprites/icon_parcel.png");
      this.load.spritesheet("prop_store_items", "assets/sprites/prop_store_items_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
    }
    create() {
      this.createProceduralTextures();
      this.cursors = this.input.keyboard.createCursorKeys();
      this.keyA = this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A);
      this.keyD = this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D);
      this.keyE = this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.E);
      this.keySpace = this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE);
      this.keyEnter = this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.ENTER);
      this.promptContainer = this.add.container(0, 0).setDepth(52).setVisible(false);
      this.promptBg = this.add.graphics();
      this.promptText = this.add.text(0, 0, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#fff4d8"
      }).setOrigin(0.5, 0.5);
      this.promptContainer.add([this.promptBg, this.promptText]);
      this.reticleContainer = this.add.container(0, 0).setDepth(48).setVisible(false);
      this.reticleRing = this.add.graphics();
      this.drawReticleRing(false);
      this.reticleDot = this.add.circle(0, 0, 3, 16771496, 0.9);
      this.reticleContainer.add([this.reticleRing, this.reticleDot]);
      this.panLeftBtn = document.getElementById("btn-pan-left");
      this.panRightBtn = document.getElementById("btn-pan-right");
      this.onPanLeftClick = () => {
        if (this.isInputBlocked()) return;
        sound.unlock();
        this.targetViewX = import_phaser.default.Math.Clamp(this.targetViewX - 420, this.minWalkX, this.maxWalkX);
      };
      this.onPanRightClick = () => {
        if (this.isInputBlocked()) return;
        sound.unlock();
        this.targetViewX = import_phaser.default.Math.Clamp(this.targetViewX + 420, this.minWalkX, this.maxWalkX);
      };
      this.panLeftBtn?.addEventListener("click", this.onPanLeftClick);
      this.panRightBtn?.addEventListener("click", this.onPanRightClick);
      this.input.on("pointerdown", (pointer) => {
        if (this.isInputBlocked()) return;
        sound.unlock();
        this.isPointerDown = true;
        this.isDragging = false;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.dragStartViewX = this.viewX;
      });
      this.input.on("pointermove", (pointer) => {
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
            const nextX = import_phaser.default.Math.Clamp(this.dragStartViewX - dx / zoom, this.minWalkX, this.maxWalkX);
            this.viewX = nextX;
            this.targetViewX = nextX;
          }
        }
      });
      this.input.on("pointerup", (pointer) => {
        const wasDrag = this.isDragging;
        this.isPointerDown = false;
        this.isDragging = false;
        if (this.isInputBlocked() || wasDrag) return;
        const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const clickedTarget = this.findInteractableAtWorldPoint(worldPt.x, worldPt.y);
        if (clickedTarget) {
          this.targetViewX = import_phaser.default.Math.Clamp(clickedTarget.x, this.minWalkX, this.maxWalkX);
          clickedTarget.onInteract();
        } else {
          this.targetViewX = import_phaser.default.Math.Clamp(worldPt.x, this.minWalkX, this.maxWalkX);
        }
      });
      this.input.on("pointerupoutside", () => {
        this.isPointerDown = false;
        this.isDragging = false;
      });
      this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
      this.updateCameraLayout();
      this.resizeHandler = () => this.updateCameraLayout();
      this.scale.on("resize", this.resizeHandler);
      this.buildLocation(gameState.screen === "title" ? "street" : gameState.location, gameState.playerX);
      this.locationListener = (loc, spawnX) => {
        this.buildLocation(loc, spawnX);
      };
      this.stateListener = () => {
        this.syncDynamicLocationState();
      };
      gameState.on("locationChange", this.locationListener);
      gameState.on("stateChange", this.stateListener);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) this.scale.off("resize", this.resizeHandler);
        if (this.locationListener) gameState.off("locationChange", this.locationListener);
        if (this.stateListener) gameState.off("stateChange", this.stateListener);
        if (this.onPanLeftClick) this.panLeftBtn?.removeEventListener("click", this.onPanLeftClick);
        if (this.onPanRightClick) this.panRightBtn?.removeEventListener("click", this.onPanRightClick);
      });
    }
    drawReticleRing(focused) {
      const g = this.reticleRing;
      g.clear();
      const r = focused ? 22 : 13;
      const color = focused ? 16241270 : 15255424;
      const alpha = focused ? 0.92 : 0.42;
      g.lineStyle(focused ? 2.6 : 1.8, color, alpha);
      g.strokeCircle(0, 0, r);
      const tickIn = r + 3;
      const tickOut = r + (focused ? 9 : 5);
      g.lineBetween(0, -tickIn, 0, -tickOut);
      g.lineBetween(0, tickIn, 0, tickOut);
      g.lineBetween(-tickIn, 0, -tickOut, 0);
      g.lineBetween(tickIn, 0, tickOut, 0);
    }
    createProceduralTextures() {
      if (!this.textures.exists("snow_dot")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16775662, 1);
        g.fillCircle(8, 8, 6);
        g.generateTexture("snow_dot", 16, 16);
        g.destroy();
      }
      if (!this.textures.exists("paper_scrap")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16115138, 1);
        g.lineStyle(3, 6044702, 1);
        g.fillRoundedRect(4, 6, 44, 34, 4);
        g.strokeRoundedRect(4, 6, 44, 34, 4);
        g.lineStyle(2, 8146731, 0.8);
        g.lineBetween(10, 16, 40, 16);
        g.lineBetween(10, 24, 36, 24);
        g.lineBetween(10, 32, 30, 32);
        g.generateTexture("paper_scrap", 52, 46);
        g.destroy();
      }
      if (!this.textures.exists("lamp_glow")) {
        const canvasTex = this.textures.createCanvas("lamp_glow", 256, 256);
        if (canvasTex) {
          const ctx = canvasTex.getContext();
          const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
          grad.addColorStop(0, "rgba(255, 220, 125, 0.62)");
          grad.addColorStop(0.45, "rgba(245, 175, 65, 0.24)");
          grad.addColorStop(1, "rgba(245, 160, 45, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 256, 256);
          canvasTex.refresh();
        }
      }
    }
    updateCameraLayout() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const zoom = Math.max(vh / WORLD_H, vw / WORLD_W);
      cam.setZoom(zoom);
      cam.setBounds(0, 0, WORLD_W, WORLD_H);
      cam.centerOn(this.viewX, WORLD_H / 2);
    }
    clearLocation() {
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
    addInteractable(id, label, x, y, radius, onInteract, sprite, markerY) {
      const my = markerY ?? y - Math.min(340, Math.max(210, SCENE_SCALES[gameState.location]?.adultHeightPx ?? 275));
      const marker = this.add.circle(x, my, 9, 16241270, 0.92).setStrokeStyle(2.5, 3875341).setDepth(28);
      const entry = { id, label, x, y, markerY: my, radius, sprite, marker, onInteract };
      this.interactables.push(entry);
      return entry;
    }
    placeNpc(loc, x, textureKey, role, heightMod = 1, depth = 16) {
      const targetH = getCharacterTargetHeight(loc, role, heightMod);
      const sc = scaleForHeight(textureKey, targetH);
      const sp = this.add.sprite(x, SCENE_SCALES[loc].groundY, textureKey).setOrigin(0.5, 1).setScale(sc).setDepth(depth);
      this.locationObjects.push(sp);
      return sp;
    }
    buildLocation(loc, spawnX) {
      this.clearLocation();
      const prof = SCENE_SCALES[loc];
      this.groundY = prof.groundY;
      this.minWalkX = prof.minX;
      this.maxWalkX = prof.maxX;
      if (loc === "study") {
        sound.setAmbience("interior");
        this.buildStudy();
      } else if (loc === "street") {
        sound.setAmbience("outdoor");
        this.buildStreet();
      } else if (loc === "workshop") {
        sound.setAmbience("interior");
        this.buildWorkshop();
      } else if (loc === "store") {
        sound.setAmbience("interior");
        this.buildStore();
      } else if (loc === "tailor") {
        sound.setAmbience("interior");
        this.buildTailorShop();
      } else if (loc === "square") {
        sound.setAmbience("outdoor");
        this.buildMarketSquare();
      }
      const clampedX = import_phaser.default.Math.Clamp(spawnX, this.minWalkX, this.maxWalkX);
      this.viewX = clampedX;
      this.targetViewX = clampedX;
      this.reticleX = clampedX;
      this.reticleY = this.groundY - 220;
      this.cameras.main.centerOn(this.viewX, WORLD_H / 2);
      this.syncDynamicLocationState();
    }
    // ================= LOCATION BUILDERS (PROPERLY SCALED!) =================
    buildStudy() {
      const bg = this.add.image(0, 0, "bg_study_2026").setOrigin(0, 0).setDepth(0);
      this.locationObjects.push(bg);
      const bookScale = scaleForHeight("prop_antique_book", 56);
      const bookGlow = this.add.image(1635, 595, "lamp_glow").setScale(0.95).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(9);
      const book = this.add.image(1635, 602, "prop_antique_book").setOrigin(0.5, 1).setScale(bookScale).setDepth(10);
      this.locationObjects.push(bookGlow, book);
      this.lampGlows.push(bookGlow);
      this.addInteractable(
        "study_shelves",
        "Inspect Bookshelves",
        620,
        this.groundY,
        165,
        () => this.inspectStudyShelves(),
        void 0,
        500
      );
      this.addInteractable(
        "study_window",
        "Look out Snowy Window",
        1245,
        this.groundY,
        155,
        () => this.inspectStudyWindow(),
        void 0,
        480
      );
      this.addInteractable(
        "antique_book",
        gameState.stage === "ch5_returned_2026" ? "Admire Quiet 1843 Book" : "Inspect Glowing Antique Book (1843)",
        1635,
        this.groundY,
        190,
        () => this.interactAntiqueBook(),
        book,
        515
      );
    }
    buildStreet() {
      const sky = this.add.image(0, 0, "bg_london_sky").setOrigin(0, 0).setScrollFactor(0.3, 1).setDepth(0);
      const street = this.add.image(0, 0, "bg_london_street").setOrigin(0, 0).setDepth(1);
      this.locationObjects.push(sky, street);
      for (const lx of [308, 1088]) {
        const glow = this.add.image(lx, 505, "lamp_glow").setScale(1.8).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(14);
        this.locationObjects.push(glow);
        this.lampGlows.push(glow);
      }
      this.spawnSnow(65);
      const resident = this.placeNpc("street", 1015, "npc_resident", "adult", 1, 15);
      const lanternGlow = this.add.image(972, this.groundY - 96, "lamp_glow").setScale(0.72).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(16);
      this.locationObjects.push(lanternGlow);
      this.lampGlows.push(lanternGlow);
      const newsboy = this.placeNpc("street", 445, "npc_newsboy", "child", 1, 16);
      const scrapPositions = [
        { id: "scrap_1", x: 255, label: "Pick Up Torn Scrap (by Gaslamp)" },
        { id: "scrap_2", x: 855, label: "Pick Up Torn Scrap (by Clockmaker Window)" },
        { id: "scrap_3", x: 1685, label: "Pick Up Torn Scrap (by Store Window)" }
      ];
      for (const sc of scrapPositions) {
        const sp = this.add.image(sc.x, this.groundY - 6, "paper_scrap").setOrigin(0.5, 1).setScale(0.75).setDepth(17);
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
      const hiddenPkg = this.add.image(1825, this.groundY - 8, "icon_parcel").setOrigin(0.5, 1).setScale(0.56).setDepth(17);
      this.locationObjects.push(hiddenPkg);
      this.addInteractable(
        "ch2_hidden_package",
        "Pick Up Hidden Brass-Bound Package",
        1825,
        this.groundY,
        135,
        () => this.collectHiddenPackage(),
        hiddenPkg,
        this.groundY - 85
      );
      this.addInteractable(
        "door_tailor",
        "Enter Mr. Osei's Tailor Shop",
        168,
        this.groundY,
        135,
        () => {
          sound.play("door_open", 0.65);
          sound.play("shop_bell", 0.58);
          gameState.setLocation("tailor", 270);
        },
        void 0,
        625
      );
      this.addInteractable(
        "npc_toby",
        "Speak with Toby (Newspaper Boy)",
        445,
        this.groundY,
        145,
        () => this.talkToNewsboy(),
        newsboy,
        this.groundY - 205
      );
      this.addInteractable(
        "door_workshop",
        "Enter Clockmaker's Workshop",
        685,
        this.groundY,
        135,
        () => {
          sound.play("door_open", 0.7);
          gameState.setLocation("workshop", 240);
        },
        void 0,
        625
      );
      this.addInteractable(
        "npc_barnaby",
        "Speak with Mr. Barnaby",
        1015,
        this.groundY,
        150,
        () => this.talkToBarnaby(),
        resident,
        this.groundY - 285
      );
      this.addInteractable(
        "door_store",
        "Enter Victorian General Store",
        1475,
        this.groundY,
        140,
        () => {
          sound.play("door_open", 0.65);
          sound.play("shop_bell", 0.62);
          gameState.setLocation("store", 1760);
        },
        void 0,
        635
      );
      this.addInteractable(
        "exit_to_square",
        "Walk East to Covent Market Square \u2192",
        1935,
        this.groundY,
        135,
        () => {
          sound.play("ui_click");
          gameState.setLocation("square", 220);
        },
        void 0,
        670
      );
    }
    buildWorkshop() {
      const bg = this.add.image(0, 0, "bg_workshop").setOrigin(0, 0).setDepth(0);
      this.locationObjects.push(bg);
      for (const [lx, ly] of [
        [520, 230],
        [1075, 225],
        [1520, 225]
      ]) {
        const g = this.add.image(lx, ly, "lamp_glow").setScale(1.5).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(8);
        this.locationObjects.push(g);
        this.lampGlows.push(g);
      }
      const machineScale = scaleForHeight("prop_time_machine", 425);
      const machine = this.add.image(1080, this.groundY - 2, "prop_time_machine").setOrigin(0.5, 1).setScale(machineScale).setDepth(12);
      this.machineGlowSprite = this.add.image(1080, this.groundY - 205, "lamp_glow").setScale(1.7).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(13).setVisible(false);
      this.machineGearSprite = this.add.image(1080, this.groundY - 210, "item_brass_gear").setScale(0.38).setDepth(14).setVisible(false);
      this.locationObjects.push(machine, this.machineGlowSprite, this.machineGearSprite);
      const clockmaker = this.placeNpc("workshop", 1480, "npc_clockmaker", "adult", 1, 15);
      this.addInteractable("exit_workshop", "Exit to London Street", 190, this.groundY, 150, () => {
        sound.play("ui_click");
        gameState.setLocation("street", 685);
      }, void 0, 540);
      this.addInteractable(
        "time_machine",
        "Inspect Time Machine",
        1080,
        this.groundY,
        195,
        () => this.interactTimeMachine(),
        machine,
        440
      );
      this.addInteractable(
        "npc_clockmaker",
        "Speak with Mr. Aldridge",
        1480,
        this.groundY,
        165,
        () => this.talkToClockmaker(),
        clockmaker,
        this.groundY - 410
      );
    }
    buildStore() {
      const bg = this.add.image(0, 0, "bg_general_store").setOrigin(0, 0).setDepth(0);
      this.locationObjects.push(bg);
      const fireGlow = this.add.image(235, 700, "lamp_glow").setScale(2.1).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(8);
      this.locationObjects.push(fireGlow);
      this.lampGlows.push(fireGlow);
      const itemScale = scaleForHeight("prop_store_items", 68);
      const scuttle = this.add.sprite(135, this.groundY - 62, "prop_store_items", 1).setOrigin(0.5, 1).setScale(itemScale).setDepth(12);
      const parcel = this.add.sprite(425, this.groundY - 65, "prop_store_items", 0).setOrigin(0.5, 1).setScale(itemScale).setDepth(12);
      const candle = this.add.sprite(815, 618, "prop_store_items", 3).setOrigin(0.5, 1).setScale(itemScale * 0.95).setDepth(12);
      const ledger = this.add.sprite(1545, 580, "prop_store_items", 2).setOrigin(0.5, 1).setScale(itemScale).setDepth(12);
      const shopkeeper = this.placeNpc("store", 1175, "npc_shopkeeper", "adult", 0.98, 15);
      this.locationObjects.push(scuttle, parcel, candle, ledger);
      this.addInteractable(
        "store_scuttle",
        "Inspect Coal Scuttle",
        135,
        this.groundY,
        130,
        () => this.inspectStoreItem("scuttle"),
        scuttle,
        750
      );
      this.addInteractable(
        "store_parcel",
        "Inspect Parcel by Hearth",
        425,
        this.groundY,
        135,
        () => this.inspectStoreItem("parcel"),
        parcel,
        750
      );
      this.addInteractable(
        "store_candle",
        "Inspect Brass Candlestick",
        815,
        this.groundY,
        140,
        () => this.inspectStoreItem("candlestick"),
        candle,
        520
      );
      this.addInteractable(
        "npc_shopkeeper",
        "Speak with Mrs. Whitaker",
        1175,
        this.groundY,
        165,
        () => this.talkToShopkeeper(),
        shopkeeper,
        this.groundY - 490
      );
      this.addInteractable(
        "store_ledger",
        "Inspect Counting-House Ledger",
        1545,
        this.groundY,
        150,
        () => this.inspectStoreItem("ledger"),
        ledger,
        485
      );
      this.addInteractable("exit_store", "Exit to London Street", 1865, this.groundY, 155, () => {
        sound.play("ui_click");
        gameState.setLocation("street", 1475);
      }, void 0, 420);
    }
    buildTailorShop() {
      const bg = this.add.image(0, 0, "bg_tailor_shop").setOrigin(0, 0).setDepth(0);
      this.locationObjects.push(bg);
      for (const [lx, ly] of [
        [515, 245],
        [1020, 245],
        [1520, 245]
      ]) {
        const g = this.add.image(lx, ly, "lamp_glow").setScale(1.4).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(8);
        this.locationObjects.push(g);
        this.lampGlows.push(g);
      }
      const tailor = this.placeNpc("tailor", 1245, "npc_tailor", "adult", 1.02, 16);
      const customer = this.placeNpc("tailor", 685, "npc_customer", "adult", 0.97, 16);
      const orderSlip = this.add.image(965, 635, "paper_scrap").setOrigin(0.5, 1).setScale(1.05).setDepth(14);
      const swatchLedger = this.add.sprite(1600, 622, "prop_store_items", 2).setOrigin(0.5, 1).setScale(scaleForHeight("prop_store_items", 66)).setDepth(14);
      this.locationObjects.push(orderSlip, swatchLedger);
      this.addInteractable("exit_tailor", "Exit to London Street", 200, this.groundY, 150, () => {
        sound.play("ui_click");
        gameState.setLocation("street", 180);
      }, void 0, 430);
      this.addInteractable(
        "npc_customer",
        "Speak with Lady Clara Pemberton",
        685,
        this.groundY,
        165,
        () => this.talkToCustomer(),
        customer,
        this.groundY - 490
      );
      this.addInteractable(
        "tailor_order_slip",
        "Inspect Smudged Order Slip",
        965,
        this.groundY,
        140,
        () => this.inspectTailorClue("order_slip"),
        orderSlip,
        545
      );
      this.addInteractable(
        "npc_tailor",
        "Speak with Mr. Samuel Osei",
        1245,
        this.groundY,
        165,
        () => this.talkToTailor(),
        tailor,
        this.groundY - 505
      );
      this.addInteractable(
        "tailor_fabric_ledger",
        "Inspect Fabric Swatch Ledger",
        1600,
        this.groundY,
        145,
        () => this.inspectTailorClue("fabric_ledger"),
        swatchLedger,
        530
      );
    }
    buildMarketSquare() {
      const bg = this.add.image(0, 0, "bg_london_square").setOrigin(0, 0).setDepth(0);
      this.locationObjects.push(bg);
      for (const lx of [140, 1290, 1900]) {
        const g = this.add.image(lx, 515, "lamp_glow").setScale(1.6).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(10);
        this.locationObjects.push(g);
        this.lampGlows.push(g);
      }
      this.spawnSnow(70);
      const maeve = this.placeNpc("square", 520, "npc_bookstall", "adult", 0.97, 16);
      const artie = this.placeNpc("square", 1050, "npc_porter", "adult", 1.03, 16);
      const evelyn = this.placeNpc("square", 1590, "npc_scholar", "adult", 0.99, 16);
      this.addInteractable(
        "exit_square_west",
        "\u2190 Return West to London Street",
        155,
        this.groundY,
        140,
        () => {
          sound.play("ui_click");
          gameState.setLocation("street", 1860);
        },
        void 0,
        670
      );
      this.addInteractable(
        "npc_maeve",
        "Speak with Maeve O'Connor (Bookstall)",
        520,
        this.groundY,
        155,
        () => this.talkToMaeve(),
        maeve,
        this.groundY - 295
      );
      this.addInteractable(
        "npc_artie",
        'Speak with Arthur "Artie" Finch (Porter)',
        1050,
        this.groundY,
        155,
        () => this.talkToArtie(),
        artie,
        this.groundY - 305
      );
      this.addInteractable(
        "npc_evelyn",
        "Speak with Dr. Evelyn Mensah (Scholar)",
        1590,
        this.groundY,
        160,
        () => this.talkToEvelyn(),
        evelyn,
        this.groundY - 300
      );
    }
    spawnSnow(count) {
      for (let i = 0; i < count; i++) {
        const flake = this.add.image(Math.random() * WORLD_W, Math.random() * WORLD_H, "snow_dot").setScale(0.25 + Math.random() * 0.45).setAlpha(0.35 + Math.random() * 0.5).setDepth(35);
        this.snowDots.push({
          sprite: flake,
          vx: -18 - Math.random() * 26,
          vy: 38 + Math.random() * 48
        });
      }
    }
    syncDynamicLocationState() {
      if (gameState.location === "workshop") {
        const hasGear = gameState.isPartInstalled("brass_gear");
        if (this.machineGearSprite) this.machineGearSprite.setVisible(hasGear);
        if (this.machineGlowSprite) this.machineGlowSprite.setVisible(hasGear);
        const tm = this.interactables.find((i) => i.id === "time_machine");
        if (tm) {
          if (gameState.stage === "has_brass_gear") tm.label = "Install Primary Brass Gear";
          else if (gameState.stage === "ch2_has_screws") tm.label = "Install & Tighten Brass Screws";
          else if (gameState.stage === "ch3_has_crank") tm.label = "Attach & Turn Crank Handle";
          else if (gameState.stage === "ch4_has_regulator") tm.label = "Install & Balance Power Regulator";
          else if (gameState.stage === "ch5_final_calibration") tm.label = "Begin Final Calibration (Back to 2026!)";
          else tm.label = "Inspect Time Machine";
        }
      } else if (gameState.location === "store") {
        const map = {
          store_parcel: "parcel",
          store_scuttle: "scuttle",
          store_ledger: "ledger",
          store_candle: "candlestick"
        };
        for (const it of this.interactables) {
          const itemId = map[it.id];
          if (!itemId) continue;
          const pastTask1 = !["study_inspect", "street_arrive", "street_talked_resident", "workshop_met_clockmaker", "store_task_1"].includes(gameState.stage);
          const pastTask2 = pastTask1 && gameState.stage !== "store_task_2";
          const pastTask3 = pastTask2 && gameState.stage !== "store_task_3";
          const picked = gameState.hasItem(itemId) || itemId === "parcel" && pastTask1 || itemId === "ledger" && pastTask2 || itemId === "candlestick" && pastTask3;
          if (it.sprite) it.sprite.setVisible(!picked);
          it.marker.setVisible(!picked);
        }
      } else if (gameState.location === "street") {
        const showScraps = gameState.stage === "ch2_find_scraps";
        for (const scId of ["scrap_1", "scrap_2", "scrap_3"]) {
          const it = this.interactables.find((x) => x.id === scId);
          if (!it) continue;
          const visible = showScraps && !gameState.collectedScraps.includes(scId);
          if (it.sprite) it.sprite.setVisible(visible);
          it.marker.setVisible(visible);
        }
        const pkg = this.interactables.find((x) => x.id === "ch2_hidden_package");
        if (pkg) {
          const showPkg = gameState.stage === "ch2_find_package" && !gameState.hasItem("hidden_package");
          if (pkg.sprite) pkg.sprite.setVisible(showPkg);
          pkg.marker.setVisible(showPkg);
        }
      }
    }
    isInputBlocked() {
      return gameState.screen !== "playing" || gameState.dialogueOpen || gameState.repairOpen || gameState.modalOpen || gameState.customizerOpen || gameState.puzzleOpen;
    }
    findInteractableAtWorldPoint(wx, wy) {
      let best = null;
      let bestScore = Infinity;
      for (const item of this.interactables) {
        if (!item.marker.visible) continue;
        let hit = false;
        if (item.sprite && "getBounds" in item.sprite) {
          const b = item.sprite.getBounds();
          if (wx >= b.left - 24 && wx <= b.right + 24 && wy >= b.top - 24 && wy <= b.bottom + 24) {
            hit = true;
          }
        }
        const dMarker = Math.hypot(wx - item.x, wy - item.marker.y);
        if (dMarker <= 54) {
          hit = true;
        }
        const halfW = Math.min(115, Math.max(70, item.radius * 0.75));
        if (Math.abs(wx - item.x) <= halfW && wy >= Math.min(item.markerY - 45, item.y - 340) && wy <= item.y + 30) {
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
    update(_time, deltaMs) {
      const dt = Math.min(0.05, deltaMs / 1e3);
      this.stepAmbient(dt);
      if (this.isInputBlocked()) {
        this.promptContainer.setVisible(false);
        this.reticleContainer.setVisible(false);
        this.panLeftBtn?.classList.add("hidden");
        this.panRightBtn?.classList.add("hidden");
        this.hoveredTarget = null;
        this.setCanvasCursor("default");
        return;
      }
      const isTouch = Boolean(window.matchMedia?.("(pointer: coarse)").matches);
      const vw = this.scale.width;
      const vh = this.scale.height;
      let moveDir = 0;
      if (this.cursors.left.isDown || this.keyA.isDown) moveDir -= 1;
      if (this.cursors.right.isDown || this.keyD.isDown) moveDir += 1;
      if (moveDir !== 0) {
        const stepDx = moveDir * PAN_SPEED * dt;
        this.targetViewX = import_phaser.default.Math.Clamp(this.targetViewX + stepDx, this.minWalkX, this.maxWalkX);
        this.stepTimer += Math.abs(stepDx);
        if (this.stepTimer >= 150) {
          this.stepTimer = 0;
          const outdoor = gameState.location === "street" || gameState.location === "square";
          sound.play(outdoor ? "step_snow" : "step_wood", 0.34, 260);
        }
      } else if (!this.isDragging && !isTouch && this.hasPointerMoved) {
        if (this.pointerScreenY > 92 && this.pointerScreenY < vh - 82 && this.pointerScreenX > 0 && this.pointerScreenX < vw) {
          const edgeW = Math.min(110, vw * 0.085);
          if (this.pointerScreenX < edgeW) {
            const factor = 1 - this.pointerScreenX / edgeW;
            this.targetViewX = import_phaser.default.Math.Clamp(
              this.targetViewX - EDGE_PAN_SPEED * factor * dt,
              this.minWalkX,
              this.maxWalkX
            );
          } else if (this.pointerScreenX > vw - edgeW) {
            const factor = 1 - (vw - this.pointerScreenX) / edgeW;
            this.targetViewX = import_phaser.default.Math.Clamp(
              this.targetViewX + EDGE_PAN_SPEED * factor * dt,
              this.minWalkX,
              this.maxWalkX
            );
          }
        }
      }
      const lerpAlpha = 1 - Math.exp(-10 * dt);
      this.viewX = import_phaser.default.Math.Linear(this.viewX, this.targetViewX, lerpAlpha);
      const cam = this.cameras.main;
      cam.centerOn(this.viewX, WORLD_H / 2);
      gameState.playerX = this.viewX;
      gameState.playerY = this.groundY;
      const canPanLeft = cam.worldView.left > 8;
      const canPanRight = cam.worldView.right < WORLD_W - 8;
      this.panLeftBtn?.classList.toggle("hidden", !canPanLeft);
      this.panRightBtn?.classList.toggle("hidden", !canPanRight);
      if (this.hasPointerMoved && !this.isDragging && !isTouch) {
        const wp = cam.getWorldPoint(this.pointerScreenX, this.pointerScreenY);
        this.hoveredTarget = this.findInteractableAtWorldPoint(wp.x, wp.y);
      } else {
        this.hoveredTarget = null;
      }
      if (this.isDragging) {
        this.setCanvasCursor("grabbing");
      } else if (this.hoveredTarget) {
        this.setCanvasCursor("pointer");
      } else {
        this.setCanvasCursor("default");
      }
      this.updateInteractablePrompt(dt, isTouch);
      if (import_phaser.default.Input.Keyboard.JustDown(this.keyE) || import_phaser.default.Input.Keyboard.JustDown(this.keySpace) || import_phaser.default.Input.Keyboard.JustDown(this.keyEnter)) {
        if (this.activePromptTarget) {
          sound.unlock();
          this.activePromptTarget.onInteract();
        }
      }
    }
    setCanvasCursor(cursor) {
      const canvas = this.game.canvas;
      if (canvas && canvas.style.cursor !== cursor) {
        canvas.style.cursor = cursor;
      }
    }
    simStep(seconds) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) this.stepAmbient(dt);
    }
    stepAmbient(dt) {
      const t = this.time.now * 3e-3;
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
      if (gameState.location === "workshop" && gameState.isPartInstalled("brass_gear")) {
        const speedMult = 1 + gameState.installedParts.length * 0.55;
        if (this.machineGearSprite) this.machineGearSprite.rotation += dt * 1.6 * speedMult;
        if (this.machineGlowSprite) this.machineGlowSprite.setAlpha(0.62 + Math.sin(t * 3.5) * 0.22);
        this.steamTimer += dt;
        if (this.steamTimer >= 0.48) {
          this.steamTimer = 0;
          const puff = this.add.image(1080 + (Math.random() - 0.5) * 80, this.groundY - 375, "snow_dot").setScale(0.8).setAlpha(0.4).setDepth(18);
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
    updateInteractablePrompt(dt, isTouch) {
      let best = this.hoveredTarget;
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
      for (const it of this.interactables) {
        const isFocused = it === best;
        it.marker.setScale(isFocused ? 1.38 : 1);
        it.marker.setFillStyle(isFocused ? 16773299 : 16241270, isFocused ? 1 : 0.88);
      }
      const targetRx = best ? best.x : this.viewX;
      const targetRy = best ? best.marker.y : this.groundY - 220;
      const rLerp = 1 - Math.exp(-16 * dt);
      this.reticleX = import_phaser.default.Math.Linear(this.reticleX, targetRx, rLerp);
      this.reticleY = import_phaser.default.Math.Linear(this.reticleY, targetRy, rLerp);
      this.reticleContainer.setPosition(this.reticleX, this.reticleY);
      this.drawReticleRing(Boolean(best));
      this.reticleRing.rotation += dt * (best ? 0.55 : 0.15);
      this.reticleDot.setVisible(Boolean(best));
      this.reticleContainer.setVisible(!isTouch);
      if (!best) {
        this.promptContainer.setVisible(false);
        return;
      }
      const prefix = isTouch ? "Tap: " : this.hoveredTarget === best ? "Click / [E] " : "[E] ";
      this.promptText.setText(`${prefix}${best.label}`);
      const padX = 16;
      const padY = 9;
      const bw = this.promptText.width + padX * 2;
      const bh = this.promptText.height + padY * 2;
      this.promptBg.clear();
      this.promptBg.fillStyle(2298891, 0.92);
      this.promptBg.lineStyle(2.5, 14459975, 1);
      this.promptBg.fillRoundedRect(-bw / 2, -bh / 2, bw, bh, 10);
      this.promptBg.strokeRoundedRect(-bw / 2, -bh / 2, bw, bh, 10);
      const px = import_phaser.default.Math.Clamp(best.x, bw / 2 + 24, WORLD_W - bw / 2 - 24);
      this.promptContainer.setPosition(px, Math.max(120, best.markerY - 46));
      this.promptContainer.setVisible(true);
    }
    // ==================== CHAPTER 1 STORY ====================
    inspectStudyWindow() {
      const pName = gameState.customization.name;
      gameState.openDialogue({
        speaker: pName,
        role: "December 2026",
        textHtml: gameState.stage === "ch5_returned_2026" ? "Snow falls peacefully over 2026. Every word from 1843 London\u2014and every friend I met along the way\u2014feels closer than ever." : "Soft December snow drifts past the windowpane. Yesterday in 7th-grade English, we finished reading Charles Dickens's <em>A Christmas Carol</em>\u2014written all the way back in 1843!",
        choices: [{ label: "Keep looking around", onSelect: () => gameState.closeDialogue() }]
      });
    }
    inspectStudyShelves() {
      gameState.openDialogue({
        speaker: gameState.customization.name,
        role: "Home Library",
        textHtml: "Rows of modern novels, history books, and notebooks line the shelves. Wait\u2014what is that warm golden glow coming from the desk on the right?",
        choices: [{ label: "Look over at the desk", onSelect: () => gameState.closeDialogue() }]
      });
    }
    interactAntiqueBook() {
      sound.play("book_chime", 0.7);
      if (gameState.stage === "ch5_returned_2026") {
        gameState.openDialogue({
          speaker: "Antique 1843 Edition",
          role: "A Christmas Carol \u2014 Quiet at Last",
          portraitUrl: "assets/sprites/prop_antique_book.png",
          textHtml: "The crimson leather copy of <em>A Christmas Carol</em> rests quietly under your desk lamp. Though language shifts across centuries, kindness, curiosity, and understanding still connect people across generations.",
          choices: [
            {
              label: "View My 2026 Completion Certificate",
              onSelect: () => {
                gameState.closeDialogue();
                this.hud.openCompleteModal();
              }
            },
            {
              label: "Revisit 1843 London Street to Explore",
              onSelect: () => {
                gameState.closeDialogue();
                this.hud.triggerPortalFlash(() => gameState.setLocation("street", 685));
              }
            },
            { label: "Close", onSelect: () => gameState.closeDialogue() }
          ]
        });
        return;
      }
      gameState.openDialogue({
        speaker: "Antique 1843 Edition",
        role: "A Christmas Carol",
        portraitUrl: "assets/sprites/prop_antique_book.png",
        textHtml: "Resting under the desk lamp is a crimson leather copy of <em>A Christmas Carol</em> stamped <strong>1843</strong>. Inlaid in the center of the cover is a tiny brass clockwork gear\u2014pulsing with warm golden light!",
        clue: "The tiny brass teeth are slowly turning on their own, humming like a pocket watch.",
        choices: [
          {
            label: "Touch the glowing brass clockwork emblem",
            onSelect: () => {
              gameState.closeDialogue();
              this.hud.triggerPortalFlash(() => {
                gameState.setStage("street_arrive");
                gameState.setLocation("street", 360);
                gameState.showToast("December 1843 \u2014 You have arrived on a snowy London street!");
              });
            }
          },
          { label: "Step back for a moment", onSelect: () => gameState.closeDialogue() }
        ]
      });
    }
    talkToBarnaby() {
      if (gameState.stage === "street_arrive") {
        this.barnabyPrayTellStep();
      } else {
        gameState.openDialogue({
          speaker: "Mr. Barnaby",
          role: "London Resident (1843)",
          portraitUrl: "assets/sprites/npc_resident.png",
          textHtml: `"Good to see you again, ${gameState.customization.name}! Along this lane you'll find <strong>Mr. Osei's Tailor Shop</strong> to the left, <strong>Mr. Aldridge's Clockmaker Workshop</strong> under the clocks, <strong>Mrs. Whitaker's General Store</strong> to the right, and <strong>Covent Market Square</strong> past the far eastern corner!"`,
          choices: [{ label: "Thank you, Mr. Barnaby!", onSelect: () => gameState.closeDialogue() }]
        });
      }
    }
    barnabyPrayTellStep(retryHint) {
      const choices = shuffleChoices([
        {
          label: `"Please tell me? Oh\u2014I'm lost! I think I traveled here from 2026!"`,
          onSelect: () => {
            gameState.unlockPhrase("pray_tell");
            this.barnabyHumbugStep();
          }
        },
        {
          label: '"Wait\u2014are you asking me to kneel and say a prayer in the snow?"',
          onSelect: () => {
            this.barnabyPrayTellStep(
              `Mr. Barnaby chuckles warmly: "Ha! No church bell needed! When Londoners say 'Pray tell,' we aren't asking for a prayer\u2014we're politely asking 'please tell me!' Try answering my question!"`
            );
          }
        },
        {
          label: `"Hey, don't tell me to leave\u2014I just got here!"`,
          onSelect: () => {
            this.barnabyPrayTellStep(
              `Mr. Barnaby shakes his head kindly: "Goodness, I'm not chasing you off! Look at how I tipped my hat\u2014'Pray tell' is a polite way of asking someone to explain!"`
            );
          }
        }
      ]);
      gameState.openDialogue({
        speaker: "Mr. Barnaby",
        role: "London Resident (1843)",
        portraitUrl: "assets/sprites/npc_resident.png",
        textHtml: retryHint || '"Good day to you, young traveller! <span class="vocab-highlight">Pray tell</span>, why do you wear such unusual modern clothes\u2014and look so utterly bewildered in the snow?"',
        clue: 'He tips his top hat politely and follows "Pray tell" with a curious question asking you to explain.',
        choices
      });
    }
    barnabyHumbugStep(retryHint) {
      const choices = shuffleChoices([
        {
          label: `"It's not nonsense or a trick, I promise! My book brought me here."`,
          onSelect: () => {
            gameState.unlockPhrase("humbug");
            gameState.setStage("street_talked_resident");
            gameState.openDialogue({
              speaker: "Mr. Barnaby",
              role: "London Resident (1843)",
              portraitUrl: "assets/sprites/npc_resident.png",
              textHtml: `"Well bless my top hat, ${gameState.customization.name}\u2014you truly aren't spinning a yarn! Step inside <strong>Mr. Aldridge's Clockmaker Workshop</strong> right behind you under the hanging clocks. He's been tinkering with a peculiar brass machine!"`,
              choices: [{ label: "I'll head into the Clockmaker's Workshop!", onSelect: () => gameState.closeDialogue() }]
            });
          }
        },
        {
          label: '"A humbug? Is that some kind of noisy winter beetle?"',
          onSelect: () => {
            this.barnabyHumbugStep(
              `Mr. Barnaby laughs heartily: "Not a beetle! Think of old Ebenezer Scrooge\u2014when someone cries 'Humbug!' about a street-trickster's story, they mean it's nonsense or a trick!"`
            );
          }
        },
        {
          label: '"Thank you for calling my story a wonderful gift!"',
          onSelect: () => {
            this.barnabyHumbugStep(
              `Mr. Barnaby raises an eyebrow: "Notice my skeptical frown! 'Humbug' isn't praise at all; it means foolishness or a clever trick. Tell me straight if your 2026 tale is real!"`
            );
          }
        }
      ]);
      gameState.openDialogue({
        speaker: "Mr. Barnaby",
        role: "London Resident (1843)",
        portraitUrl: "assets/sprites/npc_resident.png",
        textHtml: retryHint || `"From the year 2026?! Come now\u2014you haven't been coached by some <span class="vocab-highlight">humbug</span> street-trickster to pull my leg, have you?"`,
        clue: 'He frowns skeptically and pairs "humbug" with "street-trickster"\u2014the same word Scrooge uses in A Christmas Carol.',
        choices
      });
    }
    talkToClockmaker() {
      const st = gameState.stage;
      if (st === "street_arrive" || st === "street_talked_resident") {
        this.clockmakerNotionStep();
        return;
      }
      if (["has_brass_gear", "ch2_has_screws", "ch3_has_crank", "ch4_has_regulator", "ch5_final_calibration"].includes(st)) {
        const mode = gameState.inferRepairMode();
        const prompts = {
          has_brass_gear: '"Aha! You retrieved the <strong>Primary Brass Gear</strong>! Step up to the Time Machine to fit it onto the center shaft!"',
          ch2_has_screws: `"Splendid work bringing Toby's <strong>Set of Brass Screws</strong>! Open the housing and tighten all 4 screws by hand!"`,
          ch3_has_crank: '"A genuine <strong>Brass Crank Handle</strong> from Mr. Osei! Fit it onto the spindle and turn the gears yourself!"',
          ch4_has_regulator: `"Dr. Mensah's <strong>Power Regulator</strong>! Seat it in the bay and carefully balance the energy dial!"`,
          ch5_final_calibration: `"Every major component is installed, ${gameState.customization.name}! Open the Time Machine for our <strong>Final Calibration</strong> and open the portal home to 2026!"`
        };
        gameState.openDialogue({
          speaker: "Mr. Aldridge",
          role: "Eccentric Clockmaker",
          portraitUrl: "assets/sprites/npc_clockmaker.png",
          textHtml: prompts[st],
          choices: [
            {
              label: "Open the Time Machine Repair Panel",
              onSelect: () => {
                gameState.closeDialogue();
                gameState.openRepairPanel(mode);
              }
            },
            { label: "Just a moment", onSelect: () => gameState.closeDialogue() }
          ]
        });
        return;
      }
      const chapterHints = {
        1: '"Mrs. Whitaker at the <strong>Victorian General Store</strong> down the street still has our Primary Brass Gear. Lend her a hand!"',
        2: '"That Primary Gear is humming nicely! Next we need a <strong>Set of Brass Screws</strong>\u2014go speak with <strong>Toby the newspaper boy</strong> out on London Street!"',
        3: `"Those Brass Screws locked the housing tight! Next we need a <strong>Brass Crank Handle</strong>\u2014visit <strong>Mr. Samuel Osei's Tailor Shop</strong> on the left side of London Street!"`,
        4: '"What a magnificent crank! Only one piece left: the <strong>Power Regulator</strong>. Walk past the far right of London Street to <strong>Covent Market Square</strong> and speak with the residents there!"',
        5: '"The Chronometer is ready to shine! Safe travels across time, my friend!"'
      };
      gameState.openDialogue({
        speaker: "Mr. Aldridge",
        role: "Eccentric Clockmaker",
        portraitUrl: "assets/sprites/npc_clockmaker.png",
        textHtml: chapterHints[gameState.getChapterNumber()],
        choices: [{ label: "I'm on it, Mr. Aldridge!", onSelect: () => gameState.closeDialogue() }]
      });
    }
    clockmakerNotionStep(retryHint) {
      const choices = shuffleChoices([
        {
          label: '"So you have no idea how it happened\u2014can we fix the machine to send me home?"',
          onSelect: () => {
            gameState.unlockPhrase("faintest_notion");
            gameState.setStage("workshop_met_clockmaker");
            gameState.openDialogue({
              speaker: "Mr. Aldridge",
              role: "Eccentric Clockmaker",
              portraitUrl: "assets/sprites/npc_clockmaker.png",
              textHtml: '"Precisely! My Chronometer scattered four vital parts across 1843 London: the <strong>Primary Brass Gear</strong>, <strong>Brass Screws</strong>, <strong>Crank Handle</strong>, and <strong>Power Regulator</strong>. First, visit <strong>Mrs. Whitaker at the Victorian General Store</strong> for the Brass Gear!"',
              choices: [{ label: "I'll visit the General Store right away!", onSelect: () => gameState.closeDialogue() }]
            });
          }
        },
        {
          label: '"You mean you have a tiny sewing needle?"',
          onSelect: () => {
            this.clockmakerNotionStep(
              `Mr. Aldridge taps his goggles: "Not sewing notions! Listen to how I'm scratching my head in bewilderment\u2014'I haven't the faintest notion' means I don't have the slightest idea!"`
            );
          }
        },
        {
          label: '"So you know the exact secret formula already?"',
          onSelect: () => {
            this.clockmakerNotionStep(
              `Mr. Aldridge waves his wrench: "Quite the opposite! Notice the word 'haven't'\u2014I haven't even the faintest idea how the book pulled you into 1843!"`
            );
          }
        }
      ]);
      gameState.openDialogue({
        speaker: "Mr. Aldridge",
        role: "Eccentric Clockmaker",
        portraitUrl: "assets/sprites/npc_clockmaker.png",
        textHtml: retryHint || `"Bless my escapement! A visitor from 2026? <span class="vocab-highlight">I haven't the faintest notion</span> how my broken Chronometer pulled you through a book, yet here you stand!"`,
        clue: "He scratches his head in puzzlement while admitting he cannot explain how the time-travel occurred.",
        choices
      });
    }
    interactTimeMachine() {
      const st = gameState.stage;
      if (["has_brass_gear", "ch2_has_screws", "ch3_has_crank", "ch4_has_regulator", "ch5_final_calibration"].includes(st)) {
        sound.play("gear_clunk", 0.55);
        gameState.openRepairPanel(gameState.inferRepairMode());
        return;
      }
      sound.play("clock_tick", 0.5);
      const installedCount = Math.min(4, gameState.installedParts.length);
      gameState.openDialogue({
        speaker: "The Brass Chronometer",
        role: `Time Machine (${installedCount}/4 Parts Installed)`,
        portraitUrl: "assets/sprites/prop_time_machine.png",
        textHtml: installedCount === 0 ? "An intricate brass-and-mahogany contraption with copper pipes and ivory gauges. Its central hexagonal drive shaft is empty\u2014speak with Mr. Aldridge to begin finding the missing parts!" : `So far you have installed <strong>${installedCount} of 4</strong> major components. Check your Current Objective in the top-left to gather the next component from 1843 London!`,
        choices: [{ label: "Step back", onSelect: () => gameState.closeDialogue() }]
      });
    }
    // ---- Chapter 1 General Store ----
    talkToShopkeeper() {
      if (["study_inspect", "street_arrive", "street_talked_resident"].includes(gameState.stage)) {
        gameState.openDialogue({
          speaker: "Mrs. Whitaker",
          role: "General Store Shopkeeper",
          portraitUrl: "assets/sprites/npc_shopkeeper.png",
          textHtml: `"Welcome in from the snow! If you're looking for Mr. Aldridge's brass gear, speak with the clockmaker next door first so you know what he needs!"`,
          choices: [{ label: "I'll check with Mr. Aldridge first", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      if (gameState.stage === "workshop_met_clockmaker") {
        gameState.setStage("store_task_1");
        gameState.openDialogue({
          speaker: "Mrs. Whitaker",
          role: "General Store Shopkeeper",
          portraitUrl: "assets/sprites/npc_shopkeeper.png",
          textHtml: `"Ah, Mr. Aldridge sent you for his shiny brass gear! Help me pack three winter orders and it's yours. First, fetch the <strong>parcel beside the <span class="vocab-highlight">hearth</span></strong>\u2014careful not to grab the heavy coal bucket next to it!"`,
          clue: "Look on the left side of the store where the warm fireplace embers glow.",
          choices: [{ label: "I'll look for the parcel by the hearth!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      const carriedStoreItems = ["parcel", "scuttle", "ledger", "candlestick"].filter(
        (id) => gameState.hasItem(id)
      );
      if (gameState.stage === "store_task_1") {
        if (gameState.hasItem("parcel")) {
          gameState.removeItem("parcel");
          gameState.unlockPhrase("hearth");
          gameState.setStage("store_task_2");
          gameState.openDialogue({
            speaker: "Mrs. Whitaker",
            role: "General Store Shopkeeper",
            portraitUrl: "assets/sprites/npc_shopkeeper.png",
            textHtml: '"Splendid! You found the parcel beside the warm brick <strong>hearth</strong>! Second favor: please bring me the account book from my <span class="vocab-highlight">counting-house</span> desk, where I tally shillings and pence."',
            clue: "Look on the right side of the shop for the slant-top writing desk where accounts are tallied.",
            choices: [{ label: "I'll fetch the counting-house ledger!", onSelect: () => gameState.closeDialogue() }]
          });
          return;
        }
        if (carriedStoreItems.length > 0) {
          const wrongId = carriedStoreItems[0];
          gameState.removeItem(wrongId);
          gameState.openDialogue({
            speaker: "Mrs. Whitaker",
            role: "General Store Shopkeeper",
            portraitUrl: "assets/sprites/npc_shopkeeper.png",
            textHtml: `"That's the ${ITEMS[wrongId].name}, dear, not the parcel! Look on the left beside the glowing brick fireplace\u2014that warm fireside area is called the <strong>hearth</strong>."`,
            choices: [{ label: "Got it, I'll look beside the hearth!", onSelect: () => gameState.closeDialogue() }]
          });
          return;
        }
        gameState.openDialogue({
          speaker: "Mrs. Whitaker",
          role: "General Store Shopkeeper",
          portraitUrl: "assets/sprites/npc_shopkeeper.png",
          textHtml: '"Remember: fetch the <strong>parcel beside the <span class="vocab-highlight">hearth</span></strong> over on the left where the fire crackles!"',
          choices: [{ label: "I'll go grab it!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      if (gameState.stage === "store_task_2") {
        if (gameState.hasItem("ledger")) {
          gameState.removeItem("ledger");
          gameState.unlockPhrase("counting_house");
          gameState.setStage("store_task_3");
          gameState.openDialogue({
            speaker: "Mrs. Whitaker",
            role: "General Store Shopkeeper",
            portraitUrl: "assets/sprites/npc_shopkeeper.png",
            textHtml: '"Thank you kindly! One last errand: a family down the lane is <span class="vocab-highlight">destitute</span> this freezing winter, left with neither fuel nor light. Bring me something from my counter that will give them warm light tonight."',
            clue: 'Think about what someone with "neither fuel nor light" needs most to brighten a dark room.',
            choices: [{ label: "I'll find something to give them light!", onSelect: () => gameState.closeDialogue() }]
          });
          return;
        }
        if (carriedStoreItems.length > 0) {
          const wrongId = carriedStoreItems[0];
          gameState.removeItem(wrongId);
          gameState.openDialogue({
            speaker: "Mrs. Whitaker",
            role: "General Store Shopkeeper",
            portraitUrl: "assets/sprites/npc_shopkeeper.png",
            textHtml: `"That's the ${ITEMS[wrongId].name}! I need the thick leather account book from my wooden writing desk on the right\u2014my <strong>counting-house</strong> corner."`,
            choices: [{ label: "I'll check the wooden writing desk!", onSelect: () => gameState.closeDialogue() }]
          });
          return;
        }
        gameState.openDialogue({
          speaker: "Mrs. Whitaker",
          role: "General Store Shopkeeper",
          portraitUrl: "assets/sprites/npc_shopkeeper.png",
          textHtml: '"Look on the slant-top wooden writing desk on the right\u2014my <span class="vocab-highlight">counting-house</span> corner\u2014and bring me the ledger!"',
          choices: [{ label: "I'll fetch it now!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      if (gameState.stage === "store_task_3") {
        if (gameState.hasItem("candlestick")) {
          gameState.removeItem("candlestick");
          gameState.unlockPhrase("destitute");
          gameState.addItem("brass_gear");
          gameState.setStage("has_brass_gear");
          sound.play("discover", 0.85);
          gameState.openDialogue({
            speaker: "Mrs. Whitaker",
            role: "General Store Shopkeeper",
            portraitUrl: "assets/sprites/npc_shopkeeper.png",
            textHtml: `"Bless your thoughtful heart! This fresh tallow candlestick will keep a <strong>destitute</strong> family's room bright tonight. Here is Mr. Aldridge's <strong>Primary Brass Gear</strong>\u2014safely in your satchel!"`,
            choices: [{ label: "Thank you! Back to the Clockmaker's Workshop!", onSelect: () => gameState.closeDialogue() }]
          });
          return;
        }
        if (carriedStoreItems.length > 0) {
          const wrongId = carriedStoreItems[0];
          gameState.removeItem(wrongId);
          gameState.openDialogue({
            speaker: "Mrs. Whitaker",
            role: "General Store Shopkeeper",
            portraitUrl: "assets/sprites/npc_shopkeeper.png",
            textHtml: `"The ${ITEMS[wrongId].name} won't light a dark room! Look on the center wooden counter for a fresh candle!"`,
            choices: [{ label: "I'll check the counter!", onSelect: () => gameState.closeDialogue() }]
          });
          return;
        }
        gameState.openDialogue({
          speaker: "Mrs. Whitaker",
          role: "General Store Shopkeeper",
          portraitUrl: "assets/sprites/npc_shopkeeper.png",
          textHtml: '"Find something on the center counter that will give warm light to a <span class="vocab-highlight">destitute</span> family left with neither fuel nor light."',
          choices: [{ label: "I'll look on the counter!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      gameState.openDialogue({
        speaker: "Mrs. Whitaker",
        role: "General Store Shopkeeper",
        portraitUrl: "assets/sprites/npc_shopkeeper.png",
        textHtml: '"Always a pleasure to see you, young traveller! Keep warm out in the snow!"',
        choices: [{ label: "Thank you, Mrs. Whitaker!", onSelect: () => gameState.closeDialogue() }]
      });
    }
    inspectStoreItem(itemId) {
      const item = ITEMS[itemId];
      const inStoreQuest = ["store_task_1", "store_task_2", "store_task_3"].includes(gameState.stage);
      const clues = {
        parcel: "A brown paper parcel tied neatly with twine and sealed with red wax, resting right beside the glowing brick fireplace hearth.",
        scuttle: "A heavy hammered-iron bucket brimming with dark lumps of coal, sitting on the left side of the fireplace.",
        ledger: "A thick leather-bound account book with a feather quill resting on the slant-top counting-house desk, full of shillings and pence.",
        candlestick: "A polished brass saucer candlestick holding a fresh tallow candle\u2014just the thing to brighten a cold, dark room."
      };
      const choices = [];
      if (inStoreQuest) {
        choices.push({
          label: `Pick up ${item.name} and bring to Mrs. Whitaker`,
          onSelect: () => {
            for (const k of ["parcel", "scuttle", "ledger", "candlestick"]) gameState.removeItem(k);
            gameState.addItem(itemId);
            sound.play("ui_click", 0.7);
            gameState.closeDialogue();
            gameState.showToast(`Picked up ${item.name} \u2014 bring it to Mrs. Whitaker!`);
          }
        });
      }
      choices.push({ label: "Leave it here", onSelect: () => gameState.closeDialogue() });
      gameState.openDialogue({
        speaker: item.name,
        role: "General Store Inspection",
        portraitUrl: item.iconPath,
        textHtml: clues[itemId],
        choices
      });
    }
    // ==================== CHAPTER 2: THE NEWSPAPER BOY'S SECRET ====================
    talkToNewsboy() {
      const st = gameState.stage;
      if (gameState.getChapterNumber() < 2) {
        gameState.openDialogue({
          speaker: "Toby",
          role: "London Newspaper Boy (1843)",
          portraitUrl: "assets/sprites/npc_newsboy.png",
          textHtml: `"Extra! Extra! Snowstorms across Westminster! Help Mr. Aldridge with his first brass gear first\u2014then come back, 'cause I've got a real mystery message for you!"`,
          choices: [{ label: "I'll be right back after Chapter 1, Toby!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      if (st === "ch2_meet_newsboy") {
        gameState.setStage("ch2_find_scraps");
        gameState.openDialogue({
          speaker: "Toby",
          role: "London Newspaper Boy (1843)",
          portraitUrl: "assets/sprites/npc_newsboy.png",
          textHtml: `"Oi, ${gameState.customization.name}! A gust of winter wind ripped a secret brass-stamped note right out of my hand! It mentions a hidden package AND I've got a <strong>Set of Brass Screws</strong> for Mr. Aldridge if you help me! Find the <strong>3 torn scraps</strong> blown along London Street and bring 'em back here!"`,
          clue: "Look along the snowy cobblestones near the gaslamp, the clockmaker's window, and the general store window.",
          choices: [{ label: "I'll find all 3 torn scraps!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      if (st === "ch2_find_scraps") {
        gameState.openDialogue({
          speaker: "Toby",
          role: "London Newspaper Boy (1843)",
          portraitUrl: "assets/sprites/npc_newsboy.png",
          textHtml: `"You've found <strong>${gameState.collectedScraps.length} of 3</strong> torn message scraps so far! Check near the gaslamp, the clockmaker's window, and down by the general store!"`,
          choices: [{ label: "I'll keep searching!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      if (st === "ch2_decode_message") {
        gameState.openDialogue({
          speaker: "Toby",
          role: "London Newspaper Boy (1843)",
          portraitUrl: "assets/sprites/npc_newsboy.png",
          textHtml: `"Brilliant\u2014you caught all 3 torn scraps! Trouble is, they're packed with tricky words like <em>post-haste</em>, <em>fortnight</em>, and <em>farthing</em>. Let's lay them out and piece the meaning together!"`,
          choices: [
            {
              label: "Reconstruct the Secret Message",
              onSelect: () => {
                gameState.closeDialogue();
                gameState.openLanguagePuzzle("ch2_message");
              }
            },
            { label: "Give me a second", onSelect: () => gameState.closeDialogue() }
          ]
        });
        return;
      }
      if (st === "ch2_find_package") {
        if (gameState.hasItem("hidden_package")) {
          gameState.removeItem("hidden_package");
          gameState.addItem("brass_screws");
          gameState.setStage("ch2_has_screws");
          sound.play("discover", 0.85);
          gameState.openDialogue({
            speaker: "Toby",
            role: "London Newspaper Boy (1843)",
            portraitUrl: "assets/sprites/npc_newsboy.png",
            textHtml: '"Blimey\u2014you found the brass-bound package right beneath the bakery awning! And look what was tucked inside for Mr. Aldridge: a complete <strong>Set of Brass Screws</strong>! Hurry back to his workshop to fasten them in!"',
            choices: [{ label: "Thanks, Toby! Back to Mr. Aldridge's Workshop!", onSelect: () => gameState.closeDialogue() }]
          });
          return;
        }
        gameState.openDialogue({
          speaker: "Toby",
          role: "London Newspaper Boy (1843)",
          portraitUrl: "assets/sprites/npc_newsboy.png",
          textHtml: '"Remember what we decoded! Walk right to the <strong>Bakery Awning</strong> on the far right side of the street to grab the hidden package!"',
          choices: [{ label: "I'll check beneath the Bakery Awning!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      gameState.openDialogue({
        speaker: "Toby",
        role: "London Newspaper Boy (1843)",
        portraitUrl: "assets/sprites/npc_newsboy.png",
        textHtml: `"Extra! Extra! ${gameState.customization.name} cracks the London code! Good luck fixing the rest of that Time Machine!"`,
        choices: [{ label: "See you around, Toby!", onSelect: () => gameState.closeDialogue() }]
      });
    }
    collectStreetScrap(scrapId) {
      sound.play("paper_rustle", 0.78);
      gameState.collectScrap(scrapId);
      const n = gameState.collectedScraps.length;
      if (n >= 3) {
        sound.play("discover", 0.75);
        gameState.showToast("All 3 torn scraps collected! Return to Toby to decode the message!");
      } else {
        gameState.showToast(`Collected torn message scrap (${n}/3)!`);
      }
    }
    collectHiddenPackage() {
      sound.play("discover", 0.8);
      gameState.addItem("hidden_package");
      gameState.showToast("Found the Hidden Brass-Bound Package! Bring it back to Toby!");
    }
    // ==================== CHAPTER 3: THE TAILOR'S TROUBLE ====================
    talkToTailor() {
      const st = gameState.stage;
      if (gameState.getChapterNumber() < 3) {
        gameState.openDialogue({
          speaker: "Mr. Samuel Osei",
          role: "Master Tailor (1843)",
          portraitUrl: "assets/sprites/npc_tailor.png",
          textHtml: `"Good evening, young friend! Welcome to Osei Bespoke Tailoring. Finish installing your Brass Screws at Mr. Aldridge's workshop first, then stop back\u2014I have an antique brass crank handle you may need!"`,
          choices: [{ label: "I'll return once the screws are installed!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      if (st === "ch3_visit_tailor") {
        gameState.setStage("ch3_investigate_shop");
        gameState.openDialogue({
          speaker: "Mr. Samuel Osei",
          role: "Master Tailor (1843)",
          portraitUrl: "assets/sprites/npc_tailor.png",
          textHtml: `"Ah, ${gameState.customization.name}! I do have Mr. Aldridge's <strong>Brass Crank Handle</strong>, but I'm caught in a dreadful misunderstanding with Lady Clara Pemberton. She grew quite <span class="vocab-highlight">indignant</span> thinking I forgot her winter coat, and worried I'd sound <span class="vocab-highlight">impertinent</span> if I argued back! Please inspect the <strong>Order Slip</strong> on my cutting table and the <strong>Fabric Ledger</strong> on the right counter!"`,
          clue: "Inspect both written clues in the shop and speak with Lady Pemberton to see both sides.",
          choices: [{ label: "I'll inspect the Order Slip and Fabric Ledger!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      if (st === "ch3_investigate_shop") {
        gameState.openDialogue({
          speaker: "Mr. Samuel Osei",
          role: "Master Tailor (1843)",
          portraitUrl: "assets/sprites/npc_tailor.png",
          textHtml: `"You've checked <strong>${gameState.tailorCluesFound.length} of 2</strong> written clues. Be sure to inspect both the <strong>Smudged Order Slip</strong> on the center table and the <strong>Fabric Swatch Ledger</strong> on the right counter!"`,
          choices: [{ label: "I'll check both clues!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      if (st === "ch3_resolve_dispute") {
        gameState.openDialogue({
          speaker: "Mr. Samuel Osei",
          role: "Master Tailor (1843)",
          portraitUrl: "assets/sprites/npc_tailor.png",
          textHtml: '"You spotted the ink smudge! Help me phrase a respectful, clear explanation so Lady Pemberton feels heard and we can turn this tension back into warm <span class="vocab-highlight">mirth</span>!"',
          choices: [
            {
              label: "Arrange a Respectful Response",
              onSelect: () => {
                gameState.closeDialogue();
                gameState.openLanguagePuzzle("ch3_tailor");
              }
            },
            { label: "Let me think a moment", onSelect: () => gameState.closeDialogue() }
          ]
        });
        return;
      }
      gameState.openDialogue({
        speaker: "Mr. Samuel Osei",
        role: "Master Tailor (1843)",
        portraitUrl: "assets/sprites/npc_tailor.png",
        textHtml: '"With patience and careful word choice, even a frosty misunderstanding melts into laughter! Best of luck with that Brass Crank Handle!"',
        choices: [{ label: "Thank you, Mr. Osei!", onSelect: () => gameState.closeDialogue() }]
      });
    }
    talkToCustomer() {
      const resolved = gameState.getChapterNumber() > 3 || gameState.stage === "ch3_has_crank";
      gameState.openDialogue({
        speaker: "Lady Clara Pemberton",
        role: "Tailor Shop Customer",
        portraitUrl: "assets/sprites/npc_customer.png",
        textHtml: resolved ? '"What a relief\u2014and what exquisite stitching on my emerald wool cloak! Thank you for listening carefully instead of jumping to harsh words. Truly a moment of holiday mirth!"' : '"Hmph! I am rather <span class="vocab-highlight">indignant</span>\u2014my receipt says the 12th, yet it seems nobody checked! Mind you, I appreciate polite manners; I simply want to know what happened to my emerald winter coat!"',
        clue: "She is upset because she feels unheard\u2014check the cutting table Order Slip and right-counter Fabric Ledger!",
        choices: [{ label: "We'll sort this out politely, Lady Pemberton!", onSelect: () => gameState.closeDialogue() }]
      });
    }
    inspectTailorClue(clueId) {
      sound.play("paper_rustle", 0.72);
      if (gameState.stage === "ch3_visit_tailor") gameState.setStage("ch3_investigate_shop");
      gameState.markTailorClue(clueId);
      const text = clueId === "order_slip" ? 'A paper order slip on the cutting table. A stray drop of wet ink smudged the numeral <strong>"12th"</strong> so it looked like <strong>"17th"</strong>!' : `Mr. Osei's neat fabric swatch ledger shows: <em>"Lady Clara Pemberton \u2014 Emerald Wool Winter Coat \u2014 FINISHED &amp; pressed on Dec. 11th, awaiting collection!"</em>`;
      gameState.openDialogue({
        speaker: clueId === "order_slip" ? "Smudged Order Slip" : "Fabric Swatch Ledger",
        role: `Tailor Shop Clue (${gameState.tailorCluesFound.length}/2)`,
        portraitUrl: clueId === "order_slip" ? "assets/sprites/icon_parcel.png" : "assets/sprites/icon_ledger.png",
        textHtml: text,
        choices: [
          {
            label: gameState.tailorCluesFound.length >= 2 ? "Speak with Mr. Osei to resolve the dispute!" : "Look for the other clue",
            onSelect: () => gameState.closeDialogue()
          }
        ]
      });
    }
    // ==================== CHAPTER 4: THE VOICES OF LONDON ====================
    talkToMaeve() {
      if (gameState.stage === "ch4_visit_square") gameState.setStage("ch4_interview_locals");
      gameState.markInterviewed("maeve");
      gameState.openDialogue({
        speaker: "Maeve O'Connor",
        role: "Bookstall Keeper (Irish-British Dialect)",
        portraitUrl: "assets/sprites/npc_bookstall.png",
        voiceUrl: "assets/audio/vo_maeve.mp3",
        textHtml: `"Bitterly cold out tonight, isn't it? Pull on a thick woollen <span class="vocab-highlight">jumper</span> and come warm yourself with a <span class="vocab-highlight">biscuit</span> by the stall!"<br/><br/><em>She smiles: "In 2026 America you might say 'sweater' and 'cookie,' while across Britain and Ireland people still say 'jumper' and 'biscuit'\u2014and every region has its own lilting voice!"</em>`,
        clue: "Notice how everyday vocabulary differs between British and American English\u2014and how regional accents vary across Britain.",
        choices: [{ label: "Thank you, Maeve!", onSelect: () => gameState.closeDialogue() }]
      });
    }
    talkToArtie() {
      if (gameState.stage === "ch4_visit_square") gameState.setStage("ch4_interview_locals");
      gameState.markInterviewed("artie");
      gameState.openDialogue({
        speaker: 'Arthur "Artie" Finch',
        role: "East London Porter (1843 Cockney Dialect)",
        portraitUrl: "assets/sprites/npc_porter.png",
        voiceUrl: "assets/audio/vo_artie.mp3",
        textHtml: `"Right you are, young friend! A <span class="vocab-highlight">queer</span> sight it is seeing snow this thick for just tuppence a loaf, eh?"<br/><br/><em>Artie chuckles: "Back here in 1843\u2014just like in Dickens's books\u2014folks say 'queer' to mean strange or unusual! Even inside London alone, East End porters and Westminster scholars don't talk the same!"</em>`,
        clue: 'In 1843 English, "queer" meant "strange or unusual"\u2014showing how word meanings evolve over time.',
        choices: [{ label: "Fascinating\u2014thanks, Artie!", onSelect: () => gameState.closeDialogue() }]
      });
    }
    talkToEvelyn() {
      const st = gameState.stage;
      if (gameState.getChapterNumber() < 4) {
        gameState.openDialogue({
          speaker: "Dr. Evelyn Mensah",
          role: "London Scholar & Antiquarian",
          portraitUrl: "assets/sprites/npc_scholar.png",
          textHtml: `"Welcome to Covent Market Square! Finish installing your Brass Crank Handle at Mr. Aldridge's workshop first\u2014then come back to investigate the Voices of London for the Power Regulator!"`,
          choices: [{ label: "I'll be back in Chapter 4, Dr. Mensah!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      if (st === "ch4_visit_square") gameState.setStage("ch4_interview_locals");
      gameState.markInterviewed("evelyn");
      if (gameState.stage === "ch4_voice_challenge") {
        gameState.openDialogue({
          speaker: "Dr. Evelyn Mensah",
          role: "London Scholar & Antiquarian",
          portraitUrl: "assets/sprites/npc_scholar.png",
          voiceUrl: "assets/audio/vo_evelyn.mp3",
          textHtml: `"Language is never frozen in amber. Even across one city, every neighbourhood carries its own music\u2014and true <span class="vocab-highlight">benevolence</span> speaks in every accent."<br/><br/>"You've spoken with all three of us! Ready to complete the <strong>Voices of London Listening Lab</strong> to earn the <strong>Power Regulator</strong>?"`,
          choices: [
            {
              label: "Open the Voices of London Listening Lab",
              onSelect: () => {
                gameState.closeDialogue();
                gameState.openLanguagePuzzle("ch4_voices");
              }
            },
            { label: "Let me replay the conversations first", onSelect: () => gameState.closeDialogue() }
          ]
        });
        return;
      }
      if (gameState.stage === "ch4_interview_locals") {
        gameState.openDialogue({
          speaker: "Dr. Evelyn Mensah",
          role: "London Scholar & Antiquarian",
          portraitUrl: "assets/sprites/npc_scholar.png",
          voiceUrl: "assets/audio/vo_evelyn.mp3",
          textHtml: `"Language is never frozen in amber\u2014and true <span class="vocab-highlight">benevolence</span> speaks in every accent! Before I hand over the <strong>Power Regulator</strong>, speak with Maeve and Artie too so you've heard all 3 voices (${gameState.interviewedLocals.length}/3 interviewed)!"`,
          choices: [{ label: "I'll speak with everyone in the square!", onSelect: () => gameState.closeDialogue() }]
        });
        return;
      }
      gameState.openDialogue({
        speaker: "Dr. Evelyn Mensah",
        role: "London Scholar & Antiquarian",
        portraitUrl: "assets/sprites/npc_scholar.png",
        textHtml: `"Take that Power Regulator safely back to Mr. Aldridge's workshop\u20142026 is waiting for you!"`,
        choices: [{ label: "Thank you, Dr. Mensah!", onSelect: () => gameState.closeDialogue() }]
      });
    }
  };

  // src/ui/repairPanel.ts
  var RepairPanelController = class {
    modalEl;
    canvas;
    ctx;
    titleEl;
    stepPill;
    hintEl;
    gearImg = new Image();
    crankImg = new Image();
    regulatorImg = new Image();
    active = false;
    mode = "gear";
    rafId = 0;
    lastTs = 0;
    width = 900;
    height = 500;
    // Shared pointer / Chromebook click-to-grab state
    pointerX = 0;
    pointerY = 0;
    lastPointerAngle = 0;
    tickAccum = 0;
    feedbackMsg = "";
    feedbackTimer = 0;
    shakeTimer = 0;
    particles = [];
    keysHeld = /* @__PURE__ */ new Set();
    // --- Mode 1 (Gear) + Shared Gear ---
    gearStep = "drag";
    gearX = 110;
    gearY = 260;
    gearAngle = 2.15;
    gearGrabbed = false;
    // works for hold-drag AND trackpad click-to-grab
    gearRotating = false;
    grabStartedAt = 0;
    // --- Mode 2 (Screws) ---
    screws = [];
    activeScrewId = null;
    // dragging or tightening
    screwAction = "none";
    // --- Mode 3 (Crank) ---
    crankStep = "drag";
    crankItemX = 110;
    crankItemY = 260;
    crankGrabbed = false;
    crankAngle = 0;
    crankTotalRad = 0;
    targetCrankRad = Math.PI * 2 * 3;
    lastCrankMilestone = 0;
    crankTurning = false;
    // --- Mode 4 (Regulator) ---
    regStep = "drag";
    regX = 110;
    regY = 260;
    regGrabbed = false;
    dialAngle = -1.6;
    dialTurning = false;
    energyLevel = 0.25;
    // 0..1
    balanceHoldTime = 0;
    driftPhase = 0;
    // --- Mode 5 (Final Calibration) ---
    finalPhase = "gear";
    levers = [];
    activeLeverId = null;
    portalSwitchVal = 0;
    // 0 (top) -> 1 (bottom)
    portalSwitchGrabbed = false;
    onOpenCipher = null;
    constructor() {
      this.modalEl = document.getElementById("repair-modal");
      this.canvas = document.getElementById("repair-canvas");
      this.ctx = this.canvas.getContext("2d");
      this.titleEl = document.getElementById("repair-title");
      this.stepPill = document.getElementById("repair-step-pill");
      this.hintEl = document.getElementById("repair-hint");
      this.gearImg.src = "assets/sprites/item_brass_gear.png";
      this.crankImg.src = "assets/sprites/item_crank_handle.png";
      this.regulatorImg.src = "assets/sprites/item_power_regulator.png";
      this.bindEvents();
    }
    setCipherCallback(cb) {
      this.onOpenCipher = cb;
    }
    bindEvents() {
      document.getElementById("btn-close-repair")?.addEventListener("click", () => {
        sound.play("ui_click");
        gameState.closeRepairPanel();
      });
      document.getElementById("btn-repair-replay-hint")?.addEventListener("click", () => {
        sound.play("ui_click");
        this.showFeedback(this.hintEl.textContent || "Follow the step indicator above!");
      });
      this.canvas.addEventListener("pointerdown", (e) => this.onPointerDown(e));
      window.addEventListener("pointermove", (e) => this.onPointerMove(e));
      window.addEventListener("pointerup", (e) => this.onPointerUp(e));
      window.addEventListener("keydown", (e) => this.onKeyDown(e));
      window.addEventListener("keyup", (e) => this.keysHeld.delete(e.code));
      window.addEventListener("resize", () => {
        if (this.active) this.resize();
      });
    }
    open(mode = "gear") {
      this.mode = mode;
      this.active = true;
      this.modalEl.classList.remove("hidden");
      this.resize();
      this.resetMechanism();
      this.lastTs = performance.now();
      this.loop(this.lastTs);
    }
    close() {
      this.active = false;
      this.modalEl.classList.add("hidden");
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
      this.clearGrabStates();
      this.keysHeld.clear();
    }
    clearGrabStates() {
      this.gearGrabbed = false;
      this.gearRotating = false;
      this.activeScrewId = null;
      this.screwAction = "none";
      this.crankGrabbed = false;
      this.crankTurning = false;
      this.regGrabbed = false;
      this.dialTurning = false;
      this.activeLeverId = null;
      this.portalSwitchGrabbed = false;
    }
    resetMechanism() {
      this.clearGrabStates();
      this.particles = [];
      this.feedbackMsg = "";
      this.feedbackTimer = 0;
      this.shakeTimer = 0;
      const tray = this.getTrayCenter();
      const center = this.getMainShaft();
      this.gearStep = "drag";
      this.gearX = tray.x;
      this.gearY = tray.y;
      this.gearAngle = 2.15;
      this.screws = [
        { id: 0, holeRx: 0.36, holeRy: 0.28, trayIdx: 0, x: 0, y: 0, placed: false, angle: 0, turnsRad: 0, targetRad: Math.PI * 4.5, tightened: false },
        { id: 1, holeRx: 0.72, holeRy: 0.28, trayIdx: 1, x: 0, y: 0, placed: false, angle: 0.5, turnsRad: 0, targetRad: Math.PI * 4.5, tightened: false },
        { id: 2, holeRx: 0.36, holeRy: 0.76, trayIdx: 2, x: 0, y: 0, placed: false, angle: 1, turnsRad: 0, targetRad: Math.PI * 4.5, tightened: false },
        { id: 3, holeRx: 0.72, holeRy: 0.76, trayIdx: 3, x: 0, y: 0, placed: false, angle: 1.5, turnsRad: 0, targetRad: Math.PI * 4.5, tightened: false }
      ];
      this.positionTrayScrews();
      this.crankStep = "drag";
      this.crankItemX = tray.x;
      this.crankItemY = tray.y;
      this.crankAngle = 0;
      this.crankTotalRad = 0;
      this.lastCrankMilestone = 0;
      this.targetCrankRad = this.mode === "crank" ? Math.PI * 2 * 4 : Math.PI * 2 * 2;
      this.regStep = "drag";
      this.regX = tray.x;
      this.regY = tray.y;
      this.dialAngle = -1.6;
      this.energyLevel = 0.25;
      this.balanceHoldTime = 0;
      this.finalPhase = "gear";
      this.portalSwitchVal = 0;
      this.levers = [
        { id: "era", label: "ERA", targetLabel: "2026", rx: 0.31, topRy: 0.28, botRy: 0.72, value: 0.85, targetValue: 0.18, tolerance: 0.11, locked: false },
        { id: "flux", label: "FLUX", targetLabel: "MID", rx: 0.4, topRy: 0.28, botRy: 0.72, value: 0.12, targetValue: 0.5, tolerance: 0.11, locked: false },
        { id: "lock", label: "SEAL", targetLabel: "LOCK", rx: 0.49, topRy: 0.28, botRy: 0.72, value: 0.2, targetValue: 0.82, tolerance: 0.11, locked: false }
      ];
      if (this.mode === "final") {
        this.gearX = center.x;
        this.gearY = center.y;
        this.gearAngle = 1.9;
        this.screws = [
          { id: 0, holeRx: 0.36, holeRy: 0.28, trayIdx: 0, x: this.width * 0.36, y: this.height * 0.28, placed: true, angle: 0.4, turnsRad: 0, targetRad: Math.PI * 3.5, tightened: false },
          { id: 1, holeRx: 0.72, holeRy: 0.76, trayIdx: 1, x: this.width * 0.72, y: this.height * 0.76, placed: true, angle: 1.2, turnsRad: 0, targetRad: Math.PI * 3.5, tightened: false }
        ];
      }
      this.updatePrompts();
    }
    positionTrayScrews() {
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
    resize() {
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
      if (this.mode === "gear") {
        if (this.gearStep === "drag" && !this.gearGrabbed) {
          this.gearX = tray.x;
          this.gearY = tray.y;
        } else if (this.gearStep !== "drag") {
          this.gearX = center.x;
          this.gearY = center.y;
        }
      } else if (this.mode === "screws") {
        this.positionTrayScrews();
      } else if (this.mode === "crank" && this.crankStep === "drag" && !this.crankGrabbed) {
        this.crankItemX = tray.x;
        this.crankItemY = tray.y;
      } else if (this.mode === "regulator" && this.regStep === "drag" && !this.regGrabbed) {
        this.regX = tray.x;
        this.regY = tray.y;
      } else if (this.mode === "final") {
        this.gearX = center.x;
        this.gearY = center.y;
        this.positionTrayScrews();
      }
    }
    getTrayCenter() {
      return { x: Math.max(82, this.width * 0.115), y: this.height * 0.52 };
    }
    getMainShaft() {
      return { x: this.width * 0.54, y: this.height * 0.52 };
    }
    getCrankPivot() {
      return {
        x: this.width * 0.83,
        y: this.height * 0.55,
        armLen: Math.min(78, this.height * 0.165)
      };
    }
    getRegulatorBay() {
      return {
        x: this.width * 0.58,
        y: this.height * 0.54,
        r: Math.min(76, Math.min(this.width, this.height) * 0.16)
      };
    }
    getGearRadius() {
      return Math.min(78, Math.min(this.width, this.height) * 0.155);
    }
    canvasCoords(e) {
      const rect = this.canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    normalizeAngle(a) {
      let r = a % (Math.PI * 2);
      if (r > Math.PI) r -= Math.PI * 2;
      if (r < -Math.PI) r += Math.PI * 2;
      return r;
    }
    isGearAligned() {
      return Math.abs(this.normalizeAngle(this.gearAngle)) < 0.24;
    }
    // ==================== POINTER INPUT (Mouse Drag + Trackpad Click-to-Grab) ====================
    onPointerDown(e) {
      if (!this.active) return;
      sound.unlock();
      const { x, y } = this.canvasCoords(e);
      this.pointerX = x;
      this.pointerY = y;
      const now = performance.now();
      if (this.mode === "gear") {
        this.handleGearPointerDown(x, y, now, e.pointerId);
      } else if (this.mode === "screws") {
        this.handleScrewsPointerDown(x, y, now, e.pointerId);
      } else if (this.mode === "crank") {
        this.handleCrankPointerDown(x, y, now, e.pointerId);
      } else if (this.mode === "regulator") {
        this.handleRegulatorPointerDown(x, y, now, e.pointerId);
      } else if (this.mode === "final") {
        this.handleFinalPointerDown(x, y, now, e.pointerId);
      }
    }
    onPointerMove(e) {
      if (!this.active) return;
      const { x, y } = this.canvasCoords(e);
      this.pointerX = x;
      this.pointerY = y;
      if (this.mode === "gear") {
        if (this.gearStep === "drag" && this.gearGrabbed) {
          this.gearX = Math.max(40, Math.min(this.width - 40, x));
          this.gearY = Math.max(40, Math.min(this.height - 40, y));
        } else if (this.gearStep === "align" && this.gearRotating) {
          const c = this.getMainShaft();
          const ang = Math.atan2(y - c.y, x - c.x);
          const delta = this.normalizeAngle(ang - this.lastPointerAngle);
          this.lastPointerAngle = ang;
          this.rotateGearBy(delta);
        } else if (this.gearStep === "crank" && this.crankTurning) {
          this.turnCrankFromPointer(x, y);
        }
      } else if (this.mode === "screws") {
        if (this.activeScrewId !== null) {
          const sc = this.screws.find((s) => s.id === this.activeScrewId);
          if (!sc) return;
          if (this.screwAction === "drag") {
            sc.x = Math.max(36, Math.min(this.width - 36, x));
            sc.y = Math.max(36, Math.min(this.height - 36, y));
          } else if (this.screwAction === "tighten") {
            const ang = Math.atan2(y - sc.y, x - sc.x);
            const delta = this.normalizeAngle(ang - this.lastPointerAngle);
            this.lastPointerAngle = ang;
            if (Math.abs(delta) > 3e-3 && Math.abs(delta) < 1.2) {
              this.tightenScrew(sc, Math.abs(delta), Math.sign(delta) || 1);
            }
          }
        }
      } else if (this.mode === "crank") {
        if (this.crankStep === "drag" && this.crankGrabbed) {
          this.crankItemX = Math.max(40, Math.min(this.width - 40, x));
          this.crankItemY = Math.max(40, Math.min(this.height - 40, y));
        } else if (this.crankStep === "turn" && this.crankTurning) {
          this.turnCrankFromPointer(x, y);
        }
      } else if (this.mode === "regulator") {
        if (this.regStep === "drag" && this.regGrabbed) {
          this.regX = Math.max(40, Math.min(this.width - 40, x));
          this.regY = Math.max(40, Math.min(this.height - 40, y));
        } else if (this.regStep === "dial" && this.dialTurning) {
          const bay = this.getRegulatorBay();
          const ang = Math.atan2(y - bay.y, x - bay.x);
          const delta = this.normalizeAngle(ang - this.lastPointerAngle);
          this.lastPointerAngle = ang;
          if (Math.abs(delta) < 1.1) {
            this.adjustDial(delta);
          }
        }
      } else if (this.mode === "final") {
        this.handleFinalPointerMove(x, y);
      }
    }
    onPointerUp(e) {
      if (!this.active) return;
      if (this.canvas.hasPointerCapture?.(e.pointerId)) {
        this.canvas.releasePointerCapture(e.pointerId);
      }
      const elapsed = performance.now() - this.grabStartedAt;
      const isQuickClick = elapsed < 230;
      if (this.mode === "gear") {
        if (this.gearStep === "drag" && this.gearGrabbed && !isQuickClick) {
          this.gearGrabbed = false;
          this.evaluateGearDrop();
        } else if (this.gearStep === "align" && this.gearRotating) {
          this.gearRotating = false;
          if (this.isGearAligned()) this.seatAlignedGear();
          else this.showFeedback("Keep turning until the crimson arrow points straight up at the brass notch!");
        } else if (this.gearStep === "crank" && this.crankTurning) {
          this.crankTurning = false;
        }
      } else if (this.mode === "screws") {
        if (this.screwAction === "drag" && !isQuickClick) {
          this.evaluateScrewDrop();
        } else if (this.screwAction === "tighten") {
          this.activeScrewId = null;
          this.screwAction = "none";
        }
      } else if (this.mode === "crank") {
        if (this.crankStep === "drag" && this.crankGrabbed && !isQuickClick) {
          this.crankGrabbed = false;
          this.evaluateCrankDrop();
        } else if (this.crankStep === "turn" && this.crankTurning) {
          this.crankTurning = false;
        }
      } else if (this.mode === "regulator") {
        if (this.regStep === "drag" && this.regGrabbed && !isQuickClick) {
          this.regGrabbed = false;
          this.evaluateRegulatorDrop();
        } else if (this.regStep === "dial" && this.dialTurning) {
          this.dialTurning = false;
        }
      } else if (this.mode === "final") {
        this.handleFinalPointerUp();
      }
    }
    // ---- Mode 1: Gear Handlers ----
    handleGearPointerDown(x, y, now, pointerId) {
      const gearR = this.getGearRadius();
      if (this.gearStep === "drag") {
        if (this.gearGrabbed) {
          this.gearGrabbed = false;
          this.evaluateGearDrop();
          return;
        }
        if (Math.hypot(x - this.gearX, y - this.gearY) <= gearR * 1.2) {
          this.gearGrabbed = true;
          this.grabStartedAt = now;
          this.canvas.setPointerCapture?.(pointerId);
          sound.play("ui_click", 0.5);
        }
      } else if (this.gearStep === "align") {
        const c = this.getMainShaft();
        if (Math.hypot(x - c.x, y - c.y) <= gearR * 1.4) {
          this.gearRotating = true;
          this.lastPointerAngle = Math.atan2(y - c.y, x - c.x);
          this.canvas.setPointerCapture?.(pointerId);
        }
      } else if (this.gearStep === "crank") {
        const p = this.getCrankPivot();
        if (Math.hypot(x - p.x, y - p.y) <= p.armLen + 55) {
          this.crankTurning = true;
          this.lastPointerAngle = Math.atan2(y - p.y, x - p.x);
          this.canvas.setPointerCapture?.(pointerId);
        }
      }
    }
    evaluateGearDrop() {
      const center = this.getMainShaft();
      if (Math.hypot(this.gearX - center.x, this.gearY - center.y) < 88) {
        this.gearX = center.x;
        this.gearY = center.y;
        this.gearStep = "align";
        sound.play("gear_clunk", 0.7);
        this.spawnSparks(center.x, center.y, 10);
        this.showFeedback("Good fit! Now rotate the gear until its crimson arrow aligns with the top brass notch.");
        this.updatePrompts();
        return;
      }
      sound.play("clock_tick", 0.6);
      this.shakeTimer = 0.2;
      this.showFeedback("Drop the Brass Gear directly onto the hexagonal Center Main Drive Shaft!");
      const tray = this.getTrayCenter();
      this.gearX = tray.x;
      this.gearY = tray.y;
    }
    rotateGearBy(delta) {
      this.gearAngle += delta;
      this.tickAccum += Math.abs(delta);
      if (this.tickAccum >= 0.34) {
        this.tickAccum = 0;
        sound.play("clock_tick", 0.45, 55);
      }
    }
    seatAlignedGear() {
      this.gearAngle = 0;
      sound.play("gear_clunk", 0.9);
      const c = this.getMainShaft();
      this.spawnSparks(c.x, c.y, 18);
      if (this.mode === "gear") {
        this.gearStep = "crank";
        this.showFeedback("Locked in! Now turn the brass test crank in circles for 2 full revolutions!");
      } else if (this.mode === "final") {
        this.finalPhase = "screws";
        this.showFeedback("Gear aligned! Now tighten the 2 loose brass screws using circular pointer motions!");
      }
      this.updatePrompts();
    }
    // ---- Mode 2: Screws Handlers ----
    handleScrewsPointerDown(x, y, now, pointerId) {
      if (this.screwAction === "drag" && this.activeScrewId !== null) {
        this.evaluateScrewDrop();
        return;
      }
      for (const sc of this.screws) {
        if (sc.placed && !sc.tightened && Math.hypot(x - sc.x, y - sc.y) <= 44) {
          this.activeScrewId = sc.id;
          this.screwAction = "tighten";
          this.lastPointerAngle = Math.atan2(y - sc.y, x - sc.x);
          this.canvas.setPointerCapture?.(pointerId);
          return;
        }
      }
      for (const sc of this.screws) {
        if (!sc.placed && Math.hypot(x - sc.x, y - sc.y) <= 40) {
          this.activeScrewId = sc.id;
          this.screwAction = "drag";
          this.grabStartedAt = now;
          this.canvas.setPointerCapture?.(pointerId);
          sound.play("ui_click", 0.5);
          return;
        }
      }
    }
    evaluateScrewDrop() {
      const sc = this.screws.find((s) => s.id === this.activeScrewId);
      this.activeScrewId = null;
      this.screwAction = "none";
      if (!sc) return;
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
          sound.play("gear_clunk", 0.65);
          this.spawnSparks(hx, hy, 8);
          this.showFeedback("Screw seated! Now move your pointer in circles around the screw head to tighten it!");
          this.updatePrompts();
          return;
        }
      }
      sound.play("clock_tick", 0.5);
      this.positionTrayScrews();
    }
    tightenScrew(sc, absDelta, dir) {
      if (sc.tightened) return;
      sc.angle += absDelta * dir;
      sc.turnsRad = Math.min(sc.targetRad, sc.turnsRad + absDelta);
      this.tickAccum += absDelta;
      if (this.tickAccum >= 0.42) {
        this.tickAccum = 0;
        sound.play("screw_turn", 0.58, 55);
      }
      if (sc.turnsRad >= sc.targetRad) {
        sc.tightened = true;
        this.activeScrewId = null;
        this.screwAction = "none";
        sound.play("gear_clunk", 0.85);
        this.spawnSparks(sc.x, sc.y, 14);
        this.checkScrewsComplete();
      }
    }
    checkScrewsComplete() {
      const allTight = this.screws.every((s) => s.tightened);
      if (!allTight) {
        this.updatePrompts();
        return;
      }
      if (this.mode === "screws") {
        sound.play("discover", 0.85);
        sound.play("steam_hiss", 0.6);
        this.spawnSteam(this.width * 0.54, this.height * 0.2, 18);
        this.stepPill.textContent = "Bronze Housing Secured!";
        this.showFeedback("All 4 Brass Screws tightened flush! The secondary flywheel is humming!");
        setTimeout(() => {
          if (this.active) gameState.completeRepair("screws");
        }, 1250);
      } else if (this.mode === "final") {
        this.finalPhase = "levers";
        sound.play("discover", 0.65);
        this.showFeedback("Loose screws tightened! Now drag all 3 Mechanical Levers into their golden detents!");
        this.updatePrompts();
      }
    }
    // ---- Mode 3: Crank Handlers ----
    handleCrankPointerDown(x, y, now, pointerId) {
      if (this.crankStep === "drag") {
        if (this.crankGrabbed) {
          this.crankGrabbed = false;
          this.evaluateCrankDrop();
          return;
        }
        if (Math.hypot(x - this.crankItemX, y - this.crankItemY) <= 75) {
          this.crankGrabbed = true;
          this.grabStartedAt = now;
          this.canvas.setPointerCapture?.(pointerId);
          sound.play("ui_click", 0.5);
        }
      } else if (this.crankStep === "turn") {
        const p = this.getCrankPivot();
        if (Math.hypot(x - p.x, y - p.y) <= p.armLen + 60) {
          this.crankTurning = true;
          this.lastPointerAngle = Math.atan2(y - p.y, x - p.x);
          this.canvas.setPointerCapture?.(pointerId);
        }
      }
    }
    evaluateCrankDrop() {
      const p = this.getCrankPivot();
      if (Math.hypot(this.crankItemX - p.x, this.crankItemY - p.y) < 95) {
        this.crankStep = "turn";
        sound.play("gear_clunk", 0.85);
        this.spawnSparks(p.x, p.y, 14);
        this.showFeedback("Crank secured on the drive spindle! Now physically turn it in circles (4 full turns)!");
        this.updatePrompts();
        return;
      }
      const tray = this.getTrayCenter();
      this.crankItemX = tray.x;
      this.crankItemY = tray.y;
      this.showFeedback("Drag the Brass Crank Handle onto the square spindle on the right side!");
    }
    turnCrankFromPointer(x, y) {
      const p = this.getCrankPivot();
      const ang = Math.atan2(y - p.y, x - p.x);
      const delta = this.normalizeAngle(ang - this.lastPointerAngle);
      this.lastPointerAngle = ang;
      if (Math.abs(delta) > 2e-3 && Math.abs(delta) < 1.2) {
        this.advanceCrank(Math.abs(delta), Math.sign(delta) || 1);
      }
    }
    advanceCrank(absDelta, dir) {
      this.crankAngle += absDelta * dir;
      this.crankTotalRad = Math.min(this.targetCrankRad, this.crankTotalRad + absDelta);
      this.gearAngle -= absDelta * dir * 0.85;
      this.tickAccum += absDelta;
      if (this.tickAccum >= 0.38) {
        this.tickAccum = 0;
        sound.play("crank_ratchet", 0.56, 55);
        const center = this.getMainShaft();
        this.spawnSparks(center.x + (Math.random() - 0.5) * 55, center.y + (Math.random() - 0.5) * 55, 2);
      }
      const milestone = Math.floor(this.crankTotalRad / this.targetCrankRad * 3);
      if (milestone > this.lastCrankMilestone) {
        this.lastCrankMilestone = milestone;
        sound.play("steam_hiss", 0.6);
        this.spawnSteam(this.width * 0.54, this.height * 0.18, 12);
      }
      if (this.crankTotalRad >= this.targetCrankRad) {
        this.crankTurning = false;
        sound.play("discover", 0.8);
        if (this.mode === "gear" && this.gearStep === "crank") {
          this.gearStep = "done";
          this.updatePrompts();
          setTimeout(() => {
            if (this.active) gameState.completeRepair("gear");
          }, 1150);
        } else if (this.mode === "crank" && this.crankStep === "turn") {
          this.crankStep = "done";
          this.updatePrompts();
          setTimeout(() => {
            if (this.active) gameState.completeRepair("crank");
          }, 1150);
        } else if (this.mode === "final" && this.finalPhase === "crank") {
          this.finalPhase = "dial";
          this.balanceHoldTime = 0;
          this.showFeedback("Capacitor charged! Now rotate the Power Regulator Dial to stabilize the energy gauge!");
          this.updatePrompts();
        }
      }
    }
    // ---- Mode 4: Power Regulator Handlers ----
    handleRegulatorPointerDown(x, y, now, pointerId) {
      if (this.regStep === "drag") {
        if (this.regGrabbed) {
          this.regGrabbed = false;
          this.evaluateRegulatorDrop();
          return;
        }
        if (Math.hypot(x - this.regX, y - this.regY) <= 72) {
          this.regGrabbed = true;
          this.grabStartedAt = now;
          this.canvas.setPointerCapture?.(pointerId);
          sound.play("ui_click", 0.5);
        }
      } else if (this.regStep === "dial") {
        const bay = this.getRegulatorBay();
        if (Math.hypot(x - bay.x, y - bay.y) <= bay.r + 45) {
          this.dialTurning = true;
          this.lastPointerAngle = Math.atan2(y - bay.y, x - bay.x);
          this.canvas.setPointerCapture?.(pointerId);
        }
      }
    }
    evaluateRegulatorDrop() {
      const bay = this.getRegulatorBay();
      if (Math.hypot(this.regX - bay.x, this.regY - bay.y) < 95) {
        this.regStep = "dial";
        this.energyLevel = 0.25;
        this.balanceHoldTime = 0;
        sound.play("gear_clunk", 0.85);
        this.spawnSparks(bay.x, bay.y, 16);
        this.showFeedback("Regulator seated! Rotate the brass dial smoothly to hold the gauge needle in the Golden Zone!");
        this.updatePrompts();
        return;
      }
      const tray = this.getTrayCenter();
      this.regX = tray.x;
      this.regY = tray.y;
      this.showFeedback("Drag the Power Regulator into the glowing Regulator Bay in the center!");
    }
    adjustDial(delta) {
      this.dialAngle += delta;
      this.energyLevel = Math.max(0.05, Math.min(0.98, this.energyLevel + delta * 0.14));
      this.tickAccum += Math.abs(delta);
      if (this.tickAccum >= 0.35) {
        this.tickAccum = 0;
        sound.play("clock_tick", 0.35, 55);
      }
    }
    // ---- Mode 5: Final Calibration Handlers ----
    handleFinalPointerDown(x, y, _now, pointerId) {
      if (this.finalPhase === "gear") {
        const c = this.getMainShaft();
        if (Math.hypot(x - c.x, y - c.y) <= this.getGearRadius() * 1.4) {
          this.gearRotating = true;
          this.lastPointerAngle = Math.atan2(y - c.y, x - c.x);
          this.canvas.setPointerCapture?.(pointerId);
        }
      } else if (this.finalPhase === "screws") {
        for (const sc of this.screws) {
          if (!sc.tightened && Math.hypot(x - sc.x, y - sc.y) <= 46) {
            this.activeScrewId = sc.id;
            this.screwAction = "tighten";
            this.lastPointerAngle = Math.atan2(y - sc.y, x - sc.x);
            this.canvas.setPointerCapture?.(pointerId);
            return;
          }
        }
      } else if (this.finalPhase === "levers") {
        for (const lv of this.levers) {
          if (lv.locked) continue;
          const lx = this.width * lv.rx;
          const ly = this.height * (lv.topRy + (lv.botRy - lv.topRy) * lv.value);
          if (Math.hypot(x - lx, y - ly) <= 42 || Math.abs(x - lx) < 28 && y >= this.height * lv.topRy && y <= this.height * lv.botRy) {
            this.activeLeverId = lv.id;
            this.canvas.setPointerCapture?.(pointerId);
            sound.play("ui_click", 0.45);
            return;
          }
        }
      } else if (this.finalPhase === "crank") {
        const p = this.getCrankPivot();
        if (Math.hypot(x - p.x, y - p.y) <= p.armLen + 60) {
          this.crankTurning = true;
          this.lastPointerAngle = Math.atan2(y - p.y, x - p.x);
          this.canvas.setPointerCapture?.(pointerId);
        }
      } else if (this.finalPhase === "dial") {
        const bay = this.getRegulatorBay();
        if (Math.hypot(x - bay.x, y - bay.y) <= bay.r + 50) {
          this.dialTurning = true;
          this.lastPointerAngle = Math.atan2(y - bay.y, x - bay.x);
          this.canvas.setPointerCapture?.(pointerId);
        }
      } else if (this.finalPhase === "cipher") {
        if (Math.hypot(x - this.width * 0.54, y - this.height * 0.52) <= 130) {
          sound.play("book_chime", 0.7);
          this.onOpenCipher?.(() => {
            this.finalPhase = "switch";
            this.showFeedback("Phrasebook Seal unlocked! Pull the Master Portal Switch all the way down!");
            this.updatePrompts();
          });
        }
      } else if (this.finalPhase === "switch") {
        const sx = this.width * 0.54;
        const topY = this.height * 0.26;
        const botY = this.height * 0.76;
        if (Math.abs(x - sx) <= 65 && y >= topY - 30 && y <= botY + 30) {
          this.portalSwitchGrabbed = true;
          this.canvas.setPointerCapture?.(pointerId);
          sound.play("ui_click", 0.5);
        }
      }
    }
    handleFinalPointerMove(x, y) {
      if (this.finalPhase === "gear" && this.gearRotating) {
        const c = this.getMainShaft();
        const ang = Math.atan2(y - c.y, x - c.x);
        const delta = this.normalizeAngle(ang - this.lastPointerAngle);
        this.lastPointerAngle = ang;
        this.rotateGearBy(delta);
      } else if (this.finalPhase === "screws" && this.activeScrewId !== null) {
        const sc = this.screws.find((s) => s.id === this.activeScrewId);
        if (sc) {
          const ang = Math.atan2(y - sc.y, x - sc.x);
          const delta = this.normalizeAngle(ang - this.lastPointerAngle);
          this.lastPointerAngle = ang;
          if (Math.abs(delta) > 3e-3 && Math.abs(delta) < 1.2) {
            this.tightenScrew(sc, Math.abs(delta), Math.sign(delta) || 1);
          }
        }
      } else if (this.finalPhase === "levers" && this.activeLeverId) {
        const lv = this.levers.find((l) => l.id === this.activeLeverId);
        if (lv) {
          const topY = this.height * lv.topRy;
          const botY = this.height * lv.botRy;
          lv.value = Math.max(0, Math.min(1, (y - topY) / (botY - topY)));
        }
      } else if (this.finalPhase === "crank" && this.crankTurning) {
        this.turnCrankFromPointer(x, y);
      } else if (this.finalPhase === "dial" && this.dialTurning) {
        const bay = this.getRegulatorBay();
        const ang = Math.atan2(y - bay.y, x - bay.x);
        const delta = this.normalizeAngle(ang - this.lastPointerAngle);
        this.lastPointerAngle = ang;
        if (Math.abs(delta) < 1.1) this.adjustDial(delta);
      } else if (this.finalPhase === "switch" && this.portalSwitchGrabbed) {
        const topY = this.height * 0.26;
        const botY = this.height * 0.76;
        this.portalSwitchVal = Math.max(0, Math.min(1, (y - topY) / (botY - topY)));
        if (this.portalSwitchVal >= 0.94) {
          this.portalSwitchVal = 1;
          this.portalSwitchGrabbed = false;
          this.finalPhase = "done";
          sound.play("time_portal", 0.9);
          this.spawnSparks(this.width * 0.54, this.height * 0.52, 36);
          this.updatePrompts();
          setTimeout(() => {
            if (this.active) gameState.completeRepair("final");
          }, 1050);
        }
      }
    }
    handleFinalPointerUp() {
      if (this.finalPhase === "gear" && this.gearRotating) {
        this.gearRotating = false;
        if (this.isGearAligned()) this.seatAlignedGear();
        else this.showFeedback("Keep turning until the crimson arrow lines up with the top notch!");
      } else if (this.finalPhase === "screws") {
        this.activeScrewId = null;
        this.screwAction = "none";
      } else if (this.finalPhase === "levers" && this.activeLeverId) {
        const lv = this.levers.find((l) => l.id === this.activeLeverId);
        this.activeLeverId = null;
        if (lv && Math.abs(lv.value - lv.targetValue) <= lv.tolerance) {
          lv.value = lv.targetValue;
          lv.locked = true;
          sound.play("lever_clunk", 0.85);
          this.spawnSparks(
            this.width * lv.rx,
            this.height * (lv.topRy + (lv.botRy - lv.topRy) * lv.value),
            12
          );
          if (this.levers.every((l) => l.locked)) {
            this.finalPhase = "crank";
            this.crankTotalRad = 0;
            this.targetCrankRad = Math.PI * 2 * 2;
            this.showFeedback("All 3 levers locked! Now turn the Brass Crank in circles (2 full turns)!");
            this.updatePrompts();
          }
        } else if (lv) {
          this.showFeedback(`Slide the ${lv.label} lever right onto its glowing golden "${lv.targetLabel}" mark!`);
        }
      } else if (this.finalPhase === "crank") {
        this.crankTurning = false;
      } else if (this.finalPhase === "dial") {
        this.dialTurning = false;
      } else if (this.finalPhase === "switch") {
        this.portalSwitchGrabbed = false;
        if (this.portalSwitchVal < 0.94) {
          this.portalSwitchVal = Math.max(0, this.portalSwitchVal - 0.15);
          this.showFeedback("Pull the Master Portal Switch all the way down to the 2026 latch!");
        }
      }
    }
    // ==================== KEYBOARD FALLBACK (Chromebook Accessibility) ====================
    onKeyDown(e) {
      if (!this.active) return;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space", "KeyQ", "KeyE"].includes(e.code)) {
        e.preventDefault();
      }
      this.keysHeld.add(e.code);
      if (this.mode === "gear" && this.gearStep === "align" || this.mode === "final" && this.finalPhase === "gear") {
        if ((e.code === "Space" || e.code === "Enter") && this.isGearAligned()) {
          this.seatAlignedGear();
        }
      }
    }
    updateKeyboard(dt) {
      if (this.mode === "gear" && this.gearStep === "align" || this.mode === "final" && this.finalPhase === "gear") {
        if (this.keysHeld.has("KeyQ") || this.keysHeld.has("ArrowLeft")) this.rotateGearBy(-2 * dt);
        if (this.keysHeld.has("KeyE") || this.keysHeld.has("ArrowRight")) this.rotateGearBy(2 * dt);
      } else if (this.mode === "gear" && this.gearStep === "crank" || this.mode === "crank" && this.crankStep === "turn" || this.mode === "final" && this.finalPhase === "crank") {
        if (this.keysHeld.has("ArrowRight") || this.keysHeld.has("KeyE")) {
          this.advanceCrank(3 * dt, 1);
        }
      } else if (this.mode === "regulator" && this.regStep === "dial" || this.mode === "final" && this.finalPhase === "dial") {
        if (this.keysHeld.has("ArrowLeft") || this.keysHeld.has("KeyQ")) this.adjustDial(-1.6 * dt);
        if (this.keysHeld.has("ArrowRight") || this.keysHeld.has("KeyE")) this.adjustDial(1.6 * dt);
      }
    }
    showFeedback(msg) {
      this.feedbackMsg = msg;
      this.feedbackTimer = 4.4;
    }
    updatePrompts() {
      if (this.mode === "gear") {
        this.titleEl.textContent = "Chapter 1 Repair \u2014 Primary Brass Gear";
        if (this.gearStep === "drag") {
          this.stepPill.textContent = "Step 1/3: Place Brass Gear on Center Shaft";
          this.hintEl.textContent = "Drag (or click to grab, move, and click to drop) the Brass Gear onto the hexagonal Center Shaft.";
        } else if (this.gearStep === "align") {
          this.stepPill.textContent = "Step 2/3: Rotate Gear to Align Marks";
          this.hintEl.textContent = "Drag in an arc around the gear until the crimson arrow meets the top brass notch, then release.";
        } else if (this.gearStep === "crank") {
          this.stepPill.textContent = "Step 3/3: Turn Test Crank (2 Circles)";
          this.hintEl.textContent = "Grab the right-hand test crank and move your pointer in circles to spin the drive train.";
        } else {
          this.stepPill.textContent = "Primary Gear Installed!";
          this.hintEl.textContent = "The Primary Brass Gear is turning smoothly!";
        }
      } else if (this.mode === "screws") {
        const done = this.screws.filter((s) => s.tightened).length;
        this.titleEl.textContent = "Chapter 2 Repair \u2014 Fasten Brass Screws";
        this.stepPill.textContent = `Screws Tightened: ${done} / 4`;
        this.hintEl.textContent = "Drag (or click-grab/click-drop) each Brass Screw into a corner hole, then circle your pointer around each screw head to tighten it!";
      } else if (this.mode === "crank") {
        this.titleEl.textContent = "Chapter 3 Repair \u2014 Attach & Turn Crank Handle";
        if (this.crankStep === "drag") {
          this.stepPill.textContent = "Step 1/2: Fit Crank Handle onto Spindle";
          this.hintEl.textContent = "Drag (or click-grab/click-drop) the Brass Crank Handle onto the square drive spindle on the right.";
        } else if (this.crankStep === "turn") {
          this.stepPill.textContent = "Step 2/2: Physically Turn Crank (4 Full Circles)";
          this.hintEl.textContent = "Grab the crank grip and move your pointer in full circles around the pivot\u2014every gear rotates directly with your hand!";
        } else {
          this.stepPill.textContent = "Flywheel Powered!";
          this.hintEl.textContent = "The Brass Crank Handle and gear train are running in harmony!";
        }
      } else if (this.mode === "regulator") {
        this.titleEl.textContent = "Chapter 4 Repair \u2014 Balance Power Regulator";
        if (this.regStep === "drag") {
          this.stepPill.textContent = "Step 1/2: Seat Power Regulator Module";
          this.hintEl.textContent = "Drag (or click-grab/click-drop) the Power Regulator from the tray into the glowing Regulator Bay.";
        } else if (this.regStep === "dial") {
          this.stepPill.textContent = "Step 2/2: Rotate Dial into Golden Band";
          this.hintEl.textContent = "Drag in an arc around the brass dial to steer the energy needle into the Golden Zone (68%\u201382%) and hold steady!";
        } else {
          this.stepPill.textContent = "Temporal Energy Stabilized!";
          this.hintEl.textContent = "The Power Regulator is holding steady in the golden operating band!";
        }
      } else {
        this.titleEl.textContent = "Chapter 5 \u2014 Final Calibration: Back to 2026";
        const labels = {
          gear: ["Calibration 1/7: Align Main Gear", "Rotate the Primary Gear around its center until the crimson arrow meets the top notch."],
          screws: ["Calibration 2/7: Tighten 2 Loose Screws", "Move your pointer in circles around both vibrating corner screws until flush!"],
          levers: ["Calibration 3/7: Set 3 Mechanical Levers", "Drag each brass lever along its vertical track onto its glowing target detent."],
          crank: ["Calibration 4/7: Crank to Build Power", "Turn the Brass Crank in 2 full circular motions to charge the temporal coils!"],
          dial: ["Calibration 5/7: Balance Power Dial", "Rotate the brass Regulator Dial to hold the energy needle in the Golden Target Zone!"],
          cipher: ["Calibration 6/7: Phrasebook Cipher Lock", "Click the glowing Phrasebook Seal in the center to unlock the final vocabulary lock!"],
          switch: ["Calibration 7/7: Pull Master Portal Switch!", "Drag the golden Master Portal Switch all the way down its track to return to 2026!"],
          done: ["Portal to 2026 Open!", "Hold tight\u2014stepping through the golden clockwork portal back to 2026!"]
        };
        this.stepPill.textContent = labels[this.finalPhase][0];
        this.hintEl.textContent = labels[this.finalPhase][1];
      }
    }
    spawnSparks(x, y, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 60 + Math.random() * 140;
        this.particles.push({
          x,
          y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 20,
          life: 0,
          maxLife: 0.35 + Math.random() * 0.35,
          size: 2.5 + Math.random() * 3,
          kind: "spark"
        });
      }
    }
    spawnSteam(x, y, count) {
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 30,
          y: y + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 36,
          vy: -35 - Math.random() * 52,
          life: 0,
          maxLife: 0.7 + Math.random() * 0.65,
          size: 10 + Math.random() * 14,
          kind: "steam"
        });
      }
    }
    // ==================== LOOP & SIMULATION ====================
    loop = (ts) => {
      if (!this.active) return;
      const dt = Math.min(0.05, Math.max(1e-3, (ts - this.lastTs) / 1e3));
      this.lastTs = ts;
      this.updateKeyboard(dt);
      if (this.feedbackTimer > 0) this.feedbackTimer = Math.max(0, this.feedbackTimer - dt);
      if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      const inDialMode = this.mode === "regulator" && this.regStep === "dial" || this.mode === "final" && this.finalPhase === "dial";
      if (inDialMode) {
        this.driftPhase += dt * 1.6;
        if (!this.dialTurning) {
          this.energyLevel = Math.max(
            0.08,
            Math.min(0.95, this.energyLevel + Math.sin(this.driftPhase) * 0.025 * dt)
          );
        }
        if (this.energyLevel >= 0.68 && this.energyLevel <= 0.82) {
          sound.play("energy_hum", 0.45, 750);
          this.balanceHoldTime += dt;
          if (this.balanceHoldTime >= 1.75) {
            this.dialTurning = false;
            sound.play("discover", 0.85);
            sound.play("steam_hiss", 0.6);
            const bay = this.getRegulatorBay();
            this.spawnSparks(bay.x, bay.y, 22);
            if (this.mode === "regulator") {
              this.regStep = "done";
              this.updatePrompts();
              setTimeout(() => {
                if (this.active) gameState.completeRepair("regulator");
              }, 1150);
            } else {
              this.finalPhase = "cipher";
              this.showFeedback("Energy stabilized! Click the glowing Phrasebook Cipher Seal in the center!");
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
        if (p.kind === "spark") p.vy += 220 * dt;
        else p.size += 14 * dt;
      }
      this.render();
      this.rafId = requestAnimationFrame(this.loop);
    };
    // ==================== RENDERING ====================
    drawProceduralGear(x, y, radius, teeth, angle, fill, stroke) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      const outerR = radius + 7;
      const innerR = radius - 2;
      for (let i = 0; i < teeth; i++) {
        const a0 = i / teeth * Math.PI * 2;
        const a1 = (i + 0.35) / teeth * Math.PI * 2;
        const a2 = (i + 0.5) / teeth * Math.PI * 2;
        const a3 = (i + 0.85) / teeth * Math.PI * 2;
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
      ctx.fillStyle = "#1b110b";
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = fill;
      ctx.lineWidth = 6;
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2;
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
    drawBrassScrew(sc) {
      const ctx = this.ctx;
      const progress = Math.min(1, sc.turnsRad / sc.targetRad);
      const scale = sc.placed ? 1.15 - progress * 0.25 : 1.05;
      const r = 20 * scale;
      ctx.save();
      ctx.translate(sc.x, sc.y);
      if (sc.placed && !sc.tightened) {
        ctx.beginPath();
        ctx.arc(0, 0, 32, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
        ctx.strokeStyle = "#5ee88b";
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(242, 193, 90, 0.45)";
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.rotate(sc.angle);
      if (!sc.tightened) {
        ctx.shadowColor = "rgba(0,0,0,0.6)";
        ctx.shadowBlur = 10 * (1 - progress);
        ctx.shadowOffsetY = 5 * (1 - progress);
      }
      const grad = ctx.createRadialGradient(-5, -5, 2, 0, 0, r);
      grad.addColorStop(0, "#fff0b8");
      grad.addColorStop(0.55, "#d69d3b");
      grad.addColorStop(1, "#7a4e15");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = sc.tightened ? "#5ee88b" : "#2d1a0b";
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = "#3c220c";
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, 0);
      ctx.lineTo(r * 0.72, 0);
      ctx.stroke();
      ctx.restore();
    }
    drawCrankAssembly(interactive, showInstalled) {
      const ctx = this.ctx;
      const p = this.getCrankPivot();
      const progress = Math.min(1, this.crankTotalRad / this.targetCrankRad);
      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 28, 0, Math.PI * 2);
      ctx.fillStyle = "#24150c";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = interactive ? "#f2c15a" : "#8a5d22";
      ctx.stroke();
      ctx.fillStyle = "#c9923b";
      ctx.fillRect(p.x - 10, p.y - 10, 20, 20);
      ctx.strokeRect(p.x - 10, p.y - 10, 20, 20);
      if (showInstalled) {
        if (interactive) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.armLen + 14, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
          ctx.strokeStyle = "#5ee88b";
          ctx.lineWidth = 5;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.armLen + 14, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(242, 193, 90, 0.38)";
          ctx.setLineDash([7, 6]);
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.setLineDash([]);
        }
        const hx = p.x + Math.cos(this.crankAngle) * p.armLen;
        const hy = p.y + Math.sin(this.crankAngle) * p.armLen;
        ctx.strokeStyle = "#d8a245";
        ctx.lineWidth = 13;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(hx, hy);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(hx, hy, 19, 0, Math.PI * 2);
        ctx.fillStyle = interactive ? "#8f2c34" : "#652228";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#f4d182";
        ctx.stroke();
        ctx.fillStyle = "#f4dfb4";
        ctx.font = "700 13px Spectral, Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText(`CRANK ${Math.round(progress * 100)}%`, p.x, p.y + p.armLen + 36);
      } else {
        ctx.fillStyle = "#f4dfb4";
        ctx.font = "700 13px Spectral, Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText("DRIVE SPINDLE", p.x, p.y + 46);
      }
      ctx.restore();
    }
    drawEnergyGauge(x, y, r) {
      const ctx = this.ctx;
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = "#f3e5c7";
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#c9923b";
      ctx.stroke();
      const startA = Math.PI * 0.75 + 0.68 * Math.PI * 1.5;
      const endA = Math.PI * 0.75 + 0.82 * Math.PI * 1.5;
      ctx.beginPath();
      ctx.arc(x, y, r - 9, startA, endA);
      ctx.strokeStyle = "#38a85c";
      ctx.lineWidth = 10;
      ctx.stroke();
      const needleA = Math.PI * 0.75 + this.energyLevel * Math.PI * 1.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(needleA) * (r - 12), y + Math.sin(needleA) * (r - 12));
      ctx.strokeStyle = "#8b1e26";
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#2d1c0d";
      ctx.fill();
      if (this.balanceHoldTime > 0) {
        ctx.beginPath();
        ctx.arc(x, y, r + 8, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, this.balanceHoldTime / 1.75));
        ctx.strokeStyle = "#5ee88b";
        ctx.lineWidth = 4;
        ctx.stroke();
      }
      ctx.fillStyle = "#f6e1b2";
      ctx.font = "700 12px Spectral, Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(`OUTPUT ${Math.round(this.energyLevel * 100)}%`, x, y + r + 24);
      ctx.restore();
    }
    render() {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;
      ctx.save();
      if (this.shakeTimer > 0) {
        ctx.translate((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
      }
      const bgGrad = ctx.createRadialGradient(w * 0.54, h * 0.5, 40, w * 0.54, h * 0.5, w * 0.65);
      bgGrad.addColorStop(0, "#362315");
      bgGrad.addColorStop(1, "#140c08");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#9a5b32";
      ctx.lineWidth = 12;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(w * 0.25, h * 0.13);
      ctx.lineTo(w * 0.82, h * 0.13);
      ctx.moveTo(w * 0.25, h * 0.89);
      ctx.lineTo(w * 0.82, h * 0.89);
      ctx.stroke();
      if (this.mode !== "final") {
        const trayW = Math.max(125, w * 0.2);
        ctx.fillStyle = "rgba(20, 12, 7, 0.84)";
        ctx.strokeStyle = "#c9923b";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(14, 22, trayW, h - 44, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ecc56f";
        ctx.font = "700 13px Spectral, Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText("SATCHEL TRAY", 14 + trayW / 2, 46);
      }
      const center = this.getMainShaft();
      const gearR = this.getGearRadius();
      if (this.mode === "gear" || this.mode === "crank") {
        ctx.beginPath();
        ctx.arc(center.x, center.y, Math.min(w * 0.23, h * 0.39), 0, Math.PI * 2);
        ctx.fillStyle = "#180f09";
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#a47028";
        ctx.stroke();
        const meshedAngle = -this.gearAngle * 1.15;
        this.drawProceduralGear(center.x, center.y - gearR * 1.42, 40, 10, meshedAngle, "#b88232", "#5b3b12");
        this.drawProceduralGear(center.x + gearR * 1.32, center.y + gearR * 0.5, 34, 9, -meshedAngle * 1.1, "#a9752a", "#533510");
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3 - Math.PI / 6;
          const px = center.x + Math.cos(a) * 19;
          const py = center.y + Math.sin(a) * 19;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = "#c89b49";
        ctx.fill();
        ctx.strokeStyle = "#2d1c0d";
        ctx.lineWidth = 2;
        ctx.stroke();
        if (this.mode === "gear") {
          if (this.gearStep === "align" || this.gearStep === "crank" || this.gearStep === "done") {
            this.drawAlignmentNotch(center.x, center.y - gearR - 12, this.gearStep !== "align" || this.isGearAligned());
          }
          this.drawGearSprite(this.gearX, this.gearY, gearR, this.gearAngle, this.gearGrabbed);
          this.drawCrankAssembly(this.gearStep === "crank", true);
        } else {
          this.drawGearSprite(center.x, center.y, gearR, this.gearAngle, false);
          this.drawCrankAssembly(this.crankStep === "turn", this.crankStep !== "drag");
          if (this.crankStep === "drag") {
            ctx.save();
            ctx.translate(this.crankItemX, this.crankItemY);
            if (this.crankImg.complete && this.crankImg.naturalWidth > 0) {
              ctx.drawImage(this.crankImg, -68, -34, 136, 68);
            }
            ctx.restore();
          }
        }
      } else if (this.mode === "screws") {
        const px = w * 0.3;
        const py = h * 0.2;
        const pw = w * 0.48;
        const ph = h * 0.64;
        ctx.fillStyle = "#2b1b11";
        ctx.strokeStyle = "#c9923b";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(px, py, pw, ph, 16);
        ctx.fill();
        ctx.stroke();
        const lockedCount = this.screws.filter((s) => s.tightened).length;
        this.drawGearSprite(w * 0.54, h * 0.52, gearR * 0.9, lockedCount * 0.55, false);
        for (const sc of this.screws) {
          const hx = w * sc.holeRx;
          const hy = h * sc.holeRy;
          ctx.beginPath();
          ctx.arc(hx, hy, 22, 0, Math.PI * 2);
          ctx.fillStyle = "#120a06";
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = "#d69d3b";
          ctx.stroke();
        }
        for (const sc of this.screws) {
          this.drawBrassScrew(sc);
        }
      } else if (this.mode === "regulator") {
        const bay = this.getRegulatorBay();
        ctx.beginPath();
        ctx.arc(bay.x, bay.y, bay.r + 12, 0, Math.PI * 2);
        ctx.fillStyle = "#1a1009";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = this.regStep === "drag" ? "#f2c15a" : "#5ee88b";
        ctx.stroke();
        if (this.regStep === "drag") {
          ctx.fillStyle = "#f6dfb0";
          ctx.font = "700 14px Spectral, Georgia, serif";
          ctx.textAlign = "center";
          ctx.fillText("REGULATOR BAY", bay.x, bay.y + 5);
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
      } else if (this.mode === "final") {
        this.renderFinalCalibration(w, h);
      }
      for (const p of this.particles) {
        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.fillStyle = p.kind === "spark" ? `rgba(255, 222, 110, ${alpha})` : `rgba(240, 232, 215, ${alpha * 0.45})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      if (this.feedbackTimer > 0 && this.feedbackMsg) {
        ctx.save();
        ctx.font = "700 14px Spectral, Georgia, serif";
        const tw = Math.min(w - 40, ctx.measureText(this.feedbackMsg).width + 32);
        ctx.fillStyle = "rgba(28, 16, 9, 0.94)";
        ctx.strokeStyle = "#ecc56f";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(w / 2 - tw / 2, h - 52, tw, 36, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#fff5dc";
        ctx.textAlign = "center";
        ctx.fillText(this.feedbackMsg, w / 2, h - 29, w - 56);
        ctx.restore();
      }
      ctx.restore();
    }
    renderFinalCalibration(w, h) {
      const ctx = this.ctx;
      const center = this.getMainShaft();
      const gearR = this.getGearRadius();
      const steps = [
        { id: "gear", label: "1. Align Gear" },
        { id: "screws", label: "2. Tighten Screws" },
        { id: "levers", label: "3. Set 3 Levers" },
        { id: "crank", label: "4. Turn Crank" },
        { id: "dial", label: "5. Balance Dial" },
        { id: "cipher", label: "6. Phrase Cipher" },
        { id: "switch", label: "7. Portal Switch" }
      ];
      const order = steps.map((s) => s.id);
      const curIdx = this.finalPhase === "done" ? 99 : order.indexOf(this.finalPhase);
      ctx.fillStyle = "rgba(20, 12, 7, 0.85)";
      ctx.strokeStyle = "#c9923b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(14, 22, Math.max(150, w * 0.2), h - 44, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ecc56f";
      ctx.font = "700 13px Spectral, Georgia, serif";
      ctx.textAlign = "left";
      ctx.fillText("CALIBRATION", 28, 48);
      steps.forEach((st, idx) => {
        const done = idx < curIdx;
        const active = idx === curIdx;
        ctx.fillStyle = done ? "#7df2a5" : active ? "#fff4d4" : "#9c866b";
        ctx.font = active ? "700 13px Spectral, Georgia, serif" : "12.5px Spectral, Georgia, serif";
        ctx.fillText(`${done ? "\u2713 " : active ? "\u25B6 " : "\u25CB "}${st.label}`, 26, 78 + idx * 38);
      });
      if (this.finalPhase === "gear") {
        this.drawAlignmentNotch(center.x, center.y - gearR - 12, this.isGearAligned());
        this.drawGearSprite(center.x, center.y, gearR, this.gearAngle, false);
      } else if (this.finalPhase === "screws") {
        this.drawGearSprite(center.x, center.y, gearR * 0.85, 0, false);
        for (const sc of this.screws) this.drawBrassScrew(sc);
      } else if (this.finalPhase === "levers") {
        for (const lv of this.levers) {
          const lx = w * lv.rx;
          const topY = h * lv.topRy;
          const botY = h * lv.botRy;
          const targetY = topY + (botY - topY) * lv.targetValue;
          const handleY = topY + (botY - topY) * lv.value;
          ctx.strokeStyle = "#140b06";
          ctx.lineWidth = 14;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(lx, topY);
          ctx.lineTo(lx, botY);
          ctx.stroke();
          ctx.fillStyle = lv.locked ? "rgba(94, 232, 139, 0.35)" : "rgba(242, 193, 90, 0.4)";
          ctx.beginPath();
          ctx.roundRect(lx - 26, targetY - 12, 52, 24, 6);
          ctx.fill();
          ctx.fillStyle = "#fff1cc";
          ctx.font = "700 11px Spectral, Georgia, serif";
          ctx.textAlign = "center";
          ctx.fillText(lv.targetLabel, lx + 42, targetY + 4);
          ctx.fillStyle = lv.locked ? "#3ca862" : "#9b2a33";
          ctx.strokeStyle = "#f5d282";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(lx - 22, handleY - 14, 44, 28, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#f2c15a";
          ctx.font = "700 13px Spectral, Georgia, serif";
          ctx.fillText(lv.label, lx, topY - 22);
        }
      } else if (this.finalPhase === "crank") {
        this.drawGearSprite(center.x, center.y, gearR, this.gearAngle, false);
        this.drawCrankAssembly(true, true);
      } else if (this.finalPhase === "dial") {
        const bay = this.getRegulatorBay();
        this.drawRegulatorDial(bay.x, bay.y, bay.r);
        this.drawEnergyGauge(w * 0.84, h * 0.44, Math.min(58, h * 0.13));
      } else if (this.finalPhase === "cipher") {
        ctx.save();
        ctx.beginPath();
        ctx.arc(center.x, center.y, 118, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(214, 157, 59, 0.22)";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#f5d282";
        ctx.stroke();
        ctx.fillStyle = "#fff4d4";
        ctx.font = "700 20px Spectral, Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText("PHRASEBOOK SEAL", center.x, center.y - 12);
        ctx.fillStyle = "#f5d282";
        ctx.font = "700 15px Spectral, Georgia, serif";
        ctx.fillText("Click to Unlock Final Cipher", center.x, center.y + 18);
        ctx.restore();
      } else if (this.finalPhase === "switch" || this.finalPhase === "done") {
        const sx = center.x;
        const topY = h * 0.26;
        const botY = h * 0.76;
        const hy = topY + (botY - topY) * this.portalSwitchVal;
        ctx.strokeStyle = "#120a06";
        ctx.lineWidth = 22;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(sx, topY);
        ctx.lineTo(sx, botY);
        ctx.stroke();
        ctx.fillStyle = "#f5d282";
        ctx.font = "700 15px Spectral, Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText("1843 LONDON", sx, topY - 24);
        ctx.fillStyle = "#7df2a5";
        ctx.fillText("\u25BC 2026 HOME PORTAL \u25BC", sx, botY + 34);
        ctx.fillStyle = this.finalPhase === "done" ? "#5ee88b" : "#dca447";
        ctx.strokeStyle = "#fff5d6";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.roundRect(sx - 46, hy - 20, 92, 40, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#231409";
        ctx.font = "700 14px Spectral, Georgia, serif";
        ctx.fillText("PULL DOWN", sx, hy + 5);
      }
    }
    drawGearSprite(x, y, r, angle, lifted) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      if (lifted) {
        ctx.shadowColor = "rgba(0,0,0,0.65)";
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 8;
      }
      if (this.gearImg.complete && this.gearImg.naturalWidth > 0) {
        ctx.drawImage(this.gearImg, -r, -r, r * 2, r * 2);
      } else {
        this.drawProceduralGear(0, 0, r * 0.85, 12, 0, "#d8a245", "#684312");
      }
      ctx.restore();
    }
    drawAlignmentNotch(x, y, aligned) {
      const ctx = this.ctx;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x, y + 14);
      ctx.lineTo(x - 10, y - 4);
      ctx.lineTo(x + 10, y - 4);
      ctx.closePath();
      ctx.fillStyle = aligned ? "#5ee88b" : "#f2c15a";
      ctx.fill();
      ctx.strokeStyle = "#221409";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = aligned ? "#9effbc" : "#f7dca0";
      ctx.font = "700 13px Spectral, Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(aligned ? "ALIGNED \u2014 Release!" : "ALIGN CRIMSON ARROW HERE", x, y - 12);
      ctx.restore();
    }
    drawRegulatorDial(x, y, r) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      if (this.regulatorImg.complete && this.regulatorImg.naturalWidth > 0) {
        ctx.drawImage(this.regulatorImg, -r, -r, r * 2, r * 2);
      }
      ctx.rotate(this.dialAngle);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = "#c9923b";
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "#fff0b8";
      ctx.stroke();
      ctx.fillStyle = "#7c1f27";
      ctx.beginPath();
      ctx.roundRect(-5, -r * 0.42, 10, r * 0.45, 4);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = "#f6e1b2";
      ctx.font = "700 13px Spectral, Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("DRAG AROUND DIAL TO TURN", x, y + r + 28);
    }
  };

  // src/ui/languagePuzzleModal.ts
  var LanguagePuzzleController = class {
    modalEl;
    titleEl;
    subtitleEl;
    bodyEl;
    feedbackEl;
    checkBtn;
    closeBtn;
    mode = "ch2_message";
    slots = [];
    cards = [];
    placements = /* @__PURE__ */ new Map();
    // slotId -> cardId
    selectedCardId = null;
    // click-to-place support for Chromebooks!
    onCipherSuccess = null;
    constructor() {
      this.modalEl = document.getElementById("puzzle-modal");
      this.titleEl = document.getElementById("puzzle-title");
      this.subtitleEl = document.getElementById("puzzle-subtitle");
      this.bodyEl = document.getElementById("puzzle-body");
      this.feedbackEl = document.getElementById("puzzle-feedback");
      this.checkBtn = document.getElementById("btn-puzzle-check");
      this.closeBtn = document.getElementById("btn-close-puzzle");
      this.checkBtn.addEventListener("click", () => this.evaluate());
      this.closeBtn.addEventListener("click", () => {
        sound.stopVoice();
        sound.play("ui_click");
        this.close();
      });
    }
    open(mode, onCipherSuccess) {
      this.mode = mode;
      this.onCipherSuccess = onCipherSuccess ?? null;
      this.placements.clear();
      this.selectedCardId = null;
      this.feedbackEl.className = "puzzle-feedback hidden";
      this.feedbackEl.textContent = "";
      this.configureMode(mode);
      this.render();
      this.modalEl.classList.remove("hidden");
    }
    close() {
      sound.stopVoice();
      this.modalEl.classList.add("hidden");
      if (gameState.puzzleOpen) {
        gameState.closeLanguagePuzzle();
      }
    }
    configureMode(mode) {
      if (mode === "ch2_message") {
        this.titleEl.textContent = "Chapter 2: Reconstruct Toby's Torn Message";
        this.subtitleEl.textContent = "Drag (or click to pick up, then click a slot) each modern meaning onto the matching 1843 torn scrap using its context clues.";
        this.checkBtn.textContent = "Decode Secret Message";
        this.slots = [
          {
            id: "s1",
            label: "Scrap 1 \u2014 Urgency",
            promptHtml: '"Deliver this brass-bound parcel <span class="vocab-highlight">post-haste</span> before the snow buries the lane!"',
            correctCardId: "c_post_haste"
          },
          {
            id: "s2",
            label: "Scrap 2 \u2014 Time Span",
            promptHtml: '"We cannot wait a <span class="vocab-highlight">fortnight</span>\u2014the clockmaker needs it well before Christmas Eve!"',
            correctCardId: "c_fortnight"
          },
          {
            id: "s3",
            label: "Scrap 3 \u2014 Value & Location",
            promptHtml: '"Hidden beneath the <strong>bakery awning</strong>\u2014worth far more than a <span class="vocab-highlight">farthing</span>!"',
            correctCardId: "c_farthing"
          }
        ];
        this.cards = [
          { id: "c_fortnight", text: "Two weeks (fourteen nights)", sub: "Time expression" },
          { id: "c_farthing", text: "A tiny coin worth 1/4 penny (very little value)", sub: "1843 currency" },
          { id: "c_post_haste", text: "With great speed; right away", sub: "Urgency phrase" },
          { id: "c_distractor", text: "A heavy iron mailbox on a corner", sub: "Context check" }
        ];
      } else if (mode === "ch3_tailor") {
        this.titleEl.textContent = "Chapter 3: Bridge the Tailor's Disagreement";
        this.subtitleEl.textContent = "Word choice shapes tone! Drag or click fragments into the 3 speech slots to calm an indignant customer without sounding impertinent, then test how both characters react.";
        this.checkBtn.textContent = "Speak This Response";
        this.slots = [
          {
            id: "t1",
            label: "1. Opening Tone",
            promptHtml: "How should we begin so Lady Pemberton feels heard rather than dismissed?",
            correctCardId: "t_polite"
          },
          {
            id: "t2",
            label: "2. Context Evidence",
            promptHtml: "What evidence from the shop desk & fabric ledger explains the mix-up?",
            correctCardId: "t_evidence"
          },
          {
            id: "t3",
            label: "3. Warm Resolution",
            promptHtml: "How can we turn frustration back into goodwill and mirth?",
            correctCardId: "t_resolve"
          }
        ];
        this.cards = [
          {
            id: "t_rude",
            text: '"Stop being so indignant! You obviously misread your own receipt."',
            sub: "Blunt / Impertinent tone"
          },
          {
            id: "t_polite",
            text: '"Pray do not think us impertinent, Lady Pemberton\u2014we respect your time and checked both records."',
            sub: "Respectful Victorian tone"
          },
          {
            id: "t_evidence",
            text: '"Ink smudged the 12th into the 17th on the order slip, yet Mr. Osei already stitched your emerald wool coat!"',
            sub: "Factual clue from shop"
          },
          {
            id: "t_guess",
            text: '"Perhaps a snowy owl stole your coat from the window."',
            sub: "Unhelpful guess"
          },
          {
            id: "t_resolve",
            text: '"Let us fetch your finished coat by the lamp and share a warm cup of tea in good mirth!"',
            sub: "Kind & unifying closing"
          }
        ];
      } else if (mode === "ch4_voices") {
        this.titleEl.textContent = "Chapter 4: The Voices of London Listening Lab";
        this.subtitleEl.textContent = "Listen to each Londoner (with subtitles & replay!), then drag the matching language insight onto each voice card.";
        this.checkBtn.textContent = "Confirm Language Findings";
        this.slots = [
          {
            id: "v1",
            label: "Maeve O'Connor (Irish-British Bookstall Keeper)",
            speakerLabel: "Play / Replay Maeve",
            voiceUrl: "assets/audio/vo_maeve.mp3",
            promptHtml: `"Bitterly cold out tonight, isn't it? Pull on a thick woollen <span class="vocab-highlight">jumper</span> and come warm yourself with a <span class="vocab-highlight">biscuit</span> by the stall!"`,
            correctCardId: "v_uk_us"
          },
          {
            id: "v2",
            label: 'Arthur "Artie" Finch (East London Porter)',
            speakerLabel: "Play / Replay Artie",
            voiceUrl: "assets/audio/vo_artie.mp3",
            promptHtml: '"Right you are, young friend! A <span class="vocab-highlight">queer</span> sight it is seeing snow this thick for just tuppence a loaf, eh?"',
            correctCardId: "v_1843_shift"
          },
          {
            id: "v3",
            label: "Dr. Evelyn Mensah (London Scholar & Antiquarian)",
            speakerLabel: "Play / Replay Dr. Mensah",
            voiceUrl: "assets/audio/vo_evelyn.mp3",
            promptHtml: '"Language is never frozen in amber. Even across one city, every neighbourhood carries its own music\u2014and true <span class="vocab-highlight">benevolence</span> speaks in every accent."',
            correctCardId: "v_accents"
          }
        ];
        this.cards = [
          {
            id: "v_1843_shift",
            text: '1843 Word Shift: "Queer" meant "strange or unusual" in Victorian London (and in A Christmas Carol).',
            sub: "Historical meaning change"
          },
          {
            id: "v_uk_us",
            text: 'Modern UK vs. US Vocabulary: "Jumper" = sweater and "biscuit" = cookie\u2014everyday regional words!',
            sub: "British vs. American English"
          },
          {
            id: "v_accents",
            text: "Regional Diversity & Benevolence: Britain has many accents across neighborhoods, and kindness transcends how someone speaks.",
            sub: "Social context & diversity"
          },
          {
            id: "v_myth",
            text: "Myth: Every British person speaks with one single accent that never changed since 1843.",
            sub: "Common misconception"
          }
        ];
      } else {
        this.titleEl.textContent = "Chapter 5: Temporal Phrasebook Cipher Lock";
        this.subtitleEl.textContent = "Use the Victorian & A Christmas Carol vocabulary from your Phrasebook to complete the final 4 context seals and unlock the 2026 Portal Switch!";
        this.checkBtn.textContent = "Unlock Temporal Seal";
        this.slots = [
          {
            id: "f1",
            label: "Seal 1 \u2014 Warmth & Home",
            promptHtml: '"We gathered close to the glowing brick _________ as December snow fell outside."',
            correctCardId: "f_hearth"
          },
          {
            id: "f2",
            label: "Seal 2 \u2014 Compassion",
            promptHtml: '"In A Christmas Carol, Scrooge learns to care for _________ families who lack fuel and light."',
            correctCardId: "f_destitute"
          },
          {
            id: "f3",
            label: "Seal 3 \u2014 Goodwill Across Generations",
            promptHtml: `"Jacob Marley declared that charity, mercy, and _________ are humanity's true business."`,
            correctCardId: "f_benevolence"
          },
          {
            id: "f4",
            label: "Seal 4 \u2014 Joyful Spirit",
            promptHtml: '"When misunderstandings fade, cold silence gives way to laughter and warm _________."',
            correctCardId: "f_mirth"
          }
        ];
        this.cards = [
          { id: "f_benevolence", text: "benevolence", sub: "Kindness & goodwill" },
          { id: "f_hearth", text: "hearth", sub: "Fireside floor" },
          { id: "f_mirth", text: "mirth", sub: "Joyful cheerfulness" },
          { id: "f_destitute", text: "destitute", sub: "Lacking basic necessities" },
          { id: "f_humbug", text: "humbug", sub: "Nonsense or trickery" }
        ];
      }
    }
    render() {
      this.bodyEl.innerHTML = "";
      if (this.mode === "ch4_voices") {
        const compSec = document.createElement("div");
        compSec.className = "uk-us-section";
        compSec.innerHTML = `
        <div class="uk-us-header">Compare Modern British &amp; American English (Replay Anytime)</div>
        <p class="uk-us-note">
          Accents vary widely across Britain and have changed over time since 1843. Click any button below to compare modern British (UK) and American (US) vocabulary and pronunciation\u2014modern synthesized voices are used for comparison, not historical 1843 recordings.
        </p>
      `;
        const grid = document.createElement("div");
        grid.className = "uk-us-grid";
        for (const item of UK_US_COMPARISONS) {
          const card = document.createElement("div");
          card.className = "uk-us-card";
          const topic = document.createElement("div");
          topic.className = "uk-us-topic";
          topic.textContent = item.topic;
          const btnRow = document.createElement("div");
          btnRow.className = "uk-us-btns";
          const ukBtn = document.createElement("button");
          ukBtn.type = "button";
          ukBtn.className = "vic-btn brass compact";
          ukBtn.textContent = `\u{1F50A} ${item.ukWord}`;
          ukBtn.addEventListener("click", () => {
            ukBtn.textContent = "\u{1F50A} Speaking...";
            sound.speakComparison(item.ukExample, "en-GB", () => {
              ukBtn.textContent = `\u{1F50A} ${item.ukWord}`;
            });
          });
          const usBtn = document.createElement("button");
          usBtn.type = "button";
          usBtn.className = "vic-btn secondary compact";
          usBtn.textContent = `\u{1F50A} ${item.usWord}`;
          usBtn.addEventListener("click", () => {
            usBtn.textContent = "\u{1F50A} Speaking...";
            sound.speakComparison(item.usExample, "en-US", () => {
              usBtn.textContent = `\u{1F50A} ${item.usWord}`;
            });
          });
          btnRow.appendChild(ukBtn);
          btnRow.appendChild(usBtn);
          const note = document.createElement("div");
          note.className = "uk-us-card-note";
          note.textContent = item.note;
          card.appendChild(topic);
          card.appendChild(btnRow);
          card.appendChild(note);
          grid.appendChild(card);
        }
        compSec.appendChild(grid);
        this.bodyEl.appendChild(compSec);
      }
      const slotsWrap = document.createElement("div");
      slotsWrap.className = "puzzle-slots";
      for (const slot of this.slots) {
        const box = document.createElement("div");
        box.className = "puzzle-slot-card";
        box.dataset.slotId = slot.id;
        const header = document.createElement("div");
        header.className = "puzzle-slot-header";
        header.innerHTML = `<strong>${slot.label}</strong>`;
        if (slot.voiceUrl) {
          const audioBtn = document.createElement("button");
          audioBtn.type = "button";
          audioBtn.className = "vic-btn brass compact";
          audioBtn.textContent = `\u{1F50A} ${slot.speakerLabel || "Play Voice"}`;
          audioBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            audioBtn.textContent = "\u{1F50A} Playing...";
            sound.playVoice(slot.voiceUrl, () => {
              audioBtn.textContent = `\u{1F50A} ${slot.speakerLabel || "Replay Voice"}`;
            });
          });
          header.appendChild(audioBtn);
        }
        const prompt = document.createElement("p");
        prompt.className = "puzzle-slot-prompt";
        prompt.innerHTML = slot.promptHtml;
        const dropZone = document.createElement("div");
        const placedCardId = this.placements.get(slot.id);
        const placedCard = this.cards.find((c) => c.id === placedCardId);
        dropZone.className = `puzzle-dropzone ${placedCard ? "filled" : ""} ${this.selectedCardId ? "awaiting" : ""}`;
        dropZone.textContent = placedCard ? `${placedCard.text}  (click to remove)` : this.selectedCardId ? "Click here to place selected fragment" : "Drag a fragment here \u2014 or click a fragment below, then click here";
        dropZone.addEventListener("dragover", (e) => {
          e.preventDefault();
          dropZone.classList.add("drag-over");
        });
        dropZone.addEventListener("dragleave", () => {
          dropZone.classList.remove("drag-over");
        });
        dropZone.addEventListener("drop", (e) => {
          e.preventDefault();
          dropZone.classList.remove("drag-over");
          const cid = e.dataTransfer?.getData("text/plain");
          if (cid) this.placeCardInSlot(slot.id, cid);
        });
        dropZone.addEventListener("click", () => {
          if (this.selectedCardId) {
            this.placeCardInSlot(slot.id, this.selectedCardId);
          } else if (placedCard) {
            sound.play("ui_click", 0.45);
            this.placements.delete(slot.id);
            this.render();
          }
        });
        box.appendChild(header);
        box.appendChild(prompt);
        box.appendChild(dropZone);
        slotsWrap.appendChild(box);
      }
      const bankTitle = document.createElement("div");
      bankTitle.className = "puzzle-bank-title";
      bankTitle.textContent = "Available Fragments (Drag into a slot, or click to select):";
      const bank = document.createElement("div");
      bank.className = "puzzle-bank";
      const usedIds = new Set(this.placements.values());
      for (const card of this.cards) {
        if (usedIds.has(card.id)) continue;
        const el = document.createElement("button");
        el.type = "button";
        el.draggable = true;
        el.className = `puzzle-card ${this.selectedCardId === card.id ? "selected" : ""}`;
        el.innerHTML = `<span class="puzzle-card-main">${card.text}</span>${card.sub ? `<span class="puzzle-card-sub">${card.sub}</span>` : ""}`;
        el.addEventListener("dragstart", (e) => {
          e.dataTransfer?.setData("text/plain", card.id);
          this.selectedCardId = card.id;
        });
        el.addEventListener("click", () => {
          sound.play("ui_click", 0.45);
          this.selectedCardId = this.selectedCardId === card.id ? null : card.id;
          this.render();
        });
        bank.appendChild(el);
      }
      this.bodyEl.appendChild(slotsWrap);
      this.bodyEl.appendChild(bankTitle);
      this.bodyEl.appendChild(bank);
    }
    placeCardInSlot(slotId, cardId) {
      sound.play("ui_click", 0.55);
      for (const [k, v] of this.placements.entries()) {
        if (v === cardId) this.placements.delete(k);
      }
      this.placements.set(slotId, cardId);
      this.selectedCardId = null;
      this.render();
    }
    evaluate() {
      if (this.placements.size < this.slots.length) {
        sound.play("clock_tick", 0.6);
        this.showFeedback(
          "Place a fragment into every slot first so we can check your full interpretation!",
          false
        );
        return;
      }
      const allCorrect = this.slots.every((s) => this.placements.get(s.id) === s.correctCardId);
      if (!allCorrect) {
        sound.play("clock_tick", 0.7);
        if (this.mode === "ch3_tailor") {
          const usedRude = this.placements.get("t1") === "t_rude";
          const usedGuess = this.placements.get("t2") === "t_guess";
          if (usedRude) {
            this.showFeedback(
              'Lady Pemberton gasps, looking even more indignant: "How impertinent! Accusing a customer solves nothing!" \u2014 Mr. Osei whispers: "Try an opening tone that shows respect and acknowledges both records."',
              false
            );
          } else if (usedGuess) {
            this.showFeedback(
              'Mr. Osei chuckles nervously: "A snowy owl? Lady Pemberton wants real facts from the order slip and fabric ledger!" Try matching the factual clue.',
              false
            );
          } else {
            this.showFeedback(
              "Almost! Check that each fragment sits in the right step: 1) Respectful Opening, 2) Shop Ledger Evidence, 3) Warm Resolution.",
              false
            );
          }
        } else if (this.mode === "ch4_voices") {
          const usedMyth = Array.from(this.placements.values()).includes("v_myth");
          if (usedMyth) {
            this.showFeedback(
              "Watch out for that misconception! Listen again to Maeve, Artie, and Dr. Mensah\u2014Britain has many distinct regional accents, and English in 1843 differed from modern British speech.",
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
            "One or more fragments do not match the context clues. Re-read the highlighted words carefully and click any placed card to swap it!",
            false
          );
        }
        return;
      }
      sound.play("discover", 0.85);
      if (this.mode === "ch2_message") {
        gameState.unlockPhrase("post_haste");
        gameState.unlockPhrase("fortnight");
        gameState.unlockPhrase("farthing");
        gameState.setStage("ch2_find_package");
        this.showFeedback(
          'Message Decoded! "Deliver the brass-bound parcel right away\u2014hidden beneath the bakery awning, worth far more than a quarter-penny!" Go check beneath the Bakery Awning!',
          true
        );
        setTimeout(() => this.close(), 1500);
      } else if (this.mode === "ch3_tailor") {
        gameState.unlockPhrase("indignant");
        gameState.unlockPhrase("impertinent");
        gameState.unlockPhrase("mirth");
        gameState.addItem("crank_handle");
        gameState.setStage("ch3_has_crank");
        this.showFeedback(
          'Lady Pemberton smiles warmly: "Oh! An ink smudge\u2014and my emerald coat is already finished! What joyful mirth!" Mr. Osei hands you the Brass Crank Handle!',
          true
        );
        setTimeout(() => this.close(), 1800);
      } else if (this.mode === "ch4_voices") {
        gameState.unlockPhrase("jumper_biscuit");
        gameState.unlockPhrase("queer_1843");
        gameState.unlockPhrase("benevolence");
        gameState.addItem("power_regulator");
        gameState.setStage("ch4_has_regulator");
        this.showFeedback(
          `Dr. Evelyn Mensah beams: "Brilliant linguistic detective work! You've earned the Power Regulator\u2014hurry back to Mr. Aldridge's workshop!"`,
          true
        );
        setTimeout(() => this.close(), 1800);
      } else if (this.mode === "ch5_cipher") {
        this.showFeedback(
          "Temporal Phrasebook Seal UNLOCKED! Pull the Master Portal Switch to return to 2026!",
          true
        );
        const cb = this.onCipherSuccess;
        setTimeout(() => {
          this.close();
          cb?.();
        }, 1100);
      }
    }
    showFeedback(msg, success) {
      this.feedbackEl.textContent = msg;
      this.feedbackEl.className = `puzzle-feedback ${success ? "success" : "error"}`;
    }
  };

  // src/ui/hudOverlay.ts
  var HudOverlayController = class {
    titleOverlay;
    titleNameInput;
    objectiveCard;
    objectiveText;
    chapterPill;
    locationPill;
    hudActions;
    inventoryBar;
    inventorySlots;
    controlsChip;
    phraseBadge;
    btnAudio;
    btnContinue;
    dialogueOverlay;
    dialoguePortraitWrap;
    dialoguePortraitImg;
    dialogueSpeakerName;
    dialogueSpeakerRole;
    dialogueVoiceBtn;
    dialogueStopBtn;
    dialogueText;
    dialogueSubtitlesOff;
    dialogueClue;
    dialogueChoices;
    activeDialoguePayload = null;
    phrasebookModal;
    phrasebookList;
    helpModal;
    audioModal;
    completeModal;
    completeSummary;
    toastBanner;
    portalFlash;
    // Audio settings controls
    sliderMaster;
    sliderMusic;
    sliderDialogue;
    sliderSfx;
    valMaster;
    valMusic;
    valDialogue;
    valSfx;
    btnAudioMute;
    btnAudioSubtitles;
    btnAudioReplayLast;
    toastTimer = 0;
    repairPanel;
    languagePuzzle;
    constructor() {
      this.titleOverlay = document.getElementById("title-overlay");
      this.titleNameInput = document.getElementById("title-name-input");
      this.objectiveCard = document.getElementById("objective-card");
      this.objectiveText = document.getElementById("objective-text");
      this.chapterPill = document.getElementById("chapter-pill");
      this.locationPill = document.getElementById("location-pill");
      this.hudActions = document.getElementById("hud-actions");
      this.inventoryBar = document.getElementById("inventory-bar");
      this.inventorySlots = document.getElementById("inventory-slots");
      this.controlsChip = document.getElementById("controls-chip");
      this.phraseBadge = document.getElementById("phrase-badge");
      this.btnAudio = document.getElementById("btn-audio-settings");
      this.btnContinue = document.getElementById("btn-continue-game");
      this.dialogueOverlay = document.getElementById("dialogue-overlay");
      this.dialoguePortraitWrap = document.getElementById("dialogue-portrait-wrap");
      this.dialoguePortraitImg = document.getElementById("dialogue-portrait-img");
      this.dialogueSpeakerName = document.getElementById("dialogue-speaker-name");
      this.dialogueSpeakerRole = document.getElementById("dialogue-speaker-role");
      this.dialogueVoiceBtn = document.getElementById("btn-dialogue-voice");
      this.dialogueStopBtn = document.getElementById("btn-dialogue-stop");
      this.dialogueText = document.getElementById("dialogue-text");
      this.dialogueSubtitlesOff = document.getElementById("dialogue-subtitles-off");
      this.dialogueClue = document.getElementById("dialogue-clue");
      this.dialogueChoices = document.getElementById("dialogue-choices");
      this.phrasebookModal = document.getElementById("phrasebook-modal");
      this.phrasebookList = document.getElementById("phrasebook-list");
      this.helpModal = document.getElementById("help-modal");
      this.audioModal = document.getElementById("audio-settings-modal");
      this.completeModal = document.getElementById("complete-modal");
      this.completeSummary = document.getElementById("complete-summary");
      this.toastBanner = document.getElementById("toast-banner");
      this.portalFlash = document.getElementById("portal-flash");
      this.sliderMaster = document.getElementById("slider-master-vol");
      this.sliderMusic = document.getElementById("slider-music-vol");
      this.sliderDialogue = document.getElementById("slider-dialogue-vol");
      this.sliderSfx = document.getElementById("slider-sfx-vol");
      this.valMaster = document.getElementById("val-master-vol");
      this.valMusic = document.getElementById("val-music-vol");
      this.valDialogue = document.getElementById("val-dialogue-vol");
      this.valSfx = document.getElementById("val-sfx-vol");
      this.btnAudioMute = document.getElementById("btn-audio-mute-toggle");
      this.btnAudioSubtitles = document.getElementById("btn-audio-subtitles-toggle");
      this.btnAudioReplayLast = document.getElementById("btn-audio-replay-last");
      this.repairPanel = new RepairPanelController();
      this.languagePuzzle = new LanguagePuzzleController();
      this.repairPanel.setCipherCallback((onSuccess) => {
        this.languagePuzzle.open("ch5_cipher", onSuccess);
      });
      if (this.titleNameInput && gameState.hasCustomized) {
        this.titleNameInput.value = gameState.customization.name;
      }
      this.bindUiEvents();
      this.bindStateEvents();
      this.syncAudioSettingsUi();
      this.updateAll();
    }
    commitTitleName() {
      if (!this.titleNameInput) return;
      const val = this.titleNameInput.value.trim();
      if (val) {
        gameState.setPlayerName(val);
      }
    }
    bindUiEvents() {
      document.getElementById("btn-start-game")?.addEventListener("click", () => {
        sound.unlock();
        sound.play("book_chime", 0.7);
        this.commitTitleName();
        this.titleOverlay.classList.add("hidden");
        gameState.startAdventure(false);
      });
      this.titleNameInput?.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          document.getElementById("btn-start-game")?.click();
        }
      });
      this.btnContinue.addEventListener("click", () => {
        sound.unlock();
        sound.play("book_chime", 0.7);
        this.commitTitleName();
        this.titleOverlay.classList.add("hidden");
        gameState.startAdventure(true);
      });
      document.getElementById("btn-phrasebook")?.addEventListener("click", () => {
        sound.unlock();
        sound.play("paper_rustle", 0.65);
        this.openPhrasebook();
      });
      document.getElementById("btn-close-phrasebook")?.addEventListener("click", () => {
        sound.play("ui_click");
        this.closeModals();
      });
      document.getElementById("btn-help")?.addEventListener("click", () => {
        sound.unlock();
        sound.play("ui_click");
        this.openHelp();
      });
      document.getElementById("btn-close-help")?.addEventListener("click", () => {
        sound.play("ui_click");
        this.closeModals();
      });
      document.getElementById("btn-help-ok")?.addEventListener("click", () => {
        sound.play("ui_click");
        this.closeModals();
      });
      document.getElementById("btn-reset-save")?.addEventListener("click", async () => {
        sound.play("ui_click");
        this.closeModals();
        await gameState.resetFresh(true);
        gameState.startAdventure(false);
      });
      this.btnAudio.addEventListener("click", () => {
        sound.unlock();
        sound.play("ui_click");
        this.openAudioSettings();
      });
      document.getElementById("btn-close-audio")?.addEventListener("click", () => {
        sound.play("ui_click");
        this.closeModals();
      });
      const onSliderInput = () => {
        sound.unlock();
        const next = sound.updateSettings({
          masterVolume: Number(this.sliderMaster.value) / 100,
          musicVolume: Number(this.sliderMusic.value) / 100,
          dialogueVolume: Number(this.sliderDialogue.value) / 100,
          sfxVolume: Number(this.sliderSfx.value) / 100
        });
        gameState.setAudioSettings(next);
        this.syncAudioSettingsUi();
      };
      this.sliderMaster.addEventListener("input", onSliderInput);
      this.sliderMusic.addEventListener("input", onSliderInput);
      this.sliderDialogue.addEventListener("input", onSliderInput);
      this.sliderSfx.addEventListener("input", onSliderInput);
      this.btnAudioMute.addEventListener("click", () => {
        sound.unlock();
        const next = sound.updateSettings({ muted: !sound.isMuted() });
        gameState.setAudioSettings(next);
        this.syncAudioSettingsUi();
      });
      this.btnAudioSubtitles.addEventListener("click", () => {
        sound.play("ui_click");
        const cur = gameState.audioSettings.subtitlesEnabled;
        const next = sound.updateSettings({ subtitlesEnabled: !cur });
        gameState.setAudioSettings(next);
        this.syncAudioSettingsUi();
        this.applySubtitleVisibility();
      });
      document.getElementById("btn-show-subtitles-inline")?.addEventListener("click", () => {
        sound.play("ui_click");
        const next = sound.updateSettings({ subtitlesEnabled: true });
        gameState.setAudioSettings(next);
        this.syncAudioSettingsUi();
        this.applySubtitleVisibility();
      });
      this.btnAudioReplayLast.addEventListener("click", () => {
        sound.unlock();
        if (!sound.hasLastDialogue()) {
          this.showToast("Speak with a character first to replay their dialogue!");
          return;
        }
        this.btnAudioReplayLast.textContent = "\u{1F50A} Speaking...";
        sound.replayLastDialogue(() => {
          this.btnAudioReplayLast.textContent = "\u{1F50A} Replay Last Dialogue";
        }, gameState.customization.preset);
      });
      document.getElementById("btn-audio-test-voice")?.addEventListener("click", () => {
        sound.unlock();
        sound.speakDialogue(
          "Mr. Aldridge",
          "Splendid! The Brass Chronometer acoustics are tuned and ready for 1843 London!",
          void 0,
          void 0,
          gameState.customization.preset
        );
      });
      this.dialogueVoiceBtn.addEventListener("click", () => {
        if (!this.activeDialoguePayload) return;
        this.playActiveDialogueVoice(this.activeDialoguePayload);
      });
      this.dialogueStopBtn.addEventListener("click", () => {
        sound.stopVoice();
        this.dialogueVoiceBtn.textContent = "\u{1F50A} Replay";
      });
      document.getElementById("btn-close-complete")?.addEventListener("click", () => {
        sound.play("ui_click");
        this.closeModals();
      });
      document.getElementById("btn-complete-explore")?.addEventListener("click", () => {
        sound.play("ui_click");
        this.closeModals();
      });
      document.getElementById("btn-complete-phrasebook")?.addEventListener("click", () => {
        sound.play("paper_rustle", 0.65);
        this.closeModals();
        this.openPhrasebook();
      });
      document.getElementById("btn-complete-replay")?.addEventListener("click", async () => {
        sound.play("book_chime");
        this.closeModals();
        await gameState.resetFresh(true);
        gameState.startAdventure(false);
      });
      window.addEventListener("keydown", (e) => {
        if (gameState.screen !== "playing") return;
        if (e.code === "Escape") {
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
        if (e.code === "KeyP") {
          sound.play("paper_rustle", 0.6);
          if (this.phrasebookModal.classList.contains("hidden")) this.openPhrasebook();
          else this.closeModals();
        } else if (e.code === "KeyH") {
          sound.play("ui_click");
          if (this.helpModal.classList.contains("hidden")) this.openHelp();
          else this.closeModals();
        } else if (e.code === "KeyM") {
          const next = sound.updateSettings({ muted: !sound.isMuted() });
          gameState.setAudioSettings(next);
          this.syncAudioSettingsUi();
          this.showToast(next.muted ? "Audio Muted (Subtitles Active)" : "Audio Unmuted");
        }
      });
    }
    bindStateEvents() {
      gameState.on("stateChange", () => this.updateAll());
      gameState.on("audioSettingsChanged", () => this.syncAudioSettingsUi());
      gameState.on("toast", (msg) => this.showToast(msg));
      gameState.on("phraseUnlocked", (entry) => {
        sound.play("discover", 0.75);
        this.showToast(`Phrasebook Unlocked: "${entry.term}" \u2014 ${entry.modernMeaning}`);
      });
      gameState.on("openDialogue", (payload) => this.showDialogue(payload));
      gameState.on("closeDialogue", () => {
        sound.stopVoice();
        this.activeDialoguePayload = null;
        this.dialogueOverlay.classList.add("hidden");
      });
      gameState.on("openPuzzle", (mode) => {
        this.languagePuzzle.open(mode);
      });
      gameState.on("openRepair", (mode) => {
        this.closeModals();
        this.repairPanel.open(mode);
      });
      gameState.on("closeRepair", () => {
        this.repairPanel.close();
      });
      gameState.on("triggerReturnTo2026", () => {
        this.triggerPortalFlash(() => {
          gameState.setLocation("study", 960);
          this.openCompleteModal();
        });
      });
    }
    syncAudioSettingsUi() {
      const s = gameState.audioSettings;
      this.sliderMaster.value = String(Math.round(s.masterVolume * 100));
      this.sliderMusic.value = String(Math.round(s.musicVolume * 100));
      this.sliderDialogue.value = String(Math.round(s.dialogueVolume * 100));
      this.sliderSfx.value = String(Math.round(s.sfxVolume * 100));
      this.valMaster.textContent = `${Math.round(s.masterVolume * 100)}%`;
      this.valMusic.textContent = `${Math.round(s.musicVolume * 100)}%`;
      this.valDialogue.textContent = `${Math.round(s.dialogueVolume * 100)}%`;
      this.valSfx.textContent = `${Math.round(s.sfxVolume * 100)}%`;
      this.btnAudioMute.textContent = s.muted ? "\u{1F507} Muted (Click to Unmute)" : "\u{1F50A} Mute All";
      this.btnAudioSubtitles.textContent = s.subtitlesEnabled ? "Subtitles: On" : "Subtitles: Off";
      this.btnAudio.textContent = s.muted ? "\u{1F507} Audio" : "\u{1F50A} Audio";
    }
    applySubtitleVisibility() {
      const subsOn = gameState.audioSettings.subtitlesEnabled;
      this.dialogueText.classList.toggle("hidden", !subsOn);
      this.dialogueSubtitlesOff.classList.toggle("hidden", subsOn);
    }
    triggerPortalFlash(onMidpoint) {
      sound.play("time_portal", 0.85);
      this.portalFlash.classList.add("active");
      setTimeout(() => {
        onMidpoint();
        setTimeout(() => {
          this.portalFlash.classList.remove("active");
        }, 320);
      }, 680);
    }
    updateAll() {
      const playing = gameState.screen === "playing";
      this.objectiveCard.classList.toggle("hidden", !playing);
      this.hudActions.classList.toggle("hidden", !playing);
      this.inventoryBar.classList.toggle("hidden", !playing);
      this.controlsChip.classList.toggle("hidden", !playing);
      if (!playing) {
        this.titleOverlay.classList.remove("hidden");
        this.btnContinue.classList.toggle("hidden", !gameState.hasSavedProgress);
      } else {
        this.titleOverlay.classList.add("hidden");
      }
      this.chapterPill.textContent = gameState.getChapterTitle();
      this.locationPill.textContent = gameState.getLocationLabel();
      this.objectiveText.textContent = gameState.getObjectiveText();
      this.phraseBadge.textContent = `${gameState.discoveredPhrases.length}/${PHRASEBOOK_ENTRIES.length}`;
      this.btnAudio.textContent = sound.isMuted() ? "\u{1F507} Audio" : "\u{1F50A} Audio";
      if (window.matchMedia?.("(pointer: coarse)").matches) {
        this.controlsChip.textContent = "Drag to look around  |  Tap glowing hotspots to interact";
      }
      this.renderInventory();
    }
    renderInventory() {
      this.inventorySlots.innerHTML = "";
      if (gameState.inventoryIds.length === 0) {
        const span = document.createElement("span");
        span.className = "inv-empty";
        span.textContent = gameState.installedParts.length > 0 ? `Installed: ${Math.min(4, gameState.installedParts.length)}/4 machine parts` : "Empty \u2014 explore to gather items";
        this.inventorySlots.appendChild(span);
        return;
      }
      for (const id of gameState.inventoryIds) {
        const item = ITEMS[id];
        if (!item) continue;
        const slot = document.createElement("button");
        slot.className = "inv-slot";
        slot.type = "button";
        slot.title = item.description;
        slot.innerHTML = `<img src="${item.iconPath}" alt="${item.name}" /><span>${item.name}</span>`;
        slot.addEventListener("click", () => {
          sound.play("ui_click");
          this.showToast(`${item.name}: ${item.description}`);
        });
        this.inventorySlots.appendChild(slot);
      }
    }
    playActiveDialogueVoice(payload) {
      const speechSource = payload.speechText || payload.textHtml;
      this.dialogueVoiceBtn.textContent = "\u{1F50A} Speaking...";
      sound.speakDialogue(
        payload.speaker,
        speechSource,
        payload.voiceUrl,
        () => {
          this.dialogueVoiceBtn.textContent = "\u{1F50A} Replay";
        },
        gameState.customization.preset
      );
    }
    showDialogue(payload) {
      sound.play("dialogue_blip", 0.35);
      this.activeDialoguePayload = payload;
      this.dialogueSpeakerName.textContent = payload.speaker;
      this.dialogueSpeakerRole.textContent = payload.role;
      this.dialogueSpeakerRole.classList.toggle("hidden", !payload.role);
      this.dialogueText.innerHTML = payload.textHtml;
      this.applySubtitleVisibility();
      this.dialogueVoiceBtn.classList.remove("hidden");
      this.dialogueStopBtn.classList.remove("hidden");
      this.playActiveDialogueVoice(payload);
      if (payload.portraitUrl) {
        this.dialoguePortraitWrap.classList.remove("hidden");
        this.dialoguePortraitImg.src = payload.portraitUrl;
        this.dialoguePortraitImg.alt = payload.speaker;
      } else {
        this.dialoguePortraitWrap.classList.add("hidden");
      }
      if (payload.clue) {
        this.dialogueClue.textContent = `Context Clue: ${payload.clue}`;
        this.dialogueClue.classList.remove("hidden");
      } else {
        this.dialogueClue.classList.add("hidden");
      }
      this.dialogueChoices.innerHTML = "";
      for (const choice of payload.choices) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.textContent = choice.label;
        btn.addEventListener("click", () => {
          sound.stopVoice();
          sound.play("ui_click", 0.5);
          choice.onSelect();
        });
        this.dialogueChoices.appendChild(btn);
      }
      this.dialogueOverlay.classList.remove("hidden");
    }
    openPhrasebook() {
      gameState.modalOpen = true;
      this.helpModal.classList.add("hidden");
      this.audioModal.classList.add("hidden");
      this.completeModal.classList.add("hidden");
      this.phrasebookList.innerHTML = "";
      for (const entry of PHRASEBOOK_ENTRIES) {
        const unlocked = gameState.discoveredPhrases.includes(entry.id);
        const card = document.createElement("div");
        card.className = `phrase-card ${unlocked ? "" : "locked"}`;
        if (unlocked) {
          card.innerHTML = `
          <div class="phrase-word">
            <span>${entry.term}</span>
            <span class="source-tag">Ch. ${entry.chapter} \xB7 ${entry.sourceLabel}</span>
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
      this.phrasebookModal.classList.remove("hidden");
    }
    openHelp() {
      gameState.modalOpen = true;
      this.phrasebookModal.classList.add("hidden");
      this.audioModal.classList.add("hidden");
      this.completeModal.classList.add("hidden");
      this.helpModal.classList.remove("hidden");
    }
    openAudioSettings() {
      gameState.modalOpen = true;
      this.phrasebookModal.classList.add("hidden");
      this.helpModal.classList.add("hidden");
      this.completeModal.classList.add("hidden");
      this.syncAudioSettingsUi();
      this.audioModal.classList.remove("hidden");
    }
    openCompleteModal() {
      gameState.modalOpen = true;
      this.phrasebookModal.classList.add("hidden");
      this.helpModal.classList.add("hidden");
      this.audioModal.classList.add("hidden");
      const count = gameState.discoveredPhrases.length;
      const playerName = gameState.customization.name;
      this.completeSummary.innerHTML = `
      <strong>Time Traveler:</strong> ${playerName} (7th Grade Scholar)<br/>
      <strong>All 5 Chapters Completed:</strong> Primary Brass Gear, Brass Screws, Brass Crank Handle, Power Regulator, and Final 2026 Calibration!<br/>
      <strong>Phrasebook Mastery:</strong> ${count} of ${PHRASEBOOK_ENTRIES.length} expressions &amp; <em>A Christmas Carol</em> vocabulary entries unlocked!
    `;
      this.completeModal.classList.remove("hidden");
    }
    closeModals() {
      gameState.modalOpen = false;
      this.phrasebookModal.classList.add("hidden");
      this.helpModal.classList.add("hidden");
      this.audioModal.classList.add("hidden");
      this.completeModal.classList.add("hidden");
    }
    showToast(msg) {
      this.toastBanner.textContent = msg;
      this.toastBanner.classList.add("visible");
      if (this.toastTimer) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.classList.remove("visible");
      }, 4e3);
    }
  };

  // src/main.ts
  async function boot() {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 600))
      ]);
    } catch {
    }
    await gameState.hydrate();
    sound.updateSettings(gameState.audioSettings);
    const hud = new HudOverlayController();
    const adventureScene = new AdventureScene();
    adventureScene.setHud(hud);
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#140d0a",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      audio: {
        noAudio: true
      },
      scene: [adventureScene]
    };
    const phaserGame = new import_phaser2.default.Game(config);
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.addEventListener("pagehide", () => {
      sound.close();
    });
    platform.registerAutoSave(() => ({
      lost_in_london_1843_v1: gameState.toSaveData()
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
            y: Math.round(gameState.playerY)
          }
        };
      },
      sim(seconds) {
        adventureScene.simStep(seconds);
      },
      pause() {
        phaserGame.scene.pause("AdventureScene");
      },
      resume() {
        phaserGame.scene.resume("AdventureScene");
      },
      openRepairForTest(mode = "gear") {
        gameState.screen = "playing";
        gameState.setLocation("workshop", 1080);
        gameState.openRepairPanel(mode);
      },
      jumpToLocation(loc) {
        gameState.screen = "playing";
        gameState.setLocation(loc, loc === "study" ? 460 : loc === "store" ? 1200 : 720);
      },
      setStageForTest(stage) {
        gameState.setStage(stage);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTFmMHpMVS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL0FkdmVudHVyZVNjZW5lLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9kYXRhL3N0b3J5RGF0YS50cyIsICIuLi9zcmMvc3RhdGUvZ2FtZVN0YXRlLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvc2NhbGVDb25maWcudHMiLCAiLi4vc3JjL3VpL3JlcGFpclBhbmVsLnRzIiwgIi4uL3NyYy91aS9sYW5ndWFnZVB1enpsZU1vZGFsLnRzIiwgIi4uL3NyYy91aS9odWRPdmVybGF5LnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBBZHZlbnR1cmVTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0FkdmVudHVyZVNjZW5lJztcbmltcG9ydCB7IEh1ZE92ZXJsYXlDb250cm9sbGVyIH0gZnJvbSAnLi91aS9odWRPdmVybGF5JztcbmltcG9ydCB7IGdhbWVTdGF0ZSB9IGZyb20gJy4vc3RhdGUvZ2FtZVN0YXRlJztcbmltcG9ydCB7IHNvdW5kIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBwbGF0Zm9ybSB9IGZyb20gJy4vcGxhdGZvcm0nO1xuaW1wb3J0IHsgTG9jYXRpb25JZCwgTWlzc2lvblN0YWdlLCBSZXBhaXJNb2RlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgUHJvbWlzZS5yYWNlKFtcbiAgICAgIGRvY3VtZW50LmZvbnRzLnJlYWR5LFxuICAgICAgbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHNldFRpbWVvdXQocmVzb2x2ZSwgNjAwKSksXG4gICAgXSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIHByb2NlZWRcbiAgfVxuXG4gIGF3YWl0IGdhbWVTdGF0ZS5oeWRyYXRlKCk7XG4gIHNvdW5kLnVwZGF0ZVNldHRpbmdzKGdhbWVTdGF0ZS5hdWRpb1NldHRpbmdzKTtcblxuICBjb25zdCBodWQgPSBuZXcgSHVkT3ZlcmxheUNvbnRyb2xsZXIoKTtcbiAgY29uc3QgYWR2ZW50dXJlU2NlbmUgPSBuZXcgQWR2ZW50dXJlU2NlbmUoKTtcbiAgYWR2ZW50dXJlU2NlbmUuc2V0SHVkKGh1ZCk7XG5cbiAgY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtcm9vdCcsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxNDBkMGEnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgYXVkaW86IHtcbiAgICAgIG5vQXVkaW86IHRydWUsXG4gICAgfSxcbiAgICBzY2VuZTogW2FkdmVudHVyZVNjZW5lXSxcbiAgfTtcblxuICBjb25zdCBwaGFzZXJHYW1lID0gbmV3IFBoYXNlci5HYW1lKGNvbmZpZyk7XG5cbiAgcGhhc2VyR2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gU2FmZSBhdWRpbyBjbGVhbnVwIG9uIHVubG9hZFxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB7XG4gICAgc291bmQuY2xvc2UoKTtcbiAgfSk7XG5cbiAgcGxhdGZvcm0ucmVnaXN0ZXJBdXRvU2F2ZSgoKSA9PiAoe1xuICAgIGxvc3RfaW5fbG9uZG9uXzE4NDNfdjE6IGdhbWVTdGF0ZS50b1NhdmVEYXRhKCksXG4gIH0pKTtcblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBzY3JlZW46IGdhbWVTdGF0ZS5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBnYW1lU3RhdGUuZ2V0U2NvcmUoKSxcbiAgICAgICAgbGl2ZXM6IDMsXG4gICAgICAgIGNoYXB0ZXI6IGdhbWVTdGF0ZS5nZXRDaGFwdGVyTnVtYmVyKCksXG4gICAgICAgIGxvY2F0aW9uOiBnYW1lU3RhdGUubG9jYXRpb24sXG4gICAgICAgIHN0YWdlOiBnYW1lU3RhdGUuc3RhZ2UsXG4gICAgICAgIGRpc2NvdmVyZWRQaHJhc2VzOiBnYW1lU3RhdGUuZGlzY292ZXJlZFBocmFzZXMubGVuZ3RoLFxuICAgICAgICBpbnZlbnRvcnlDb3VudDogZ2FtZVN0YXRlLmludmVudG9yeUlkcy5sZW5ndGgsXG4gICAgICAgIGluc3RhbGxlZFBhcnRzOiBnYW1lU3RhdGUuaW5zdGFsbGVkUGFydHMubGVuZ3RoLFxuICAgICAgICByZXBhaXJPcGVuOiBnYW1lU3RhdGUucmVwYWlyT3BlbixcbiAgICAgICAgZGlhbG9ndWVPcGVuOiBnYW1lU3RhdGUuZGlhbG9ndWVPcGVuLFxuICAgICAgICBjdXN0b21pemVyT3BlbjogZ2FtZVN0YXRlLmN1c3RvbWl6ZXJPcGVuLFxuICAgICAgICBwdXp6bGVPcGVuOiBnYW1lU3RhdGUucHV6emxlT3BlbixcbiAgICAgICAgcGxheWVyTmFtZTogZ2FtZVN0YXRlLmN1c3RvbWl6YXRpb24ubmFtZSxcbiAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgeDogTWF0aC5yb3VuZChnYW1lU3RhdGUucGxheWVyWCksXG4gICAgICAgICAgeTogTWF0aC5yb3VuZChnYW1lU3RhdGUucGxheWVyWSksXG4gICAgICAgIH0sXG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgYWR2ZW50dXJlU2NlbmUuc2ltU3RlcChzZWNvbmRzKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgcGhhc2VyR2FtZS5zY2VuZS5wYXVzZSgnQWR2ZW50dXJlU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHBoYXNlckdhbWUuc2NlbmUucmVzdW1lKCdBZHZlbnR1cmVTY2VuZScpO1xuICAgIH0sXG4gICAgb3BlblJlcGFpckZvclRlc3QobW9kZTogUmVwYWlyTW9kZSA9ICdnZWFyJykge1xuICAgICAgZ2FtZVN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIGdhbWVTdGF0ZS5zZXRMb2NhdGlvbignd29ya3Nob3AnLCAxMDgwKTtcbiAgICAgIGdhbWVTdGF0ZS5vcGVuUmVwYWlyUGFuZWwobW9kZSk7XG4gICAgfSxcbiAgICBqdW1wVG9Mb2NhdGlvbihsb2M6IExvY2F0aW9uSWQpIHtcbiAgICAgIGdhbWVTdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgICBnYW1lU3RhdGUuc2V0TG9jYXRpb24obG9jLCBsb2MgPT09ICdzdHVkeScgPyA0NjAgOiBsb2MgPT09ICdzdG9yZScgPyAxMjAwIDogNzIwKTtcbiAgICB9LFxuICAgIHNldFN0YWdlRm9yVGVzdChzdGFnZTogTWlzc2lvblN0YWdlKSB7XG4gICAgICBnYW1lU3RhdGUuc2V0U3RhZ2Uoc3RhZ2UpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGdhbWVTdGF0ZSB9IGZyb20gJy4uL3N0YXRlL2dhbWVTdGF0ZSc7XG5pbXBvcnQgeyBzb3VuZCB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IElURU1TLCBzaHVmZmxlQ2hvaWNlcyB9IGZyb20gJy4uL2RhdGEvc3RvcnlEYXRhJztcbmltcG9ydCB7XG4gIGdldENoYXJhY3RlclRhcmdldEhlaWdodCxcbiAgc2NhbGVGb3JIZWlnaHQsXG4gIFNDRU5FX1NDQUxFUyxcbn0gZnJvbSAnLi4vc2NhbGVDb25maWcnO1xuaW1wb3J0IHsgRGlhbG9ndWVDaG9pY2UsIExvY2F0aW9uSWQgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgdHlwZSB7IEh1ZE92ZXJsYXlDb250cm9sbGVyIH0gZnJvbSAnLi4vdWkvaHVkT3ZlcmxheSc7XG5cbmludGVyZmFjZSBJbnRlcmFjdGFibGUge1xuICBpZDogc3RyaW5nO1xuICBsYWJlbDogc3RyaW5nO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgbWFya2VyWTogbnVtYmVyO1xuICByYWRpdXM6IG51bWJlcjtcbiAgc3ByaXRlPzogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZSB8IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIG1hcmtlcjogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgb25JbnRlcmFjdDogKCkgPT4gdm9pZDtcbn1cblxuY29uc3QgV09STERfVyA9IDIwNDg7XG5jb25zdCBXT1JMRF9IID0gMTAyNDtcbmNvbnN0IFBBTl9TUEVFRCA9IDUyMDtcbmNvbnN0IEVER0VfUEFOX1NQRUVEID0gMzIwO1xuXG5leHBvcnQgY2xhc3MgQWR2ZW50dXJlU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHZpZXdYID0gNDYwO1xuICBwcml2YXRlIHRhcmdldFZpZXdYID0gNDYwO1xuICBwcml2YXRlIGdyb3VuZFkgPSA5MTI7XG4gIHByaXZhdGUgbWluV2Fsa1ggPSAxMjA7XG4gIHByaXZhdGUgbWF4V2Fsa1ggPSBXT1JMRF9XIC0gMTIwO1xuXG4gIHByaXZhdGUgaXNQb2ludGVyRG93biA9IGZhbHNlO1xuICBwcml2YXRlIGlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRYID0gMDtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRZID0gMDtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRWaWV3WCA9IDQ2MDtcbiAgcHJpdmF0ZSBoYXNQb2ludGVyTW92ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwb2ludGVyU2NyZWVuWCA9IDA7XG4gIHByaXZhdGUgcG9pbnRlclNjcmVlblkgPSAwO1xuXG4gIHByaXZhdGUgaW50ZXJhY3RhYmxlczogSW50ZXJhY3RhYmxlW10gPSBbXTtcbiAgcHJpdmF0ZSBsb2NhdGlvbk9iamVjdHM6IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10gPSBbXTtcbiAgcHJpdmF0ZSBwcm9tcHRDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHByb21wdEJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHByb21wdFRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBhY3RpdmVQcm9tcHRUYXJnZXQ6IEludGVyYWN0YWJsZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGhvdmVyZWRUYXJnZXQ6IEludGVyYWN0YWJsZSB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgcmV0aWNsZUNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgcmV0aWNsZVJpbmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcmV0aWNsZURvdCE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHByaXZhdGUgcmV0aWNsZVggPSA0NjA7XG4gIHByaXZhdGUgcmV0aWNsZVkgPSA1NjA7XG5cbiAgcHJpdmF0ZSBwYW5MZWZ0QnRuOiBIVE1MRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBhblJpZ2h0QnRuOiBIVE1MRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG9uUGFuTGVmdENsaWNrPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblBhblJpZ2h0Q2xpY2s/OiAoKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgY3Vyc29ycyE6IFBoYXNlci5UeXBlcy5JbnB1dC5LZXlib2FyZC5DdXJzb3JLZXlzO1xuICBwcml2YXRlIGtleUEhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICBwcml2YXRlIGtleUQhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICBwcml2YXRlIGtleUUhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICBwcml2YXRlIGtleVNwYWNlITogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlFbnRlciE6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG5cbiAgcHJpdmF0ZSBzdGVwVGltZXIgPSAwO1xuICBwcml2YXRlIHNub3dEb3RzOiB7IHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlOyB2eDogbnVtYmVyOyB2eTogbnVtYmVyIH1bXSA9IFtdO1xuICBwcml2YXRlIGxhbXBHbG93czogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSBtYWNoaW5lR2VhclNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbWFjaGluZUdsb3dTcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHN0ZWFtVGltZXIgPSAwO1xuICBwcml2YXRlIHN0ZWFtUHVmZnM6IHsgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7IHZ4OiBudW1iZXI7IHZ5OiBudW1iZXI7IGxpZmU6IG51bWJlciB9W10gPSBbXTtcblxuICBwcml2YXRlIGh1ZCE6IEh1ZE92ZXJsYXlDb250cm9sbGVyO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIGxvY2F0aW9uTGlzdGVuZXI/OiAobG9jOiBMb2NhdGlvbklkLCBzcGF3blg6IG51bWJlcikgPT4gdm9pZDtcbiAgcHJpdmF0ZSBzdGF0ZUxpc3RlbmVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0FkdmVudHVyZVNjZW5lJyB9KTtcbiAgfVxuXG4gIHNldEh1ZChodWQ6IEh1ZE92ZXJsYXlDb250cm9sbGVyKTogdm9pZCB7XG4gICAgdGhpcy5odWQgPSBodWQ7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfc3R1ZHlfMjAyNicsICdhc3NldHMvYmFja2dyb3VuZHMvYmdfc3R1ZHlfMjAyNi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX2xvbmRvbl9za3knLCAnYXNzZXRzL2JhY2tncm91bmRzL2JnX2xvbmRvbl9za3kucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19sb25kb25fc3RyZWV0JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9iZ19sb25kb25fc3RyZWV0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfd29ya3Nob3AnLCAnYXNzZXRzL2JhY2tncm91bmRzL2JnX3dvcmtzaG9wLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfZ2VuZXJhbF9zdG9yZScsICdhc3NldHMvYmFja2dyb3VuZHMvYmdfZ2VuZXJhbF9zdG9yZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX3RhaWxvcl9zaG9wJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9iZ190YWlsb3Jfc2hvcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX2xvbmRvbl9zcXVhcmUnLCAnYXNzZXRzL2JhY2tncm91bmRzL2JnX2xvbmRvbl9zcXVhcmUucG5nJyk7XG5cbiAgICAvLyBEaXZlcnNlIFZpY3RvcmlhbiBMb25kb24gTlBDc1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbnBjX3Jlc2lkZW50JywgJ2Fzc2V0cy9zcHJpdGVzL25wY19yZXNpZGVudC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ25wY19jbG9ja21ha2VyJywgJ2Fzc2V0cy9zcHJpdGVzL25wY19jbG9ja21ha2VyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbnBjX3Nob3BrZWVwZXInLCAnYXNzZXRzL3Nwcml0ZXMvbnBjX3Nob3BrZWVwZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCducGNfbmV3c2JveScsICdhc3NldHMvc3ByaXRlcy9ucGNfbmV3c2JveS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ25wY190YWlsb3InLCAnYXNzZXRzL3Nwcml0ZXMvbnBjX3RhaWxvci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ25wY19jdXN0b21lcicsICdhc3NldHMvc3ByaXRlcy9ucGNfY3VzdG9tZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCducGNfc2Nob2xhcicsICdhc3NldHMvc3ByaXRlcy9ucGNfc2Nob2xhci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ25wY19ib29rc3RhbGwnLCAnYXNzZXRzL3Nwcml0ZXMvbnBjX2Jvb2tzdGFsbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ25wY19wb3J0ZXInLCAnYXNzZXRzL3Nwcml0ZXMvbnBjX3BvcnRlci5wbmcnKTtcblxuICAgIC8vIFByb3BzICYgSXRlbXNcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Byb3BfYW50aXF1ZV9ib29rJywgJ2Fzc2V0cy9zcHJpdGVzL3Byb3BfYW50aXF1ZV9ib29rLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncHJvcF90aW1lX21hY2hpbmUnLCAnYXNzZXRzL3Nwcml0ZXMvcHJvcF90aW1lX21hY2hpbmUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdpdGVtX2JyYXNzX2dlYXInLCAnYXNzZXRzL3Nwcml0ZXMvaXRlbV9icmFzc19nZWFyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaWNvbl9wYXJjZWwnLCAnYXNzZXRzL3Nwcml0ZXMvaWNvbl9wYXJjZWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdwcm9wX3N0b3JlX2l0ZW1zJywgJ2Fzc2V0cy9zcHJpdGVzL3Byb3Bfc3RvcmVfaXRlbXNfNHgxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5jcmVhdGVQcm9jZWR1cmFsVGV4dHVyZXMoKTtcblxuICAgIHRoaXMuY3Vyc29ycyA9IHRoaXMuaW5wdXQua2V5Ym9hcmQhLmNyZWF0ZUN1cnNvcktleXMoKTtcbiAgICB0aGlzLmtleUEgPSB0aGlzLmlucHV0LmtleWJvYXJkIS5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkEpO1xuICAgIHRoaXMua2V5RCA9IHRoaXMuaW5wdXQua2V5Ym9hcmQhLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRCk7XG4gICAgdGhpcy5rZXlFID0gdGhpcy5pbnB1dC5rZXlib2FyZCEuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5FKTtcbiAgICB0aGlzLmtleVNwYWNlID0gdGhpcy5pbnB1dC5rZXlib2FyZCEuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TUEFDRSk7XG4gICAgdGhpcy5rZXlFbnRlciA9IHRoaXMuaW5wdXQua2V5Ym9hcmQhLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRU5URVIpO1xuXG4gICAgLy8gRmxvYXRpbmcgVmljdG9yaWFuIGhvdHNwb3QgbGFiZWxcbiAgICB0aGlzLnByb21wdENvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg1Mikuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5wcm9tcHRCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5wcm9tcHRUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzIwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmNGQ4JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICB0aGlzLnByb21wdENvbnRhaW5lci5hZGQoW3RoaXMucHJvbXB0QmcsIHRoaXMucHJvbXB0VGV4dF0pO1xuXG4gICAgLy8gU3VidGxlIGZpcnN0LXBlcnNvbiBicmFzcyBmb2N1cyByZXRpY2xlXG4gICAgdGhpcy5yZXRpY2xlQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDQ4KS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLnJldGljbGVSaW5nID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmRyYXdSZXRpY2xlUmluZyhmYWxzZSk7XG4gICAgdGhpcy5yZXRpY2xlRG90ID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDMsIDB4ZmZlOWE4LCAwLjkpO1xuICAgIHRoaXMucmV0aWNsZUNvbnRhaW5lci5hZGQoW3RoaXMucmV0aWNsZVJpbmcsIHRoaXMucmV0aWNsZURvdF0pO1xuXG4gICAgLy8gRWRnZS1hbmNob3JlZCBET00gcGFuIGNoZXZyb24gYnV0dG9uc1xuICAgIHRoaXMucGFuTGVmdEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGFuLWxlZnQnKTtcbiAgICB0aGlzLnBhblJpZ2h0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYW4tcmlnaHQnKTtcbiAgICB0aGlzLm9uUGFuTGVmdENsaWNrID0gKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuaXNJbnB1dEJsb2NrZWQoKSkgcmV0dXJuO1xuICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICB0aGlzLnRhcmdldFZpZXdYID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy50YXJnZXRWaWV3WCAtIDQyMCwgdGhpcy5taW5XYWxrWCwgdGhpcy5tYXhXYWxrWCk7XG4gICAgfTtcbiAgICB0aGlzLm9uUGFuUmlnaHRDbGljayA9ICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmlzSW5wdXRCbG9ja2VkKCkpIHJldHVybjtcbiAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgdGhpcy50YXJnZXRWaWV3WCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMudGFyZ2V0Vmlld1ggKyA0MjAsIHRoaXMubWluV2Fsa1gsIHRoaXMubWF4V2Fsa1gpO1xuICAgIH07XG4gICAgdGhpcy5wYW5MZWZ0QnRuPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRoaXMub25QYW5MZWZ0Q2xpY2spO1xuICAgIHRoaXMucGFuUmlnaHRCdG4/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgdGhpcy5vblBhblJpZ2h0Q2xpY2spO1xuXG4gICAgLy8gRmlyc3QtcGVyc29uIHBvaW50ZXIgbmF2aWdhdGlvbjogZHJhZyB0byBwYW4sIGNsaWNrL3RhcCBkaXJlY3RseSBvbiBob3RzcG90cyB0byBpbnRlcmFjdFxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5pc0lucHV0QmxvY2tlZCgpKSByZXR1cm47XG4gICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgIHRoaXMuaXNQb2ludGVyRG93biA9IHRydWU7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IHBvaW50ZXIueDtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IHBvaW50ZXIueTtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0Vmlld1ggPSB0aGlzLnZpZXdYO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHRoaXMuaGFzUG9pbnRlck1vdmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMucG9pbnRlclNjcmVlblggPSBwb2ludGVyLng7XG4gICAgICB0aGlzLnBvaW50ZXJTY3JlZW5ZID0gcG9pbnRlci55O1xuICAgICAgaWYgKHRoaXMuaXNJbnB1dEJsb2NrZWQoKSkge1xuICAgICAgICB0aGlzLmlzUG9pbnRlckRvd24gPSBmYWxzZTtcbiAgICAgICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmlzUG9pbnRlckRvd24gJiYgcG9pbnRlci5pc0Rvd24pIHtcbiAgICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFg7XG4gICAgICAgIGNvbnN0IGR5ID0gcG9pbnRlci55IC0gdGhpcy5kcmFnU3RhcnRZO1xuICAgICAgICBpZiAoIXRoaXMuaXNEcmFnZ2luZyAmJiBNYXRoLmh5cG90KGR4LCBkeSkgPiAxMCkge1xuICAgICAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuaXNEcmFnZ2luZykge1xuICAgICAgICAgIGNvbnN0IHpvb20gPSB0aGlzLmNhbWVyYXMubWFpbi56b29tIHx8IDE7XG4gICAgICAgICAgY29uc3QgbmV4dFggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLmRyYWdTdGFydFZpZXdYIC0gZHggLyB6b29tLCB0aGlzLm1pbldhbGtYLCB0aGlzLm1heFdhbGtYKTtcbiAgICAgICAgICB0aGlzLnZpZXdYID0gbmV4dFg7XG4gICAgICAgICAgdGhpcy50YXJnZXRWaWV3WCA9IG5leHRYO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGNvbnN0IHdhc0RyYWcgPSB0aGlzLmlzRHJhZ2dpbmc7XG4gICAgICB0aGlzLmlzUG9pbnRlckRvd24gPSBmYWxzZTtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgICAgaWYgKHRoaXMuaXNJbnB1dEJsb2NrZWQoKSB8fCB3YXNEcmFnKSByZXR1cm47XG5cbiAgICAgIGNvbnN0IHdvcmxkUHQgPSB0aGlzLmNhbWVyYXMubWFpbi5nZXRXb3JsZFBvaW50KHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICAgIGNvbnN0IGNsaWNrZWRUYXJnZXQgPSB0aGlzLmZpbmRJbnRlcmFjdGFibGVBdFdvcmxkUG9pbnQod29ybGRQdC54LCB3b3JsZFB0LnkpO1xuXG4gICAgICBpZiAoY2xpY2tlZFRhcmdldCkge1xuICAgICAgICB0aGlzLnRhcmdldFZpZXdYID0gUGhhc2VyLk1hdGguQ2xhbXAoY2xpY2tlZFRhcmdldC54LCB0aGlzLm1pbldhbGtYLCB0aGlzLm1heFdhbGtYKTtcbiAgICAgICAgY2xpY2tlZFRhcmdldC5vbkludGVyYWN0KCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnRhcmdldFZpZXdYID0gUGhhc2VyLk1hdGguQ2xhbXAod29ybGRQdC54LCB0aGlzLm1pbldhbGtYLCB0aGlzLm1heFdhbGtYKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cG91dHNpZGUnLCAoKSA9PiB7XG4gICAgICB0aGlzLmlzUG9pbnRlckRvd24gPSBmYWxzZTtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0Qm91bmRzKDAsIDAsIFdPUkxEX1csIFdPUkxEX0gpO1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhTGF5b3V0KCk7XG5cbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dCgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICB0aGlzLmJ1aWxkTG9jYXRpb24oZ2FtZVN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyA/ICdzdHJlZXQnIDogZ2FtZVN0YXRlLmxvY2F0aW9uLCBnYW1lU3RhdGUucGxheWVyWCk7XG5cbiAgICB0aGlzLmxvY2F0aW9uTGlzdGVuZXIgPSAobG9jOiBMb2NhdGlvbklkLCBzcGF3blg6IG51bWJlcikgPT4ge1xuICAgICAgdGhpcy5idWlsZExvY2F0aW9uKGxvYywgc3Bhd25YKTtcbiAgICB9O1xuICAgIHRoaXMuc3RhdGVMaXN0ZW5lciA9ICgpID0+IHtcbiAgICAgIHRoaXMuc3luY0R5bmFtaWNMb2NhdGlvblN0YXRlKCk7XG4gICAgfTtcbiAgICBnYW1lU3RhdGUub24oJ2xvY2F0aW9uQ2hhbmdlJywgdGhpcy5sb2NhdGlvbkxpc3RlbmVyKTtcbiAgICBnYW1lU3RhdGUub24oJ3N0YXRlQ2hhbmdlJywgdGhpcy5zdGF0ZUxpc3RlbmVyKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICBpZiAodGhpcy5sb2NhdGlvbkxpc3RlbmVyKSBnYW1lU3RhdGUub2ZmKCdsb2NhdGlvbkNoYW5nZScsIHRoaXMubG9jYXRpb25MaXN0ZW5lcik7XG4gICAgICBpZiAodGhpcy5zdGF0ZUxpc3RlbmVyKSBnYW1lU3RhdGUub2ZmKCdzdGF0ZUNoYW5nZScsIHRoaXMuc3RhdGVMaXN0ZW5lcik7XG4gICAgICBpZiAodGhpcy5vblBhbkxlZnRDbGljaykgdGhpcy5wYW5MZWZ0QnRuPy5yZW1vdmVFdmVudExpc3RlbmVyKCdjbGljaycsIHRoaXMub25QYW5MZWZ0Q2xpY2spO1xuICAgICAgaWYgKHRoaXMub25QYW5SaWdodENsaWNrKSB0aGlzLnBhblJpZ2h0QnRuPy5yZW1vdmVFdmVudExpc3RlbmVyKCdjbGljaycsIHRoaXMub25QYW5SaWdodENsaWNrKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JldGljbGVSaW5nKGZvY3VzZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5yZXRpY2xlUmluZztcbiAgICBnLmNsZWFyKCk7XG4gICAgY29uc3QgciA9IGZvY3VzZWQgPyAyMiA6IDEzO1xuICAgIGNvbnN0IGNvbG9yID0gZm9jdXNlZCA/IDB4ZjdkMjc2IDogMHhlOGM3ODA7XG4gICAgY29uc3QgYWxwaGEgPSBmb2N1c2VkID8gMC45MiA6IDAuNDI7XG4gICAgZy5saW5lU3R5bGUoZm9jdXNlZCA/IDIuNiA6IDEuOCwgY29sb3IsIGFscGhhKTtcbiAgICBnLnN0cm9rZUNpcmNsZSgwLCAwLCByKTtcbiAgICAvLyBGb3VyIHN1YnRsZSBicmFzcyBjb21wYXNzIHRpY2tzXG4gICAgY29uc3QgdGlja0luID0gciArIDM7XG4gICAgY29uc3QgdGlja091dCA9IHIgKyAoZm9jdXNlZCA/IDkgOiA1KTtcbiAgICBnLmxpbmVCZXR3ZWVuKDAsIC10aWNrSW4sIDAsIC10aWNrT3V0KTtcbiAgICBnLmxpbmVCZXR3ZWVuKDAsIHRpY2tJbiwgMCwgdGlja091dCk7XG4gICAgZy5saW5lQmV0d2VlbigtdGlja0luLCAwLCAtdGlja091dCwgMCk7XG4gICAgZy5saW5lQmV0d2Vlbih0aWNrSW4sIDAsIHRpY2tPdXQsIDApO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQcm9jZWR1cmFsVGV4dHVyZXMoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnc25vd19kb3QnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZjllZSwgMSk7XG4gICAgICBnLmZpbGxDaXJjbGUoOCwgOCwgNik7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnc25vd19kb3QnLCAxNiwgMTYpO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3BhcGVyX3NjcmFwJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLm1ha2UuZ3JhcGhpY3MoeyB4OiAwLCB5OiAwIH0pO1xuICAgICAgZy5maWxsU3R5bGUoMHhmNWU1YzIsIDEpO1xuICAgICAgZy5saW5lU3R5bGUoMywgMHg1YzNjMWUsIDEpO1xuICAgICAgZy5maWxsUm91bmRlZFJlY3QoNCwgNiwgNDQsIDM0LCA0KTtcbiAgICAgIGcuc3Ryb2tlUm91bmRlZFJlY3QoNCwgNiwgNDQsIDM0LCA0KTtcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4N2M0ZjJiLCAwLjgpO1xuICAgICAgZy5saW5lQmV0d2VlbigxMCwgMTYsIDQwLCAxNik7XG4gICAgICBnLmxpbmVCZXR3ZWVuKDEwLCAyNCwgMzYsIDI0KTtcbiAgICAgIGcubGluZUJldHdlZW4oMTAsIDMyLCAzMCwgMzIpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ3BhcGVyX3NjcmFwJywgNTIsIDQ2KTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdsYW1wX2dsb3cnKSkge1xuICAgICAgY29uc3QgY2FudmFzVGV4ID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoJ2xhbXBfZ2xvdycsIDI1NiwgMjU2KTtcbiAgICAgIGlmIChjYW52YXNUZXgpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gY2FudmFzVGV4LmdldENvbnRleHQoKTtcbiAgICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCgxMjgsIDEyOCwgOCwgMTI4LCAxMjgsIDEyOCk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDI1NSwgMjIwLCAxMjUsIDAuNjIpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNDUsICdyZ2JhKDI0NSwgMTc1LCA2NSwgMC4yNCknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMjQ1LCAxNjAsIDQ1LCAwKScpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIDI1NiwgMjU2KTtcbiAgICAgICAgY2FudmFzVGV4LnJlZnJlc2goKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhbWVyYUxheW91dCgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGNvbnN0IHpvb20gPSBNYXRoLm1heCh2aCAvIFdPUkxEX0gsIHZ3IC8gV09STERfVyk7XG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgY2FtLnNldEJvdW5kcygwLCAwLCBXT1JMRF9XLCBXT1JMRF9IKTtcbiAgICBjYW0uY2VudGVyT24odGhpcy52aWV3WCwgV09STERfSCAvIDIpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckxvY2F0aW9uKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3Qgb2JqIG9mIHRoaXMubG9jYXRpb25PYmplY3RzKSBvYmouZGVzdHJveSgpO1xuICAgIHRoaXMubG9jYXRpb25PYmplY3RzID0gW107XG4gICAgZm9yIChjb25zdCBpdGVtIG9mIHRoaXMuaW50ZXJhY3RhYmxlcykgaXRlbS5tYXJrZXIuZGVzdHJveSgpO1xuICAgIHRoaXMuaW50ZXJhY3RhYmxlcyA9IFtdO1xuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLnNub3dEb3RzKSBzLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgdGhpcy5zbm93RG90cyA9IFtdO1xuICAgIGZvciAoY29uc3QgbCBvZiB0aGlzLmxhbXBHbG93cykgbC5kZXN0cm95KCk7XG4gICAgdGhpcy5sYW1wR2xvd3MgPSBbXTtcbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RlYW1QdWZmcykgc3Quc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB0aGlzLnN0ZWFtUHVmZnMgPSBbXTtcbiAgICB0aGlzLm1hY2hpbmVHZWFyU3ByaXRlID0gbnVsbDtcbiAgICB0aGlzLm1hY2hpbmVHbG93U3ByaXRlID0gbnVsbDtcbiAgICB0aGlzLmFjdGl2ZVByb21wdFRhcmdldCA9IG51bGw7XG4gICAgdGhpcy5ob3ZlcmVkVGFyZ2V0ID0gbnVsbDtcbiAgICB0aGlzLmlzUG9pbnRlckRvd24gPSBmYWxzZTtcbiAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB0aGlzLnByb21wdENvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLnJldGljbGVDb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gIH1cblxuICBwcml2YXRlIGFkZEludGVyYWN0YWJsZShcbiAgICBpZDogc3RyaW5nLFxuICAgIGxhYmVsOiBzdHJpbmcsXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICByYWRpdXM6IG51bWJlcixcbiAgICBvbkludGVyYWN0OiAoKSA9PiB2b2lkLFxuICAgIHNwcml0ZT86IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGUgfCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2UgfCBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyLFxuICAgIG1hcmtlclk/OiBudW1iZXJcbiAgKTogSW50ZXJhY3RhYmxlIHtcbiAgICBjb25zdCBteSA9IG1hcmtlclkgPz8geSAtIE1hdGgubWluKDM0MCwgTWF0aC5tYXgoMjEwLCBTQ0VORV9TQ0FMRVNbZ2FtZVN0YXRlLmxvY2F0aW9uXT8uYWR1bHRIZWlnaHRQeCA/PyAyNzUpKTtcbiAgICBjb25zdCBtYXJrZXIgPSB0aGlzLmFkZFxuICAgICAgLmNpcmNsZSh4LCBteSwgOSwgMHhmN2QyNzYsIDAuOTIpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMi41LCAweDNiMjIwZClcbiAgICAgIC5zZXREZXB0aCgyOCk7XG4gICAgY29uc3QgZW50cnk6IEludGVyYWN0YWJsZSA9IHsgaWQsIGxhYmVsLCB4LCB5LCBtYXJrZXJZOiBteSwgcmFkaXVzLCBzcHJpdGUsIG1hcmtlciwgb25JbnRlcmFjdCB9O1xuICAgIHRoaXMuaW50ZXJhY3RhYmxlcy5wdXNoKGVudHJ5KTtcbiAgICByZXR1cm4gZW50cnk7XG4gIH1cblxuICBwcml2YXRlIHBsYWNlTnBjKFxuICAgIGxvYzogTG9jYXRpb25JZCxcbiAgICB4OiBudW1iZXIsXG4gICAgdGV4dHVyZUtleTogc3RyaW5nLFxuICAgIHJvbGU6ICdhZHVsdCcgfCAnY2hpbGQnLFxuICAgIGhlaWdodE1vZCA9IDEuMCxcbiAgICBkZXB0aCA9IDE2XG4gICk6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGUge1xuICAgIGNvbnN0IHRhcmdldEggPSBnZXRDaGFyYWN0ZXJUYXJnZXRIZWlnaHQobG9jLCByb2xlLCBoZWlnaHRNb2QpO1xuICAgIGNvbnN0IHNjID0gc2NhbGVGb3JIZWlnaHQodGV4dHVyZUtleSwgdGFyZ2V0SCk7XG4gICAgY29uc3Qgc3AgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZSh4LCBTQ0VORV9TQ0FMRVNbbG9jXS5ncm91bmRZLCB0ZXh0dXJlS2V5KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0U2NhbGUoc2MpXG4gICAgICAuc2V0RGVwdGgoZGVwdGgpO1xuICAgIHRoaXMubG9jYXRpb25PYmplY3RzLnB1c2goc3ApO1xuICAgIHJldHVybiBzcDtcbiAgfVxuXG4gIHB1YmxpYyBidWlsZExvY2F0aW9uKGxvYzogTG9jYXRpb25JZCwgc3Bhd25YOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmNsZWFyTG9jYXRpb24oKTtcbiAgICBjb25zdCBwcm9mID0gU0NFTkVfU0NBTEVTW2xvY107XG4gICAgdGhpcy5ncm91bmRZID0gcHJvZi5ncm91bmRZO1xuICAgIHRoaXMubWluV2Fsa1ggPSBwcm9mLm1pblg7XG4gICAgdGhpcy5tYXhXYWxrWCA9IHByb2YubWF4WDtcblxuICAgIGlmIChsb2MgPT09ICdzdHVkeScpIHtcbiAgICAgIHNvdW5kLnNldEFtYmllbmNlKCdpbnRlcmlvcicpO1xuICAgICAgdGhpcy5idWlsZFN0dWR5KCk7XG4gICAgfSBlbHNlIGlmIChsb2MgPT09ICdzdHJlZXQnKSB7XG4gICAgICBzb3VuZC5zZXRBbWJpZW5jZSgnb3V0ZG9vcicpO1xuICAgICAgdGhpcy5idWlsZFN0cmVldCgpO1xuICAgIH0gZWxzZSBpZiAobG9jID09PSAnd29ya3Nob3AnKSB7XG4gICAgICBzb3VuZC5zZXRBbWJpZW5jZSgnaW50ZXJpb3InKTtcbiAgICAgIHRoaXMuYnVpbGRXb3Jrc2hvcCgpO1xuICAgIH0gZWxzZSBpZiAobG9jID09PSAnc3RvcmUnKSB7XG4gICAgICBzb3VuZC5zZXRBbWJpZW5jZSgnaW50ZXJpb3InKTtcbiAgICAgIHRoaXMuYnVpbGRTdG9yZSgpO1xuICAgIH0gZWxzZSBpZiAobG9jID09PSAndGFpbG9yJykge1xuICAgICAgc291bmQuc2V0QW1iaWVuY2UoJ2ludGVyaW9yJyk7XG4gICAgICB0aGlzLmJ1aWxkVGFpbG9yU2hvcCgpO1xuICAgIH0gZWxzZSBpZiAobG9jID09PSAnc3F1YXJlJykge1xuICAgICAgc291bmQuc2V0QW1iaWVuY2UoJ291dGRvb3InKTtcbiAgICAgIHRoaXMuYnVpbGRNYXJrZXRTcXVhcmUoKTtcbiAgICB9XG5cbiAgICBjb25zdCBjbGFtcGVkWCA9IFBoYXNlci5NYXRoLkNsYW1wKHNwYXduWCwgdGhpcy5taW5XYWxrWCwgdGhpcy5tYXhXYWxrWCk7XG4gICAgdGhpcy52aWV3WCA9IGNsYW1wZWRYO1xuICAgIHRoaXMudGFyZ2V0Vmlld1ggPSBjbGFtcGVkWDtcbiAgICB0aGlzLnJldGljbGVYID0gY2xhbXBlZFg7XG4gICAgdGhpcy5yZXRpY2xlWSA9IHRoaXMuZ3JvdW5kWSAtIDIyMDtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5jZW50ZXJPbih0aGlzLnZpZXdYLCBXT1JMRF9IIC8gMik7XG4gICAgdGhpcy5zeW5jRHluYW1pY0xvY2F0aW9uU3RhdGUoKTtcbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09IExPQ0FUSU9OIEJVSUxERVJTIChQUk9QRVJMWSBTQ0FMRUQhKSA9PT09PT09PT09PT09PT09PVxuXG4gIHByaXZhdGUgYnVpbGRTdHVkeSgpOiB2b2lkIHtcbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdiZ19zdHVkeV8yMDI2Jykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDApO1xuICAgIHRoaXMubG9jYXRpb25PYmplY3RzLnB1c2goYmcpO1xuXG4gICAgLy8gRGVzayB0b3Agc2l0cyBhcm91bmQgeSA9IDYwNSBpbiB0aGUgcmVnZW5lcmF0ZWQgc3R1ZHk7IGJvb2sgaXMgfjU2cHggdGFsbCAofjEwJSBhZHVsdCBoZWlnaHQhKVxuICAgIGNvbnN0IGJvb2tTY2FsZSA9IHNjYWxlRm9ySGVpZ2h0KCdwcm9wX2FudGlxdWVfYm9vaycsIDU2KTtcbiAgICBjb25zdCBib29rR2xvdyA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMTYzNSwgNTk1LCAnbGFtcF9nbG93JylcbiAgICAgIC5zZXRTY2FsZSgwLjk1KVxuICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAuc2V0RGVwdGgoOSk7XG4gICAgY29uc3QgYm9vayA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMTYzNSwgNjAyLCAncHJvcF9hbnRpcXVlX2Jvb2snKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0U2NhbGUoYm9va1NjYWxlKVxuICAgICAgLnNldERlcHRoKDEwKTtcbiAgICB0aGlzLmxvY2F0aW9uT2JqZWN0cy5wdXNoKGJvb2tHbG93LCBib29rKTtcbiAgICB0aGlzLmxhbXBHbG93cy5wdXNoKGJvb2tHbG93KTtcblxuICAgIHRoaXMuYWRkSW50ZXJhY3RhYmxlKCdzdHVkeV9zaGVsdmVzJywgJ0luc3BlY3QgQm9va3NoZWx2ZXMnLCA2MjAsIHRoaXMuZ3JvdW5kWSwgMTY1LCAoKSA9PlxuICAgICAgdGhpcy5pbnNwZWN0U3R1ZHlTaGVsdmVzKCksIHVuZGVmaW5lZCwgNTAwXG4gICAgKTtcbiAgICB0aGlzLmFkZEludGVyYWN0YWJsZSgnc3R1ZHlfd2luZG93JywgJ0xvb2sgb3V0IFNub3d5IFdpbmRvdycsIDEyNDUsIHRoaXMuZ3JvdW5kWSwgMTU1LCAoKSA9PlxuICAgICAgdGhpcy5pbnNwZWN0U3R1ZHlXaW5kb3coKSwgdW5kZWZpbmVkLCA0ODBcbiAgICApO1xuICAgIHRoaXMuYWRkSW50ZXJhY3RhYmxlKFxuICAgICAgJ2FudGlxdWVfYm9vaycsXG4gICAgICBnYW1lU3RhdGUuc3RhZ2UgPT09ICdjaDVfcmV0dXJuZWRfMjAyNidcbiAgICAgICAgPyAnQWRtaXJlIFF1aWV0IDE4NDMgQm9vaydcbiAgICAgICAgOiAnSW5zcGVjdCBHbG93aW5nIEFudGlxdWUgQm9vayAoMTg0MyknLFxuICAgICAgMTYzNSxcbiAgICAgIHRoaXMuZ3JvdW5kWSxcbiAgICAgIDE5MCxcbiAgICAgICgpID0+IHRoaXMuaW50ZXJhY3RBbnRpcXVlQm9vaygpLFxuICAgICAgYm9vayxcbiAgICAgIDUxNVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkU3RyZWV0KCk6IHZvaWQge1xuICAgIGNvbnN0IHNreSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ2JnX2xvbmRvbl9za3knKVxuICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgLnNldFNjcm9sbEZhY3RvcigwLjMsIDEpXG4gICAgICAuc2V0RGVwdGgoMCk7XG4gICAgY29uc3Qgc3RyZWV0ID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2JnX2xvbmRvbl9zdHJlZXQnKS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMSk7XG4gICAgdGhpcy5sb2NhdGlvbk9iamVjdHMucHVzaChza3ksIHN0cmVldCk7XG5cbiAgICBmb3IgKGNvbnN0IGx4IG9mIFszMDgsIDEwODhdKSB7XG4gICAgICBjb25zdCBnbG93ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGx4LCA1MDUsICdsYW1wX2dsb3cnKVxuICAgICAgICAuc2V0U2NhbGUoMS44KVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldERlcHRoKDE0KTtcbiAgICAgIHRoaXMubG9jYXRpb25PYmplY3RzLnB1c2goZ2xvdyk7XG4gICAgICB0aGlzLmxhbXBHbG93cy5wdXNoKGdsb3cpO1xuICAgIH1cblxuICAgIHRoaXMuc3Bhd25Tbm93KDY1KTtcblxuICAgIC8vIE1yLiBCYXJuYWJ5ICgxMDAlIGFkdWx0IGhlaWdodCA9IDI1NnB4KVxuICAgIGNvbnN0IHJlc2lkZW50ID0gdGhpcy5wbGFjZU5wYygnc3RyZWV0JywgMTAxNSwgJ25wY19yZXNpZGVudCcsICdhZHVsdCcsIDEuMCwgMTUpO1xuICAgIGNvbnN0IGxhbnRlcm5HbG93ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSg5NzIsIHRoaXMuZ3JvdW5kWSAtIDk2LCAnbGFtcF9nbG93JylcbiAgICAgIC5zZXRTY2FsZSgwLjcyKVxuICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAuc2V0RGVwdGgoMTYpO1xuICAgIHRoaXMubG9jYXRpb25PYmplY3RzLnB1c2gobGFudGVybkdsb3cpO1xuICAgIHRoaXMubGFtcEdsb3dzLnB1c2gobGFudGVybkdsb3cpO1xuXG4gICAgLy8gVG9ieSB0aGUgTmV3c3BhcGVyIEJveSAoNzAlIGFkdWx0IGhlaWdodCA9IDE3OXB4IFx1MjAxNCBjbGVhcmx5IGEgeW91bmcgMTAteWVhci1vbGQhKVxuICAgIGNvbnN0IG5ld3Nib3kgPSB0aGlzLnBsYWNlTnBjKCdzdHJlZXQnLCA0NDUsICducGNfbmV3c2JveScsICdjaGlsZCcsIDEuMCwgMTYpO1xuXG4gICAgLy8gQ2hhcHRlciAyIHNjYXR0ZXJlZCBtZXNzYWdlIHNjcmFwcyAocHJvcG9ydGlvbmF0ZSB+MzRweCBwYXBlciBzY3JhcHMhKVxuICAgIGNvbnN0IHNjcmFwUG9zaXRpb25zOiB7IGlkOiBzdHJpbmc7IHg6IG51bWJlcjsgbGFiZWw6IHN0cmluZyB9W10gPSBbXG4gICAgICB7IGlkOiAnc2NyYXBfMScsIHg6IDI1NSwgbGFiZWw6ICdQaWNrIFVwIFRvcm4gU2NyYXAgKGJ5IEdhc2xhbXApJyB9LFxuICAgICAgeyBpZDogJ3NjcmFwXzInLCB4OiA4NTUsIGxhYmVsOiAnUGljayBVcCBUb3JuIFNjcmFwIChieSBDbG9ja21ha2VyIFdpbmRvdyknIH0sXG4gICAgICB7IGlkOiAnc2NyYXBfMycsIHg6IDE2ODUsIGxhYmVsOiAnUGljayBVcCBUb3JuIFNjcmFwIChieSBTdG9yZSBXaW5kb3cpJyB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCBzYyBvZiBzY3JhcFBvc2l0aW9ucykge1xuICAgICAgY29uc3Qgc3AgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2Uoc2MueCwgdGhpcy5ncm91bmRZIC0gNiwgJ3BhcGVyX3NjcmFwJylcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAgIC5zZXRTY2FsZSgwLjc1KVxuICAgICAgICAuc2V0RGVwdGgoMTcpO1xuICAgICAgdGhpcy5sb2NhdGlvbk9iamVjdHMucHVzaChzcCk7XG4gICAgICB0aGlzLmFkZEludGVyYWN0YWJsZShcbiAgICAgICAgc2MuaWQsXG4gICAgICAgIHNjLmxhYmVsLFxuICAgICAgICBzYy54LFxuICAgICAgICB0aGlzLmdyb3VuZFksXG4gICAgICAgIDEyNSxcbiAgICAgICAgKCkgPT4gdGhpcy5jb2xsZWN0U3RyZWV0U2NyYXAoc2MuaWQpLFxuICAgICAgICBzcCxcbiAgICAgICAgdGhpcy5ncm91bmRZIC0gNzVcbiAgICAgICk7XG4gICAgfVxuXG4gICAgLy8gQ2hhcHRlciAyIEhpZGRlbiBCcmFzcy1Cb3VuZCBQYWNrYWdlIHVuZGVyIEJha2VyeSBBd25pbmdcbiAgICBjb25zdCBoaWRkZW5Qa2cgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDE4MjUsIHRoaXMuZ3JvdW5kWSAtIDgsICdpY29uX3BhcmNlbCcpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgIC5zZXRTY2FsZSgwLjU2KVxuICAgICAgLnNldERlcHRoKDE3KTtcbiAgICB0aGlzLmxvY2F0aW9uT2JqZWN0cy5wdXNoKGhpZGRlblBrZyk7XG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoXG4gICAgICAnY2gyX2hpZGRlbl9wYWNrYWdlJyxcbiAgICAgICdQaWNrIFVwIEhpZGRlbiBCcmFzcy1Cb3VuZCBQYWNrYWdlJyxcbiAgICAgIDE4MjUsXG4gICAgICB0aGlzLmdyb3VuZFksXG4gICAgICAxMzUsXG4gICAgICAoKSA9PiB0aGlzLmNvbGxlY3RIaWRkZW5QYWNrYWdlKCksXG4gICAgICBoaWRkZW5Qa2csXG4gICAgICB0aGlzLmdyb3VuZFkgLSA4NVxuICAgICk7XG5cbiAgICAvLyBEb29ycyAmIFN0cmVldCBJbnRlcmFjdGFibGVzXG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoXG4gICAgICAnZG9vcl90YWlsb3InLFxuICAgICAgXCJFbnRlciBNci4gT3NlaSdzIFRhaWxvciBTaG9wXCIsXG4gICAgICAxNjgsXG4gICAgICB0aGlzLmdyb3VuZFksXG4gICAgICAxMzUsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHNvdW5kLnBsYXkoJ2Rvb3Jfb3BlbicsIDAuNjUpO1xuICAgICAgICBzb3VuZC5wbGF5KCdzaG9wX2JlbGwnLCAwLjU4KTtcbiAgICAgICAgZ2FtZVN0YXRlLnNldExvY2F0aW9uKCd0YWlsb3InLCAyNzApO1xuICAgICAgfSxcbiAgICAgIHVuZGVmaW5lZCxcbiAgICAgIDYyNVxuICAgICk7XG5cbiAgICB0aGlzLmFkZEludGVyYWN0YWJsZShcbiAgICAgICducGNfdG9ieScsXG4gICAgICAnU3BlYWsgd2l0aCBUb2J5IChOZXdzcGFwZXIgQm95KScsXG4gICAgICA0NDUsXG4gICAgICB0aGlzLmdyb3VuZFksXG4gICAgICAxNDUsXG4gICAgICAoKSA9PiB0aGlzLnRhbGtUb05ld3Nib3koKSxcbiAgICAgIG5ld3Nib3ksXG4gICAgICB0aGlzLmdyb3VuZFkgLSAyMDVcbiAgICApO1xuXG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoXG4gICAgICAnZG9vcl93b3Jrc2hvcCcsXG4gICAgICBcIkVudGVyIENsb2NrbWFrZXIncyBXb3Jrc2hvcFwiLFxuICAgICAgNjg1LFxuICAgICAgdGhpcy5ncm91bmRZLFxuICAgICAgMTM1LFxuICAgICAgKCkgPT4ge1xuICAgICAgICBzb3VuZC5wbGF5KCdkb29yX29wZW4nLCAwLjcpO1xuICAgICAgICBnYW1lU3RhdGUuc2V0TG9jYXRpb24oJ3dvcmtzaG9wJywgMjQwKTtcbiAgICAgIH0sXG4gICAgICB1bmRlZmluZWQsXG4gICAgICA2MjVcbiAgICApO1xuXG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoXG4gICAgICAnbnBjX2Jhcm5hYnknLFxuICAgICAgJ1NwZWFrIHdpdGggTXIuIEJhcm5hYnknLFxuICAgICAgMTAxNSxcbiAgICAgIHRoaXMuZ3JvdW5kWSxcbiAgICAgIDE1MCxcbiAgICAgICgpID0+IHRoaXMudGFsa1RvQmFybmFieSgpLFxuICAgICAgcmVzaWRlbnQsXG4gICAgICB0aGlzLmdyb3VuZFkgLSAyODVcbiAgICApO1xuXG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoXG4gICAgICAnZG9vcl9zdG9yZScsXG4gICAgICAnRW50ZXIgVmljdG9yaWFuIEdlbmVyYWwgU3RvcmUnLFxuICAgICAgMTQ3NSxcbiAgICAgIHRoaXMuZ3JvdW5kWSxcbiAgICAgIDE0MCxcbiAgICAgICgpID0+IHtcbiAgICAgICAgc291bmQucGxheSgnZG9vcl9vcGVuJywgMC42NSk7XG4gICAgICAgIHNvdW5kLnBsYXkoJ3Nob3BfYmVsbCcsIDAuNjIpO1xuICAgICAgICBnYW1lU3RhdGUuc2V0TG9jYXRpb24oJ3N0b3JlJywgMTc2MCk7XG4gICAgICB9LFxuICAgICAgdW5kZWZpbmVkLFxuICAgICAgNjM1XG4gICAgKTtcblxuICAgIHRoaXMuYWRkSW50ZXJhY3RhYmxlKFxuICAgICAgJ2V4aXRfdG9fc3F1YXJlJyxcbiAgICAgICdXYWxrIEVhc3QgdG8gQ292ZW50IE1hcmtldCBTcXVhcmUgXHUyMTkyJyxcbiAgICAgIDE5MzUsXG4gICAgICB0aGlzLmdyb3VuZFksXG4gICAgICAxMzUsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHNvdW5kLnBsYXkoJ3VpX2NsaWNrJyk7XG4gICAgICAgIGdhbWVTdGF0ZS5zZXRMb2NhdGlvbignc3F1YXJlJywgMjIwKTtcbiAgICAgIH0sXG4gICAgICB1bmRlZmluZWQsXG4gICAgICA2NzBcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFdvcmtzaG9wKCk6IHZvaWQge1xuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2JnX3dvcmtzaG9wJykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDApO1xuICAgIHRoaXMubG9jYXRpb25PYmplY3RzLnB1c2goYmcpO1xuXG4gICAgZm9yIChjb25zdCBbbHgsIGx5XSBvZiBbXG4gICAgICBbNTIwLCAyMzBdLFxuICAgICAgWzEwNzUsIDIyNV0sXG4gICAgICBbMTUyMCwgMjI1XSxcbiAgICBdKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGx4LCBseSwgJ2xhbXBfZ2xvdycpXG4gICAgICAgIC5zZXRTY2FsZSgxLjUpXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgICAuc2V0RGVwdGgoOCk7XG4gICAgICB0aGlzLmxvY2F0aW9uT2JqZWN0cy5wdXNoKGcpO1xuICAgICAgdGhpcy5sYW1wR2xvd3MucHVzaChnKTtcbiAgICB9XG5cbiAgICAvLyBQcm9wZXJseSBzY2FsZWQgVGltZSBNYWNoaW5lICh+NDI1cHggdGFsbCA9IH4xMTAlIG9mIE1yLiBBbGRyaWRnZSdzIDM4OHB4IGFkdWx0IGhlaWdodCEpXG4gICAgY29uc3QgbWFjaGluZVNjYWxlID0gc2NhbGVGb3JIZWlnaHQoJ3Byb3BfdGltZV9tYWNoaW5lJywgNDI1KTtcbiAgICBjb25zdCBtYWNoaW5lID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgxMDgwLCB0aGlzLmdyb3VuZFkgLSAyLCAncHJvcF90aW1lX21hY2hpbmUnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0U2NhbGUobWFjaGluZVNjYWxlKVxuICAgICAgLnNldERlcHRoKDEyKTtcbiAgICB0aGlzLm1hY2hpbmVHbG93U3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgxMDgwLCB0aGlzLmdyb3VuZFkgLSAyMDUsICdsYW1wX2dsb3cnKVxuICAgICAgLnNldFNjYWxlKDEuNylcbiAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgLnNldERlcHRoKDEzKVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMubWFjaGluZUdlYXJTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDEwODAsIHRoaXMuZ3JvdW5kWSAtIDIxMCwgJ2l0ZW1fYnJhc3NfZ2VhcicpXG4gICAgICAuc2V0U2NhbGUoMC4zOClcbiAgICAgIC5zZXREZXB0aCgxNClcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLmxvY2F0aW9uT2JqZWN0cy5wdXNoKG1hY2hpbmUsIHRoaXMubWFjaGluZUdsb3dTcHJpdGUsIHRoaXMubWFjaGluZUdlYXJTcHJpdGUpO1xuXG4gICAgLy8gTXIuIEFsZHJpZGdlICgxMDAlIGFkdWx0IGhlaWdodCA9IDM4OHB4ISlcbiAgICBjb25zdCBjbG9ja21ha2VyID0gdGhpcy5wbGFjZU5wYygnd29ya3Nob3AnLCAxNDgwLCAnbnBjX2Nsb2NrbWFrZXInLCAnYWR1bHQnLCAxLjAsIDE1KTtcblxuICAgIHRoaXMuYWRkSW50ZXJhY3RhYmxlKCdleGl0X3dvcmtzaG9wJywgJ0V4aXQgdG8gTG9uZG9uIFN0cmVldCcsIDE5MCwgdGhpcy5ncm91bmRZLCAxNTAsICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ3VpX2NsaWNrJyk7XG4gICAgICBnYW1lU3RhdGUuc2V0TG9jYXRpb24oJ3N0cmVldCcsIDY4NSk7XG4gICAgfSwgdW5kZWZpbmVkLCA1NDApO1xuXG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoXG4gICAgICAndGltZV9tYWNoaW5lJyxcbiAgICAgICdJbnNwZWN0IFRpbWUgTWFjaGluZScsXG4gICAgICAxMDgwLFxuICAgICAgdGhpcy5ncm91bmRZLFxuICAgICAgMTk1LFxuICAgICAgKCkgPT4gdGhpcy5pbnRlcmFjdFRpbWVNYWNoaW5lKCksXG4gICAgICBtYWNoaW5lLFxuICAgICAgNDQwXG4gICAgKTtcblxuICAgIHRoaXMuYWRkSW50ZXJhY3RhYmxlKFxuICAgICAgJ25wY19jbG9ja21ha2VyJyxcbiAgICAgICdTcGVhayB3aXRoIE1yLiBBbGRyaWRnZScsXG4gICAgICAxNDgwLFxuICAgICAgdGhpcy5ncm91bmRZLFxuICAgICAgMTY1LFxuICAgICAgKCkgPT4gdGhpcy50YWxrVG9DbG9ja21ha2VyKCksXG4gICAgICBjbG9ja21ha2VyLFxuICAgICAgdGhpcy5ncm91bmRZIC0gNDEwXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRTdG9yZSgpOiB2b2lkIHtcbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdiZ19nZW5lcmFsX3N0b3JlJykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDApO1xuICAgIHRoaXMubG9jYXRpb25PYmplY3RzLnB1c2goYmcpO1xuXG4gICAgY29uc3QgZmlyZUdsb3cgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDIzNSwgNzAwLCAnbGFtcF9nbG93JylcbiAgICAgIC5zZXRTY2FsZSgyLjEpXG4gICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgIC5zZXREZXB0aCg4KTtcbiAgICB0aGlzLmxvY2F0aW9uT2JqZWN0cy5wdXNoKGZpcmVHbG93KTtcbiAgICB0aGlzLmxhbXBHbG93cy5wdXNoKGZpcmVHbG93KTtcblxuICAgIC8vIFByb3Blcmx5IHNjYWxlZCBoYW5kaGVsZCBzdG9yZSBpdGVtcyAofjYyLTc0cHggdGFsbCA9IH4xNCUgb2YgYWR1bHQgaGVpZ2h0ISlcbiAgICBjb25zdCBpdGVtU2NhbGUgPSBzY2FsZUZvckhlaWdodCgncHJvcF9zdG9yZV9pdGVtcycsIDY4KTtcbiAgICBjb25zdCBzY3V0dGxlID0gdGhpcy5hZGRcbiAgICAgIC5zcHJpdGUoMTM1LCB0aGlzLmdyb3VuZFkgLSA2MiwgJ3Byb3Bfc3RvcmVfaXRlbXMnLCAxKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0U2NhbGUoaXRlbVNjYWxlKVxuICAgICAgLnNldERlcHRoKDEyKTtcbiAgICBjb25zdCBwYXJjZWwgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZSg0MjUsIHRoaXMuZ3JvdW5kWSAtIDY1LCAncHJvcF9zdG9yZV9pdGVtcycsIDApXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgIC5zZXRTY2FsZShpdGVtU2NhbGUpXG4gICAgICAuc2V0RGVwdGgoMTIpO1xuICAgIGNvbnN0IGNhbmRsZSA9IHRoaXMuYWRkXG4gICAgICAuc3ByaXRlKDgxNSwgNjE4LCAncHJvcF9zdG9yZV9pdGVtcycsIDMpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgIC5zZXRTY2FsZShpdGVtU2NhbGUgKiAwLjk1KVxuICAgICAgLnNldERlcHRoKDEyKTtcbiAgICBjb25zdCBsZWRnZXIgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZSgxNTQ1LCA1ODAsICdwcm9wX3N0b3JlX2l0ZW1zJywgMilcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgLnNldFNjYWxlKGl0ZW1TY2FsZSlcbiAgICAgIC5zZXREZXB0aCgxMik7XG5cbiAgICAvLyBNcnMuIFdoaXRha2VyICgxMDAlIGFkdWx0IGhlaWdodCA9IDQ3MnB4IFx1MjAxNCBjb3VudGVyIGlzIHJpZ2h0IGF0IGhlciB3YWlzdCEpXG4gICAgY29uc3Qgc2hvcGtlZXBlciA9IHRoaXMucGxhY2VOcGMoJ3N0b3JlJywgMTE3NSwgJ25wY19zaG9wa2VlcGVyJywgJ2FkdWx0JywgMC45OCwgMTUpO1xuICAgIHRoaXMubG9jYXRpb25PYmplY3RzLnB1c2goc2N1dHRsZSwgcGFyY2VsLCBjYW5kbGUsIGxlZGdlcik7XG5cbiAgICB0aGlzLmFkZEludGVyYWN0YWJsZSgnc3RvcmVfc2N1dHRsZScsICdJbnNwZWN0IENvYWwgU2N1dHRsZScsIDEzNSwgdGhpcy5ncm91bmRZLCAxMzAsICgpID0+XG4gICAgICB0aGlzLmluc3BlY3RTdG9yZUl0ZW0oJ3NjdXR0bGUnKSwgc2N1dHRsZSwgNzUwXG4gICAgKTtcbiAgICB0aGlzLmFkZEludGVyYWN0YWJsZSgnc3RvcmVfcGFyY2VsJywgJ0luc3BlY3QgUGFyY2VsIGJ5IEhlYXJ0aCcsIDQyNSwgdGhpcy5ncm91bmRZLCAxMzUsICgpID0+XG4gICAgICB0aGlzLmluc3BlY3RTdG9yZUl0ZW0oJ3BhcmNlbCcpLCBwYXJjZWwsIDc1MFxuICAgICk7XG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoJ3N0b3JlX2NhbmRsZScsICdJbnNwZWN0IEJyYXNzIENhbmRsZXN0aWNrJywgODE1LCB0aGlzLmdyb3VuZFksIDE0MCwgKCkgPT5cbiAgICAgIHRoaXMuaW5zcGVjdFN0b3JlSXRlbSgnY2FuZGxlc3RpY2snKSwgY2FuZGxlLCA1MjBcbiAgICApO1xuICAgIHRoaXMuYWRkSW50ZXJhY3RhYmxlKCducGNfc2hvcGtlZXBlcicsICdTcGVhayB3aXRoIE1ycy4gV2hpdGFrZXInLCAxMTc1LCB0aGlzLmdyb3VuZFksIDE2NSwgKCkgPT5cbiAgICAgIHRoaXMudGFsa1RvU2hvcGtlZXBlcigpLCBzaG9wa2VlcGVyLCB0aGlzLmdyb3VuZFkgLSA0OTBcbiAgICApO1xuICAgIHRoaXMuYWRkSW50ZXJhY3RhYmxlKCdzdG9yZV9sZWRnZXInLCAnSW5zcGVjdCBDb3VudGluZy1Ib3VzZSBMZWRnZXInLCAxNTQ1LCB0aGlzLmdyb3VuZFksIDE1MCwgKCkgPT5cbiAgICAgIHRoaXMuaW5zcGVjdFN0b3JlSXRlbSgnbGVkZ2VyJyksIGxlZGdlciwgNDg1XG4gICAgKTtcbiAgICB0aGlzLmFkZEludGVyYWN0YWJsZSgnZXhpdF9zdG9yZScsICdFeGl0IHRvIExvbmRvbiBTdHJlZXQnLCAxODY1LCB0aGlzLmdyb3VuZFksIDE1NSwgKCkgPT4ge1xuICAgICAgc291bmQucGxheSgndWlfY2xpY2snKTtcbiAgICAgIGdhbWVTdGF0ZS5zZXRMb2NhdGlvbignc3RyZWV0JywgMTQ3NSk7XG4gICAgfSwgdW5kZWZpbmVkLCA0MjApO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFRhaWxvclNob3AoKTogdm9pZCB7XG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYmdfdGFpbG9yX3Nob3AnKS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMCk7XG4gICAgdGhpcy5sb2NhdGlvbk9iamVjdHMucHVzaChiZyk7XG5cbiAgICBmb3IgKGNvbnN0IFtseCwgbHldIG9mIFtcbiAgICAgIFs1MTUsIDI0NV0sXG4gICAgICBbMTAyMCwgMjQ1XSxcbiAgICAgIFsxNTIwLCAyNDVdLFxuICAgIF0pIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UobHgsIGx5LCAnbGFtcF9nbG93JylcbiAgICAgICAgLnNldFNjYWxlKDEuNClcbiAgICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAgIC5zZXREZXB0aCg4KTtcbiAgICAgIHRoaXMubG9jYXRpb25PYmplY3RzLnB1c2goZyk7XG4gICAgICB0aGlzLmxhbXBHbG93cy5wdXNoKGcpO1xuICAgIH1cblxuICAgIC8vIE1yLiBTYW11ZWwgT3NlaSAoQmxhY2sgQnJpdGlzaCBNYXN0ZXIgVGFpbG9yLCAxMDAlIGFkdWx0IGhlaWdodCA9IDQ3OHB4KVxuICAgIGNvbnN0IHRhaWxvciA9IHRoaXMucGxhY2VOcGMoJ3RhaWxvcicsIDEyNDUsICducGNfdGFpbG9yJywgJ2FkdWx0JywgMS4wMiwgMTYpO1xuICAgIC8vIExhZHkgQ2xhcmEgUGVtYmVydG9uIChTb3V0aCBBc2lhbiBWaWN0b3JpYW4gR2VudGxld29tYW4sIDk3JSBhZHVsdCBoZWlnaHQgPSA0NjRweClcbiAgICBjb25zdCBjdXN0b21lciA9IHRoaXMucGxhY2VOcGMoJ3RhaWxvcicsIDY4NSwgJ25wY19jdXN0b21lcicsICdhZHVsdCcsIDAuOTcsIDE2KTtcblxuICAgIC8vIEluc3BlY3RhYmxlIE9yZGVyIFNsaXAgb24gdGhlIHdhaXN0LWhpZ2ggY3V0dGluZyB0YWJsZSAoeSA9IDYzNSlcbiAgICBjb25zdCBvcmRlclNsaXAgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDk2NSwgNjM1LCAncGFwZXJfc2NyYXAnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0U2NhbGUoMS4wNSlcbiAgICAgIC5zZXREZXB0aCgxNCk7XG4gICAgLy8gSW5zcGVjdGFibGUgU3dhdGNoIExlZGdlciBvbiByaWdodCBjb3VudGVyICh5ID0gNjIwKVxuICAgIGNvbnN0IHN3YXRjaExlZGdlciA9IHRoaXMuYWRkXG4gICAgICAuc3ByaXRlKDE2MDAsIDYyMiwgJ3Byb3Bfc3RvcmVfaXRlbXMnLCAyKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0U2NhbGUoc2NhbGVGb3JIZWlnaHQoJ3Byb3Bfc3RvcmVfaXRlbXMnLCA2NikpXG4gICAgICAuc2V0RGVwdGgoMTQpO1xuICAgIHRoaXMubG9jYXRpb25PYmplY3RzLnB1c2gob3JkZXJTbGlwLCBzd2F0Y2hMZWRnZXIpO1xuXG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoJ2V4aXRfdGFpbG9yJywgJ0V4aXQgdG8gTG9uZG9uIFN0cmVldCcsIDIwMCwgdGhpcy5ncm91bmRZLCAxNTAsICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ3VpX2NsaWNrJyk7XG4gICAgICBnYW1lU3RhdGUuc2V0TG9jYXRpb24oJ3N0cmVldCcsIDE4MCk7XG4gICAgfSwgdW5kZWZpbmVkLCA0MzApO1xuXG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoXG4gICAgICAnbnBjX2N1c3RvbWVyJyxcbiAgICAgICdTcGVhayB3aXRoIExhZHkgQ2xhcmEgUGVtYmVydG9uJyxcbiAgICAgIDY4NSxcbiAgICAgIHRoaXMuZ3JvdW5kWSxcbiAgICAgIDE2NSxcbiAgICAgICgpID0+IHRoaXMudGFsa1RvQ3VzdG9tZXIoKSxcbiAgICAgIGN1c3RvbWVyLFxuICAgICAgdGhpcy5ncm91bmRZIC0gNDkwXG4gICAgKTtcblxuICAgIHRoaXMuYWRkSW50ZXJhY3RhYmxlKFxuICAgICAgJ3RhaWxvcl9vcmRlcl9zbGlwJyxcbiAgICAgICdJbnNwZWN0IFNtdWRnZWQgT3JkZXIgU2xpcCcsXG4gICAgICA5NjUsXG4gICAgICB0aGlzLmdyb3VuZFksXG4gICAgICAxNDAsXG4gICAgICAoKSA9PiB0aGlzLmluc3BlY3RUYWlsb3JDbHVlKCdvcmRlcl9zbGlwJyksXG4gICAgICBvcmRlclNsaXAsXG4gICAgICA1NDVcbiAgICApO1xuXG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoXG4gICAgICAnbnBjX3RhaWxvcicsXG4gICAgICAnU3BlYWsgd2l0aCBNci4gU2FtdWVsIE9zZWknLFxuICAgICAgMTI0NSxcbiAgICAgIHRoaXMuZ3JvdW5kWSxcbiAgICAgIDE2NSxcbiAgICAgICgpID0+IHRoaXMudGFsa1RvVGFpbG9yKCksXG4gICAgICB0YWlsb3IsXG4gICAgICB0aGlzLmdyb3VuZFkgLSA1MDVcbiAgICApO1xuXG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoXG4gICAgICAndGFpbG9yX2ZhYnJpY19sZWRnZXInLFxuICAgICAgJ0luc3BlY3QgRmFicmljIFN3YXRjaCBMZWRnZXInLFxuICAgICAgMTYwMCxcbiAgICAgIHRoaXMuZ3JvdW5kWSxcbiAgICAgIDE0NSxcbiAgICAgICgpID0+IHRoaXMuaW5zcGVjdFRhaWxvckNsdWUoJ2ZhYnJpY19sZWRnZXInKSxcbiAgICAgIHN3YXRjaExlZGdlcixcbiAgICAgIDUzMFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkTWFya2V0U3F1YXJlKCk6IHZvaWQge1xuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2JnX2xvbmRvbl9zcXVhcmUnKS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMCk7XG4gICAgdGhpcy5sb2NhdGlvbk9iamVjdHMucHVzaChiZyk7XG5cbiAgICBmb3IgKGNvbnN0IGx4IG9mIFsxNDAsIDEyOTAsIDE5MDBdKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGx4LCA1MTUsICdsYW1wX2dsb3cnKVxuICAgICAgICAuc2V0U2NhbGUoMS42KVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldERlcHRoKDEwKTtcbiAgICAgIHRoaXMubG9jYXRpb25PYmplY3RzLnB1c2goZyk7XG4gICAgICB0aGlzLmxhbXBHbG93cy5wdXNoKGcpO1xuICAgIH1cblxuICAgIHRoaXMuc3Bhd25Tbm93KDcwKTtcblxuICAgIC8vIFRocmVlIGRpdmVyc2UgTG9uZG9uIHJlc2lkZW50cyBpbiBDb3ZlbnQgTWFya2V0IFNxdWFyZSAoYWxsIH4xMDAlIGFkdWx0IGhlaWdodCA9IDI3NHB4KVxuICAgIGNvbnN0IG1hZXZlID0gdGhpcy5wbGFjZU5wYygnc3F1YXJlJywgNTIwLCAnbnBjX2Jvb2tzdGFsbCcsICdhZHVsdCcsIDAuOTcsIDE2KTtcbiAgICBjb25zdCBhcnRpZSA9IHRoaXMucGxhY2VOcGMoJ3NxdWFyZScsIDEwNTAsICducGNfcG9ydGVyJywgJ2FkdWx0JywgMS4wMywgMTYpO1xuICAgIGNvbnN0IGV2ZWx5biA9IHRoaXMucGxhY2VOcGMoJ3NxdWFyZScsIDE1OTAsICducGNfc2Nob2xhcicsICdhZHVsdCcsIDAuOTksIDE2KTtcblxuICAgIHRoaXMuYWRkSW50ZXJhY3RhYmxlKFxuICAgICAgJ2V4aXRfc3F1YXJlX3dlc3QnLFxuICAgICAgJ1x1MjE5MCBSZXR1cm4gV2VzdCB0byBMb25kb24gU3RyZWV0JyxcbiAgICAgIDE1NSxcbiAgICAgIHRoaXMuZ3JvdW5kWSxcbiAgICAgIDE0MCxcbiAgICAgICgpID0+IHtcbiAgICAgICAgc291bmQucGxheSgndWlfY2xpY2snKTtcbiAgICAgICAgZ2FtZVN0YXRlLnNldExvY2F0aW9uKCdzdHJlZXQnLCAxODYwKTtcbiAgICAgIH0sXG4gICAgICB1bmRlZmluZWQsXG4gICAgICA2NzBcbiAgICApO1xuXG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoXG4gICAgICAnbnBjX21hZXZlJyxcbiAgICAgIFwiU3BlYWsgd2l0aCBNYWV2ZSBPJ0Nvbm5vciAoQm9va3N0YWxsKVwiLFxuICAgICAgNTIwLFxuICAgICAgdGhpcy5ncm91bmRZLFxuICAgICAgMTU1LFxuICAgICAgKCkgPT4gdGhpcy50YWxrVG9NYWV2ZSgpLFxuICAgICAgbWFldmUsXG4gICAgICB0aGlzLmdyb3VuZFkgLSAyOTVcbiAgICApO1xuXG4gICAgdGhpcy5hZGRJbnRlcmFjdGFibGUoXG4gICAgICAnbnBjX2FydGllJyxcbiAgICAgICdTcGVhayB3aXRoIEFydGh1ciBcIkFydGllXCIgRmluY2ggKFBvcnRlciknLFxuICAgICAgMTA1MCxcbiAgICAgIHRoaXMuZ3JvdW5kWSxcbiAgICAgIDE1NSxcbiAgICAgICgpID0+IHRoaXMudGFsa1RvQXJ0aWUoKSxcbiAgICAgIGFydGllLFxuICAgICAgdGhpcy5ncm91bmRZIC0gMzA1XG4gICAgKTtcblxuICAgIHRoaXMuYWRkSW50ZXJhY3RhYmxlKFxuICAgICAgJ25wY19ldmVseW4nLFxuICAgICAgJ1NwZWFrIHdpdGggRHIuIEV2ZWx5biBNZW5zYWggKFNjaG9sYXIpJyxcbiAgICAgIDE1OTAsXG4gICAgICB0aGlzLmdyb3VuZFksXG4gICAgICAxNjAsXG4gICAgICAoKSA9PiB0aGlzLnRhbGtUb0V2ZWx5bigpLFxuICAgICAgZXZlbHluLFxuICAgICAgdGhpcy5ncm91bmRZIC0gMzAwXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Tbm93KGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGZsYWtlID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKE1hdGgucmFuZG9tKCkgKiBXT1JMRF9XLCBNYXRoLnJhbmRvbSgpICogV09STERfSCwgJ3Nub3dfZG90JylcbiAgICAgICAgLnNldFNjYWxlKDAuMjUgKyBNYXRoLnJhbmRvbSgpICogMC40NSlcbiAgICAgICAgLnNldEFscGhhKDAuMzUgKyBNYXRoLnJhbmRvbSgpICogMC41KVxuICAgICAgICAuc2V0RGVwdGgoMzUpO1xuICAgICAgdGhpcy5zbm93RG90cy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBmbGFrZSxcbiAgICAgICAgdng6IC0xOCAtIE1hdGgucmFuZG9tKCkgKiAyNixcbiAgICAgICAgdnk6IDM4ICsgTWF0aC5yYW5kb20oKSAqIDQ4LFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jRHluYW1pY0xvY2F0aW9uU3RhdGUoKTogdm9pZCB7XG4gICAgaWYgKGdhbWVTdGF0ZS5sb2NhdGlvbiA9PT0gJ3dvcmtzaG9wJykge1xuICAgICAgY29uc3QgaGFzR2VhciA9IGdhbWVTdGF0ZS5pc1BhcnRJbnN0YWxsZWQoJ2JyYXNzX2dlYXInKTtcbiAgICAgIGlmICh0aGlzLm1hY2hpbmVHZWFyU3ByaXRlKSB0aGlzLm1hY2hpbmVHZWFyU3ByaXRlLnNldFZpc2libGUoaGFzR2Vhcik7XG4gICAgICBpZiAodGhpcy5tYWNoaW5lR2xvd1Nwcml0ZSkgdGhpcy5tYWNoaW5lR2xvd1Nwcml0ZS5zZXRWaXNpYmxlKGhhc0dlYXIpO1xuICAgICAgY29uc3QgdG0gPSB0aGlzLmludGVyYWN0YWJsZXMuZmluZCgoaSkgPT4gaS5pZCA9PT0gJ3RpbWVfbWFjaGluZScpO1xuICAgICAgaWYgKHRtKSB7XG4gICAgICAgIGlmIChnYW1lU3RhdGUuc3RhZ2UgPT09ICdoYXNfYnJhc3NfZ2VhcicpIHRtLmxhYmVsID0gJ0luc3RhbGwgUHJpbWFyeSBCcmFzcyBHZWFyJztcbiAgICAgICAgZWxzZSBpZiAoZ2FtZVN0YXRlLnN0YWdlID09PSAnY2gyX2hhc19zY3Jld3MnKSB0bS5sYWJlbCA9ICdJbnN0YWxsICYgVGlnaHRlbiBCcmFzcyBTY3Jld3MnO1xuICAgICAgICBlbHNlIGlmIChnYW1lU3RhdGUuc3RhZ2UgPT09ICdjaDNfaGFzX2NyYW5rJykgdG0ubGFiZWwgPSAnQXR0YWNoICYgVHVybiBDcmFuayBIYW5kbGUnO1xuICAgICAgICBlbHNlIGlmIChnYW1lU3RhdGUuc3RhZ2UgPT09ICdjaDRfaGFzX3JlZ3VsYXRvcicpIHRtLmxhYmVsID0gJ0luc3RhbGwgJiBCYWxhbmNlIFBvd2VyIFJlZ3VsYXRvcic7XG4gICAgICAgIGVsc2UgaWYgKGdhbWVTdGF0ZS5zdGFnZSA9PT0gJ2NoNV9maW5hbF9jYWxpYnJhdGlvbicpIHRtLmxhYmVsID0gJ0JlZ2luIEZpbmFsIENhbGlicmF0aW9uIChCYWNrIHRvIDIwMjYhKSc7XG4gICAgICAgIGVsc2UgdG0ubGFiZWwgPSAnSW5zcGVjdCBUaW1lIE1hY2hpbmUnO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoZ2FtZVN0YXRlLmxvY2F0aW9uID09PSAnc3RvcmUnKSB7XG4gICAgICBjb25zdCBtYXA6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gICAgICAgIHN0b3JlX3BhcmNlbDogJ3BhcmNlbCcsXG4gICAgICAgIHN0b3JlX3NjdXR0bGU6ICdzY3V0dGxlJyxcbiAgICAgICAgc3RvcmVfbGVkZ2VyOiAnbGVkZ2VyJyxcbiAgICAgICAgc3RvcmVfY2FuZGxlOiAnY2FuZGxlc3RpY2snLFxuICAgICAgfTtcbiAgICAgIGZvciAoY29uc3QgaXQgb2YgdGhpcy5pbnRlcmFjdGFibGVzKSB7XG4gICAgICAgIGNvbnN0IGl0ZW1JZCA9IG1hcFtpdC5pZF07XG4gICAgICAgIGlmICghaXRlbUlkKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgcGFzdFRhc2sxID0gIVsnc3R1ZHlfaW5zcGVjdCcsICdzdHJlZXRfYXJyaXZlJywgJ3N0cmVldF90YWxrZWRfcmVzaWRlbnQnLCAnd29ya3Nob3BfbWV0X2Nsb2NrbWFrZXInLCAnc3RvcmVfdGFza18xJ10uaW5jbHVkZXMoZ2FtZVN0YXRlLnN0YWdlKTtcbiAgICAgICAgY29uc3QgcGFzdFRhc2syID0gcGFzdFRhc2sxICYmIGdhbWVTdGF0ZS5zdGFnZSAhPT0gJ3N0b3JlX3Rhc2tfMic7XG4gICAgICAgIGNvbnN0IHBhc3RUYXNrMyA9IHBhc3RUYXNrMiAmJiBnYW1lU3RhdGUuc3RhZ2UgIT09ICdzdG9yZV90YXNrXzMnO1xuICAgICAgICBjb25zdCBwaWNrZWQgPVxuICAgICAgICAgIGdhbWVTdGF0ZS5oYXNJdGVtKGl0ZW1JZCkgfHxcbiAgICAgICAgICAoaXRlbUlkID09PSAncGFyY2VsJyAmJiBwYXN0VGFzazEpIHx8XG4gICAgICAgICAgKGl0ZW1JZCA9PT0gJ2xlZGdlcicgJiYgcGFzdFRhc2syKSB8fFxuICAgICAgICAgIChpdGVtSWQgPT09ICdjYW5kbGVzdGljaycgJiYgcGFzdFRhc2szKTtcbiAgICAgICAgaWYgKGl0LnNwcml0ZSkgaXQuc3ByaXRlLnNldFZpc2libGUoIXBpY2tlZCk7XG4gICAgICAgIGl0Lm1hcmtlci5zZXRWaXNpYmxlKCFwaWNrZWQpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoZ2FtZVN0YXRlLmxvY2F0aW9uID09PSAnc3RyZWV0Jykge1xuICAgICAgY29uc3Qgc2hvd1NjcmFwcyA9IGdhbWVTdGF0ZS5zdGFnZSA9PT0gJ2NoMl9maW5kX3NjcmFwcyc7XG4gICAgICBmb3IgKGNvbnN0IHNjSWQgb2YgWydzY3JhcF8xJywgJ3NjcmFwXzInLCAnc2NyYXBfMyddKSB7XG4gICAgICAgIGNvbnN0IGl0ID0gdGhpcy5pbnRlcmFjdGFibGVzLmZpbmQoKHgpID0+IHguaWQgPT09IHNjSWQpO1xuICAgICAgICBpZiAoIWl0KSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgdmlzaWJsZSA9IHNob3dTY3JhcHMgJiYgIWdhbWVTdGF0ZS5jb2xsZWN0ZWRTY3JhcHMuaW5jbHVkZXMoc2NJZCk7XG4gICAgICAgIGlmIChpdC5zcHJpdGUpIGl0LnNwcml0ZS5zZXRWaXNpYmxlKHZpc2libGUpO1xuICAgICAgICBpdC5tYXJrZXIuc2V0VmlzaWJsZSh2aXNpYmxlKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHBrZyA9IHRoaXMuaW50ZXJhY3RhYmxlcy5maW5kKCh4KSA9PiB4LmlkID09PSAnY2gyX2hpZGRlbl9wYWNrYWdlJyk7XG4gICAgICBpZiAocGtnKSB7XG4gICAgICAgIGNvbnN0IHNob3dQa2cgPSBnYW1lU3RhdGUuc3RhZ2UgPT09ICdjaDJfZmluZF9wYWNrYWdlJyAmJiAhZ2FtZVN0YXRlLmhhc0l0ZW0oJ2hpZGRlbl9wYWNrYWdlJyk7XG4gICAgICAgIGlmIChwa2cuc3ByaXRlKSBwa2cuc3ByaXRlLnNldFZpc2libGUoc2hvd1BrZyk7XG4gICAgICAgIHBrZy5tYXJrZXIuc2V0VmlzaWJsZShzaG93UGtnKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGlzSW5wdXRCbG9ja2VkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiAoXG4gICAgICBnYW1lU3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHxcbiAgICAgIGdhbWVTdGF0ZS5kaWFsb2d1ZU9wZW4gfHxcbiAgICAgIGdhbWVTdGF0ZS5yZXBhaXJPcGVuIHx8XG4gICAgICBnYW1lU3RhdGUubW9kYWxPcGVuIHx8XG4gICAgICBnYW1lU3RhdGUuY3VzdG9taXplck9wZW4gfHxcbiAgICAgIGdhbWVTdGF0ZS5wdXp6bGVPcGVuXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgZmluZEludGVyYWN0YWJsZUF0V29ybGRQb2ludCh3eDogbnVtYmVyLCB3eTogbnVtYmVyKTogSW50ZXJhY3RhYmxlIHwgbnVsbCB7XG4gICAgbGV0IGJlc3Q6IEludGVyYWN0YWJsZSB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0U2NvcmUgPSBJbmZpbml0eTtcblxuICAgIGZvciAoY29uc3QgaXRlbSBvZiB0aGlzLmludGVyYWN0YWJsZXMpIHtcbiAgICAgIGlmICghaXRlbS5tYXJrZXIudmlzaWJsZSkgY29udGludWU7XG5cbiAgICAgIGxldCBoaXQgPSBmYWxzZTtcbiAgICAgIGlmIChpdGVtLnNwcml0ZSAmJiAnZ2V0Qm91bmRzJyBpbiBpdGVtLnNwcml0ZSkge1xuICAgICAgICBjb25zdCBiID0gaXRlbS5zcHJpdGUuZ2V0Qm91bmRzKCk7XG4gICAgICAgIGlmICh3eCA+PSBiLmxlZnQgLSAyNCAmJiB3eCA8PSBiLnJpZ2h0ICsgMjQgJiYgd3kgPj0gYi50b3AgLSAyNCAmJiB3eSA8PSBiLmJvdHRvbSArIDI0KSB7XG4gICAgICAgICAgaGl0ID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayBnbG93aW5nIG1hcmtlciBjaXJjbGUgaGl0XG4gICAgICBjb25zdCBkTWFya2VyID0gTWF0aC5oeXBvdCh3eCAtIGl0ZW0ueCwgd3kgLSBpdGVtLm1hcmtlci55KTtcbiAgICAgIGlmIChkTWFya2VyIDw9IDU0KSB7XG4gICAgICAgIGhpdCA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIC8vIENoZWNrIGdlbmVyb3VzIHZlcnRpY2FsIGNvbHVtbiBhcm91bmQgZG9vcndheXMvc2hlbHZlcy9vYmplY3RzXG4gICAgICBjb25zdCBoYWxmVyA9IE1hdGgubWluKDExNSwgTWF0aC5tYXgoNzAsIGl0ZW0ucmFkaXVzICogMC43NSkpO1xuICAgICAgaWYgKFxuICAgICAgICBNYXRoLmFicyh3eCAtIGl0ZW0ueCkgPD0gaGFsZlcgJiZcbiAgICAgICAgd3kgPj0gTWF0aC5taW4oaXRlbS5tYXJrZXJZIC0gNDUsIGl0ZW0ueSAtIDM0MCkgJiZcbiAgICAgICAgd3kgPD0gaXRlbS55ICsgMzBcbiAgICAgICkge1xuICAgICAgICBoaXQgPSB0cnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAoaGl0KSB7XG4gICAgICAgIGNvbnN0IG1pZFkgPSAoaXRlbS5tYXJrZXJZICsgaXRlbS55KSAqIDAuNTtcbiAgICAgICAgY29uc3Qgc2NvcmUgPSBNYXRoLmh5cG90KHd4IC0gaXRlbS54LCAod3kgLSBtaWRZKSAqIDAuNik7XG4gICAgICAgIGlmIChzY29yZSA8IGJlc3RTY29yZSkge1xuICAgICAgICAgIGJlc3RTY29yZSA9IHNjb3JlO1xuICAgICAgICAgIGJlc3QgPSBpdGVtO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0O1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhTXM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgZGVsdGFNcyAvIDEwMDApO1xuICAgIHRoaXMuc3RlcEFtYmllbnQoZHQpO1xuXG4gICAgaWYgKHRoaXMuaXNJbnB1dEJsb2NrZWQoKSkge1xuICAgICAgdGhpcy5wcm9tcHRDb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLnJldGljbGVDb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLnBhbkxlZnRCdG4/LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5wYW5SaWdodEJ0bj8uY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmhvdmVyZWRUYXJnZXQgPSBudWxsO1xuICAgICAgdGhpcy5zZXRDYW52YXNDdXJzb3IoJ2RlZmF1bHQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBpc1RvdWNoID0gQm9vbGVhbih3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXMpO1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gMS4gS2V5Ym9hcmQgcGFubmluZyAoQS9EIG9yIExlZnQvUmlnaHQgQXJyb3dzKVxuICAgIGxldCBtb3ZlRGlyID0gMDtcbiAgICBpZiAodGhpcy5jdXJzb3JzLmxlZnQuaXNEb3duIHx8IHRoaXMua2V5QS5pc0Rvd24pIG1vdmVEaXIgLT0gMTtcbiAgICBpZiAodGhpcy5jdXJzb3JzLnJpZ2h0LmlzRG93biB8fCB0aGlzLmtleUQuaXNEb3duKSBtb3ZlRGlyICs9IDE7XG5cbiAgICBpZiAobW92ZURpciAhPT0gMCkge1xuICAgICAgY29uc3Qgc3RlcER4ID0gbW92ZURpciAqIFBBTl9TUEVFRCAqIGR0O1xuICAgICAgdGhpcy50YXJnZXRWaWV3WCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMudGFyZ2V0Vmlld1ggKyBzdGVwRHgsIHRoaXMubWluV2Fsa1gsIHRoaXMubWF4V2Fsa1gpO1xuICAgICAgdGhpcy5zdGVwVGltZXIgKz0gTWF0aC5hYnMoc3RlcER4KTtcbiAgICAgIGlmICh0aGlzLnN0ZXBUaW1lciA+PSAxNTApIHtcbiAgICAgICAgdGhpcy5zdGVwVGltZXIgPSAwO1xuICAgICAgICBjb25zdCBvdXRkb29yID0gZ2FtZVN0YXRlLmxvY2F0aW9uID09PSAnc3RyZWV0JyB8fCBnYW1lU3RhdGUubG9jYXRpb24gPT09ICdzcXVhcmUnO1xuICAgICAgICBzb3VuZC5wbGF5KG91dGRvb3IgPyAnc3RlcF9zbm93JyA6ICdzdGVwX3dvb2QnLCAwLjM0LCAyNjApO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoIXRoaXMuaXNEcmFnZ2luZyAmJiAhaXNUb3VjaCAmJiB0aGlzLmhhc1BvaW50ZXJNb3ZlZCkge1xuICAgICAgLy8gMi4gR2VudGxlIGRlc2t0b3AgZWRnZS1zY3JvbGxpbmcgd2hlbiBwb2ludGVyIGlzIG5lYXIgbGVmdC9yaWdodCB2aWV3cG9ydCBlZGdlcyAob3V0c2lkZSBIVUQgYmFycylcbiAgICAgIGlmIChcbiAgICAgICAgdGhpcy5wb2ludGVyU2NyZWVuWSA+IDkyICYmXG4gICAgICAgIHRoaXMucG9pbnRlclNjcmVlblkgPCB2aCAtIDgyICYmXG4gICAgICAgIHRoaXMucG9pbnRlclNjcmVlblggPiAwICYmXG4gICAgICAgIHRoaXMucG9pbnRlclNjcmVlblggPCB2d1xuICAgICAgKSB7XG4gICAgICAgIGNvbnN0IGVkZ2VXID0gTWF0aC5taW4oMTEwLCB2dyAqIDAuMDg1KTtcbiAgICAgICAgaWYgKHRoaXMucG9pbnRlclNjcmVlblggPCBlZGdlVykge1xuICAgICAgICAgIGNvbnN0IGZhY3RvciA9IDEgLSB0aGlzLnBvaW50ZXJTY3JlZW5YIC8gZWRnZVc7XG4gICAgICAgICAgdGhpcy50YXJnZXRWaWV3WCA9IFBoYXNlci5NYXRoLkNsYW1wKFxuICAgICAgICAgICAgdGhpcy50YXJnZXRWaWV3WCAtIEVER0VfUEFOX1NQRUVEICogZmFjdG9yICogZHQsXG4gICAgICAgICAgICB0aGlzLm1pbldhbGtYLFxuICAgICAgICAgICAgdGhpcy5tYXhXYWxrWFxuICAgICAgICAgICk7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5wb2ludGVyU2NyZWVuWCA+IHZ3IC0gZWRnZVcpIHtcbiAgICAgICAgICBjb25zdCBmYWN0b3IgPSAxIC0gKHZ3IC0gdGhpcy5wb2ludGVyU2NyZWVuWCkgLyBlZGdlVztcbiAgICAgICAgICB0aGlzLnRhcmdldFZpZXdYID0gUGhhc2VyLk1hdGguQ2xhbXAoXG4gICAgICAgICAgICB0aGlzLnRhcmdldFZpZXdYICsgRURHRV9QQU5fU1BFRUQgKiBmYWN0b3IgKiBkdCxcbiAgICAgICAgICAgIHRoaXMubWluV2Fsa1gsXG4gICAgICAgICAgICB0aGlzLm1heFdhbGtYXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNtb290aCBjYW1lcmEgcGFuIGludGVycG9sYXRpb25cbiAgICBjb25zdCBsZXJwQWxwaGEgPSAxIC0gTWF0aC5leHAoLTEwICogZHQpO1xuICAgIHRoaXMudmlld1ggPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy52aWV3WCwgdGhpcy50YXJnZXRWaWV3WCwgbGVycEFscGhhKTtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBjYW0uY2VudGVyT24odGhpcy52aWV3WCwgV09STERfSCAvIDIpO1xuXG4gICAgZ2FtZVN0YXRlLnBsYXllclggPSB0aGlzLnZpZXdYO1xuICAgIGdhbWVTdGF0ZS5wbGF5ZXJZID0gdGhpcy5ncm91bmRZO1xuXG4gICAgLy8gVXBkYXRlIGVkZ2UtYW5jaG9yZWQgcGFuIGJ1dHRvbnMgYWNjdXJhdGVseSBmcm9tIGNhbWVyYSB3b3JsZFZpZXcgYm91bmRzXG4gICAgY29uc3QgY2FuUGFuTGVmdCA9IGNhbS53b3JsZFZpZXcubGVmdCA+IDg7XG4gICAgY29uc3QgY2FuUGFuUmlnaHQgPSBjYW0ud29ybGRWaWV3LnJpZ2h0IDwgV09STERfVyAtIDg7XG4gICAgdGhpcy5wYW5MZWZ0QnRuPy5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhY2FuUGFuTGVmdCk7XG4gICAgdGhpcy5wYW5SaWdodEJ0bj8uY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWNhblBhblJpZ2h0KTtcblxuICAgIC8vIEhvdHNwb3QgaG92ZXIgZGV0ZWN0aW9uIChkZXNrdG9wIG1vdXNlL3RyYWNrcGFkKVxuICAgIGlmICh0aGlzLmhhc1BvaW50ZXJNb3ZlZCAmJiAhdGhpcy5pc0RyYWdnaW5nICYmICFpc1RvdWNoKSB7XG4gICAgICBjb25zdCB3cCA9IGNhbS5nZXRXb3JsZFBvaW50KHRoaXMucG9pbnRlclNjcmVlblgsIHRoaXMucG9pbnRlclNjcmVlblkpO1xuICAgICAgdGhpcy5ob3ZlcmVkVGFyZ2V0ID0gdGhpcy5maW5kSW50ZXJhY3RhYmxlQXRXb3JsZFBvaW50KHdwLngsIHdwLnkpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmhvdmVyZWRUYXJnZXQgPSBudWxsO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmlzRHJhZ2dpbmcpIHtcbiAgICAgIHRoaXMuc2V0Q2FudmFzQ3Vyc29yKCdncmFiYmluZycpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5ob3ZlcmVkVGFyZ2V0KSB7XG4gICAgICB0aGlzLnNldENhbnZhc0N1cnNvcigncG9pbnRlcicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNldENhbnZhc0N1cnNvcignZGVmYXVsdCcpO1xuICAgIH1cblxuICAgIHRoaXMudXBkYXRlSW50ZXJhY3RhYmxlUHJvbXB0KGR0LCBpc1RvdWNoKTtcblxuICAgIGlmIChcbiAgICAgIFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLmtleUUpIHx8XG4gICAgICBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuSnVzdERvd24odGhpcy5rZXlTcGFjZSkgfHxcbiAgICAgIFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLmtleUVudGVyKVxuICAgICkge1xuICAgICAgaWYgKHRoaXMuYWN0aXZlUHJvbXB0VGFyZ2V0KSB7XG4gICAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgICB0aGlzLmFjdGl2ZVByb21wdFRhcmdldC5vbkludGVyYWN0KCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzZXRDYW52YXNDdXJzb3IoY3Vyc29yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjYW52YXMgPSB0aGlzLmdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMgJiYgY2FudmFzLnN0eWxlLmN1cnNvciAhPT0gY3Vyc29yKSB7XG4gICAgICBjYW52YXMuc3R5bGUuY3Vyc29yID0gY3Vyc29yO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzaW1TdGVwKHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHRoaXMuc3RlcEFtYmllbnQoZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwQW1iaWVudChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdCA9IHRoaXMudGltZS5ub3cgKiAwLjAwMztcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMubGFtcEdsb3dzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB0aGlzLmxhbXBHbG93c1tpXS5zZXRBbHBoYSgwLjcyICsgTWF0aC5zaW4odCAqIDIuMSArIGkgKiAxLjcpICogMC4xMik7XG4gICAgfVxuICAgIGZvciAoY29uc3QgZiBvZiB0aGlzLnNub3dEb3RzKSB7XG4gICAgICBmLnNwcml0ZS54ICs9IGYudnggKiBkdDtcbiAgICAgIGYuc3ByaXRlLnkgKz0gZi52eSAqIGR0O1xuICAgICAgaWYgKGYuc3ByaXRlLnkgPiBXT1JMRF9IICsgMTApIHtcbiAgICAgICAgZi5zcHJpdGUueSA9IC0xMDtcbiAgICAgICAgZi5zcHJpdGUueCA9IE1hdGgucmFuZG9tKCkgKiBXT1JMRF9XO1xuICAgICAgfVxuICAgICAgaWYgKGYuc3ByaXRlLnggPCAtMTApIGYuc3ByaXRlLnggPSBXT1JMRF9XICsgMTA7XG4gICAgfVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5pbnRlcmFjdGFibGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBpdCA9IHRoaXMuaW50ZXJhY3RhYmxlc1tpXTtcbiAgICAgIGl0Lm1hcmtlci55ID0gaXQubWFya2VyWSArIE1hdGguc2luKHQgKiAxLjggKyBpKSAqIDY7XG4gICAgfVxuXG4gICAgaWYgKGdhbWVTdGF0ZS5sb2NhdGlvbiA9PT0gJ3dvcmtzaG9wJyAmJiBnYW1lU3RhdGUuaXNQYXJ0SW5zdGFsbGVkKCdicmFzc19nZWFyJykpIHtcbiAgICAgIGNvbnN0IHNwZWVkTXVsdCA9IDEgKyBnYW1lU3RhdGUuaW5zdGFsbGVkUGFydHMubGVuZ3RoICogMC41NTtcbiAgICAgIGlmICh0aGlzLm1hY2hpbmVHZWFyU3ByaXRlKSB0aGlzLm1hY2hpbmVHZWFyU3ByaXRlLnJvdGF0aW9uICs9IGR0ICogMS42ICogc3BlZWRNdWx0O1xuICAgICAgaWYgKHRoaXMubWFjaGluZUdsb3dTcHJpdGUpIHRoaXMubWFjaGluZUdsb3dTcHJpdGUuc2V0QWxwaGEoMC42MiArIE1hdGguc2luKHQgKiAzLjUpICogMC4yMik7XG4gICAgICB0aGlzLnN0ZWFtVGltZXIgKz0gZHQ7XG4gICAgICBpZiAodGhpcy5zdGVhbVRpbWVyID49IDAuNDgpIHtcbiAgICAgICAgdGhpcy5zdGVhbVRpbWVyID0gMDtcbiAgICAgICAgY29uc3QgcHVmZiA9IHRoaXMuYWRkXG4gICAgICAgICAgLmltYWdlKDEwODAgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA4MCwgdGhpcy5ncm91bmRZIC0gMzc1LCAnc25vd19kb3QnKVxuICAgICAgICAgIC5zZXRTY2FsZSgwLjgpXG4gICAgICAgICAgLnNldEFscGhhKDAuNClcbiAgICAgICAgICAuc2V0RGVwdGgoMTgpO1xuICAgICAgICB0aGlzLnN0ZWFtUHVmZnMucHVzaCh7IHNwcml0ZTogcHVmZiwgdng6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDI2LCB2eTogLTQ4IC0gTWF0aC5yYW5kb20oKSAqIDI0LCBsaWZlOiAwIH0pO1xuICAgICAgfVxuICAgICAgZm9yIChsZXQgaSA9IHRoaXMuc3RlYW1QdWZmcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgICBjb25zdCBwID0gdGhpcy5zdGVhbVB1ZmZzW2ldO1xuICAgICAgICBwLmxpZmUgKz0gZHQ7XG4gICAgICAgIHAuc3ByaXRlLnggKz0gcC52eCAqIGR0O1xuICAgICAgICBwLnNwcml0ZS55ICs9IHAudnkgKiBkdDtcbiAgICAgICAgcC5zcHJpdGUuc2V0U2NhbGUoMC44ICsgcC5saWZlICogMS40KTtcbiAgICAgICAgcC5zcHJpdGUuc2V0QWxwaGEoTWF0aC5tYXgoMCwgMC40ICogKDEgLSBwLmxpZmUgLyAxLjQpKSk7XG4gICAgICAgIGlmIChwLmxpZmUgPj0gMS40KSB7XG4gICAgICAgICAgcC5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICAgIHRoaXMuc3RlYW1QdWZmcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUludGVyYWN0YWJsZVByb21wdChkdDogbnVtYmVyLCBpc1RvdWNoOiBib29sZWFuKTogdm9pZCB7XG4gICAgLy8gUHJlZmVyIGRpcmVjdGx5IGhvdmVyZWQgaG90c3BvdDsgb3RoZXJ3aXNlIGZvY3VzIG5lYXJlc3QgaG90c3BvdCBuZWFyIHRoZSBjYW1lcmEgdmlld3BvaW50XG4gICAgbGV0IGJlc3Q6IEludGVyYWN0YWJsZSB8IG51bGwgPSB0aGlzLmhvdmVyZWRUYXJnZXQ7XG4gICAgaWYgKCFiZXN0KSB7XG4gICAgICBsZXQgYmVzdERpc3QgPSBJbmZpbml0eTtcbiAgICAgIGZvciAoY29uc3QgaXQgb2YgdGhpcy5pbnRlcmFjdGFibGVzKSB7XG4gICAgICAgIGlmICghaXQubWFya2VyLnZpc2libGUpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBkID0gTWF0aC5hYnModGhpcy52aWV3WCAtIGl0LngpO1xuICAgICAgICBpZiAoZCA8PSBpdC5yYWRpdXMgKyA5NSAmJiBkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgICAgYmVzdCA9IGl0O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5hY3RpdmVQcm9tcHRUYXJnZXQgPSBiZXN0O1xuXG4gICAgLy8gSGlnaGxpZ2h0IGFjdGl2ZSBob3RzcG90IG1hcmtlciBzdWJ0bHlcbiAgICBmb3IgKGNvbnN0IGl0IG9mIHRoaXMuaW50ZXJhY3RhYmxlcykge1xuICAgICAgY29uc3QgaXNGb2N1c2VkID0gaXQgPT09IGJlc3Q7XG4gICAgICBpdC5tYXJrZXIuc2V0U2NhbGUoaXNGb2N1c2VkID8gMS4zOCA6IDEuMCk7XG4gICAgICBpdC5tYXJrZXIuc2V0RmlsbFN0eWxlKGlzRm9jdXNlZCA/IDB4ZmZmMGIzIDogMHhmN2QyNzYsIGlzRm9jdXNlZCA/IDEuMCA6IDAuODgpO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBzdWJ0bGUgZmlyc3QtcGVyc29uIGJyYXNzIGZvY3VzIHJldGljbGVcbiAgICBjb25zdCB0YXJnZXRSeCA9IGJlc3QgPyBiZXN0LnggOiB0aGlzLnZpZXdYO1xuICAgIGNvbnN0IHRhcmdldFJ5ID0gYmVzdCA/IGJlc3QubWFya2VyLnkgOiB0aGlzLmdyb3VuZFkgLSAyMjA7XG4gICAgY29uc3QgckxlcnAgPSAxIC0gTWF0aC5leHAoLTE2ICogZHQpO1xuICAgIHRoaXMucmV0aWNsZVggPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy5yZXRpY2xlWCwgdGFyZ2V0UngsIHJMZXJwKTtcbiAgICB0aGlzLnJldGljbGVZID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMucmV0aWNsZVksIHRhcmdldFJ5LCByTGVycCk7XG4gICAgdGhpcy5yZXRpY2xlQ29udGFpbmVyLnNldFBvc2l0aW9uKHRoaXMucmV0aWNsZVgsIHRoaXMucmV0aWNsZVkpO1xuICAgIHRoaXMuZHJhd1JldGljbGVSaW5nKEJvb2xlYW4oYmVzdCkpO1xuICAgIHRoaXMucmV0aWNsZVJpbmcucm90YXRpb24gKz0gZHQgKiAoYmVzdCA/IDAuNTUgOiAwLjE1KTtcbiAgICB0aGlzLnJldGljbGVEb3Quc2V0VmlzaWJsZShCb29sZWFuKGJlc3QpKTtcbiAgICB0aGlzLnJldGljbGVDb250YWluZXIuc2V0VmlzaWJsZSghaXNUb3VjaCk7XG5cbiAgICBpZiAoIWJlc3QpIHtcbiAgICAgIHRoaXMucHJvbXB0Q29udGFpbmVyLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHByZWZpeCA9IGlzVG91Y2ggPyAnVGFwOiAnIDogdGhpcy5ob3ZlcmVkVGFyZ2V0ID09PSBiZXN0ID8gJ0NsaWNrIC8gW0VdICcgOiAnW0VdICc7XG4gICAgdGhpcy5wcm9tcHRUZXh0LnNldFRleHQoYCR7cHJlZml4fSR7YmVzdC5sYWJlbH1gKTtcblxuICAgIGNvbnN0IHBhZFggPSAxNjtcbiAgICBjb25zdCBwYWRZID0gOTtcbiAgICBjb25zdCBidyA9IHRoaXMucHJvbXB0VGV4dC53aWR0aCArIHBhZFggKiAyO1xuICAgIGNvbnN0IGJoID0gdGhpcy5wcm9tcHRUZXh0LmhlaWdodCArIHBhZFkgKiAyO1xuXG4gICAgdGhpcy5wcm9tcHRCZy5jbGVhcigpO1xuICAgIHRoaXMucHJvbXB0QmcuZmlsbFN0eWxlKDB4MjMxNDBiLCAwLjkyKTtcbiAgICB0aGlzLnByb21wdEJnLmxpbmVTdHlsZSgyLjUsIDB4ZGNhNDQ3LCAxKTtcbiAgICB0aGlzLnByb21wdEJnLmZpbGxSb3VuZGVkUmVjdCgtYncgLyAyLCAtYmggLyAyLCBidywgYmgsIDEwKTtcbiAgICB0aGlzLnByb21wdEJnLnN0cm9rZVJvdW5kZWRSZWN0KC1idyAvIDIsIC1iaCAvIDIsIGJ3LCBiaCwgMTApO1xuXG4gICAgY29uc3QgcHggPSBQaGFzZXIuTWF0aC5DbGFtcChiZXN0LngsIGJ3IC8gMiArIDI0LCBXT1JMRF9XIC0gYncgLyAyIC0gMjQpO1xuICAgIHRoaXMucHJvbXB0Q29udGFpbmVyLnNldFBvc2l0aW9uKHB4LCBNYXRoLm1heCgxMjAsIGJlc3QubWFya2VyWSAtIDQ2KSk7XG4gICAgdGhpcy5wcm9tcHRDb250YWluZXIuc2V0VmlzaWJsZSh0cnVlKTtcbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IENIQVBURVIgMSBTVE9SWSA9PT09PT09PT09PT09PT09PT09PVxuXG4gIHByaXZhdGUgaW5zcGVjdFN0dWR5V2luZG93KCk6IHZvaWQge1xuICAgIGNvbnN0IHBOYW1lID0gZ2FtZVN0YXRlLmN1c3RvbWl6YXRpb24ubmFtZTtcbiAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgIHNwZWFrZXI6IHBOYW1lLFxuICAgICAgcm9sZTogJ0RlY2VtYmVyIDIwMjYnLFxuICAgICAgdGV4dEh0bWw6XG4gICAgICAgIGdhbWVTdGF0ZS5zdGFnZSA9PT0gJ2NoNV9yZXR1cm5lZF8yMDI2J1xuICAgICAgICAgID8gJ1Nub3cgZmFsbHMgcGVhY2VmdWxseSBvdmVyIDIwMjYuIEV2ZXJ5IHdvcmQgZnJvbSAxODQzIExvbmRvblx1MjAxNGFuZCBldmVyeSBmcmllbmQgSSBtZXQgYWxvbmcgdGhlIHdheVx1MjAxNGZlZWxzIGNsb3NlciB0aGFuIGV2ZXIuJ1xuICAgICAgICAgIDogJ1NvZnQgRGVjZW1iZXIgc25vdyBkcmlmdHMgcGFzdCB0aGUgd2luZG93cGFuZS4gWWVzdGVyZGF5IGluIDd0aC1ncmFkZSBFbmdsaXNoLCB3ZSBmaW5pc2hlZCByZWFkaW5nIENoYXJsZXMgRGlja2Vuc1xcJ3MgPGVtPkEgQ2hyaXN0bWFzIENhcm9sPC9lbT5cdTIwMTR3cml0dGVuIGFsbCB0aGUgd2F5IGJhY2sgaW4gMTg0MyEnLFxuICAgICAgY2hvaWNlczogW3sgbGFiZWw6ICdLZWVwIGxvb2tpbmcgYXJvdW5kJywgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfV0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGluc3BlY3RTdHVkeVNoZWx2ZXMoKTogdm9pZCB7XG4gICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICBzcGVha2VyOiBnYW1lU3RhdGUuY3VzdG9taXphdGlvbi5uYW1lLFxuICAgICAgcm9sZTogJ0hvbWUgTGlicmFyeScsXG4gICAgICB0ZXh0SHRtbDpcbiAgICAgICAgJ1Jvd3Mgb2YgbW9kZXJuIG5vdmVscywgaGlzdG9yeSBib29rcywgYW5kIG5vdGVib29rcyBsaW5lIHRoZSBzaGVsdmVzLiBXYWl0XHUyMDE0d2hhdCBpcyB0aGF0IHdhcm0gZ29sZGVuIGdsb3cgY29taW5nIGZyb20gdGhlIGRlc2sgb24gdGhlIHJpZ2h0PycsXG4gICAgICBjaG9pY2VzOiBbeyBsYWJlbDogJ0xvb2sgb3ZlciBhdCB0aGUgZGVzaycsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBpbnRlcmFjdEFudGlxdWVCb29rKCk6IHZvaWQge1xuICAgIHNvdW5kLnBsYXkoJ2Jvb2tfY2hpbWUnLCAwLjcpO1xuICAgIGlmIChnYW1lU3RhdGUuc3RhZ2UgPT09ICdjaDVfcmV0dXJuZWRfMjAyNicpIHtcbiAgICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgICBzcGVha2VyOiAnQW50aXF1ZSAxODQzIEVkaXRpb24nLFxuICAgICAgICByb2xlOiAnQSBDaHJpc3RtYXMgQ2Fyb2wgXHUyMDE0IFF1aWV0IGF0IExhc3QnLFxuICAgICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL3Byb3BfYW50aXF1ZV9ib29rLnBuZycsXG4gICAgICAgIHRleHRIdG1sOlxuICAgICAgICAgICdUaGUgY3JpbXNvbiBsZWF0aGVyIGNvcHkgb2YgPGVtPkEgQ2hyaXN0bWFzIENhcm9sPC9lbT4gcmVzdHMgcXVpZXRseSB1bmRlciB5b3VyIGRlc2sgbGFtcC4gVGhvdWdoIGxhbmd1YWdlIHNoaWZ0cyBhY3Jvc3MgY2VudHVyaWVzLCBraW5kbmVzcywgY3VyaW9zaXR5LCBhbmQgdW5kZXJzdGFuZGluZyBzdGlsbCBjb25uZWN0IHBlb3BsZSBhY3Jvc3MgZ2VuZXJhdGlvbnMuJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAnVmlldyBNeSAyMDI2IENvbXBsZXRpb24gQ2VydGlmaWNhdGUnLFxuICAgICAgICAgICAgb25TZWxlY3Q6ICgpID0+IHtcbiAgICAgICAgICAgICAgZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKTtcbiAgICAgICAgICAgICAgdGhpcy5odWQub3BlbkNvbXBsZXRlTW9kYWwoKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ1JldmlzaXQgMTg0MyBMb25kb24gU3RyZWV0IHRvIEV4cGxvcmUnLFxuICAgICAgICAgICAgb25TZWxlY3Q6ICgpID0+IHtcbiAgICAgICAgICAgICAgZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKTtcbiAgICAgICAgICAgICAgdGhpcy5odWQudHJpZ2dlclBvcnRhbEZsYXNoKCgpID0+IGdhbWVTdGF0ZS5zZXRMb2NhdGlvbignc3RyZWV0JywgNjg1KSk7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgICAgeyBsYWJlbDogJ0Nsb3NlJywgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfSxcbiAgICAgICAgXSxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgc3BlYWtlcjogJ0FudGlxdWUgMTg0MyBFZGl0aW9uJyxcbiAgICAgIHJvbGU6ICdBIENocmlzdG1hcyBDYXJvbCcsXG4gICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL3Byb3BfYW50aXF1ZV9ib29rLnBuZycsXG4gICAgICB0ZXh0SHRtbDpcbiAgICAgICAgJ1Jlc3RpbmcgdW5kZXIgdGhlIGRlc2sgbGFtcCBpcyBhIGNyaW1zb24gbGVhdGhlciBjb3B5IG9mIDxlbT5BIENocmlzdG1hcyBDYXJvbDwvZW0+IHN0YW1wZWQgPHN0cm9uZz4xODQzPC9zdHJvbmc+LiBJbmxhaWQgaW4gdGhlIGNlbnRlciBvZiB0aGUgY292ZXIgaXMgYSB0aW55IGJyYXNzIGNsb2Nrd29yayBnZWFyXHUyMDE0cHVsc2luZyB3aXRoIHdhcm0gZ29sZGVuIGxpZ2h0IScsXG4gICAgICBjbHVlOiAnVGhlIHRpbnkgYnJhc3MgdGVldGggYXJlIHNsb3dseSB0dXJuaW5nIG9uIHRoZWlyIG93biwgaHVtbWluZyBsaWtlIGEgcG9ja2V0IHdhdGNoLicsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBsYWJlbDogJ1RvdWNoIHRoZSBnbG93aW5nIGJyYXNzIGNsb2Nrd29yayBlbWJsZW0nLFxuICAgICAgICAgIG9uU2VsZWN0OiAoKSA9PiB7XG4gICAgICAgICAgICBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpO1xuICAgICAgICAgICAgdGhpcy5odWQudHJpZ2dlclBvcnRhbEZsYXNoKCgpID0+IHtcbiAgICAgICAgICAgICAgZ2FtZVN0YXRlLnNldFN0YWdlKCdzdHJlZXRfYXJyaXZlJyk7XG4gICAgICAgICAgICAgIGdhbWVTdGF0ZS5zZXRMb2NhdGlvbignc3RyZWV0JywgMzYwKTtcbiAgICAgICAgICAgICAgZ2FtZVN0YXRlLnNob3dUb2FzdCgnRGVjZW1iZXIgMTg0MyBcdTIwMTQgWW91IGhhdmUgYXJyaXZlZCBvbiBhIHNub3d5IExvbmRvbiBzdHJlZXQhJyk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgICB7IGxhYmVsOiAnU3RlcCBiYWNrIGZvciBhIG1vbWVudCcsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH0sXG4gICAgICBdLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB0YWxrVG9CYXJuYWJ5KCk6IHZvaWQge1xuICAgIGlmIChnYW1lU3RhdGUuc3RhZ2UgPT09ICdzdHJlZXRfYXJyaXZlJykge1xuICAgICAgdGhpcy5iYXJuYWJ5UHJheVRlbGxTdGVwKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgICBzcGVha2VyOiAnTXIuIEJhcm5hYnknLFxuICAgICAgICByb2xlOiAnTG9uZG9uIFJlc2lkZW50ICgxODQzKScsXG4gICAgICAgIHBvcnRyYWl0VXJsOiAnYXNzZXRzL3Nwcml0ZXMvbnBjX3Jlc2lkZW50LnBuZycsXG4gICAgICAgIHRleHRIdG1sOlxuICAgICAgICAgIGBcIkdvb2QgdG8gc2VlIHlvdSBhZ2FpbiwgJHtnYW1lU3RhdGUuY3VzdG9taXphdGlvbi5uYW1lfSEgQWxvbmcgdGhpcyBsYW5lIHlvdSdsbCBmaW5kIDxzdHJvbmc+TXIuIE9zZWkncyBUYWlsb3IgU2hvcDwvc3Ryb25nPiB0byB0aGUgbGVmdCwgPHN0cm9uZz5Nci4gQWxkcmlkZ2UncyBDbG9ja21ha2VyIFdvcmtzaG9wPC9zdHJvbmc+IHVuZGVyIHRoZSBjbG9ja3MsIDxzdHJvbmc+TXJzLiBXaGl0YWtlcidzIEdlbmVyYWwgU3RvcmU8L3N0cm9uZz4gdG8gdGhlIHJpZ2h0LCBhbmQgPHN0cm9uZz5Db3ZlbnQgTWFya2V0IFNxdWFyZTwvc3Ryb25nPiBwYXN0IHRoZSBmYXIgZWFzdGVybiBjb3JuZXIhXCJgLFxuICAgICAgICBjaG9pY2VzOiBbeyBsYWJlbDogJ1RoYW5rIHlvdSwgTXIuIEJhcm5hYnkhJywgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfV0sXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJhcm5hYnlQcmF5VGVsbFN0ZXAocmV0cnlIaW50Pzogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgY2hvaWNlcyA9IHNodWZmbGVDaG9pY2VzKFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdcIlBsZWFzZSB0ZWxsIG1lPyBPaFx1MjAxNElcXCdtIGxvc3QhIEkgdGhpbmsgSSB0cmF2ZWxlZCBoZXJlIGZyb20gMjAyNiFcIicsXG4gICAgICAgIG9uU2VsZWN0OiAoKSA9PiB7XG4gICAgICAgICAgZ2FtZVN0YXRlLnVubG9ja1BocmFzZSgncHJheV90ZWxsJyk7XG4gICAgICAgICAgdGhpcy5iYXJuYWJ5SHVtYnVnU3RlcCgpO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdcIldhaXRcdTIwMTRhcmUgeW91IGFza2luZyBtZSB0byBrbmVlbCBhbmQgc2F5IGEgcHJheWVyIGluIHRoZSBzbm93P1wiJyxcbiAgICAgICAgb25TZWxlY3Q6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmJhcm5hYnlQcmF5VGVsbFN0ZXAoXG4gICAgICAgICAgICAnTXIuIEJhcm5hYnkgY2h1Y2tsZXMgd2FybWx5OiBcIkhhISBObyBjaHVyY2ggYmVsbCBuZWVkZWQhIFdoZW4gTG9uZG9uZXJzIHNheSBcXCdQcmF5IHRlbGwsXFwnIHdlIGFyZW5cXCd0IGFza2luZyBmb3IgYSBwcmF5ZXJcdTIwMTR3ZVxcJ3JlIHBvbGl0ZWx5IGFza2luZyBcXCdwbGVhc2UgdGVsbCBtZSFcXCcgVHJ5IGFuc3dlcmluZyBteSBxdWVzdGlvbiFcIidcbiAgICAgICAgICApO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdcIkhleSwgZG9uXFwndCB0ZWxsIG1lIHRvIGxlYXZlXHUyMDE0SSBqdXN0IGdvdCBoZXJlIVwiJyxcbiAgICAgICAgb25TZWxlY3Q6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmJhcm5hYnlQcmF5VGVsbFN0ZXAoXG4gICAgICAgICAgICAnTXIuIEJhcm5hYnkgc2hha2VzIGhpcyBoZWFkIGtpbmRseTogXCJHb29kbmVzcywgSVxcJ20gbm90IGNoYXNpbmcgeW91IG9mZiEgTG9vayBhdCBob3cgSSB0aXBwZWQgbXkgaGF0XHUyMDE0XFwnUHJheSB0ZWxsXFwnIGlzIGEgcG9saXRlIHdheSBvZiBhc2tpbmcgc29tZW9uZSB0byBleHBsYWluIVwiJ1xuICAgICAgICAgICk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0pO1xuXG4gICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICBzcGVha2VyOiAnTXIuIEJhcm5hYnknLFxuICAgICAgcm9sZTogJ0xvbmRvbiBSZXNpZGVudCAoMTg0MyknLFxuICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfcmVzaWRlbnQucG5nJyxcbiAgICAgIHRleHRIdG1sOlxuICAgICAgICByZXRyeUhpbnQgfHxcbiAgICAgICAgJ1wiR29vZCBkYXkgdG8geW91LCB5b3VuZyB0cmF2ZWxsZXIhIDxzcGFuIGNsYXNzPVwidm9jYWItaGlnaGxpZ2h0XCI+UHJheSB0ZWxsPC9zcGFuPiwgd2h5IGRvIHlvdSB3ZWFyIHN1Y2ggdW51c3VhbCBtb2Rlcm4gY2xvdGhlc1x1MjAxNGFuZCBsb29rIHNvIHV0dGVybHkgYmV3aWxkZXJlZCBpbiB0aGUgc25vdz9cIicsXG4gICAgICBjbHVlOiAnSGUgdGlwcyBoaXMgdG9wIGhhdCBwb2xpdGVseSBhbmQgZm9sbG93cyBcIlByYXkgdGVsbFwiIHdpdGggYSBjdXJpb3VzIHF1ZXN0aW9uIGFza2luZyB5b3UgdG8gZXhwbGFpbi4nLFxuICAgICAgY2hvaWNlcyxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmFybmFieUh1bWJ1Z1N0ZXAocmV0cnlIaW50Pzogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgY2hvaWNlcyA9IHNodWZmbGVDaG9pY2VzKFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdcIkl0XFwncyBub3Qgbm9uc2Vuc2Ugb3IgYSB0cmljaywgSSBwcm9taXNlISBNeSBib29rIGJyb3VnaHQgbWUgaGVyZS5cIicsXG4gICAgICAgIG9uU2VsZWN0OiAoKSA9PiB7XG4gICAgICAgICAgZ2FtZVN0YXRlLnVubG9ja1BocmFzZSgnaHVtYnVnJyk7XG4gICAgICAgICAgZ2FtZVN0YXRlLnNldFN0YWdlKCdzdHJlZXRfdGFsa2VkX3Jlc2lkZW50Jyk7XG4gICAgICAgICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICAgICAgICBzcGVha2VyOiAnTXIuIEJhcm5hYnknLFxuICAgICAgICAgICAgcm9sZTogJ0xvbmRvbiBSZXNpZGVudCAoMTg0MyknLFxuICAgICAgICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfcmVzaWRlbnQucG5nJyxcbiAgICAgICAgICAgIHRleHRIdG1sOlxuICAgICAgICAgICAgICBgXCJXZWxsIGJsZXNzIG15IHRvcCBoYXQsICR7Z2FtZVN0YXRlLmN1c3RvbWl6YXRpb24ubmFtZX1cdTIwMTR5b3UgdHJ1bHkgYXJlbid0IHNwaW5uaW5nIGEgeWFybiEgU3RlcCBpbnNpZGUgPHN0cm9uZz5Nci4gQWxkcmlkZ2UncyBDbG9ja21ha2VyIFdvcmtzaG9wPC9zdHJvbmc+IHJpZ2h0IGJlaGluZCB5b3UgdW5kZXIgdGhlIGhhbmdpbmcgY2xvY2tzLiBIZSdzIGJlZW4gdGlua2VyaW5nIHdpdGggYSBwZWN1bGlhciBicmFzcyBtYWNoaW5lIVwiYCxcbiAgICAgICAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiBcIkknbGwgaGVhZCBpbnRvIHRoZSBDbG9ja21ha2VyJ3MgV29ya3Nob3AhXCIsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdcIkEgaHVtYnVnPyBJcyB0aGF0IHNvbWUga2luZCBvZiBub2lzeSB3aW50ZXIgYmVldGxlP1wiJyxcbiAgICAgICAgb25TZWxlY3Q6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmJhcm5hYnlIdW1idWdTdGVwKFxuICAgICAgICAgICAgJ01yLiBCYXJuYWJ5IGxhdWdocyBoZWFydGlseTogXCJOb3QgYSBiZWV0bGUhIFRoaW5rIG9mIG9sZCBFYmVuZXplciBTY3Jvb2dlXHUyMDE0d2hlbiBzb21lb25lIGNyaWVzIFxcJ0h1bWJ1ZyFcXCcgYWJvdXQgYSBzdHJlZXQtdHJpY2tzdGVyXFwncyBzdG9yeSwgdGhleSBtZWFuIGl0XFwncyBub25zZW5zZSBvciBhIHRyaWNrIVwiJ1xuICAgICAgICAgICk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1wiVGhhbmsgeW91IGZvciBjYWxsaW5nIG15IHN0b3J5IGEgd29uZGVyZnVsIGdpZnQhXCInLFxuICAgICAgICBvblNlbGVjdDogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYmFybmFieUh1bWJ1Z1N0ZXAoXG4gICAgICAgICAgICAnTXIuIEJhcm5hYnkgcmFpc2VzIGFuIGV5ZWJyb3c6IFwiTm90aWNlIG15IHNrZXB0aWNhbCBmcm93biEgXFwnSHVtYnVnXFwnIGlzblxcJ3QgcHJhaXNlIGF0IGFsbDsgaXQgbWVhbnMgZm9vbGlzaG5lc3Mgb3IgYSBjbGV2ZXIgdHJpY2suIFRlbGwgbWUgc3RyYWlnaHQgaWYgeW91ciAyMDI2IHRhbGUgaXMgcmVhbCFcIidcbiAgICAgICAgICApO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdKTtcblxuICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgc3BlYWtlcjogJ01yLiBCYXJuYWJ5JyxcbiAgICAgIHJvbGU6ICdMb25kb24gUmVzaWRlbnQgKDE4NDMpJyxcbiAgICAgIHBvcnRyYWl0VXJsOiAnYXNzZXRzL3Nwcml0ZXMvbnBjX3Jlc2lkZW50LnBuZycsXG4gICAgICB0ZXh0SHRtbDpcbiAgICAgICAgcmV0cnlIaW50IHx8XG4gICAgICAgICdcIkZyb20gdGhlIHllYXIgMjAyNj8hIENvbWUgbm93XHUyMDE0eW91IGhhdmVuXFwndCBiZWVuIGNvYWNoZWQgYnkgc29tZSA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPmh1bWJ1Zzwvc3Bhbj4gc3RyZWV0LXRyaWNrc3RlciB0byBwdWxsIG15IGxlZywgaGF2ZSB5b3U/XCInLFxuICAgICAgY2x1ZTogJ0hlIGZyb3ducyBza2VwdGljYWxseSBhbmQgcGFpcnMgXCJodW1idWdcIiB3aXRoIFwic3RyZWV0LXRyaWNrc3RlclwiXHUyMDE0dGhlIHNhbWUgd29yZCBTY3Jvb2dlIHVzZXMgaW4gQSBDaHJpc3RtYXMgQ2Fyb2wuJyxcbiAgICAgIGNob2ljZXMsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHRhbGtUb0Nsb2NrbWFrZXIoKTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSBnYW1lU3RhdGUuc3RhZ2U7XG4gICAgaWYgKHN0ID09PSAnc3RyZWV0X2Fycml2ZScgfHwgc3QgPT09ICdzdHJlZXRfdGFsa2VkX3Jlc2lkZW50Jykge1xuICAgICAgdGhpcy5jbG9ja21ha2VyTm90aW9uU3RlcCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoWydoYXNfYnJhc3NfZ2VhcicsICdjaDJfaGFzX3NjcmV3cycsICdjaDNfaGFzX2NyYW5rJywgJ2NoNF9oYXNfcmVndWxhdG9yJywgJ2NoNV9maW5hbF9jYWxpYnJhdGlvbiddLmluY2x1ZGVzKHN0KSkge1xuICAgICAgY29uc3QgbW9kZSA9IGdhbWVTdGF0ZS5pbmZlclJlcGFpck1vZGUoKTtcbiAgICAgIGNvbnN0IHByb21wdHM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gICAgICAgIGhhc19icmFzc19nZWFyOiAnXCJBaGEhIFlvdSByZXRyaWV2ZWQgdGhlIDxzdHJvbmc+UHJpbWFyeSBCcmFzcyBHZWFyPC9zdHJvbmc+ISBTdGVwIHVwIHRvIHRoZSBUaW1lIE1hY2hpbmUgdG8gZml0IGl0IG9udG8gdGhlIGNlbnRlciBzaGFmdCFcIicsXG4gICAgICAgIGNoMl9oYXNfc2NyZXdzOiAnXCJTcGxlbmRpZCB3b3JrIGJyaW5naW5nIFRvYnlcXCdzIDxzdHJvbmc+U2V0IG9mIEJyYXNzIFNjcmV3czwvc3Ryb25nPiEgT3BlbiB0aGUgaG91c2luZyBhbmQgdGlnaHRlbiBhbGwgNCBzY3Jld3MgYnkgaGFuZCFcIicsXG4gICAgICAgIGNoM19oYXNfY3Jhbms6ICdcIkEgZ2VudWluZSA8c3Ryb25nPkJyYXNzIENyYW5rIEhhbmRsZTwvc3Ryb25nPiBmcm9tIE1yLiBPc2VpISBGaXQgaXQgb250byB0aGUgc3BpbmRsZSBhbmQgdHVybiB0aGUgZ2VhcnMgeW91cnNlbGYhXCInLFxuICAgICAgICBjaDRfaGFzX3JlZ3VsYXRvcjogJ1wiRHIuIE1lbnNhaFxcJ3MgPHN0cm9uZz5Qb3dlciBSZWd1bGF0b3I8L3N0cm9uZz4hIFNlYXQgaXQgaW4gdGhlIGJheSBhbmQgY2FyZWZ1bGx5IGJhbGFuY2UgdGhlIGVuZXJneSBkaWFsIVwiJyxcbiAgICAgICAgY2g1X2ZpbmFsX2NhbGlicmF0aW9uOiBgXCJFdmVyeSBtYWpvciBjb21wb25lbnQgaXMgaW5zdGFsbGVkLCAke2dhbWVTdGF0ZS5jdXN0b21pemF0aW9uLm5hbWV9ISBPcGVuIHRoZSBUaW1lIE1hY2hpbmUgZm9yIG91ciA8c3Ryb25nPkZpbmFsIENhbGlicmF0aW9uPC9zdHJvbmc+IGFuZCBvcGVuIHRoZSBwb3J0YWwgaG9tZSB0byAyMDI2IVwiYCxcbiAgICAgIH07XG4gICAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgICAgc3BlYWtlcjogJ01yLiBBbGRyaWRnZScsXG4gICAgICAgIHJvbGU6ICdFY2NlbnRyaWMgQ2xvY2ttYWtlcicsXG4gICAgICAgIHBvcnRyYWl0VXJsOiAnYXNzZXRzL3Nwcml0ZXMvbnBjX2Nsb2NrbWFrZXIucG5nJyxcbiAgICAgICAgdGV4dEh0bWw6IHByb21wdHNbc3RdLFxuICAgICAgICBjaG9pY2VzOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgbGFiZWw6ICdPcGVuIHRoZSBUaW1lIE1hY2hpbmUgUmVwYWlyIFBhbmVsJyxcbiAgICAgICAgICAgIG9uU2VsZWN0OiAoKSA9PiB7XG4gICAgICAgICAgICAgIGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCk7XG4gICAgICAgICAgICAgIGdhbWVTdGF0ZS5vcGVuUmVwYWlyUGFuZWwobW9kZSk7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgICAgeyBsYWJlbDogJ0p1c3QgYSBtb21lbnQnLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9LFxuICAgICAgICBdLFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgY2hhcHRlckhpbnRzOiBSZWNvcmQ8bnVtYmVyLCBzdHJpbmc+ID0ge1xuICAgICAgMTogJ1wiTXJzLiBXaGl0YWtlciBhdCB0aGUgPHN0cm9uZz5WaWN0b3JpYW4gR2VuZXJhbCBTdG9yZTwvc3Ryb25nPiBkb3duIHRoZSBzdHJlZXQgc3RpbGwgaGFzIG91ciBQcmltYXJ5IEJyYXNzIEdlYXIuIExlbmQgaGVyIGEgaGFuZCFcIicsXG4gICAgICAyOiAnXCJUaGF0IFByaW1hcnkgR2VhciBpcyBodW1taW5nIG5pY2VseSEgTmV4dCB3ZSBuZWVkIGEgPHN0cm9uZz5TZXQgb2YgQnJhc3MgU2NyZXdzPC9zdHJvbmc+XHUyMDE0Z28gc3BlYWsgd2l0aCA8c3Ryb25nPlRvYnkgdGhlIG5ld3NwYXBlciBib3k8L3N0cm9uZz4gb3V0IG9uIExvbmRvbiBTdHJlZXQhXCInLFxuICAgICAgMzogJ1wiVGhvc2UgQnJhc3MgU2NyZXdzIGxvY2tlZCB0aGUgaG91c2luZyB0aWdodCEgTmV4dCB3ZSBuZWVkIGEgPHN0cm9uZz5CcmFzcyBDcmFuayBIYW5kbGU8L3N0cm9uZz5cdTIwMTR2aXNpdCA8c3Ryb25nPk1yLiBTYW11ZWwgT3NlaVxcJ3MgVGFpbG9yIFNob3A8L3N0cm9uZz4gb24gdGhlIGxlZnQgc2lkZSBvZiBMb25kb24gU3RyZWV0IVwiJyxcbiAgICAgIDQ6ICdcIldoYXQgYSBtYWduaWZpY2VudCBjcmFuayEgT25seSBvbmUgcGllY2UgbGVmdDogdGhlIDxzdHJvbmc+UG93ZXIgUmVndWxhdG9yPC9zdHJvbmc+LiBXYWxrIHBhc3QgdGhlIGZhciByaWdodCBvZiBMb25kb24gU3RyZWV0IHRvIDxzdHJvbmc+Q292ZW50IE1hcmtldCBTcXVhcmU8L3N0cm9uZz4gYW5kIHNwZWFrIHdpdGggdGhlIHJlc2lkZW50cyB0aGVyZSFcIicsXG4gICAgICA1OiAnXCJUaGUgQ2hyb25vbWV0ZXIgaXMgcmVhZHkgdG8gc2hpbmUhIFNhZmUgdHJhdmVscyBhY3Jvc3MgdGltZSwgbXkgZnJpZW5kIVwiJyxcbiAgICB9O1xuICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgc3BlYWtlcjogJ01yLiBBbGRyaWRnZScsXG4gICAgICByb2xlOiAnRWNjZW50cmljIENsb2NrbWFrZXInLFxuICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfY2xvY2ttYWtlci5wbmcnLFxuICAgICAgdGV4dEh0bWw6IGNoYXB0ZXJIaW50c1tnYW1lU3RhdGUuZ2V0Q2hhcHRlck51bWJlcigpXSxcbiAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiBcIkknbSBvbiBpdCwgTXIuIEFsZHJpZGdlIVwiLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9XSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY2xvY2ttYWtlck5vdGlvblN0ZXAocmV0cnlIaW50Pzogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgY2hvaWNlcyA9IHNodWZmbGVDaG9pY2VzKFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdcIlNvIHlvdSBoYXZlIG5vIGlkZWEgaG93IGl0IGhhcHBlbmVkXHUyMDE0Y2FuIHdlIGZpeCB0aGUgbWFjaGluZSB0byBzZW5kIG1lIGhvbWU/XCInLFxuICAgICAgICBvblNlbGVjdDogKCkgPT4ge1xuICAgICAgICAgIGdhbWVTdGF0ZS51bmxvY2tQaHJhc2UoJ2ZhaW50ZXN0X25vdGlvbicpO1xuICAgICAgICAgIGdhbWVTdGF0ZS5zZXRTdGFnZSgnd29ya3Nob3BfbWV0X2Nsb2NrbWFrZXInKTtcbiAgICAgICAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgICAgICAgIHNwZWFrZXI6ICdNci4gQWxkcmlkZ2UnLFxuICAgICAgICAgICAgcm9sZTogJ0VjY2VudHJpYyBDbG9ja21ha2VyJyxcbiAgICAgICAgICAgIHBvcnRyYWl0VXJsOiAnYXNzZXRzL3Nwcml0ZXMvbnBjX2Nsb2NrbWFrZXIucG5nJyxcbiAgICAgICAgICAgIHRleHRIdG1sOlxuICAgICAgICAgICAgICAnXCJQcmVjaXNlbHkhIE15IENocm9ub21ldGVyIHNjYXR0ZXJlZCBmb3VyIHZpdGFsIHBhcnRzIGFjcm9zcyAxODQzIExvbmRvbjogdGhlIDxzdHJvbmc+UHJpbWFyeSBCcmFzcyBHZWFyPC9zdHJvbmc+LCA8c3Ryb25nPkJyYXNzIFNjcmV3czwvc3Ryb25nPiwgPHN0cm9uZz5DcmFuayBIYW5kbGU8L3N0cm9uZz4sIGFuZCA8c3Ryb25nPlBvd2VyIFJlZ3VsYXRvcjwvc3Ryb25nPi4gRmlyc3QsIHZpc2l0IDxzdHJvbmc+TXJzLiBXaGl0YWtlciBhdCB0aGUgVmljdG9yaWFuIEdlbmVyYWwgU3RvcmU8L3N0cm9uZz4gZm9yIHRoZSBCcmFzcyBHZWFyIVwiJyxcbiAgICAgICAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiBcIkknbGwgdmlzaXQgdGhlIEdlbmVyYWwgU3RvcmUgcmlnaHQgYXdheSFcIiwgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfV0sXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1wiWW91IG1lYW4geW91IGhhdmUgYSB0aW55IHNld2luZyBuZWVkbGU/XCInLFxuICAgICAgICBvblNlbGVjdDogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuY2xvY2ttYWtlck5vdGlvblN0ZXAoXG4gICAgICAgICAgICAnTXIuIEFsZHJpZGdlIHRhcHMgaGlzIGdvZ2dsZXM6IFwiTm90IHNld2luZyBub3Rpb25zISBMaXN0ZW4gdG8gaG93IElcXCdtIHNjcmF0Y2hpbmcgbXkgaGVhZCBpbiBiZXdpbGRlcm1lbnRcdTIwMTRcXCdJIGhhdmVuXFwndCB0aGUgZmFpbnRlc3Qgbm90aW9uXFwnIG1lYW5zIEkgZG9uXFwndCBoYXZlIHRoZSBzbGlnaHRlc3QgaWRlYSFcIidcbiAgICAgICAgICApO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdcIlNvIHlvdSBrbm93IHRoZSBleGFjdCBzZWNyZXQgZm9ybXVsYSBhbHJlYWR5P1wiJyxcbiAgICAgICAgb25TZWxlY3Q6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmNsb2NrbWFrZXJOb3Rpb25TdGVwKFxuICAgICAgICAgICAgJ01yLiBBbGRyaWRnZSB3YXZlcyBoaXMgd3JlbmNoOiBcIlF1aXRlIHRoZSBvcHBvc2l0ZSEgTm90aWNlIHRoZSB3b3JkIFxcJ2hhdmVuXFwndFxcJ1x1MjAxNEkgaGF2ZW5cXCd0IGV2ZW4gdGhlIGZhaW50ZXN0IGlkZWEgaG93IHRoZSBib29rIHB1bGxlZCB5b3UgaW50byAxODQzIVwiJ1xuICAgICAgICAgICk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0pO1xuXG4gICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICBzcGVha2VyOiAnTXIuIEFsZHJpZGdlJyxcbiAgICAgIHJvbGU6ICdFY2NlbnRyaWMgQ2xvY2ttYWtlcicsXG4gICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY19jbG9ja21ha2VyLnBuZycsXG4gICAgICB0ZXh0SHRtbDpcbiAgICAgICAgcmV0cnlIaW50IHx8XG4gICAgICAgICdcIkJsZXNzIG15IGVzY2FwZW1lbnQhIEEgdmlzaXRvciBmcm9tIDIwMjY/IDxzcGFuIGNsYXNzPVwidm9jYWItaGlnaGxpZ2h0XCI+SSBoYXZlblxcJ3QgdGhlIGZhaW50ZXN0IG5vdGlvbjwvc3Bhbj4gaG93IG15IGJyb2tlbiBDaHJvbm9tZXRlciBwdWxsZWQgeW91IHRocm91Z2ggYSBib29rLCB5ZXQgaGVyZSB5b3Ugc3RhbmQhXCInLFxuICAgICAgY2x1ZTogJ0hlIHNjcmF0Y2hlcyBoaXMgaGVhZCBpbiBwdXp6bGVtZW50IHdoaWxlIGFkbWl0dGluZyBoZSBjYW5ub3QgZXhwbGFpbiBob3cgdGhlIHRpbWUtdHJhdmVsIG9jY3VycmVkLicsXG4gICAgICBjaG9pY2VzLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBpbnRlcmFjdFRpbWVNYWNoaW5lKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0ID0gZ2FtZVN0YXRlLnN0YWdlO1xuICAgIGlmIChbJ2hhc19icmFzc19nZWFyJywgJ2NoMl9oYXNfc2NyZXdzJywgJ2NoM19oYXNfY3JhbmsnLCAnY2g0X2hhc19yZWd1bGF0b3InLCAnY2g1X2ZpbmFsX2NhbGlicmF0aW9uJ10uaW5jbHVkZXMoc3QpKSB7XG4gICAgICBzb3VuZC5wbGF5KCdnZWFyX2NsdW5rJywgMC41NSk7XG4gICAgICBnYW1lU3RhdGUub3BlblJlcGFpclBhbmVsKGdhbWVTdGF0ZS5pbmZlclJlcGFpck1vZGUoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgc291bmQucGxheSgnY2xvY2tfdGljaycsIDAuNSk7XG4gICAgY29uc3QgaW5zdGFsbGVkQ291bnQgPSBNYXRoLm1pbig0LCBnYW1lU3RhdGUuaW5zdGFsbGVkUGFydHMubGVuZ3RoKTtcbiAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgIHNwZWFrZXI6ICdUaGUgQnJhc3MgQ2hyb25vbWV0ZXInLFxuICAgICAgcm9sZTogYFRpbWUgTWFjaGluZSAoJHtpbnN0YWxsZWRDb3VudH0vNCBQYXJ0cyBJbnN0YWxsZWQpYCxcbiAgICAgIHBvcnRyYWl0VXJsOiAnYXNzZXRzL3Nwcml0ZXMvcHJvcF90aW1lX21hY2hpbmUucG5nJyxcbiAgICAgIHRleHRIdG1sOlxuICAgICAgICBpbnN0YWxsZWRDb3VudCA9PT0gMFxuICAgICAgICAgID8gJ0FuIGludHJpY2F0ZSBicmFzcy1hbmQtbWFob2dhbnkgY29udHJhcHRpb24gd2l0aCBjb3BwZXIgcGlwZXMgYW5kIGl2b3J5IGdhdWdlcy4gSXRzIGNlbnRyYWwgaGV4YWdvbmFsIGRyaXZlIHNoYWZ0IGlzIGVtcHR5XHUyMDE0c3BlYWsgd2l0aCBNci4gQWxkcmlkZ2UgdG8gYmVnaW4gZmluZGluZyB0aGUgbWlzc2luZyBwYXJ0cyEnXG4gICAgICAgICAgOiBgU28gZmFyIHlvdSBoYXZlIGluc3RhbGxlZCA8c3Ryb25nPiR7aW5zdGFsbGVkQ291bnR9IG9mIDQ8L3N0cm9uZz4gbWFqb3IgY29tcG9uZW50cy4gQ2hlY2sgeW91ciBDdXJyZW50IE9iamVjdGl2ZSBpbiB0aGUgdG9wLWxlZnQgdG8gZ2F0aGVyIHRoZSBuZXh0IGNvbXBvbmVudCBmcm9tIDE4NDMgTG9uZG9uIWAsXG4gICAgICBjaG9pY2VzOiBbeyBsYWJlbDogJ1N0ZXAgYmFjaycsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgIH0pO1xuICB9XG5cbiAgLy8gLS0tLSBDaGFwdGVyIDEgR2VuZXJhbCBTdG9yZSAtLS0tXG4gIHByaXZhdGUgdGFsa1RvU2hvcGtlZXBlcigpOiB2b2lkIHtcbiAgICBpZiAoWydzdHVkeV9pbnNwZWN0JywgJ3N0cmVldF9hcnJpdmUnLCAnc3RyZWV0X3RhbGtlZF9yZXNpZGVudCddLmluY2x1ZGVzKGdhbWVTdGF0ZS5zdGFnZSkpIHtcbiAgICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgICBzcGVha2VyOiAnTXJzLiBXaGl0YWtlcicsXG4gICAgICAgIHJvbGU6ICdHZW5lcmFsIFN0b3JlIFNob3BrZWVwZXInLFxuICAgICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY19zaG9wa2VlcGVyLnBuZycsXG4gICAgICAgIHRleHRIdG1sOlxuICAgICAgICAgICdcIldlbGNvbWUgaW4gZnJvbSB0aGUgc25vdyEgSWYgeW91XFwncmUgbG9va2luZyBmb3IgTXIuIEFsZHJpZGdlXFwncyBicmFzcyBnZWFyLCBzcGVhayB3aXRoIHRoZSBjbG9ja21ha2VyIG5leHQgZG9vciBmaXJzdCBzbyB5b3Uga25vdyB3aGF0IGhlIG5lZWRzIVwiJyxcbiAgICAgICAgY2hvaWNlczogW3sgbGFiZWw6IFwiSSdsbCBjaGVjayB3aXRoIE1yLiBBbGRyaWRnZSBmaXJzdFwiLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9XSxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChnYW1lU3RhdGUuc3RhZ2UgPT09ICd3b3Jrc2hvcF9tZXRfY2xvY2ttYWtlcicpIHtcbiAgICAgIGdhbWVTdGF0ZS5zZXRTdGFnZSgnc3RvcmVfdGFza18xJyk7XG4gICAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgICAgc3BlYWtlcjogJ01ycy4gV2hpdGFrZXInLFxuICAgICAgICByb2xlOiAnR2VuZXJhbCBTdG9yZSBTaG9wa2VlcGVyJyxcbiAgICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfc2hvcGtlZXBlci5wbmcnLFxuICAgICAgICB0ZXh0SHRtbDpcbiAgICAgICAgICAnXCJBaCwgTXIuIEFsZHJpZGdlIHNlbnQgeW91IGZvciBoaXMgc2hpbnkgYnJhc3MgZ2VhciEgSGVscCBtZSBwYWNrIHRocmVlIHdpbnRlciBvcmRlcnMgYW5kIGl0XFwncyB5b3Vycy4gRmlyc3QsIGZldGNoIHRoZSA8c3Ryb25nPnBhcmNlbCBiZXNpZGUgdGhlIDxzcGFuIGNsYXNzPVwidm9jYWItaGlnaGxpZ2h0XCI+aGVhcnRoPC9zcGFuPjwvc3Ryb25nPlx1MjAxNGNhcmVmdWwgbm90IHRvIGdyYWIgdGhlIGhlYXZ5IGNvYWwgYnVja2V0IG5leHQgdG8gaXQhXCInLFxuICAgICAgICBjbHVlOiAnTG9vayBvbiB0aGUgbGVmdCBzaWRlIG9mIHRoZSBzdG9yZSB3aGVyZSB0aGUgd2FybSBmaXJlcGxhY2UgZW1iZXJzIGdsb3cuJyxcbiAgICAgICAgY2hvaWNlczogW3sgbGFiZWw6IFwiSSdsbCBsb29rIGZvciB0aGUgcGFyY2VsIGJ5IHRoZSBoZWFydGghXCIsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgY2FycmllZFN0b3JlSXRlbXMgPSBbJ3BhcmNlbCcsICdzY3V0dGxlJywgJ2xlZGdlcicsICdjYW5kbGVzdGljayddLmZpbHRlcigoaWQpID0+XG4gICAgICBnYW1lU3RhdGUuaGFzSXRlbShpZClcbiAgICApO1xuXG4gICAgaWYgKGdhbWVTdGF0ZS5zdGFnZSA9PT0gJ3N0b3JlX3Rhc2tfMScpIHtcbiAgICAgIGlmIChnYW1lU3RhdGUuaGFzSXRlbSgncGFyY2VsJykpIHtcbiAgICAgICAgZ2FtZVN0YXRlLnJlbW92ZUl0ZW0oJ3BhcmNlbCcpO1xuICAgICAgICBnYW1lU3RhdGUudW5sb2NrUGhyYXNlKCdoZWFydGgnKTtcbiAgICAgICAgZ2FtZVN0YXRlLnNldFN0YWdlKCdzdG9yZV90YXNrXzInKTtcbiAgICAgICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICAgICAgc3BlYWtlcjogJ01ycy4gV2hpdGFrZXInLFxuICAgICAgICAgIHJvbGU6ICdHZW5lcmFsIFN0b3JlIFNob3BrZWVwZXInLFxuICAgICAgICAgIHBvcnRyYWl0VXJsOiAnYXNzZXRzL3Nwcml0ZXMvbnBjX3Nob3BrZWVwZXIucG5nJyxcbiAgICAgICAgICB0ZXh0SHRtbDpcbiAgICAgICAgICAgICdcIlNwbGVuZGlkISBZb3UgZm91bmQgdGhlIHBhcmNlbCBiZXNpZGUgdGhlIHdhcm0gYnJpY2sgPHN0cm9uZz5oZWFydGg8L3N0cm9uZz4hIFNlY29uZCBmYXZvcjogcGxlYXNlIGJyaW5nIG1lIHRoZSBhY2NvdW50IGJvb2sgZnJvbSBteSA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPmNvdW50aW5nLWhvdXNlPC9zcGFuPiBkZXNrLCB3aGVyZSBJIHRhbGx5IHNoaWxsaW5ncyBhbmQgcGVuY2UuXCInLFxuICAgICAgICAgIGNsdWU6ICdMb29rIG9uIHRoZSByaWdodCBzaWRlIG9mIHRoZSBzaG9wIGZvciB0aGUgc2xhbnQtdG9wIHdyaXRpbmcgZGVzayB3aGVyZSBhY2NvdW50cyBhcmUgdGFsbGllZC4nLFxuICAgICAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiBcIkknbGwgZmV0Y2ggdGhlIGNvdW50aW5nLWhvdXNlIGxlZGdlciFcIiwgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfV0sXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY2FycmllZFN0b3JlSXRlbXMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCB3cm9uZ0lkID0gY2FycmllZFN0b3JlSXRlbXNbMF07XG4gICAgICAgIGdhbWVTdGF0ZS5yZW1vdmVJdGVtKHdyb25nSWQpO1xuICAgICAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgICAgICBzcGVha2VyOiAnTXJzLiBXaGl0YWtlcicsXG4gICAgICAgICAgcm9sZTogJ0dlbmVyYWwgU3RvcmUgU2hvcGtlZXBlcicsXG4gICAgICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfc2hvcGtlZXBlci5wbmcnLFxuICAgICAgICAgIHRleHRIdG1sOiBgXCJUaGF0J3MgdGhlICR7SVRFTVNbd3JvbmdJZF0ubmFtZX0sIGRlYXIsIG5vdCB0aGUgcGFyY2VsISBMb29rIG9uIHRoZSBsZWZ0IGJlc2lkZSB0aGUgZ2xvd2luZyBicmljayBmaXJlcGxhY2VcdTIwMTR0aGF0IHdhcm0gZmlyZXNpZGUgYXJlYSBpcyBjYWxsZWQgdGhlIDxzdHJvbmc+aGVhcnRoPC9zdHJvbmc+LlwiYCxcbiAgICAgICAgICBjaG9pY2VzOiBbeyBsYWJlbDogXCJHb3QgaXQsIEknbGwgbG9vayBiZXNpZGUgdGhlIGhlYXJ0aCFcIiwgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfV0sXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgICAgc3BlYWtlcjogJ01ycy4gV2hpdGFrZXInLFxuICAgICAgICByb2xlOiAnR2VuZXJhbCBTdG9yZSBTaG9wa2VlcGVyJyxcbiAgICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfc2hvcGtlZXBlci5wbmcnLFxuICAgICAgICB0ZXh0SHRtbDogJ1wiUmVtZW1iZXI6IGZldGNoIHRoZSA8c3Ryb25nPnBhcmNlbCBiZXNpZGUgdGhlIDxzcGFuIGNsYXNzPVwidm9jYWItaGlnaGxpZ2h0XCI+aGVhcnRoPC9zcGFuPjwvc3Ryb25nPiBvdmVyIG9uIHRoZSBsZWZ0IHdoZXJlIHRoZSBmaXJlIGNyYWNrbGVzIVwiJyxcbiAgICAgICAgY2hvaWNlczogW3sgbGFiZWw6IFwiSSdsbCBnbyBncmFiIGl0IVwiLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9XSxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChnYW1lU3RhdGUuc3RhZ2UgPT09ICdzdG9yZV90YXNrXzInKSB7XG4gICAgICBpZiAoZ2FtZVN0YXRlLmhhc0l0ZW0oJ2xlZGdlcicpKSB7XG4gICAgICAgIGdhbWVTdGF0ZS5yZW1vdmVJdGVtKCdsZWRnZXInKTtcbiAgICAgICAgZ2FtZVN0YXRlLnVubG9ja1BocmFzZSgnY291bnRpbmdfaG91c2UnKTtcbiAgICAgICAgZ2FtZVN0YXRlLnNldFN0YWdlKCdzdG9yZV90YXNrXzMnKTtcbiAgICAgICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICAgICAgc3BlYWtlcjogJ01ycy4gV2hpdGFrZXInLFxuICAgICAgICAgIHJvbGU6ICdHZW5lcmFsIFN0b3JlIFNob3BrZWVwZXInLFxuICAgICAgICAgIHBvcnRyYWl0VXJsOiAnYXNzZXRzL3Nwcml0ZXMvbnBjX3Nob3BrZWVwZXIucG5nJyxcbiAgICAgICAgICB0ZXh0SHRtbDpcbiAgICAgICAgICAgICdcIlRoYW5rIHlvdSBraW5kbHkhIE9uZSBsYXN0IGVycmFuZDogYSBmYW1pbHkgZG93biB0aGUgbGFuZSBpcyA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPmRlc3RpdHV0ZTwvc3Bhbj4gdGhpcyBmcmVlemluZyB3aW50ZXIsIGxlZnQgd2l0aCBuZWl0aGVyIGZ1ZWwgbm9yIGxpZ2h0LiBCcmluZyBtZSBzb21ldGhpbmcgZnJvbSBteSBjb3VudGVyIHRoYXQgd2lsbCBnaXZlIHRoZW0gd2FybSBsaWdodCB0b25pZ2h0LlwiJyxcbiAgICAgICAgICBjbHVlOiAnVGhpbmsgYWJvdXQgd2hhdCBzb21lb25lIHdpdGggXCJuZWl0aGVyIGZ1ZWwgbm9yIGxpZ2h0XCIgbmVlZHMgbW9zdCB0byBicmlnaHRlbiBhIGRhcmsgcm9vbS4nLFxuICAgICAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiBcIkknbGwgZmluZCBzb21ldGhpbmcgdG8gZ2l2ZSB0aGVtIGxpZ2h0IVwiLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9XSxcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjYXJyaWVkU3RvcmVJdGVtcy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IHdyb25nSWQgPSBjYXJyaWVkU3RvcmVJdGVtc1swXTtcbiAgICAgICAgZ2FtZVN0YXRlLnJlbW92ZUl0ZW0od3JvbmdJZCk7XG4gICAgICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgICAgIHNwZWFrZXI6ICdNcnMuIFdoaXRha2VyJyxcbiAgICAgICAgICByb2xlOiAnR2VuZXJhbCBTdG9yZSBTaG9wa2VlcGVyJyxcbiAgICAgICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY19zaG9wa2VlcGVyLnBuZycsXG4gICAgICAgICAgdGV4dEh0bWw6IGBcIlRoYXQncyB0aGUgJHtJVEVNU1t3cm9uZ0lkXS5uYW1lfSEgSSBuZWVkIHRoZSB0aGljayBsZWF0aGVyIGFjY291bnQgYm9vayBmcm9tIG15IHdvb2RlbiB3cml0aW5nIGRlc2sgb24gdGhlIHJpZ2h0XHUyMDE0bXkgPHN0cm9uZz5jb3VudGluZy1ob3VzZTwvc3Ryb25nPiBjb3JuZXIuXCJgLFxuICAgICAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiBcIkknbGwgY2hlY2sgdGhlIHdvb2RlbiB3cml0aW5nIGRlc2shXCIsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICAgIHNwZWFrZXI6ICdNcnMuIFdoaXRha2VyJyxcbiAgICAgICAgcm9sZTogJ0dlbmVyYWwgU3RvcmUgU2hvcGtlZXBlcicsXG4gICAgICAgIHBvcnRyYWl0VXJsOiAnYXNzZXRzL3Nwcml0ZXMvbnBjX3Nob3BrZWVwZXIucG5nJyxcbiAgICAgICAgdGV4dEh0bWw6ICdcIkxvb2sgb24gdGhlIHNsYW50LXRvcCB3b29kZW4gd3JpdGluZyBkZXNrIG9uIHRoZSByaWdodFx1MjAxNG15IDxzcGFuIGNsYXNzPVwidm9jYWItaGlnaGxpZ2h0XCI+Y291bnRpbmctaG91c2U8L3NwYW4+IGNvcm5lclx1MjAxNGFuZCBicmluZyBtZSB0aGUgbGVkZ2VyIVwiJyxcbiAgICAgICAgY2hvaWNlczogW3sgbGFiZWw6IFwiSSdsbCBmZXRjaCBpdCBub3chXCIsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKGdhbWVTdGF0ZS5zdGFnZSA9PT0gJ3N0b3JlX3Rhc2tfMycpIHtcbiAgICAgIGlmIChnYW1lU3RhdGUuaGFzSXRlbSgnY2FuZGxlc3RpY2snKSkge1xuICAgICAgICBnYW1lU3RhdGUucmVtb3ZlSXRlbSgnY2FuZGxlc3RpY2snKTtcbiAgICAgICAgZ2FtZVN0YXRlLnVubG9ja1BocmFzZSgnZGVzdGl0dXRlJyk7XG4gICAgICAgIGdhbWVTdGF0ZS5hZGRJdGVtKCdicmFzc19nZWFyJyk7XG4gICAgICAgIGdhbWVTdGF0ZS5zZXRTdGFnZSgnaGFzX2JyYXNzX2dlYXInKTtcbiAgICAgICAgc291bmQucGxheSgnZGlzY292ZXInLCAwLjg1KTtcbiAgICAgICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICAgICAgc3BlYWtlcjogJ01ycy4gV2hpdGFrZXInLFxuICAgICAgICAgIHJvbGU6ICdHZW5lcmFsIFN0b3JlIFNob3BrZWVwZXInLFxuICAgICAgICAgIHBvcnRyYWl0VXJsOiAnYXNzZXRzL3Nwcml0ZXMvbnBjX3Nob3BrZWVwZXIucG5nJyxcbiAgICAgICAgICB0ZXh0SHRtbDpcbiAgICAgICAgICAgICdcIkJsZXNzIHlvdXIgdGhvdWdodGZ1bCBoZWFydCEgVGhpcyBmcmVzaCB0YWxsb3cgY2FuZGxlc3RpY2sgd2lsbCBrZWVwIGEgPHN0cm9uZz5kZXN0aXR1dGU8L3N0cm9uZz4gZmFtaWx5XFwncyByb29tIGJyaWdodCB0b25pZ2h0LiBIZXJlIGlzIE1yLiBBbGRyaWRnZVxcJ3MgPHN0cm9uZz5QcmltYXJ5IEJyYXNzIEdlYXI8L3N0cm9uZz5cdTIwMTRzYWZlbHkgaW4geW91ciBzYXRjaGVsIVwiJyxcbiAgICAgICAgICBjaG9pY2VzOiBbeyBsYWJlbDogXCJUaGFuayB5b3UhIEJhY2sgdG8gdGhlIENsb2NrbWFrZXIncyBXb3Jrc2hvcCFcIiwgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfV0sXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY2FycmllZFN0b3JlSXRlbXMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCB3cm9uZ0lkID0gY2FycmllZFN0b3JlSXRlbXNbMF07XG4gICAgICAgIGdhbWVTdGF0ZS5yZW1vdmVJdGVtKHdyb25nSWQpO1xuICAgICAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgICAgICBzcGVha2VyOiAnTXJzLiBXaGl0YWtlcicsXG4gICAgICAgICAgcm9sZTogJ0dlbmVyYWwgU3RvcmUgU2hvcGtlZXBlcicsXG4gICAgICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfc2hvcGtlZXBlci5wbmcnLFxuICAgICAgICAgIHRleHRIdG1sOiBgXCJUaGUgJHtJVEVNU1t3cm9uZ0lkXS5uYW1lfSB3b24ndCBsaWdodCBhIGRhcmsgcm9vbSEgTG9vayBvbiB0aGUgY2VudGVyIHdvb2RlbiBjb3VudGVyIGZvciBhIGZyZXNoIGNhbmRsZSFcImAsXG4gICAgICAgICAgY2hvaWNlczogW3sgbGFiZWw6IFwiSSdsbCBjaGVjayB0aGUgY291bnRlciFcIiwgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfV0sXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgICAgc3BlYWtlcjogJ01ycy4gV2hpdGFrZXInLFxuICAgICAgICByb2xlOiAnR2VuZXJhbCBTdG9yZSBTaG9wa2VlcGVyJyxcbiAgICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfc2hvcGtlZXBlci5wbmcnLFxuICAgICAgICB0ZXh0SHRtbDogJ1wiRmluZCBzb21ldGhpbmcgb24gdGhlIGNlbnRlciBjb3VudGVyIHRoYXQgd2lsbCBnaXZlIHdhcm0gbGlnaHQgdG8gYSA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPmRlc3RpdHV0ZTwvc3Bhbj4gZmFtaWx5IGxlZnQgd2l0aCBuZWl0aGVyIGZ1ZWwgbm9yIGxpZ2h0LlwiJyxcbiAgICAgICAgY2hvaWNlczogW3sgbGFiZWw6IFwiSSdsbCBsb29rIG9uIHRoZSBjb3VudGVyIVwiLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9XSxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgc3BlYWtlcjogJ01ycy4gV2hpdGFrZXInLFxuICAgICAgcm9sZTogJ0dlbmVyYWwgU3RvcmUgU2hvcGtlZXBlcicsXG4gICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY19zaG9wa2VlcGVyLnBuZycsXG4gICAgICB0ZXh0SHRtbDogJ1wiQWx3YXlzIGEgcGxlYXN1cmUgdG8gc2VlIHlvdSwgeW91bmcgdHJhdmVsbGVyISBLZWVwIHdhcm0gb3V0IGluIHRoZSBzbm93IVwiJyxcbiAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiAnVGhhbmsgeW91LCBNcnMuIFdoaXRha2VyIScsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBpbnNwZWN0U3RvcmVJdGVtKGl0ZW1JZDogJ3BhcmNlbCcgfCAnc2N1dHRsZScgfCAnbGVkZ2VyJyB8ICdjYW5kbGVzdGljaycpOiB2b2lkIHtcbiAgICBjb25zdCBpdGVtID0gSVRFTVNbaXRlbUlkXTtcbiAgICBjb25zdCBpblN0b3JlUXVlc3QgPSBbJ3N0b3JlX3Rhc2tfMScsICdzdG9yZV90YXNrXzInLCAnc3RvcmVfdGFza18zJ10uaW5jbHVkZXMoZ2FtZVN0YXRlLnN0YWdlKTtcbiAgICBjb25zdCBjbHVlczogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgICAgIHBhcmNlbDogJ0EgYnJvd24gcGFwZXIgcGFyY2VsIHRpZWQgbmVhdGx5IHdpdGggdHdpbmUgYW5kIHNlYWxlZCB3aXRoIHJlZCB3YXgsIHJlc3RpbmcgcmlnaHQgYmVzaWRlIHRoZSBnbG93aW5nIGJyaWNrIGZpcmVwbGFjZSBoZWFydGguJyxcbiAgICAgIHNjdXR0bGU6ICdBIGhlYXZ5IGhhbW1lcmVkLWlyb24gYnVja2V0IGJyaW1taW5nIHdpdGggZGFyayBsdW1wcyBvZiBjb2FsLCBzaXR0aW5nIG9uIHRoZSBsZWZ0IHNpZGUgb2YgdGhlIGZpcmVwbGFjZS4nLFxuICAgICAgbGVkZ2VyOiAnQSB0aGljayBsZWF0aGVyLWJvdW5kIGFjY291bnQgYm9vayB3aXRoIGEgZmVhdGhlciBxdWlsbCByZXN0aW5nIG9uIHRoZSBzbGFudC10b3AgY291bnRpbmctaG91c2UgZGVzaywgZnVsbCBvZiBzaGlsbGluZ3MgYW5kIHBlbmNlLicsXG4gICAgICBjYW5kbGVzdGljazogJ0EgcG9saXNoZWQgYnJhc3Mgc2F1Y2VyIGNhbmRsZXN0aWNrIGhvbGRpbmcgYSBmcmVzaCB0YWxsb3cgY2FuZGxlXHUyMDE0anVzdCB0aGUgdGhpbmcgdG8gYnJpZ2h0ZW4gYSBjb2xkLCBkYXJrIHJvb20uJyxcbiAgICB9O1xuICAgIGNvbnN0IGNob2ljZXM6IERpYWxvZ3VlQ2hvaWNlW10gPSBbXTtcbiAgICBpZiAoaW5TdG9yZVF1ZXN0KSB7XG4gICAgICBjaG9pY2VzLnB1c2goe1xuICAgICAgICBsYWJlbDogYFBpY2sgdXAgJHtpdGVtLm5hbWV9IGFuZCBicmluZyB0byBNcnMuIFdoaXRha2VyYCxcbiAgICAgICAgb25TZWxlY3Q6ICgpID0+IHtcbiAgICAgICAgICBmb3IgKGNvbnN0IGsgb2YgWydwYXJjZWwnLCAnc2N1dHRsZScsICdsZWRnZXInLCAnY2FuZGxlc3RpY2snXSkgZ2FtZVN0YXRlLnJlbW92ZUl0ZW0oayk7XG4gICAgICAgICAgZ2FtZVN0YXRlLmFkZEl0ZW0oaXRlbUlkKTtcbiAgICAgICAgICBzb3VuZC5wbGF5KCd1aV9jbGljaycsIDAuNyk7XG4gICAgICAgICAgZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKTtcbiAgICAgICAgICBnYW1lU3RhdGUuc2hvd1RvYXN0KGBQaWNrZWQgdXAgJHtpdGVtLm5hbWV9IFx1MjAxNCBicmluZyBpdCB0byBNcnMuIFdoaXRha2VyIWApO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfVxuICAgIGNob2ljZXMucHVzaCh7IGxhYmVsOiAnTGVhdmUgaXQgaGVyZScsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH0pO1xuICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgc3BlYWtlcjogaXRlbS5uYW1lLFxuICAgICAgcm9sZTogJ0dlbmVyYWwgU3RvcmUgSW5zcGVjdGlvbicsXG4gICAgICBwb3J0cmFpdFVybDogaXRlbS5pY29uUGF0aCxcbiAgICAgIHRleHRIdG1sOiBjbHVlc1tpdGVtSWRdLFxuICAgICAgY2hvaWNlcyxcbiAgICB9KTtcbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IENIQVBURVIgMjogVEhFIE5FV1NQQVBFUiBCT1knUyBTRUNSRVQgPT09PT09PT09PT09PT09PT09PT1cblxuICBwcml2YXRlIHRhbGtUb05ld3Nib3koKTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSBnYW1lU3RhdGUuc3RhZ2U7XG4gICAgaWYgKGdhbWVTdGF0ZS5nZXRDaGFwdGVyTnVtYmVyKCkgPCAyKSB7XG4gICAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgICAgc3BlYWtlcjogJ1RvYnknLFxuICAgICAgICByb2xlOiAnTG9uZG9uIE5ld3NwYXBlciBCb3kgKDE4NDMpJyxcbiAgICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfbmV3c2JveS5wbmcnLFxuICAgICAgICB0ZXh0SHRtbDpcbiAgICAgICAgICAnXCJFeHRyYSEgRXh0cmEhIFNub3dzdG9ybXMgYWNyb3NzIFdlc3RtaW5zdGVyISBIZWxwIE1yLiBBbGRyaWRnZSB3aXRoIGhpcyBmaXJzdCBicmFzcyBnZWFyIGZpcnN0XHUyMDE0dGhlbiBjb21lIGJhY2ssIFxcJ2NhdXNlIElcXCd2ZSBnb3QgYSByZWFsIG15c3RlcnkgbWVzc2FnZSBmb3IgeW91IVwiJyxcbiAgICAgICAgY2hvaWNlczogW3sgbGFiZWw6IFwiSSdsbCBiZSByaWdodCBiYWNrIGFmdGVyIENoYXB0ZXIgMSwgVG9ieSFcIiwgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfV0sXG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc3QgPT09ICdjaDJfbWVldF9uZXdzYm95Jykge1xuICAgICAgZ2FtZVN0YXRlLnNldFN0YWdlKCdjaDJfZmluZF9zY3JhcHMnKTtcbiAgICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgICBzcGVha2VyOiAnVG9ieScsXG4gICAgICAgIHJvbGU6ICdMb25kb24gTmV3c3BhcGVyIEJveSAoMTg0MyknLFxuICAgICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY19uZXdzYm95LnBuZycsXG4gICAgICAgIHRleHRIdG1sOlxuICAgICAgICAgIGBcIk9pLCAke2dhbWVTdGF0ZS5jdXN0b21pemF0aW9uLm5hbWV9ISBBIGd1c3Qgb2Ygd2ludGVyIHdpbmQgcmlwcGVkIGEgc2VjcmV0IGJyYXNzLXN0YW1wZWQgbm90ZSByaWdodCBvdXQgb2YgbXkgaGFuZCEgSXQgbWVudGlvbnMgYSBoaWRkZW4gcGFja2FnZSBBTkQgSSd2ZSBnb3QgYSA8c3Ryb25nPlNldCBvZiBCcmFzcyBTY3Jld3M8L3N0cm9uZz4gZm9yIE1yLiBBbGRyaWRnZSBpZiB5b3UgaGVscCBtZSEgRmluZCB0aGUgPHN0cm9uZz4zIHRvcm4gc2NyYXBzPC9zdHJvbmc+IGJsb3duIGFsb25nIExvbmRvbiBTdHJlZXQgYW5kIGJyaW5nICdlbSBiYWNrIGhlcmUhXCJgLFxuICAgICAgICBjbHVlOiAnTG9vayBhbG9uZyB0aGUgc25vd3kgY29iYmxlc3RvbmVzIG5lYXIgdGhlIGdhc2xhbXAsIHRoZSBjbG9ja21ha2VyXFwncyB3aW5kb3csIGFuZCB0aGUgZ2VuZXJhbCBzdG9yZSB3aW5kb3cuJyxcbiAgICAgICAgY2hvaWNlczogW3sgbGFiZWw6IFwiSSdsbCBmaW5kIGFsbCAzIHRvcm4gc2NyYXBzIVwiLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9XSxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzdCA9PT0gJ2NoMl9maW5kX3NjcmFwcycpIHtcbiAgICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgICBzcGVha2VyOiAnVG9ieScsXG4gICAgICAgIHJvbGU6ICdMb25kb24gTmV3c3BhcGVyIEJveSAoMTg0MyknLFxuICAgICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY19uZXdzYm95LnBuZycsXG4gICAgICAgIHRleHRIdG1sOiBgXCJZb3UndmUgZm91bmQgPHN0cm9uZz4ke2dhbWVTdGF0ZS5jb2xsZWN0ZWRTY3JhcHMubGVuZ3RofSBvZiAzPC9zdHJvbmc+IHRvcm4gbWVzc2FnZSBzY3JhcHMgc28gZmFyISBDaGVjayBuZWFyIHRoZSBnYXNsYW1wLCB0aGUgY2xvY2ttYWtlcidzIHdpbmRvdywgYW5kIGRvd24gYnkgdGhlIGdlbmVyYWwgc3RvcmUhXCJgLFxuICAgICAgICBjaG9pY2VzOiBbeyBsYWJlbDogXCJJJ2xsIGtlZXAgc2VhcmNoaW5nIVwiLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9XSxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzdCA9PT0gJ2NoMl9kZWNvZGVfbWVzc2FnZScpIHtcbiAgICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgICBzcGVha2VyOiAnVG9ieScsXG4gICAgICAgIHJvbGU6ICdMb25kb24gTmV3c3BhcGVyIEJveSAoMTg0MyknLFxuICAgICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY19uZXdzYm95LnBuZycsXG4gICAgICAgIHRleHRIdG1sOlxuICAgICAgICAgICdcIkJyaWxsaWFudFx1MjAxNHlvdSBjYXVnaHQgYWxsIDMgdG9ybiBzY3JhcHMhIFRyb3VibGUgaXMsIHRoZXlcXCdyZSBwYWNrZWQgd2l0aCB0cmlja3kgd29yZHMgbGlrZSA8ZW0+cG9zdC1oYXN0ZTwvZW0+LCA8ZW0+Zm9ydG5pZ2h0PC9lbT4sIGFuZCA8ZW0+ZmFydGhpbmc8L2VtPi4gTGV0XFwncyBsYXkgdGhlbSBvdXQgYW5kIHBpZWNlIHRoZSBtZWFuaW5nIHRvZ2V0aGVyIVwiJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAnUmVjb25zdHJ1Y3QgdGhlIFNlY3JldCBNZXNzYWdlJyxcbiAgICAgICAgICAgIG9uU2VsZWN0OiAoKSA9PiB7XG4gICAgICAgICAgICAgIGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCk7XG4gICAgICAgICAgICAgIGdhbWVTdGF0ZS5vcGVuTGFuZ3VhZ2VQdXp6bGUoJ2NoMl9tZXNzYWdlJyk7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgICAgeyBsYWJlbDogJ0dpdmUgbWUgYSBzZWNvbmQnLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9LFxuICAgICAgICBdLFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHN0ID09PSAnY2gyX2ZpbmRfcGFja2FnZScpIHtcbiAgICAgIGlmIChnYW1lU3RhdGUuaGFzSXRlbSgnaGlkZGVuX3BhY2thZ2UnKSkge1xuICAgICAgICBnYW1lU3RhdGUucmVtb3ZlSXRlbSgnaGlkZGVuX3BhY2thZ2UnKTtcbiAgICAgICAgZ2FtZVN0YXRlLmFkZEl0ZW0oJ2JyYXNzX3NjcmV3cycpO1xuICAgICAgICBnYW1lU3RhdGUuc2V0U3RhZ2UoJ2NoMl9oYXNfc2NyZXdzJyk7XG4gICAgICAgIHNvdW5kLnBsYXkoJ2Rpc2NvdmVyJywgMC44NSk7XG4gICAgICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgICAgIHNwZWFrZXI6ICdUb2J5JyxcbiAgICAgICAgICByb2xlOiAnTG9uZG9uIE5ld3NwYXBlciBCb3kgKDE4NDMpJyxcbiAgICAgICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY19uZXdzYm95LnBuZycsXG4gICAgICAgICAgdGV4dEh0bWw6XG4gICAgICAgICAgICAnXCJCbGltZXlcdTIwMTR5b3UgZm91bmQgdGhlIGJyYXNzLWJvdW5kIHBhY2thZ2UgcmlnaHQgYmVuZWF0aCB0aGUgYmFrZXJ5IGF3bmluZyEgQW5kIGxvb2sgd2hhdCB3YXMgdHVja2VkIGluc2lkZSBmb3IgTXIuIEFsZHJpZGdlOiBhIGNvbXBsZXRlIDxzdHJvbmc+U2V0IG9mIEJyYXNzIFNjcmV3czwvc3Ryb25nPiEgSHVycnkgYmFjayB0byBoaXMgd29ya3Nob3AgdG8gZmFzdGVuIHRoZW0gaW4hXCInLFxuICAgICAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiBcIlRoYW5rcywgVG9ieSEgQmFjayB0byBNci4gQWxkcmlkZ2UncyBXb3Jrc2hvcCFcIiwgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfV0sXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgICAgc3BlYWtlcjogJ1RvYnknLFxuICAgICAgICByb2xlOiAnTG9uZG9uIE5ld3NwYXBlciBCb3kgKDE4NDMpJyxcbiAgICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfbmV3c2JveS5wbmcnLFxuICAgICAgICB0ZXh0SHRtbDogJ1wiUmVtZW1iZXIgd2hhdCB3ZSBkZWNvZGVkISBXYWxrIHJpZ2h0IHRvIHRoZSA8c3Ryb25nPkJha2VyeSBBd25pbmc8L3N0cm9uZz4gb24gdGhlIGZhciByaWdodCBzaWRlIG9mIHRoZSBzdHJlZXQgdG8gZ3JhYiB0aGUgaGlkZGVuIHBhY2thZ2UhXCInLFxuICAgICAgICBjaG9pY2VzOiBbeyBsYWJlbDogXCJJJ2xsIGNoZWNrIGJlbmVhdGggdGhlIEJha2VyeSBBd25pbmchXCIsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICBzcGVha2VyOiAnVG9ieScsXG4gICAgICByb2xlOiAnTG9uZG9uIE5ld3NwYXBlciBCb3kgKDE4NDMpJyxcbiAgICAgIHBvcnRyYWl0VXJsOiAnYXNzZXRzL3Nwcml0ZXMvbnBjX25ld3Nib3kucG5nJyxcbiAgICAgIHRleHRIdG1sOiBgXCJFeHRyYSEgRXh0cmEhICR7Z2FtZVN0YXRlLmN1c3RvbWl6YXRpb24ubmFtZX0gY3JhY2tzIHRoZSBMb25kb24gY29kZSEgR29vZCBsdWNrIGZpeGluZyB0aGUgcmVzdCBvZiB0aGF0IFRpbWUgTWFjaGluZSFcImAsXG4gICAgICBjaG9pY2VzOiBbeyBsYWJlbDogJ1NlZSB5b3UgYXJvdW5kLCBUb2J5IScsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjb2xsZWN0U3RyZWV0U2NyYXAoc2NyYXBJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgc291bmQucGxheSgncGFwZXJfcnVzdGxlJywgMC43OCk7XG4gICAgZ2FtZVN0YXRlLmNvbGxlY3RTY3JhcChzY3JhcElkKTtcbiAgICBjb25zdCBuID0gZ2FtZVN0YXRlLmNvbGxlY3RlZFNjcmFwcy5sZW5ndGg7XG4gICAgaWYgKG4gPj0gMykge1xuICAgICAgc291bmQucGxheSgnZGlzY292ZXInLCAwLjc1KTtcbiAgICAgIGdhbWVTdGF0ZS5zaG93VG9hc3QoJ0FsbCAzIHRvcm4gc2NyYXBzIGNvbGxlY3RlZCEgUmV0dXJuIHRvIFRvYnkgdG8gZGVjb2RlIHRoZSBtZXNzYWdlIScpO1xuICAgIH0gZWxzZSB7XG4gICAgICBnYW1lU3RhdGUuc2hvd1RvYXN0KGBDb2xsZWN0ZWQgdG9ybiBtZXNzYWdlIHNjcmFwICgke259LzMpIWApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY29sbGVjdEhpZGRlblBhY2thZ2UoKTogdm9pZCB7XG4gICAgc291bmQucGxheSgnZGlzY292ZXInLCAwLjgpO1xuICAgIGdhbWVTdGF0ZS5hZGRJdGVtKCdoaWRkZW5fcGFja2FnZScpO1xuICAgIGdhbWVTdGF0ZS5zaG93VG9hc3QoJ0ZvdW5kIHRoZSBIaWRkZW4gQnJhc3MtQm91bmQgUGFja2FnZSEgQnJpbmcgaXQgYmFjayB0byBUb2J5IScpO1xuICB9XG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT0gQ0hBUFRFUiAzOiBUSEUgVEFJTE9SJ1MgVFJPVUJMRSA9PT09PT09PT09PT09PT09PT09PVxuXG4gIHByaXZhdGUgdGFsa1RvVGFpbG9yKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0ID0gZ2FtZVN0YXRlLnN0YWdlO1xuICAgIGlmIChnYW1lU3RhdGUuZ2V0Q2hhcHRlck51bWJlcigpIDwgMykge1xuICAgICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICAgIHNwZWFrZXI6ICdNci4gU2FtdWVsIE9zZWknLFxuICAgICAgICByb2xlOiAnTWFzdGVyIFRhaWxvciAoMTg0MyknLFxuICAgICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY190YWlsb3IucG5nJyxcbiAgICAgICAgdGV4dEh0bWw6XG4gICAgICAgICAgJ1wiR29vZCBldmVuaW5nLCB5b3VuZyBmcmllbmQhIFdlbGNvbWUgdG8gT3NlaSBCZXNwb2tlIFRhaWxvcmluZy4gRmluaXNoIGluc3RhbGxpbmcgeW91ciBCcmFzcyBTY3Jld3MgYXQgTXIuIEFsZHJpZGdlXFwncyB3b3Jrc2hvcCBmaXJzdCwgdGhlbiBzdG9wIGJhY2tcdTIwMTRJIGhhdmUgYW4gYW50aXF1ZSBicmFzcyBjcmFuayBoYW5kbGUgeW91IG1heSBuZWVkIVwiJyxcbiAgICAgICAgY2hvaWNlczogW3sgbGFiZWw6IFwiSSdsbCByZXR1cm4gb25jZSB0aGUgc2NyZXdzIGFyZSBpbnN0YWxsZWQhXCIsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHN0ID09PSAnY2gzX3Zpc2l0X3RhaWxvcicpIHtcbiAgICAgIGdhbWVTdGF0ZS5zZXRTdGFnZSgnY2gzX2ludmVzdGlnYXRlX3Nob3AnKTtcbiAgICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgICBzcGVha2VyOiAnTXIuIFNhbXVlbCBPc2VpJyxcbiAgICAgICAgcm9sZTogJ01hc3RlciBUYWlsb3IgKDE4NDMpJyxcbiAgICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfdGFpbG9yLnBuZycsXG4gICAgICAgIHRleHRIdG1sOlxuICAgICAgICAgIGBcIkFoLCAke2dhbWVTdGF0ZS5jdXN0b21pemF0aW9uLm5hbWV9ISBJIGRvIGhhdmUgTXIuIEFsZHJpZGdlJ3MgPHN0cm9uZz5CcmFzcyBDcmFuayBIYW5kbGU8L3N0cm9uZz4sIGJ1dCBJJ20gY2F1Z2h0IGluIGEgZHJlYWRmdWwgbWlzdW5kZXJzdGFuZGluZyB3aXRoIExhZHkgQ2xhcmEgUGVtYmVydG9uLiBTaGUgZ3JldyBxdWl0ZSA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPmluZGlnbmFudDwvc3Bhbj4gdGhpbmtpbmcgSSBmb3Jnb3QgaGVyIHdpbnRlciBjb2F0LCBhbmQgd29ycmllZCBJJ2Qgc291bmQgPHNwYW4gY2xhc3M9XCJ2b2NhYi1oaWdobGlnaHRcIj5pbXBlcnRpbmVudDwvc3Bhbj4gaWYgSSBhcmd1ZWQgYmFjayEgUGxlYXNlIGluc3BlY3QgdGhlIDxzdHJvbmc+T3JkZXIgU2xpcDwvc3Ryb25nPiBvbiBteSBjdXR0aW5nIHRhYmxlIGFuZCB0aGUgPHN0cm9uZz5GYWJyaWMgTGVkZ2VyPC9zdHJvbmc+IG9uIHRoZSByaWdodCBjb3VudGVyIVwiYCxcbiAgICAgICAgY2x1ZTogJ0luc3BlY3QgYm90aCB3cml0dGVuIGNsdWVzIGluIHRoZSBzaG9wIGFuZCBzcGVhayB3aXRoIExhZHkgUGVtYmVydG9uIHRvIHNlZSBib3RoIHNpZGVzLicsXG4gICAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiBcIkknbGwgaW5zcGVjdCB0aGUgT3JkZXIgU2xpcCBhbmQgRmFicmljIExlZGdlciFcIiwgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfV0sXG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc3QgPT09ICdjaDNfaW52ZXN0aWdhdGVfc2hvcCcpIHtcbiAgICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgICBzcGVha2VyOiAnTXIuIFNhbXVlbCBPc2VpJyxcbiAgICAgICAgcm9sZTogJ01hc3RlciBUYWlsb3IgKDE4NDMpJyxcbiAgICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfdGFpbG9yLnBuZycsXG4gICAgICAgIHRleHRIdG1sOiBgXCJZb3UndmUgY2hlY2tlZCA8c3Ryb25nPiR7Z2FtZVN0YXRlLnRhaWxvckNsdWVzRm91bmQubGVuZ3RofSBvZiAyPC9zdHJvbmc+IHdyaXR0ZW4gY2x1ZXMuIEJlIHN1cmUgdG8gaW5zcGVjdCBib3RoIHRoZSA8c3Ryb25nPlNtdWRnZWQgT3JkZXIgU2xpcDwvc3Ryb25nPiBvbiB0aGUgY2VudGVyIHRhYmxlIGFuZCB0aGUgPHN0cm9uZz5GYWJyaWMgU3dhdGNoIExlZGdlcjwvc3Ryb25nPiBvbiB0aGUgcmlnaHQgY291bnRlciFcImAsXG4gICAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiBcIkknbGwgY2hlY2sgYm90aCBjbHVlcyFcIiwgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfV0sXG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc3QgPT09ICdjaDNfcmVzb2x2ZV9kaXNwdXRlJykge1xuICAgICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICAgIHNwZWFrZXI6ICdNci4gU2FtdWVsIE9zZWknLFxuICAgICAgICByb2xlOiAnTWFzdGVyIFRhaWxvciAoMTg0MyknLFxuICAgICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY190YWlsb3IucG5nJyxcbiAgICAgICAgdGV4dEh0bWw6XG4gICAgICAgICAgJ1wiWW91IHNwb3R0ZWQgdGhlIGluayBzbXVkZ2UhIEhlbHAgbWUgcGhyYXNlIGEgcmVzcGVjdGZ1bCwgY2xlYXIgZXhwbGFuYXRpb24gc28gTGFkeSBQZW1iZXJ0b24gZmVlbHMgaGVhcmQgYW5kIHdlIGNhbiB0dXJuIHRoaXMgdGVuc2lvbiBiYWNrIGludG8gd2FybSA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPm1pcnRoPC9zcGFuPiFcIicsXG4gICAgICAgIGNob2ljZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ0FycmFuZ2UgYSBSZXNwZWN0ZnVsIFJlc3BvbnNlJyxcbiAgICAgICAgICAgIG9uU2VsZWN0OiAoKSA9PiB7XG4gICAgICAgICAgICAgIGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCk7XG4gICAgICAgICAgICAgIGdhbWVTdGF0ZS5vcGVuTGFuZ3VhZ2VQdXp6bGUoJ2NoM190YWlsb3InKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7IGxhYmVsOiAnTGV0IG1lIHRoaW5rIGEgbW9tZW50Jywgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfSxcbiAgICAgICAgXSxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgc3BlYWtlcjogJ01yLiBTYW11ZWwgT3NlaScsXG4gICAgICByb2xlOiAnTWFzdGVyIFRhaWxvciAoMTg0MyknLFxuICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfdGFpbG9yLnBuZycsXG4gICAgICB0ZXh0SHRtbDogJ1wiV2l0aCBwYXRpZW5jZSBhbmQgY2FyZWZ1bCB3b3JkIGNob2ljZSwgZXZlbiBhIGZyb3N0eSBtaXN1bmRlcnN0YW5kaW5nIG1lbHRzIGludG8gbGF1Z2h0ZXIhIEJlc3Qgb2YgbHVjayB3aXRoIHRoYXQgQnJhc3MgQ3JhbmsgSGFuZGxlIVwiJyxcbiAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiAnVGhhbmsgeW91LCBNci4gT3NlaSEnLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9XSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdGFsa1RvQ3VzdG9tZXIoKTogdm9pZCB7XG4gICAgY29uc3QgcmVzb2x2ZWQgPSBnYW1lU3RhdGUuZ2V0Q2hhcHRlck51bWJlcigpID4gMyB8fCBnYW1lU3RhdGUuc3RhZ2UgPT09ICdjaDNfaGFzX2NyYW5rJztcbiAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgIHNwZWFrZXI6ICdMYWR5IENsYXJhIFBlbWJlcnRvbicsXG4gICAgICByb2xlOiAnVGFpbG9yIFNob3AgQ3VzdG9tZXInLFxuICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfY3VzdG9tZXIucG5nJyxcbiAgICAgIHRleHRIdG1sOiByZXNvbHZlZFxuICAgICAgICA/ICdcIldoYXQgYSByZWxpZWZcdTIwMTRhbmQgd2hhdCBleHF1aXNpdGUgc3RpdGNoaW5nIG9uIG15IGVtZXJhbGQgd29vbCBjbG9hayEgVGhhbmsgeW91IGZvciBsaXN0ZW5pbmcgY2FyZWZ1bGx5IGluc3RlYWQgb2YganVtcGluZyB0byBoYXJzaCB3b3Jkcy4gVHJ1bHkgYSBtb21lbnQgb2YgaG9saWRheSBtaXJ0aCFcIidcbiAgICAgICAgOiAnXCJIbXBoISBJIGFtIHJhdGhlciA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPmluZGlnbmFudDwvc3Bhbj5cdTIwMTRteSByZWNlaXB0IHNheXMgdGhlIDEydGgsIHlldCBpdCBzZWVtcyBub2JvZHkgY2hlY2tlZCEgTWluZCB5b3UsIEkgYXBwcmVjaWF0ZSBwb2xpdGUgbWFubmVyczsgSSBzaW1wbHkgd2FudCB0byBrbm93IHdoYXQgaGFwcGVuZWQgdG8gbXkgZW1lcmFsZCB3aW50ZXIgY29hdCFcIicsXG4gICAgICBjbHVlOiAnU2hlIGlzIHVwc2V0IGJlY2F1c2Ugc2hlIGZlZWxzIHVuaGVhcmRcdTIwMTRjaGVjayB0aGUgY3V0dGluZyB0YWJsZSBPcmRlciBTbGlwIGFuZCByaWdodC1jb3VudGVyIEZhYnJpYyBMZWRnZXIhJyxcbiAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiBcIldlJ2xsIHNvcnQgdGhpcyBvdXQgcG9saXRlbHksIExhZHkgUGVtYmVydG9uIVwiLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9XSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgaW5zcGVjdFRhaWxvckNsdWUoY2x1ZUlkOiAnb3JkZXJfc2xpcCcgfCAnZmFicmljX2xlZGdlcicpOiB2b2lkIHtcbiAgICBzb3VuZC5wbGF5KCdwYXBlcl9ydXN0bGUnLCAwLjcyKTtcbiAgICBpZiAoZ2FtZVN0YXRlLnN0YWdlID09PSAnY2gzX3Zpc2l0X3RhaWxvcicpIGdhbWVTdGF0ZS5zZXRTdGFnZSgnY2gzX2ludmVzdGlnYXRlX3Nob3AnKTtcbiAgICBnYW1lU3RhdGUubWFya1RhaWxvckNsdWUoY2x1ZUlkKTtcblxuICAgIGNvbnN0IHRleHQgPVxuICAgICAgY2x1ZUlkID09PSAnb3JkZXJfc2xpcCdcbiAgICAgICAgPyAnQSBwYXBlciBvcmRlciBzbGlwIG9uIHRoZSBjdXR0aW5nIHRhYmxlLiBBIHN0cmF5IGRyb3Agb2Ygd2V0IGluayBzbXVkZ2VkIHRoZSBudW1lcmFsIDxzdHJvbmc+XCIxMnRoXCI8L3N0cm9uZz4gc28gaXQgbG9va2VkIGxpa2UgPHN0cm9uZz5cIjE3dGhcIjwvc3Ryb25nPiEnXG4gICAgICAgIDogJ01yLiBPc2VpXFwncyBuZWF0IGZhYnJpYyBzd2F0Y2ggbGVkZ2VyIHNob3dzOiA8ZW0+XCJMYWR5IENsYXJhIFBlbWJlcnRvbiBcdTIwMTQgRW1lcmFsZCBXb29sIFdpbnRlciBDb2F0IFx1MjAxNCBGSU5JU0hFRCAmYW1wOyBwcmVzc2VkIG9uIERlYy4gMTF0aCwgYXdhaXRpbmcgY29sbGVjdGlvbiFcIjwvZW0+JztcblxuICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgc3BlYWtlcjogY2x1ZUlkID09PSAnb3JkZXJfc2xpcCcgPyAnU211ZGdlZCBPcmRlciBTbGlwJyA6ICdGYWJyaWMgU3dhdGNoIExlZGdlcicsXG4gICAgICByb2xlOiBgVGFpbG9yIFNob3AgQ2x1ZSAoJHtnYW1lU3RhdGUudGFpbG9yQ2x1ZXNGb3VuZC5sZW5ndGh9LzIpYCxcbiAgICAgIHBvcnRyYWl0VXJsOiBjbHVlSWQgPT09ICdvcmRlcl9zbGlwJyA/ICdhc3NldHMvc3ByaXRlcy9pY29uX3BhcmNlbC5wbmcnIDogJ2Fzc2V0cy9zcHJpdGVzL2ljb25fbGVkZ2VyLnBuZycsXG4gICAgICB0ZXh0SHRtbDogdGV4dCxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGxhYmVsOlxuICAgICAgICAgICAgZ2FtZVN0YXRlLnRhaWxvckNsdWVzRm91bmQubGVuZ3RoID49IDJcbiAgICAgICAgICAgICAgPyAnU3BlYWsgd2l0aCBNci4gT3NlaSB0byByZXNvbHZlIHRoZSBkaXNwdXRlISdcbiAgICAgICAgICAgICAgOiAnTG9vayBmb3IgdGhlIG90aGVyIGNsdWUnLFxuICAgICAgICAgIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9KTtcbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IENIQVBURVIgNDogVEhFIFZPSUNFUyBPRiBMT05ET04gPT09PT09PT09PT09PT09PT09PT1cblxuICBwcml2YXRlIHRhbGtUb01hZXZlKCk6IHZvaWQge1xuICAgIGlmIChnYW1lU3RhdGUuc3RhZ2UgPT09ICdjaDRfdmlzaXRfc3F1YXJlJykgZ2FtZVN0YXRlLnNldFN0YWdlKCdjaDRfaW50ZXJ2aWV3X2xvY2FscycpO1xuICAgIGdhbWVTdGF0ZS5tYXJrSW50ZXJ2aWV3ZWQoJ21hZXZlJyk7XG4gICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICBzcGVha2VyOiBcIk1hZXZlIE8nQ29ubm9yXCIsXG4gICAgICByb2xlOiAnQm9va3N0YWxsIEtlZXBlciAoSXJpc2gtQnJpdGlzaCBEaWFsZWN0KScsXG4gICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY19ib29rc3RhbGwucG5nJyxcbiAgICAgIHZvaWNlVXJsOiAnYXNzZXRzL2F1ZGlvL3ZvX21hZXZlLm1wMycsXG4gICAgICB0ZXh0SHRtbDpcbiAgICAgICAgJ1wiQml0dGVybHkgY29sZCBvdXQgdG9uaWdodCwgaXNuXFwndCBpdD8gUHVsbCBvbiBhIHRoaWNrIHdvb2xsZW4gPHNwYW4gY2xhc3M9XCJ2b2NhYi1oaWdobGlnaHRcIj5qdW1wZXI8L3NwYW4+IGFuZCBjb21lIHdhcm0geW91cnNlbGYgd2l0aCBhIDxzcGFuIGNsYXNzPVwidm9jYWItaGlnaGxpZ2h0XCI+YmlzY3VpdDwvc3Bhbj4gYnkgdGhlIHN0YWxsIVwiPGJyLz48YnIvPjxlbT5TaGUgc21pbGVzOiBcIkluIDIwMjYgQW1lcmljYSB5b3UgbWlnaHQgc2F5IFxcJ3N3ZWF0ZXJcXCcgYW5kIFxcJ2Nvb2tpZSxcXCcgd2hpbGUgYWNyb3NzIEJyaXRhaW4gYW5kIElyZWxhbmQgcGVvcGxlIHN0aWxsIHNheSBcXCdqdW1wZXJcXCcgYW5kIFxcJ2Jpc2N1aXRcXCdcdTIwMTRhbmQgZXZlcnkgcmVnaW9uIGhhcyBpdHMgb3duIGxpbHRpbmcgdm9pY2UhXCI8L2VtPicsXG4gICAgICBjbHVlOiAnTm90aWNlIGhvdyBldmVyeWRheSB2b2NhYnVsYXJ5IGRpZmZlcnMgYmV0d2VlbiBCcml0aXNoIGFuZCBBbWVyaWNhbiBFbmdsaXNoXHUyMDE0YW5kIGhvdyByZWdpb25hbCBhY2NlbnRzIHZhcnkgYWNyb3NzIEJyaXRhaW4uJyxcbiAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiAnVGhhbmsgeW91LCBNYWV2ZSEnLCBvblNlbGVjdDogKCkgPT4gZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKSB9XSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdGFsa1RvQXJ0aWUoKTogdm9pZCB7XG4gICAgaWYgKGdhbWVTdGF0ZS5zdGFnZSA9PT0gJ2NoNF92aXNpdF9zcXVhcmUnKSBnYW1lU3RhdGUuc2V0U3RhZ2UoJ2NoNF9pbnRlcnZpZXdfbG9jYWxzJyk7XG4gICAgZ2FtZVN0YXRlLm1hcmtJbnRlcnZpZXdlZCgnYXJ0aWUnKTtcbiAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgIHNwZWFrZXI6ICdBcnRodXIgXCJBcnRpZVwiIEZpbmNoJyxcbiAgICAgIHJvbGU6ICdFYXN0IExvbmRvbiBQb3J0ZXIgKDE4NDMgQ29ja25leSBEaWFsZWN0KScsXG4gICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY19wb3J0ZXIucG5nJyxcbiAgICAgIHZvaWNlVXJsOiAnYXNzZXRzL2F1ZGlvL3ZvX2FydGllLm1wMycsXG4gICAgICB0ZXh0SHRtbDpcbiAgICAgICAgJ1wiUmlnaHQgeW91IGFyZSwgeW91bmcgZnJpZW5kISBBIDxzcGFuIGNsYXNzPVwidm9jYWItaGlnaGxpZ2h0XCI+cXVlZXI8L3NwYW4+IHNpZ2h0IGl0IGlzIHNlZWluZyBzbm93IHRoaXMgdGhpY2sgZm9yIGp1c3QgdHVwcGVuY2UgYSBsb2FmLCBlaD9cIjxici8+PGJyLz48ZW0+QXJ0aWUgY2h1Y2tsZXM6IFwiQmFjayBoZXJlIGluIDE4NDNcdTIwMTRqdXN0IGxpa2UgaW4gRGlja2Vuc1xcJ3MgYm9va3NcdTIwMTRmb2xrcyBzYXkgXFwncXVlZXJcXCcgdG8gbWVhbiBzdHJhbmdlIG9yIHVudXN1YWwhIEV2ZW4gaW5zaWRlIExvbmRvbiBhbG9uZSwgRWFzdCBFbmQgcG9ydGVycyBhbmQgV2VzdG1pbnN0ZXIgc2Nob2xhcnMgZG9uXFwndCB0YWxrIHRoZSBzYW1lIVwiPC9lbT4nLFxuICAgICAgY2x1ZTogJ0luIDE4NDMgRW5nbGlzaCwgXCJxdWVlclwiIG1lYW50IFwic3RyYW5nZSBvciB1bnVzdWFsXCJcdTIwMTRzaG93aW5nIGhvdyB3b3JkIG1lYW5pbmdzIGV2b2x2ZSBvdmVyIHRpbWUuJyxcbiAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiAnRmFzY2luYXRpbmdcdTIwMTR0aGFua3MsIEFydGllIScsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB0YWxrVG9FdmVseW4oKTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSBnYW1lU3RhdGUuc3RhZ2U7XG4gICAgaWYgKGdhbWVTdGF0ZS5nZXRDaGFwdGVyTnVtYmVyKCkgPCA0KSB7XG4gICAgICBnYW1lU3RhdGUub3BlbkRpYWxvZ3VlKHtcbiAgICAgICAgc3BlYWtlcjogJ0RyLiBFdmVseW4gTWVuc2FoJyxcbiAgICAgICAgcm9sZTogJ0xvbmRvbiBTY2hvbGFyICYgQW50aXF1YXJpYW4nLFxuICAgICAgICBwb3J0cmFpdFVybDogJ2Fzc2V0cy9zcHJpdGVzL25wY19zY2hvbGFyLnBuZycsXG4gICAgICAgIHRleHRIdG1sOlxuICAgICAgICAgICdcIldlbGNvbWUgdG8gQ292ZW50IE1hcmtldCBTcXVhcmUhIEZpbmlzaCBpbnN0YWxsaW5nIHlvdXIgQnJhc3MgQ3JhbmsgSGFuZGxlIGF0IE1yLiBBbGRyaWRnZVxcJ3Mgd29ya3Nob3AgZmlyc3RcdTIwMTR0aGVuIGNvbWUgYmFjayB0byBpbnZlc3RpZ2F0ZSB0aGUgVm9pY2VzIG9mIExvbmRvbiBmb3IgdGhlIFBvd2VyIFJlZ3VsYXRvciFcIicsXG4gICAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiBcIkknbGwgYmUgYmFjayBpbiBDaGFwdGVyIDQsIERyLiBNZW5zYWghXCIsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHN0ID09PSAnY2g0X3Zpc2l0X3NxdWFyZScpIGdhbWVTdGF0ZS5zZXRTdGFnZSgnY2g0X2ludGVydmlld19sb2NhbHMnKTtcbiAgICBnYW1lU3RhdGUubWFya0ludGVydmlld2VkKCdldmVseW4nKTtcblxuICAgIGlmIChnYW1lU3RhdGUuc3RhZ2UgPT09ICdjaDRfdm9pY2VfY2hhbGxlbmdlJykge1xuICAgICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICAgIHNwZWFrZXI6ICdEci4gRXZlbHluIE1lbnNhaCcsXG4gICAgICAgIHJvbGU6ICdMb25kb24gU2Nob2xhciAmIEFudGlxdWFyaWFuJyxcbiAgICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfc2Nob2xhci5wbmcnLFxuICAgICAgICB2b2ljZVVybDogJ2Fzc2V0cy9hdWRpby92b19ldmVseW4ubXAzJyxcbiAgICAgICAgdGV4dEh0bWw6XG4gICAgICAgICAgJ1wiTGFuZ3VhZ2UgaXMgbmV2ZXIgZnJvemVuIGluIGFtYmVyLiBFdmVuIGFjcm9zcyBvbmUgY2l0eSwgZXZlcnkgbmVpZ2hib3VyaG9vZCBjYXJyaWVzIGl0cyBvd24gbXVzaWNcdTIwMTRhbmQgdHJ1ZSA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPmJlbmV2b2xlbmNlPC9zcGFuPiBzcGVha3MgaW4gZXZlcnkgYWNjZW50LlwiPGJyLz48YnIvPlwiWW91XFwndmUgc3Bva2VuIHdpdGggYWxsIHRocmVlIG9mIHVzISBSZWFkeSB0byBjb21wbGV0ZSB0aGUgPHN0cm9uZz5Wb2ljZXMgb2YgTG9uZG9uIExpc3RlbmluZyBMYWI8L3N0cm9uZz4gdG8gZWFybiB0aGUgPHN0cm9uZz5Qb3dlciBSZWd1bGF0b3I8L3N0cm9uZz4/XCInLFxuICAgICAgICBjaG9pY2VzOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgbGFiZWw6ICdPcGVuIHRoZSBWb2ljZXMgb2YgTG9uZG9uIExpc3RlbmluZyBMYWInLFxuICAgICAgICAgICAgb25TZWxlY3Q6ICgpID0+IHtcbiAgICAgICAgICAgICAgZ2FtZVN0YXRlLmNsb3NlRGlhbG9ndWUoKTtcbiAgICAgICAgICAgICAgZ2FtZVN0YXRlLm9wZW5MYW5ndWFnZVB1enpsZSgnY2g0X3ZvaWNlcycpO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHsgbGFiZWw6ICdMZXQgbWUgcmVwbGF5IHRoZSBjb252ZXJzYXRpb25zIGZpcnN0Jywgb25TZWxlY3Q6ICgpID0+IGdhbWVTdGF0ZS5jbG9zZURpYWxvZ3VlKCkgfSxcbiAgICAgICAgXSxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChnYW1lU3RhdGUuc3RhZ2UgPT09ICdjaDRfaW50ZXJ2aWV3X2xvY2FscycpIHtcbiAgICAgIGdhbWVTdGF0ZS5vcGVuRGlhbG9ndWUoe1xuICAgICAgICBzcGVha2VyOiAnRHIuIEV2ZWx5biBNZW5zYWgnLFxuICAgICAgICByb2xlOiAnTG9uZG9uIFNjaG9sYXIgJiBBbnRpcXVhcmlhbicsXG4gICAgICAgIHBvcnRyYWl0VXJsOiAnYXNzZXRzL3Nwcml0ZXMvbnBjX3NjaG9sYXIucG5nJyxcbiAgICAgICAgdm9pY2VVcmw6ICdhc3NldHMvYXVkaW8vdm9fZXZlbHluLm1wMycsXG4gICAgICAgIHRleHRIdG1sOlxuICAgICAgICAgIGBcIkxhbmd1YWdlIGlzIG5ldmVyIGZyb3plbiBpbiBhbWJlclx1MjAxNGFuZCB0cnVlIDxzcGFuIGNsYXNzPVwidm9jYWItaGlnaGxpZ2h0XCI+YmVuZXZvbGVuY2U8L3NwYW4+IHNwZWFrcyBpbiBldmVyeSBhY2NlbnQhIEJlZm9yZSBJIGhhbmQgb3ZlciB0aGUgPHN0cm9uZz5Qb3dlciBSZWd1bGF0b3I8L3N0cm9uZz4sIHNwZWFrIHdpdGggTWFldmUgYW5kIEFydGllIHRvbyBzbyB5b3UndmUgaGVhcmQgYWxsIDMgdm9pY2VzICgke2dhbWVTdGF0ZS5pbnRlcnZpZXdlZExvY2Fscy5sZW5ndGh9LzMgaW50ZXJ2aWV3ZWQpIVwiYCxcbiAgICAgICAgY2hvaWNlczogW3sgbGFiZWw6IFwiSSdsbCBzcGVhayB3aXRoIGV2ZXJ5b25lIGluIHRoZSBzcXVhcmUhXCIsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgZ2FtZVN0YXRlLm9wZW5EaWFsb2d1ZSh7XG4gICAgICBzcGVha2VyOiAnRHIuIEV2ZWx5biBNZW5zYWgnLFxuICAgICAgcm9sZTogJ0xvbmRvbiBTY2hvbGFyICYgQW50aXF1YXJpYW4nLFxuICAgICAgcG9ydHJhaXRVcmw6ICdhc3NldHMvc3ByaXRlcy9ucGNfc2Nob2xhci5wbmcnLFxuICAgICAgdGV4dEh0bWw6ICdcIlRha2UgdGhhdCBQb3dlciBSZWd1bGF0b3Igc2FmZWx5IGJhY2sgdG8gTXIuIEFsZHJpZGdlXFwncyB3b3Jrc2hvcFx1MjAxNDIwMjYgaXMgd2FpdGluZyBmb3IgeW91IVwiJyxcbiAgICAgIGNob2ljZXM6IFt7IGxhYmVsOiAnVGhhbmsgeW91LCBEci4gTWVuc2FoIScsIG9uU2VsZWN0OiAoKSA9PiBnYW1lU3RhdGUuY2xvc2VEaWFsb2d1ZSgpIH1dLFxuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiY29uc3QgbWVtb3J5RmFsbGJhY2sgPSBuZXcgTWFwPHN0cmluZywgdW5rbm93bj4oKTtcblxuZnVuY3Rpb24gdHJ5TG9jYWxHZXQ8VD4oa2V5OiBzdHJpbmcpOiBUIHwgbnVsbCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKGtleSk7XG4gICAgcmV0dXJuIHJhdyA/IChKU09OLnBhcnNlKHJhdykgYXMgVCkgOiBudWxsO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gKG1lbW9yeUZhbGxiYWNrLmdldChrZXkpIGFzIFQpID8/IG51bGw7XG4gIH1cbn1cblxuZnVuY3Rpb24gdHJ5TG9jYWxTZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogVCB7XG4gIG1lbW9yeUZhbGxiYWNrLnNldChrZXksIHZhbHVlKTtcbiAgdHJ5IHtcbiAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnNldEl0ZW0oa2V5LCBKU09OLnN0cmluZ2lmeSh2YWx1ZSkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBTYW5kYm94ZWQgaWZyYW1lOiBtZW1vcnkgZmFsbGJhY2sgYWxyZWFkeSB1cGRhdGVkXG4gIH1cbiAgcmV0dXJuIHZhbHVlO1xufVxuXG5mdW5jdGlvbiB0cnlMb2NhbERlbGV0ZShrZXk6IHN0cmluZyk6IHZvaWQge1xuICBtZW1vcnlGYWxsYmFjay5kZWxldGUoa2V5KTtcbiAgdHJ5IHtcbiAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IHBsYXRmb3JtID0ge1xuICBhc3luYyBsb2FkPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgICBjb25zdCBwZiA9IHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlO1xuICAgIGlmIChwZikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcmVzID0gYXdhaXQgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgICBwZi5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgICAgIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KCgpID0+IHJlc29sdmUoZGVmYXVsdFZhbHVlKSwgODAwKSksXG4gICAgICAgIF0pO1xuICAgICAgICByZXR1cm4gcmVzID8/IGRlZmF1bHRWYWx1ZTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBsb2NhbCA9IHRyeUxvY2FsR2V0PFQ+KGtleSk7XG4gICAgcmV0dXJuIGxvY2FsID8/IGRlZmF1bHRWYWx1ZTtcbiAgfSxcblxuICBhc3luYyBzYXZlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IHBmID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gICAgaWYgKHBmKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBwZi5zZXQoa2V5LCB2YWx1ZSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBmYWxsYmFjayBiZWxvd1xuICAgICAgfVxuICAgIH1cbiAgICB0cnlMb2NhbFNldChrZXksIHZhbHVlKTtcbiAgfSxcblxuICBhc3luYyBjbGVhcihrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IHBmID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gICAgaWYgKHBmKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBwZi5kZWxldGUoa2V5KTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGZhbGxiYWNrIGJlbG93XG4gICAgICB9XG4gICAgfVxuICAgIHRyeUxvY2FsRGVsZXRlKGtleSk7XG4gIH0sXG5cbiAgcmVnaXN0ZXJBdXRvU2F2ZShnZXR0ZXI6ICgpID0+IFJlY29yZDxzdHJpbmcsIHVua25vd24+KTogKCkgPT4gdm9pZCB7XG4gICAgY29uc3QgcGYgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgICBpZiAocGY/Lm9uQXV0b1NhdmUpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHJldHVybiBwZi5vbkF1dG9TYXZlKCgpID0+IGdldHRlcigpLCB7IGludGVydmFsTXM6IDEyMDAwIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybiAoKSA9PiB7fTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuICgpID0+IHt9O1xuICB9LFxuXG4gIHNldFRvdWNoQ29udHJvbHMoYWN0aXZlOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgZ3AgPSB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZDtcbiAgICBpZiAoIWdwKSByZXR1cm47XG4gICAgaWYgKCFhY3RpdmUpIHtcbiAgICAgIGdwLnNldENvbnRyb2xzKG51bGwpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBncC5zZXRDb250cm9scyh7XG4gICAgICBkcGFkOiAnYXJyb3dzJyxcbiAgICAgIGE6IHsgbGFiZWw6ICdJbnRlcmFjdCcsIGtleTogJ0tleUUnIH0sXG4gICAgfSk7XG4gIH0sXG59O1xuIiwgImltcG9ydCB7XG4gIEF1ZGlvU2V0dGluZ3MsXG4gIENoYXJhY3RlclByZXNldElkLFxuICBEaWFsb2d1ZUNob2ljZSxcbiAgRmFjZVN0eWxlSWQsXG4gIEdsYXNzZXNTdHlsZUlkLFxuICBIYWlyU3R5bGVJZCxcbiAgSW52ZW50b3J5SXRlbSxcbiAgT3V0Zml0U3R5bGVJZCxcbiAgUGhyYXNlYm9va0VudHJ5LFxuICBQbGF5ZXJDdXN0b21pemF0aW9uLFxuICBQcmVzZW50YXRpb25JZCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9BVURJT19TRVRUSU5HUzogQXVkaW9TZXR0aW5ncyA9IHtcbiAgbWFzdGVyVm9sdW1lOiAwLjg1LFxuICBtdXNpY1ZvbHVtZTogMC41NSxcbiAgZGlhbG9ndWVWb2x1bWU6IDAuOTUsXG4gIHNmeFZvbHVtZTogMC44LFxuICBtdXRlZDogZmFsc2UsXG4gIHN1YnRpdGxlc0VuYWJsZWQ6IHRydWUsXG59O1xuXG5leHBvcnQgY29uc3QgQ0hBUkFDVEVSX1BSRVNFVFM6IHtcbiAgaWQ6IENoYXJhY3RlclByZXNldElkO1xuICBsYWJlbDogc3RyaW5nO1xuICBzdWJ0aXRsZTogc3RyaW5nO1xuICBkZWZhdWx0TmFtZTogc3RyaW5nO1xuICBkZWZhdWx0SGFpcjogSGFpclN0eWxlSWQ7XG59W10gPSBbXG4gIHtcbiAgICBpZDogJ2JveScsXG4gICAgbGFiZWw6ICdCb3knLFxuICAgIHN1YnRpdGxlOiAnN3RoLUdyYWRlIFRyYXZlbGVyJyxcbiAgICBkZWZhdWx0TmFtZTogJ0FsZXgnLFxuICAgIGRlZmF1bHRIYWlyOiAnc2hvcnQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdnaXJsJyxcbiAgICBsYWJlbDogJ0dpcmwnLFxuICAgIHN1YnRpdGxlOiAnN3RoLUdyYWRlIFRyYXZlbGVyJyxcbiAgICBkZWZhdWx0TmFtZTogJ01heWEnLFxuICAgIGRlZmF1bHRIYWlyOiAnd2F2eScsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9DVVNUT01JWkFUSU9OOiBQbGF5ZXJDdXN0b21pemF0aW9uID0ge1xuICBuYW1lOiAnQWxleCcsXG4gIHByZXNldDogJ2JveScsXG4gIHByZXNlbnRhdGlvbjogJ25ldXRyYWwnLFxuICBza2luVG9uZTogJyNlYWMwOWQnLFxuICBoYWlyU3R5bGU6ICdzaG9ydCcsXG4gIGhhaXJDb2xvcjogJyM2YzNlMjInLFxuICBmYWNlU3R5bGU6ICd3YXJtJyxcbiAgZ2xhc3NlczogJ25vbmUnLFxuICBvdXRmaXRTdHlsZTogJ2hvb2RpZScsXG4gIHRvcENvbG9yOiAnIzJlNmY2YicsXG4gIHBhbnRzQ29sb3I6ICcjMzM0ZDZlJyxcbiAgc2hvZUNvbG9yOiAnIzVjNDAzMycsXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIFVrVXNDb21wYXJpc29uIHtcbiAgaWQ6IHN0cmluZztcbiAgdG9waWM6IHN0cmluZztcbiAgdWtXb3JkOiBzdHJpbmc7XG4gIHVrRXhhbXBsZTogc3RyaW5nO1xuICB1c1dvcmQ6IHN0cmluZztcbiAgdXNFeGFtcGxlOiBzdHJpbmc7XG4gIG5vdGU6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFVLX1VTX0NPTVBBUklTT05TOiBVa1VzQ29tcGFyaXNvbltdID0gW1xuICB7XG4gICAgaWQ6ICdqdW1wZXInLFxuICAgIHRvcGljOiAnV2FybSBDbG90aGluZycsXG4gICAgdWtXb3JkOiAnSnVtcGVyIChVSyknLFxuICAgIHVrRXhhbXBsZTogJ1B1bGwgb24gYSB3YXJtIHdvb2xsZW4ganVtcGVyIGJlZm9yZSBzdGVwcGluZyBpbnRvIHRoZSBzbm93LicsXG4gICAgdXNXb3JkOiAnU3dlYXRlciAoVVMpJyxcbiAgICB1c0V4YW1wbGU6ICdQdXQgb24gYSB3YXJtIHdvb2wgc3dlYXRlciBiZWZvcmUgc3RlcHBpbmcgaW50byB0aGUgc25vdy4nLFxuICAgIG5vdGU6ICdFdmVyeWRheSBjbG90aGluZyB2b2NhYnVsYXJ5IGRpZmZlcnMgYWNyb3NzIEVuZ2xpc2gtc3BlYWtpbmcgcmVnaW9ucy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdiaXNjdWl0JyxcbiAgICB0b3BpYzogJ0Jha2VkIFRyZWF0JyxcbiAgICB1a1dvcmQ6ICdCaXNjdWl0IChVSyknLFxuICAgIHVrRXhhbXBsZTogJ1dvdWxkIHlvdSBjYXJlIGZvciBhIHN3ZWV0IGdpbmdlciBiaXNjdWl0IHdpdGggeW91ciB0ZWE/JyxcbiAgICB1c1dvcmQ6ICdDb29raWUgKFVTKScsXG4gICAgdXNFeGFtcGxlOiAnV291bGQgeW91IGxpa2UgYSBzd2VldCBnaW5nZXIgY29va2llIHdpdGggeW91ciB0ZWE/JyxcbiAgICBub3RlOiAnSW4gQnJpdGFpbiwgYSBzd2VldCBiYWtlZCB0cmVhdCBpcyBhIGJpc2N1aXQ7IGluIHRoZSBVUywgYSBiaXNjdWl0IGlzIHNhdm9yeS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmb3J0bmlnaHQnLFxuICAgIHRvcGljOiAnVGltZSBTcGFuJyxcbiAgICB1a1dvcmQ6ICdGb3J0bmlnaHQgKFVLICYgMTg0MyknLFxuICAgIHVrRXhhbXBsZTogJ1RoZSBwYXJjZWwgd2lsbCBhcnJpdmUgaW4gYSBmb3J0bmlnaHQsIG5vdCB0b21vcnJvdy4nLFxuICAgIHVzV29yZDogJ1R3byBXZWVrcyAoVVMpJyxcbiAgICB1c0V4YW1wbGU6ICdUaGUgcGFja2FnZSB3aWxsIGFycml2ZSBpbiB0d28gd2Vla3MsIG5vdCB0b21vcnJvdy4nLFxuICAgIG5vdGU6ICdTaG9ydCBmb3IgXCJmb3VydGVlbiBuaWdodHNcIlx1MjAxNGNvbW1vbiBpbiAxODQzIExvbmRvbiBhbmQgc3RpbGwgdXNlZCBpbiBtb2Rlcm4gQnJpdGFpbi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzY2hlZHVsZScsXG4gICAgdG9waWM6ICdQcm9udW5jaWF0aW9uIFNoaWZ0JyxcbiAgICB1a1dvcmQ6ICdTY2hlZHVsZSAoTW9kZXJuIFVLKScsXG4gICAgdWtFeGFtcGxlOiAnTGV0IHVzIGNoZWNrIHRoZSB0cmFpbiBzY2hlZHVsZSBhdCB0aGUgc3RhdGlvbi4nLFxuICAgIHVzV29yZDogJ1NjaGVkdWxlIChNb2Rlcm4gVVMpJyxcbiAgICB1c0V4YW1wbGU6ICdMZXQgdXMgY2hlY2sgdGhlIHRyYWluIHNjaGVkdWxlIGF0IHRoZSBzdGF0aW9uLicsXG4gICAgbm90ZTogJ0V2ZW4gdGhlIGV4YWN0IHNhbWUgc3BlbGxpbmcgY2FuIHNvdW5kIGRpZmZlcmVudCBhY3Jvc3MgQnJpdGlzaCBhbmQgQW1lcmljYW4gc3BlYWtlcnNcdTIwMTRhbmQgYWNjZW50cyB2YXJ5IGFjcm9zcyBCcml0YWluIGl0c2VsZiEnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNLSU5fVE9ORVM6IHsgbGFiZWw6IHN0cmluZzsgaGV4OiBzdHJpbmcgfVtdID0gW1xuICB7IGxhYmVsOiAnUG9yY2VsYWluJywgaGV4OiAnI2Y0ZDNiYycgfSxcbiAgeyBsYWJlbDogJ1dhcm0gUGVhY2gnLCBoZXg6ICcjZWFjMDlkJyB9LFxuICB7IGxhYmVsOiAnR29sZGVuIFRhbicsIGhleDogJyNkOTliNzInIH0sXG4gIHsgbGFiZWw6ICdDYXJhbWVsJywgaGV4OiAnI2I4NzY0YycgfSxcbiAgeyBsYWJlbDogJ0NoZXN0bnV0JywgaGV4OiAnIzhlNTUzNCcgfSxcbiAgeyBsYWJlbDogJ01haG9nYW55JywgaGV4OiAnIzY4M2IyNCcgfSxcbiAgeyBsYWJlbDogJ0RlZXAgRXNwcmVzc28nLCBoZXg6ICcjNDgyODE4JyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEhBSVJfU1RZTEVTOiB7IGlkOiBIYWlyU3R5bGVJZDsgbGFiZWw6IHN0cmluZyB9W10gPSBbXG4gIHsgaWQ6ICdzaG9ydCcsIGxhYmVsOiAnU2hvcnQgQ3JvcCcgfSxcbiAgeyBpZDogJ3N0cmFpZ2h0JywgbGFiZWw6ICdTdHJhaWdodCcgfSxcbiAgeyBpZDogJ3dhdnknLCBsYWJlbDogJ1dhdnknIH0sXG4gIHsgaWQ6ICdjdXJseScsIGxhYmVsOiAnQ3VybHknIH0sXG4gIHsgaWQ6ICdjb2lseScsIGxhYmVsOiAnQ29pbHkgUHVmZicgfSxcbiAgeyBpZDogJ2JyYWlkZWQnLCBsYWJlbDogJ0JyYWlkZWQnIH0sXG4gIHsgaWQ6ICdsb2NzJywgbGFiZWw6ICdMb2NzJyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEhBSVJfQ09MT1JTOiB7IGxhYmVsOiBzdHJpbmc7IGhleDogc3RyaW5nIH1bXSA9IFtcbiAgeyBsYWJlbDogJ0pldCBCbGFjaycsIGhleDogJyMxYzE4MTcnIH0sXG4gIHsgbGFiZWw6ICdEYXJrIEVzcHJlc3NvJywgaGV4OiAnIzNiMjQxNycgfSxcbiAgeyBsYWJlbDogJ1dhcm0gQ2hlc3RudXQnLCBoZXg6ICcjNmMzZTIyJyB9LFxuICB7IGxhYmVsOiAnQXVidXJuIFJlZCcsIGhleDogJyM4ZjNiMWYnIH0sXG4gIHsgbGFiZWw6ICdIb25leSBCbG9uZGUnLCBoZXg6ICcjYzg5YjUyJyB9LFxuICB7IGxhYmVsOiAnU29mdCBBc2ggQnJvd24nLCBoZXg6ICcjNmI1NzQ4JyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEZBQ0VfU1RZTEVTOiB7IGlkOiBGYWNlU3R5bGVJZDsgbGFiZWw6IHN0cmluZyB9W10gPSBbXG4gIHsgaWQ6ICd3YXJtJywgbGFiZWw6ICdXYXJtIFNtaWxlJyB9LFxuICB7IGlkOiAnY3VyaW91cycsIGxhYmVsOiAnQnJpZ2h0ICYgQ3VyaW91cycgfSxcbiAgeyBpZDogJ2ZyZWNrbGVzJywgbGFiZWw6ICdDaGVlcmZ1bCBGcmVja2xlcycgfSxcbiAgeyBpZDogJ2NhbG0nLCBsYWJlbDogJ0NhbG0gJiBUaG91Z2h0ZnVsJyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEdMQVNTRVNfU1RZTEVTOiB7IGlkOiBHbGFzc2VzU3R5bGVJZDsgbGFiZWw6IHN0cmluZyB9W10gPSBbXG4gIHsgaWQ6ICdub25lJywgbGFiZWw6ICdObyBHbGFzc2VzJyB9LFxuICB7IGlkOiAncm91bmRfYnJhc3MnLCBsYWJlbDogJ1JvdW5kIEJyYXNzJyB9LFxuICB7IGlkOiAnY2xhc3NpY19kYXJrJywgbGFiZWw6ICdDbGFzc2ljIEZyYW1lcycgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBPVVRGSVRfU1RZTEVTOiB7IGlkOiBPdXRmaXRTdHlsZUlkOyBsYWJlbDogc3RyaW5nIH1bXSA9IFtcbiAgeyBpZDogJ2hvb2RpZScsIGxhYmVsOiAnQ296eSBIb29kaWUnIH0sXG4gIHsgaWQ6ICdjYXJkaWdhbicsIGxhYmVsOiAnU2Nob29sIENhcmRpZ2FuJyB9LFxuICB7IGlkOiAnZGVuaW1famFja2V0JywgbGFiZWw6ICdKYWNrZXQgJiBUZWUnIH0sXG4gIHsgaWQ6ICdzd2VhdGVyX292ZXJhbGxzJywgbGFiZWw6ICdTd2VhdGVyICYgT3ZlcmFsbHMnIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgVE9QX0NPTE9SUzogeyBsYWJlbDogc3RyaW5nOyBoZXg6IHN0cmluZyB9W10gPSBbXG4gIHsgbGFiZWw6ICdUZWFsJywgaGV4OiAnIzJlNmY2YicgfSxcbiAgeyBsYWJlbDogJ0J1cmd1bmR5JywgaGV4OiAnIzdjMjgzMicgfSxcbiAgeyBsYWJlbDogJ011c3RhcmQgR29sZCcsIGhleDogJyNjNzhmMmUnIH0sXG4gIHsgbGFiZWw6ICdGb3Jlc3QgR3JlZW4nLCBoZXg6ICcjMzQ1ZTNjJyB9LFxuICB7IGxhYmVsOiAnTmF2eSBCbHVlJywgaGV4OiAnIzJhNDA2NicgfSxcbiAgeyBsYWJlbDogJ1BsdW0gTGF2ZW5kZXInLCBoZXg6ICcjNjY0YTc4JyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFBBTlRTX0NPTE9SUzogeyBsYWJlbDogc3RyaW5nOyBoZXg6IHN0cmluZyB9W10gPSBbXG4gIHsgbGFiZWw6ICdCbHVlIEplYW5zJywgaGV4OiAnIzMzNGQ2ZScgfSxcbiAgeyBsYWJlbDogJ0RhcmsgRGVuaW0nLCBoZXg6ICcjMjQyYzNiJyB9LFxuICB7IGxhYmVsOiAnV2FybSBLaGFraScsIGhleDogJyM5YzgzNjAnIH0sXG4gIHsgbGFiZWw6ICdDaGFyY29hbCcsIGhleDogJyMzYzNiM2QnIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgU0hPRV9DT0xPUlM6IHsgbGFiZWw6IHN0cmluZzsgaGV4OiBzdHJpbmcgfVtdID0gW1xuICB7IGxhYmVsOiAnQnJvd24gU25lYWtlcnMnLCBoZXg6ICcjNWM0MDMzJyB9LFxuICB7IGxhYmVsOiAnQ3JpbXNvbiBDYW52YXMnLCBoZXg6ICcjODUyZDMwJyB9LFxuICB7IGxhYmVsOiAnTmF2eSBIaWdoLVRvcHMnLCBoZXg6ICcjMjkzOTU0JyB9LFxuICB7IGxhYmVsOiAnU2xhdGUgQm9vdHMnLCBoZXg6ICcjM2QzYzNhJyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFBSRVNFTlRBVElPTl9PUFRJT05TOiB7IGlkOiBQcmVzZW50YXRpb25JZDsgbGFiZWw6IHN0cmluZyB9W10gPSBbXG4gIHsgaWQ6ICduZXV0cmFsJywgbGFiZWw6ICdCYWxhbmNlZCcgfSxcbiAgeyBpZDogJ3NvZnQnLCBsYWJlbDogJ1NvZnQgRmVhdHVyZXMnIH0sXG4gIHsgaWQ6ICdhbmd1bGFyJywgbGFiZWw6ICdEZWZpbmVkIEZlYXR1cmVzJyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFBIUkFTRUJPT0tfRU5UUklFUzogUGhyYXNlYm9va0VudHJ5W10gPSBbXG4gIC8vIENoYXB0ZXIgMVxuICB7XG4gICAgaWQ6ICdwcmF5X3RlbGwnLFxuICAgIHRlcm06ICdQcmF5IHRlbGwnLFxuICAgIG1vZGVybk1lYW5pbmc6ICdQbGVhc2UgdGVsbCBtZSAoYSBwb2xpdGUgd2F5IG9mIGFza2luZyBmb3IgYW4gZXhwbGFuYXRpb24pLicsXG4gICAgZXhhbXBsZTogJ1wiR29vZCBkYXkgdG8geW91LCB5b3VuZyB0cmF2ZWxsZXIhIFByYXkgdGVsbCwgd2h5IGRvIHlvdSBsb29rIHNvIGJld2lsZGVyZWQ/XCInLFxuICAgIGNvbnRleHRFdmlkZW5jZTogJ01yLiBCYXJuYWJ5IHRpcHBlZCBoaXMgaGF0IHdhcm1seSBhbmQgZm9sbG93ZWQgdGhlIHBocmFzZSB3aXRoIGEgZGlyZWN0IHF1ZXN0aW9uIGFza2luZyB3aHkgeW91IGxvb2tlZCBjb25mdXNlZC4nLFxuICAgIHNvdXJjZUxhYmVsOiAnMTg0MyBMb25kb24gRXhwcmVzc2lvbicsXG4gICAgY2hhcHRlcjogMSxcbiAgICBpc0RpY2tlbnNRdW90ZTogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2h1bWJ1ZycsXG4gICAgdGVybTogJ0h1bWJ1ZycsXG4gICAgbW9kZXJuTWVhbmluZzogJ05vbnNlbnNlLCB0cmlja2VyeSwgb3IgYSBzaGFtIG1lYW50IHRvIGZvb2wgc29tZW9uZS4nLFxuICAgIGV4YW1wbGU6ICdcIkJhaCEgSHVtYnVnIVwiIFx1MjAxNCBhbmQgTXIuIEJhcm5hYnkgd2FybmVkIGFnYWluc3QgXCJodW1idWcgc3RyZWV0LXRyaWNrc3RlcnMuXCInLFxuICAgIGNvbnRleHRFdmlkZW5jZTogJ1VzZWQgYWxvbmdzaWRlIFwic3RyZWV0LXRyaWNrc3RlclwiIHdpdGggYSBza2VwdGljYWwgZnJvd25cdTIwMTRhbmQgZmFtb3VzbHkgc3Bva2VuIGJ5IFNjcm9vZ2Ugd2hlbiBkaXNtaXNzaW5nIHRoaW5ncyBoZSBjYWxscyBmb29saXNoLicsXG4gICAgc291cmNlTGFiZWw6ICdGcm9tIEEgQ2hyaXN0bWFzIENhcm9sICgxODQzKScsXG4gICAgY2hhcHRlcjogMSxcbiAgICBpc0RpY2tlbnNRdW90ZTogdHJ1ZSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZmFpbnRlc3Rfbm90aW9uJyxcbiAgICB0ZXJtOiBcIkkgaGF2ZW4ndCB0aGUgZmFpbnRlc3Qgbm90aW9uXCIsXG4gICAgbW9kZXJuTWVhbmluZzogJ0kgaGF2ZSBubyBpZGVhIGF0IGFsbC4nLFxuICAgIGV4YW1wbGU6ICdcIkkgaGF2ZW5cXCd0IHRoZSBmYWludGVzdCBub3Rpb24gaG93IG15IENocm9ub21ldGVyIHB1bGxlZCB5b3UgdGhyb3VnaCBhIHN0b3J5Ym9vayFcIicsXG4gICAgY29udGV4dEV2aWRlbmNlOiAnTXIuIEFsZHJpZGdlIHNjcmF0Y2hlZCBoaXMgaGVhZCBpbiBwdXp6bGVtZW50IHdoaWxlIGFkbWl0dGluZyBoZSBjb3VsZCBub3QgZXhwbGFpbiBob3cgdGhlIHRpbWUtdHJhdmVsIGhhcHBlbmVkLicsXG4gICAgc291cmNlTGFiZWw6ICcxODQzIExvbmRvbiBFeHByZXNzaW9uJyxcbiAgICBjaGFwdGVyOiAxLFxuICAgIGlzRGlja2Vuc1F1b3RlOiBmYWxzZSxcbiAgfSxcbiAge1xuICAgIGlkOiAnaGVhcnRoJyxcbiAgICB0ZXJtOiAnSGVhcnRoJyxcbiAgICBtb2Rlcm5NZWFuaW5nOiAnVGhlIGJyaWNrIG9yIHN0b25lIGZsb29yIG9mIGEgZmlyZXBsYWNlLCBhbmQgdGhlIHdhcm0gZmlyZXNpZGUgYXJlYSBiZXNpZGUgaXQuJyxcbiAgICBleGFtcGxlOiAnXCJGZXRjaCB0aGUgcGFyY2VsIGJlc2lkZSB0aGUgaGVhcnRoXHUyMDE0Y2FyZWZ1bCBub3QgdG8gZ3JhYiB0aGUgY29hbCBidWNrZXQgbmV4dCB0byBpdCFcIicsXG4gICAgY29udGV4dEV2aWRlbmNlOiAnV2FybSBjcmFja2xpbmcgZmxhbWVzIGFuZCBnbG93aW5nIGVtYmVycyBzYXQgb24gdGhlIGJyaWNrIGZpcmVwbGFjZSBmbG9vciByaWdodCBuZXh0IHRvIHRoZSB0d2luZS13cmFwcGVkIHBhcmNlbC4nLFxuICAgIHNvdXJjZUxhYmVsOiAnRnJvbSBBIENocmlzdG1hcyBDYXJvbCAoMTg0MyknLFxuICAgIGNoYXB0ZXI6IDEsXG4gICAgaXNEaWNrZW5zUXVvdGU6IHRydWUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvdW50aW5nX2hvdXNlJyxcbiAgICB0ZXJtOiAnQ291bnRpbmctaG91c2UnLFxuICAgIG1vZGVybk1lYW5pbmc6ICdBbiBvZmZpY2Ugb3IgYnVzaW5lc3MgZGVzayB3aGVyZSBhY2NvdW50cywgbGVkZ2VycywgYW5kIG1vbmV5IGFyZSB0YWxsaWVkLicsXG4gICAgZXhhbXBsZTogJ1wiQnJpbmcgbWUgdGhlIGxlZGdlciBmcm9tIHRoZSBjb3VudGluZy1ob3VzZSBkZXNrXHUyMDE0d2hlcmUgYWNjb3VudHMgYW5kIHNoaWxsaW5ncyBhcmUgdGFsbGllZC5cIicsXG4gICAgY29udGV4dEV2aWRlbmNlOiAnVGhlIHRhbGwgd29vZGVuIHNsYW50LXRvcCB3cml0aW5nIGRlc2sgaGVsZCBhbiBpbmsgcXVpbGwgYW5kIHRoaWNrIGFjY291bnQgbGVkZ2VyIGZvciByZWNvcmRpbmcgc2hpbGxpbmdzIGFuZCBwZW5jZS4nLFxuICAgIHNvdXJjZUxhYmVsOiAnRnJvbSBBIENocmlzdG1hcyBDYXJvbCAoMTg0MyknLFxuICAgIGNoYXB0ZXI6IDEsXG4gICAgaXNEaWNrZW5zUXVvdGU6IHRydWUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Rlc3RpdHV0ZScsXG4gICAgdGVybTogJ0Rlc3RpdHV0ZScsXG4gICAgbW9kZXJuTWVhbmluZzogJ0V4dHJlbWVseSBwb29yOyBsYWNraW5nIGJhc2ljIG5lY2Vzc2l0aWVzIHN1Y2ggYXMgd2FybXRoLCBsaWdodCwgZm9vZCwgb3Igc2hlbHRlci4nLFxuICAgIGV4YW1wbGU6ICdcIkEgZmFtaWx5IGRvd24gdGhlIGxhbmUgaXMgZGVzdGl0dXRlIHRoaXMgZnJlZXppbmcgd2ludGVyLCBsZWZ0IHdpdGggbmVpdGhlciBmdWVsIG5vciBsaWdodC5cIicsXG4gICAgY29udGV4dEV2aWRlbmNlOiAnTXJzLiBXaGl0YWtlciBleHBsYWluZWQgdGhleSBoYWQgXCJuZWl0aGVyIGZ1ZWwgbm9yIGxpZ2h0XCIgaW4gdGhlIGZyZWV6aW5nIHdpbnRlciwgc2hvd2luZyB0aGV5IGxhY2tlZCBiYXNpYyBlc3NlbnRpYWxzLicsXG4gICAgc291cmNlTGFiZWw6ICdGcm9tIEEgQ2hyaXN0bWFzIENhcm9sICgxODQzKScsXG4gICAgY2hhcHRlcjogMSxcbiAgICBpc0RpY2tlbnNRdW90ZTogdHJ1ZSxcbiAgfSxcblxuICAvLyBDaGFwdGVyIDI6IFRoZSBOZXdzcGFwZXIgQm95J3MgU2VjcmV0XG4gIHtcbiAgICBpZDogJ3Bvc3RfaGFzdGUnLFxuICAgIHRlcm06ICdQb3N0LWhhc3RlJyxcbiAgICBtb2Rlcm5NZWFuaW5nOiAnV2l0aCBncmVhdCBzcGVlZCBvciB1cmdlbmN5OyByaWdodCBhd2F5LicsXG4gICAgZXhhbXBsZTogJ1wiRGVsaXZlciB0aGlzIGJyYXNzLWJvdW5kIHBhY2thZ2UgcG9zdC1oYXN0ZSBiZWZvcmUgdGhlIHNub3cgYnVyaWVzIHRoZSBsYW5lIVwiJyxcbiAgICBjb250ZXh0RXZpZGVuY2U6ICdUaGUgdXJnZW50IHdhcm5pbmcgXCJiZWZvcmUgdGhlIHNub3cgYnVyaWVzIHRoZSBsYW5lXCIgc2hvd3MgdGhlIGRlbGl2ZXJ5IG11c3QgaGFwcGVuIGFzIHF1aWNrbHkgYXMgcG9zc2libGUuJyxcbiAgICBzb3VyY2VMYWJlbDogJzE4NDMgTG9uZG9uIEV4cHJlc3Npb24nLFxuICAgIGNoYXB0ZXI6IDIsXG4gICAgaXNEaWNrZW5zUXVvdGU6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmb3J0bmlnaHQnLFxuICAgIHRlcm06ICdGb3J0bmlnaHQnLFxuICAgIG1vZGVybk1lYW5pbmc6ICdBIHBlcmlvZCBvZiB0d28gd2Vla3MgKGZvdXJ0ZWVuIG5pZ2h0cykuJyxcbiAgICBleGFtcGxlOiAnXCJXZSBjYW5ub3Qgd2FpdCBhIGZvcnRuaWdodFx1MjAxNHRoZSBjbG9ja21ha2VyIG5lZWRzIGhpcyBwYXJjZWwgYmVmb3JlIENocmlzdG1hcyBFdmUhXCInLFxuICAgIGNvbnRleHRFdmlkZW5jZTogJ0NvbnRyYXN0ZWQgd2l0aCBuZWVkaW5nIHRoZSBwYXJjZWwgaW1tZWRpYXRlbHksIGFuZCBzdGlsbCB1c2VkIGluIG1vZGVybiBCcml0aXNoIEVuZ2xpc2ggdG8gbWVhbiB0d28gd2Vla3MuJyxcbiAgICBzb3VyY2VMYWJlbDogJ1ZpY3RvcmlhbiAmIE1vZGVybiBCcml0aXNoJyxcbiAgICBjaGFwdGVyOiAyLFxuICAgIGlzRGlja2Vuc1F1b3RlOiBmYWxzZSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZmFydGhpbmcnLFxuICAgIHRlcm06ICdGYXJ0aGluZycsXG4gICAgbW9kZXJuTWVhbmluZzogJ0EgdGlueSBCcml0aXNoIGNvaW4gd29ydGggb25lLXF1YXJ0ZXIgb2YgYSBwZW5ueVx1MjAxNHVzZWQgdG8gbWVhbiBzb21ldGhpbmcgb2YgdmVyeSBsaXR0bGUgdmFsdWUuJyxcbiAgICBleGFtcGxlOiAnXCJXb3J0aCBmYXIgbW9yZSB0aGFuIGEgZmFydGhpbmdcdTIwMTRndWFyZCBpdCBjYXJlZnVsbHkgYmVuZWF0aCB0aGUgYmFrZXJ5IGF3bmluZyFcIicsXG4gICAgY29udGV4dEV2aWRlbmNlOiAnVG9ieSBleHBsYWluZWQgdGhhdCBldmVuIGEgc2luZ2xlIHBlbm55IGJ1eXMgZm91ciBmYXJ0aGluZ3MsIHNvIFwibW9yZSB0aGFuIGEgZmFydGhpbmdcIiBzaWduYWxzIHJlYWwgdmFsdWUuJyxcbiAgICBzb3VyY2VMYWJlbDogJ0Zyb20gQSBDaHJpc3RtYXMgQ2Fyb2wgKDE4NDMpJyxcbiAgICBjaGFwdGVyOiAyLFxuICAgIGlzRGlja2Vuc1F1b3RlOiB0cnVlLFxuICB9LFxuXG4gIC8vIENoYXB0ZXIgMzogVGhlIFRhaWxvcidzIFRyb3VibGVcbiAge1xuICAgIGlkOiAnaW5kaWduYW50JyxcbiAgICB0ZXJtOiAnSW5kaWduYW50JyxcbiAgICBtb2Rlcm5NZWFuaW5nOiAnRmVlbGluZyBhbmdyeSBvciBhbm5veWVkIGJlY2F1c2Ugc29tZXRoaW5nIHNlZW1zIHVuZmFpciBvciBkaXNyZXNwZWN0ZnVsLicsXG4gICAgZXhhbXBsZTogJ1wiTGFkeSBQZW1iZXJ0b24gZ3JldyBpbmRpZ25hbnQgd2hlbiBzaGUgdGhvdWdodCBoZXIgd2ludGVyIGNvYXQgaGFkIGJlZW4gZm9yZ290dGVuLlwiJyxcbiAgICBjb250ZXh0RXZpZGVuY2U6ICdIZXIgc3RpZmYgcG9zdHVyZSwgcmFpc2VkIGV5ZWJyb3dzLCBhbmQgc2hhcnAgdG9uZSBzaG93ZWQgc2hlIGZlbHQgdW5mYWlybHkgdHJlYXRlZCBvdmVyIGhlciBtaXNzaW5nIG9yZGVyLicsXG4gICAgc291cmNlTGFiZWw6ICcxODQzIFRvbmUgJiBDb25ub3RhdGlvbicsXG4gICAgY2hhcHRlcjogMyxcbiAgICBpc0RpY2tlbnNRdW90ZTogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ltcGVydGluZW50JyxcbiAgICB0ZXJtOiAnSW1wZXJ0aW5lbnQnLFxuICAgIG1vZGVybk1lYW5pbmc6ICdSdWRlLCBkaXNyZXNwZWN0ZnVsLCBvciBzcGVha2luZyBvdXQgb2YgdHVybi4nLFxuICAgIGV4YW1wbGU6ICdcIlByYXkgZG8gbm90IHRoaW5rIG1lIGltcGVydGluZW50LCBNYWRhbVx1MjAxNHRoZSBsZWRnZXIgc2ltcGx5IGhhZCBhIHNtdWRnZWQgZGF0ZSFcIicsXG4gICAgY29udGV4dEV2aWRlbmNlOiAnTXIuIE9zZWkgdXNlZCB0aGUgd29yZCB3aGlsZSBhcG9sb2dpemluZyBhbmQgdHJ5aW5nIHRvIHNvdW5kIHJlc3BlY3RmdWwgcmF0aGVyIHRoYW4gcnVkZS4nLFxuICAgIHNvdXJjZUxhYmVsOiAnMTg0MyBUb25lICYgQ29ubm90YXRpb24nLFxuICAgIGNoYXB0ZXI6IDMsXG4gICAgaXNEaWNrZW5zUXVvdGU6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtaXJ0aCcsXG4gICAgdGVybTogJ01pcnRoJyxcbiAgICBtb2Rlcm5NZWFuaW5nOiAnSm95ZnVsIGFtdXNlbWVudCwgbGF1Z2h0ZXIsIGFuZCB3YXJtIGNoZWVyZnVsbmVzcy4nLFxuICAgIGV4YW1wbGU6ICdcIk9uY2UgdGhlIHNtdWRnZWQgZGF0ZSB3YXMgY2xlYXJlZCB1cCwgdGhlaXIgZnJ1c3RyYXRpb24gZ2F2ZSB3YXkgdG8gZ2VudWluZSBtaXJ0aC5cIicsXG4gICAgY29udGV4dEV2aWRlbmNlOiAnSW4gQSBDaHJpc3RtYXMgQ2Fyb2wsIERpY2tlbnMgY29udHJhc3RzIGdsb29tIGFuZCBjb2xkbmVzcyB3aXRoIHRoZSBcIm1pcnRoXCIgYW5kIGxhdWdodGVyIG9mIGZlc3RpdmUgZ2F0aGVyaW5ncy4nLFxuICAgIHNvdXJjZUxhYmVsOiAnRnJvbSBBIENocmlzdG1hcyBDYXJvbCAoMTg0MyknLFxuICAgIGNoYXB0ZXI6IDMsXG4gICAgaXNEaWNrZW5zUXVvdGU6IHRydWUsXG4gIH0sXG5cbiAgLy8gQ2hhcHRlciA0OiBUaGUgVm9pY2VzIG9mIExvbmRvblxuICB7XG4gICAgaWQ6ICdqdW1wZXJfYmlzY3VpdCcsXG4gICAgdGVybTogJ0p1bXBlciAmIEJpc2N1aXQgKFVLKScsXG4gICAgbW9kZXJuTWVhbmluZzogJ01vZGVybiBCcml0aXNoIEVuZ2xpc2ggZm9yIFwic3dlYXRlclwiIChqdW1wZXIpIGFuZCBcImNvb2tpZVwiIChiaXNjdWl0KS4nLFxuICAgIGV4YW1wbGU6ICdcIlB1bGwgb24gYSB0aGljayB3b29sbGVuIGp1bXBlciBhbmQgY29tZSB3YXJtIHlvdXJzZWxmIHdpdGggYSBiaXNjdWl0IGJ5IHRoZSBzdGFsbCFcIicsXG4gICAgY29udGV4dEV2aWRlbmNlOiAnTWFldmUgcG9pbnRlZCB0byBhIHdhcm0ga25pdCBzd2VhdGVyIGFuZCBhIHRpbiBvZiBzd2VldCBiYWtlZCBjb29raWVzLCBzaG93aW5nIGV2ZXJ5ZGF5IFVLIHZzLiBVUyB2b2NhYnVsYXJ5IGRpZmZlcmVuY2VzLicsXG4gICAgc291cmNlTGFiZWw6ICdNb2Rlcm4gQnJpdGlzaCB2cy4gVVMnLFxuICAgIGNoYXB0ZXI6IDQsXG4gICAgaXNEaWNrZW5zUXVvdGU6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdxdWVlcl8xODQzJyxcbiAgICB0ZXJtOiAnUXVlZXIgKDE4NDMgdXNhZ2UpJyxcbiAgICBtb2Rlcm5NZWFuaW5nOiAnSW4gMTg0MyBFbmdsaXNoLCBtZWFudCBcInN0cmFuZ2UsIHVudXN1YWwsIG9yIHN1cnByaXNpbmcuXCInLFxuICAgIGV4YW1wbGU6ICdcIkEgcXVlZXIgc2lnaHQgaXQgaXMgc2VlaW5nIHNub3cgdGhpcyB0aGljayBmb3IganVzdCB0dXBwZW5jZSBhIGxvYWYhXCInLFxuICAgIGNvbnRleHRFdmlkZW5jZTogJ0FydGllIHNob29rIGhpcyBoZWFkIGluIGFtYXplbWVudCBhdCB0aGUgdW51c3VhbCBEZWNlbWJlciBzbm93c3Rvcm1cdTIwMTRzaG93aW5nIGhvdyB3b3JkIG1lYW5pbmdzIHNoaWZ0IG92ZXIgY2VudHVyaWVzLicsXG4gICAgc291cmNlTGFiZWw6ICdGcm9tIEEgQ2hyaXN0bWFzIENhcm9sICgxODQzKScsXG4gICAgY2hhcHRlcjogNCxcbiAgICBpc0RpY2tlbnNRdW90ZTogdHJ1ZSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYmVuZXZvbGVuY2UnLFxuICAgIHRlcm06ICdCZW5ldm9sZW5jZScsXG4gICAgbW9kZXJuTWVhbmluZzogJ0tpbmRuZXNzLCBnb29kd2lsbCwgYW5kIHRoZSBkZXNpcmUgdG8gaGVscCBvdGhlcnMuJyxcbiAgICBleGFtcGxlOiAnXCJUcnVlIGJlbmV2b2xlbmNlIHNwZWFrcyBpbiBldmVyeSBhY2NlbnQgYWNyb3NzIExvbmRvbi5cIicsXG4gICAgY29udGV4dEV2aWRlbmNlOiAnSW4gQSBDaHJpc3RtYXMgQ2Fyb2wsIEphY29iIE1hcmxleSByZW1pbmRzIFNjcm9vZ2UgdGhhdCBcImNoYXJpdHksIG1lcmN5LCBmb3JiZWFyYW5jZSwgYW5kIGJlbmV2b2xlbmNlXCIgYXJlIGh1bWFuaXR5XFwncyB0cnVlIGJ1c2luZXNzLicsXG4gICAgc291cmNlTGFiZWw6ICdGcm9tIEEgQ2hyaXN0bWFzIENhcm9sICgxODQzKScsXG4gICAgY2hhcHRlcjogNCxcbiAgICBpc0RpY2tlbnNRdW90ZTogdHJ1ZSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBJVEVNUzogUmVjb3JkPHN0cmluZywgSW52ZW50b3J5SXRlbT4gPSB7XG4gIC8vIENoYXB0ZXIgMSBzdG9yZSBpdGVtcyAmIGdlYXJcbiAgcGFyY2VsOiB7XG4gICAgaWQ6ICdwYXJjZWwnLFxuICAgIG5hbWU6ICdUd2luZS1XcmFwcGVkIFBhcmNlbCcsXG4gICAgZGVzY3JpcHRpb246ICdBIGJyb3duIHBhcGVyIHBhcmNlbCBzZWFsZWQgd2l0aCByZWQgd2F4LCBmb3VuZCByZXN0aW5nIGJlc2lkZSB0aGUgd2FybSBicmljayBoZWFydGguJyxcbiAgICBpY29uUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2ljb25fcGFyY2VsLnBuZycsXG4gICAgc3ByaXRlRnJhbWU6IDAsXG4gIH0sXG4gIHNjdXR0bGU6IHtcbiAgICBpZDogJ3NjdXR0bGUnLFxuICAgIG5hbWU6ICdJcm9uIENvYWwgU2N1dHRsZScsXG4gICAgZGVzY3JpcHRpb246ICdBIGhlYXZ5IGhhbW1lcmVkLWlyb24gYnVja2V0IGZpbGxlZCB3aXRoIGx1bXBzIG9mIGNvYWwgZm9yIGZlZWRpbmcgdGhlIGZpcmUuJyxcbiAgICBpY29uUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2ljb25fc2N1dHRsZS5wbmcnLFxuICAgIHNwcml0ZUZyYW1lOiAxLFxuICB9LFxuICBsZWRnZXI6IHtcbiAgICBpZDogJ2xlZGdlcicsXG4gICAgbmFtZTogJ0NvdW50aW5nLUhvdXNlIExlZGdlcicsXG4gICAgZGVzY3JpcHRpb246ICdBIGxlYXRoZXItYm91bmQgYWNjb3VudCBib29rIHdpdGggYSB3aGl0ZSBmZWF0aGVyIHF1aWxsLCBmdWxsIG9mIG5lYXQgY29sdW1ucyBvZiBzaGlsbGluZ3MgYW5kIHBlbmNlLicsXG4gICAgaWNvblBhdGg6ICdhc3NldHMvc3ByaXRlcy9pY29uX2xlZGdlci5wbmcnLFxuICAgIHNwcml0ZUZyYW1lOiAyLFxuICB9LFxuICBjYW5kbGVzdGljazoge1xuICAgIGlkOiAnY2FuZGxlc3RpY2snLFxuICAgIG5hbWU6ICdCcmFzcyBUYWxsb3cgQ2FuZGxlc3RpY2snLFxuICAgIGRlc2NyaXB0aW9uOiAnQSBzdHVyZHkgYnJhc3Mgc2F1Y2VyIGNhbmRsZXN0aWNrIGhvbGRpbmcgYSBmcmVzaCBjcmVhbSB0YWxsb3cgY2FuZGxlIHRvIGJyaWdodGVuIGEgY29sZCwgZGFyayByb29tLicsXG4gICAgaWNvblBhdGg6ICdhc3NldHMvc3ByaXRlcy9pY29uX2NhbmRsZS5wbmcnLFxuICAgIHNwcml0ZUZyYW1lOiAzLFxuICB9LFxuICBicmFzc19nZWFyOiB7XG4gICAgaWQ6ICdicmFzc19nZWFyJyxcbiAgICBuYW1lOiAnUHJpbWFyeSBCcmFzcyBHZWFyJyxcbiAgICBkZXNjcmlwdGlvbjogJ0EgcHJlY2lzaW9uIDEyLXRvb3RoIFZpY3RvcmlhbiBicmFzcyBjb2d3aGVlbCB3aXRoIGEgY3JpbXNvbiBhbGlnbm1lbnQgYXJyb3cgb24gaXRzIHRvcCBzcG9rZS4nLFxuICAgIGljb25QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvaXRlbV9icmFzc19nZWFyLnBuZycsXG4gIH0sXG5cbiAgLy8gQ2hhcHRlciAyIGl0ZW1zXG4gIGhpZGRlbl9wYWNrYWdlOiB7XG4gICAgaWQ6ICdoaWRkZW5fcGFja2FnZScsXG4gICAgbmFtZTogJ0hpZGRlbiBCcmFzcy1Cb3VuZCBQYWNrYWdlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0Egd2F4LXNlYWxlZCBwYXJjZWwgaGlkZGVuIGJlbmVhdGggdGhlIGJha2VyeSBhd25pbmcsIGRlY29kZWQgZnJvbSBUb2J5XFwncyB0b3JuIG1lc3NhZ2UhJyxcbiAgICBpY29uUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2ljb25fcGFyY2VsLnBuZycsXG4gIH0sXG4gIGJyYXNzX3NjcmV3czoge1xuICAgIGlkOiAnYnJhc3Nfc2NyZXdzJyxcbiAgICBuYW1lOiAnU2V0IG9mIEJyYXNzIFNjcmV3cycsXG4gICAgZGVzY3JpcHRpb246ICdGb3VyIHByZWNpc2lvbi1tYWNoaW5lZCBWaWN0b3JpYW4gc2xvdHRlZCBicmFzcyBzY3Jld3MgbmVlZGVkIHRvIGZhc3RlbiB0aGUgVGltZSBNYWNoaW5lIGhvdXNpbmcuJyxcbiAgICBpY29uUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1fYnJhc3Nfc2NyZXdzLnBuZycsXG4gIH0sXG5cbiAgLy8gQ2hhcHRlciAzIGl0ZW1cbiAgY3JhbmtfaGFuZGxlOiB7XG4gICAgaWQ6ICdjcmFua19oYW5kbGUnLFxuICAgIG5hbWU6ICdCcmFzcyBDcmFuayBIYW5kbGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnQW4gb3JuYXRlIGJyYXNzLWFuZC1tYWhvZ2FueSBoYW5kIGNyYW5rIGdpZnRlZCBieSBNci4gT3NlaSB0byBkcml2ZSB0aGUgVGltZSBNYWNoaW5lIGZseXdoZWVsLicsXG4gICAgaWNvblBhdGg6ICdhc3NldHMvc3ByaXRlcy9pdGVtX2NyYW5rX2hhbmRsZS5wbmcnLFxuICB9LFxuXG4gIC8vIENoYXB0ZXIgNCBpdGVtXG4gIHBvd2VyX3JlZ3VsYXRvcjoge1xuICAgIGlkOiAncG93ZXJfcmVndWxhdG9yJyxcbiAgICBuYW1lOiAnUG93ZXIgUmVndWxhdG9yJyxcbiAgICBkZXNjcmlwdGlvbjogJ0EgVmljdG9yaWFuIGJyYXNzLWFuZC1nbGFzcyBwcmVzc3VyZSBkaWFsIG1vZHVsZSBmcm9tIERyLiBNZW5zYWggdG8gYmFsYW5jZSB0ZW1wb3JhbCBlbmVyZ3kuJyxcbiAgICBpY29uUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1fcG93ZXJfcmVndWxhdG9yLnBuZycsXG4gIH0sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gc2h1ZmZsZUNob2ljZXMoY2hvaWNlczogRGlhbG9ndWVDaG9pY2VbXSk6IERpYWxvZ3VlQ2hvaWNlW10ge1xuICBjb25zdCBhcnIgPSBbLi4uY2hvaWNlc107XG4gIGZvciAobGV0IGkgPSBhcnIubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKTtcbiAgICBbYXJyW2ldLCBhcnJbal1dID0gW2FycltqXSwgYXJyW2ldXTtcbiAgfVxuICByZXR1cm4gYXJyO1xufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBBdWRpb1NldHRpbmdzLFxuICBEaWFsb2d1ZVBheWxvYWQsXG4gIExhbmd1YWdlUHV6emxlTW9kZSxcbiAgTG9jYXRpb25JZCxcbiAgTWlzc2lvblN0YWdlLFxuICBQbGF5ZXJDdXN0b21pemF0aW9uLFxuICBSZXBhaXJNb2RlLFxuICBTYXZlRGF0YSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgcGxhdGZvcm0gfSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQge1xuICBERUZBVUxUX0FVRElPX1NFVFRJTkdTLFxuICBERUZBVUxUX0NVU1RPTUlaQVRJT04sXG4gIFBIUkFTRUJPT0tfRU5UUklFUyxcbn0gZnJvbSAnLi4vZGF0YS9zdG9yeURhdGEnO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdsb3N0X2luX2xvbmRvbl8xODQzX3YxJztcblxuY29uc3QgVkFMSURfU1RBR0VTOiBNaXNzaW9uU3RhZ2VbXSA9IFtcbiAgJ3N0dWR5X2luc3BlY3QnLFxuICAnc3RyZWV0X2Fycml2ZScsXG4gICdzdHJlZXRfdGFsa2VkX3Jlc2lkZW50JyxcbiAgJ3dvcmtzaG9wX21ldF9jbG9ja21ha2VyJyxcbiAgJ3N0b3JlX3Rhc2tfMScsXG4gICdzdG9yZV90YXNrXzInLFxuICAnc3RvcmVfdGFza18zJyxcbiAgJ2hhc19icmFzc19nZWFyJyxcbiAgJ2NoMl9tZWV0X25ld3Nib3knLFxuICAnY2gyX2ZpbmRfc2NyYXBzJyxcbiAgJ2NoMl9kZWNvZGVfbWVzc2FnZScsXG4gICdjaDJfZmluZF9wYWNrYWdlJyxcbiAgJ2NoMl9oYXNfc2NyZXdzJyxcbiAgJ2NoM192aXNpdF90YWlsb3InLFxuICAnY2gzX2ludmVzdGlnYXRlX3Nob3AnLFxuICAnY2gzX3Jlc29sdmVfZGlzcHV0ZScsXG4gICdjaDNfaGFzX2NyYW5rJyxcbiAgJ2NoNF92aXNpdF9zcXVhcmUnLFxuICAnY2g0X2ludGVydmlld19sb2NhbHMnLFxuICAnY2g0X3ZvaWNlX2NoYWxsZW5nZScsXG4gICdjaDRfaGFzX3JlZ3VsYXRvcicsXG4gICdjaDVfZmluYWxfY2FsaWJyYXRpb24nLFxuICAnY2g1X3JldHVybmVkXzIwMjYnLFxuXTtcblxuY29uc3QgREVGQVVMVF9TQVZFOiBTYXZlRGF0YSA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMyxcbiAgbG9jYXRpb246ICdzdHVkeScsXG4gIHBsYXllclg6IDQ2MCxcbiAgc3RhZ2U6ICdzdHVkeV9pbnNwZWN0JyxcbiAgaW52ZW50b3J5SWRzOiBbXSxcbiAgaW5zdGFsbGVkUGFydHM6IFtdLFxuICBkaXNjb3ZlcmVkUGhyYXNlczogW10sXG4gIGluc3BlY3RlZE9iamVjdHM6IFtdLFxuICBjb2xsZWN0ZWRTY3JhcHM6IFtdLFxuICBpbnRlcnZpZXdlZExvY2FsczogW10sXG4gIHRhaWxvckNsdWVzRm91bmQ6IFtdLFxuICBjdXN0b21pemF0aW9uOiB7IC4uLkRFRkFVTFRfQ1VTVE9NSVpBVElPTiB9LFxuICBoYXNDdXN0b21pemVkOiBmYWxzZSxcbiAgbXV0ZWQ6IGZhbHNlLFxuICBhdWRpb1NldHRpbmdzOiB7IC4uLkRFRkFVTFRfQVVESU9fU0VUVElOR1MgfSxcbn07XG5cbmV4cG9ydCBjbGFzcyBHYW1lU3RhdGVTdG9yZSBleHRlbmRzIEV2ZW50RW1pdHRlciB7XG4gIHB1YmxpYyBzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInID0gJ3RpdGxlJztcbiAgcHVibGljIGxvY2F0aW9uOiBMb2NhdGlvbklkID0gJ3N0dWR5JztcbiAgcHVibGljIHBsYXllclggPSA0NjA7XG4gIHB1YmxpYyBwbGF5ZXJZID0gOTEyO1xuICBwdWJsaWMgc3RhZ2U6IE1pc3Npb25TdGFnZSA9ICdzdHVkeV9pbnNwZWN0JztcbiAgcHVibGljIGludmVudG9yeUlkczogc3RyaW5nW10gPSBbXTtcbiAgcHVibGljIGluc3RhbGxlZFBhcnRzOiBzdHJpbmdbXSA9IFtdO1xuICBwdWJsaWMgZGlzY292ZXJlZFBocmFzZXM6IHN0cmluZ1tdID0gW107XG4gIHB1YmxpYyBpbnNwZWN0ZWRPYmplY3RzOiBzdHJpbmdbXSA9IFtdO1xuICBwdWJsaWMgY29sbGVjdGVkU2NyYXBzOiBzdHJpbmdbXSA9IFtdO1xuICBwdWJsaWMgaW50ZXJ2aWV3ZWRMb2NhbHM6IHN0cmluZ1tdID0gW107XG4gIHB1YmxpYyB0YWlsb3JDbHVlc0ZvdW5kOiBzdHJpbmdbXSA9IFtdO1xuICBwdWJsaWMgY3VzdG9taXphdGlvbjogUGxheWVyQ3VzdG9taXphdGlvbiA9IHsgLi4uREVGQVVMVF9DVVNUT01JWkFUSU9OIH07XG4gIHB1YmxpYyBoYXNDdXN0b21pemVkID0gZmFsc2U7XG4gIHB1YmxpYyBtdXRlZCA9IGZhbHNlO1xuICBwdWJsaWMgYXVkaW9TZXR0aW5nczogQXVkaW9TZXR0aW5ncyA9IHsgLi4uREVGQVVMVF9BVURJT19TRVRUSU5HUyB9O1xuICBwdWJsaWMgaGFzU2F2ZWRQcm9ncmVzcyA9IGZhbHNlO1xuXG4gIHB1YmxpYyByZXBhaXJPcGVuID0gZmFsc2U7XG4gIHB1YmxpYyBhY3RpdmVSZXBhaXJNb2RlOiBSZXBhaXJNb2RlID0gJ2dlYXInO1xuICBwdWJsaWMgZGlhbG9ndWVPcGVuID0gZmFsc2U7XG4gIHB1YmxpYyBtb2RhbE9wZW4gPSBmYWxzZTtcbiAgcHVibGljIGN1c3RvbWl6ZXJPcGVuID0gZmFsc2U7XG4gIHB1YmxpYyBwdXp6bGVPcGVuID0gZmFsc2U7XG4gIHB1YmxpYyBhY3RpdmVQdXp6bGVNb2RlOiBMYW5ndWFnZVB1enpsZU1vZGUgPSAnY2gyX21lc3NhZ2UnO1xuXG4gIGFzeW5jIGh5ZHJhdGUoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3QgcmF3ID0gYXdhaXQgcGxhdGZvcm0ubG9hZDxQYXJ0aWFsPFNhdmVEYXRhPiB8IG51bGw+KFNBVkVfS0VZLCBudWxsKTtcbiAgICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0Jykge1xuICAgICAgdGhpcy5oYXNTYXZlZFByb2dyZXNzID0gZmFsc2U7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHZhbGlkTG9jczogTG9jYXRpb25JZFtdID0gWydzdHVkeScsICdzdHJlZXQnLCAnd29ya3Nob3AnLCAnc3RvcmUnLCAndGFpbG9yJywgJ3NxdWFyZSddO1xuICAgIHRoaXMubG9jYXRpb24gPSB2YWxpZExvY3MuaW5jbHVkZXMocmF3LmxvY2F0aW9uIGFzIExvY2F0aW9uSWQpXG4gICAgICA/IChyYXcubG9jYXRpb24gYXMgTG9jYXRpb25JZClcbiAgICAgIDogJ3N0dWR5JztcbiAgICB0aGlzLnBsYXllclggPSBOdW1iZXIuaXNGaW5pdGUocmF3LnBsYXllclgpID8gKHJhdy5wbGF5ZXJYIGFzIG51bWJlcikgOiA0NjA7XG5cbiAgICAvLyBNaWdyYXRlIGxlZ2FjeSB2MSAnbWFjaGluZV9yZXBhaXJlZCcgc3RhZ2Ugc2VhbWxlc3NseSBpbnRvIENoYXB0ZXIgMiFcbiAgICBjb25zdCByYXdTdGFnZSA9IFN0cmluZyhyYXcuc3RhZ2UgfHwgJ3N0dWR5X2luc3BlY3QnKTtcbiAgICBpZiAocmF3U3RhZ2UgPT09ICdtYWNoaW5lX3JlcGFpcmVkJykge1xuICAgICAgdGhpcy5zdGFnZSA9ICdjaDJfbWVldF9uZXdzYm95JztcbiAgICAgIHRoaXMuaW5zdGFsbGVkUGFydHMgPSBbJ2JyYXNzX2dlYXInXTtcbiAgICB9IGVsc2UgaWYgKFZBTElEX1NUQUdFUy5pbmNsdWRlcyhyYXdTdGFnZSBhcyBNaXNzaW9uU3RhZ2UpKSB7XG4gICAgICB0aGlzLnN0YWdlID0gcmF3U3RhZ2UgYXMgTWlzc2lvblN0YWdlO1xuICAgICAgdGhpcy5pbnN0YWxsZWRQYXJ0cyA9IEFycmF5LmlzQXJyYXkocmF3Lmluc3RhbGxlZFBhcnRzKSA/IFsuLi5yYXcuaW5zdGFsbGVkUGFydHNdIDogW107XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhZ2UgPSAnc3R1ZHlfaW5zcGVjdCc7XG4gICAgICB0aGlzLmluc3RhbGxlZFBhcnRzID0gW107XG4gICAgfVxuXG4gICAgdGhpcy5pbnZlbnRvcnlJZHMgPSBBcnJheS5pc0FycmF5KHJhdy5pbnZlbnRvcnlJZHMpID8gWy4uLnJhdy5pbnZlbnRvcnlJZHNdIDogW107XG4gICAgdGhpcy5kaXNjb3ZlcmVkUGhyYXNlcyA9IEFycmF5LmlzQXJyYXkocmF3LmRpc2NvdmVyZWRQaHJhc2VzKVxuICAgICAgPyByYXcuZGlzY292ZXJlZFBocmFzZXMuZmlsdGVyKChpZCkgPT4gUEhSQVNFQk9PS19FTlRSSUVTLnNvbWUoKHApID0+IHAuaWQgPT09IGlkKSlcbiAgICAgIDogW107XG4gICAgdGhpcy5pbnNwZWN0ZWRPYmplY3RzID0gQXJyYXkuaXNBcnJheShyYXcuaW5zcGVjdGVkT2JqZWN0cykgPyBbLi4ucmF3Lmluc3BlY3RlZE9iamVjdHNdIDogW107XG4gICAgdGhpcy5jb2xsZWN0ZWRTY3JhcHMgPSBBcnJheS5pc0FycmF5KHJhdy5jb2xsZWN0ZWRTY3JhcHMpID8gWy4uLnJhdy5jb2xsZWN0ZWRTY3JhcHNdIDogW107XG4gICAgdGhpcy5pbnRlcnZpZXdlZExvY2FscyA9IEFycmF5LmlzQXJyYXkocmF3LmludGVydmlld2VkTG9jYWxzKSA/IFsuLi5yYXcuaW50ZXJ2aWV3ZWRMb2NhbHNdIDogW107XG4gICAgdGhpcy50YWlsb3JDbHVlc0ZvdW5kID0gQXJyYXkuaXNBcnJheShyYXcudGFpbG9yQ2x1ZXNGb3VuZCkgPyBbLi4ucmF3LnRhaWxvckNsdWVzRm91bmRdIDogW107XG5cbiAgICBpZiAocmF3LmN1c3RvbWl6YXRpb24gJiYgdHlwZW9mIHJhdy5jdXN0b21pemF0aW9uID09PSAnb2JqZWN0Jykge1xuICAgICAgdGhpcy5jdXN0b21pemF0aW9uID0ge1xuICAgICAgICAuLi5ERUZBVUxUX0NVU1RPTUlaQVRJT04sXG4gICAgICAgIC4uLnJhdy5jdXN0b21pemF0aW9uLFxuICAgICAgICBwcmVzZXQ6IHJhdy5jdXN0b21pemF0aW9uLnByZXNldCA9PT0gJ2dpcmwnID8gJ2dpcmwnIDogJ2JveScsXG4gICAgICAgIG5hbWU6XG4gICAgICAgICAgdHlwZW9mIHJhdy5jdXN0b21pemF0aW9uLm5hbWUgPT09ICdzdHJpbmcnICYmIHJhdy5jdXN0b21pemF0aW9uLm5hbWUudHJpbSgpXG4gICAgICAgICAgICA/IHJhdy5jdXN0b21pemF0aW9uLm5hbWUudHJpbSgpLnNsaWNlKDAsIDE4KVxuICAgICAgICAgICAgOiBERUZBVUxUX0NVU1RPTUlaQVRJT04ubmFtZSxcbiAgICAgIH07XG4gICAgfVxuICAgIHRoaXMuaGFzQ3VzdG9taXplZCA9IEJvb2xlYW4ocmF3Lmhhc0N1c3RvbWl6ZWQpO1xuICAgIHRoaXMubXV0ZWQgPSBCb29sZWFuKHJhdy5tdXRlZCk7XG4gICAgaWYgKHJhdy5hdWRpb1NldHRpbmdzICYmIHR5cGVvZiByYXcuYXVkaW9TZXR0aW5ncyA9PT0gJ29iamVjdCcpIHtcbiAgICAgIHRoaXMuYXVkaW9TZXR0aW5ncyA9IHtcbiAgICAgICAgLi4uREVGQVVMVF9BVURJT19TRVRUSU5HUyxcbiAgICAgICAgLi4ucmF3LmF1ZGlvU2V0dGluZ3MsXG4gICAgICAgIG11dGVkOiBCb29sZWFuKHJhdy5hdWRpb1NldHRpbmdzLm11dGVkID8/IHJhdy5tdXRlZCksXG4gICAgICAgIHN1YnRpdGxlc0VuYWJsZWQ6IHJhdy5hdWRpb1NldHRpbmdzLnN1YnRpdGxlc0VuYWJsZWQgIT09IGZhbHNlLFxuICAgICAgfTtcbiAgICAgIHRoaXMubXV0ZWQgPSB0aGlzLmF1ZGlvU2V0dGluZ3MubXV0ZWQ7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYXVkaW9TZXR0aW5ncyA9IHtcbiAgICAgICAgLi4uREVGQVVMVF9BVURJT19TRVRUSU5HUyxcbiAgICAgICAgbXV0ZWQ6IHRoaXMubXV0ZWQsXG4gICAgICB9O1xuICAgIH1cblxuICAgIHRoaXMuaGFzU2F2ZWRQcm9ncmVzcyA9XG4gICAgICB0aGlzLnN0YWdlICE9PSAnc3R1ZHlfaW5zcGVjdCcgfHxcbiAgICAgIHRoaXMuZGlzY292ZXJlZFBocmFzZXMubGVuZ3RoID4gMCB8fFxuICAgICAgdGhpcy5pbnN0YWxsZWRQYXJ0cy5sZW5ndGggPiAwO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnKTtcbiAgfVxuXG4gIHNldEF1ZGlvU2V0dGluZ3MobmV4dDogQXVkaW9TZXR0aW5ncyk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW9TZXR0aW5ncyA9IHsgLi4ubmV4dCB9O1xuICAgIHRoaXMubXV0ZWQgPSBuZXh0Lm11dGVkO1xuICAgIHRoaXMucGVyc2lzdCgpO1xuICAgIHRoaXMuZW1pdCgnYXVkaW9TZXR0aW5nc0NoYW5nZWQnLCB0aGlzLmF1ZGlvU2V0dGluZ3MpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnKTtcbiAgfVxuXG4gIHRvU2F2ZURhdGEoKTogU2F2ZURhdGEge1xuICAgIHJldHVybiB7XG4gICAgICBzY2hlbWFWZXJzaW9uOiAzLFxuICAgICAgbG9jYXRpb246IHRoaXMubG9jYXRpb24sXG4gICAgICBwbGF5ZXJYOiBNYXRoLnJvdW5kKHRoaXMucGxheWVyWCksXG4gICAgICBzdGFnZTogdGhpcy5zdGFnZSxcbiAgICAgIGludmVudG9yeUlkczogWy4uLnRoaXMuaW52ZW50b3J5SWRzXSxcbiAgICAgIGluc3RhbGxlZFBhcnRzOiBbLi4udGhpcy5pbnN0YWxsZWRQYXJ0c10sXG4gICAgICBkaXNjb3ZlcmVkUGhyYXNlczogWy4uLnRoaXMuZGlzY292ZXJlZFBocmFzZXNdLFxuICAgICAgaW5zcGVjdGVkT2JqZWN0czogWy4uLnRoaXMuaW5zcGVjdGVkT2JqZWN0c10sXG4gICAgICBjb2xsZWN0ZWRTY3JhcHM6IFsuLi50aGlzLmNvbGxlY3RlZFNjcmFwc10sXG4gICAgICBpbnRlcnZpZXdlZExvY2FsczogWy4uLnRoaXMuaW50ZXJ2aWV3ZWRMb2NhbHNdLFxuICAgICAgdGFpbG9yQ2x1ZXNGb3VuZDogWy4uLnRoaXMudGFpbG9yQ2x1ZXNGb3VuZF0sXG4gICAgICBjdXN0b21pemF0aW9uOiB7IC4uLnRoaXMuY3VzdG9taXphdGlvbiB9LFxuICAgICAgaGFzQ3VzdG9taXplZDogdGhpcy5oYXNDdXN0b21pemVkLFxuICAgICAgbXV0ZWQ6IHRoaXMubXV0ZWQsXG4gICAgICBhdWRpb1NldHRpbmdzOiB7IC4uLnRoaXMuYXVkaW9TZXR0aW5ncyB9LFxuICAgIH07XG4gIH1cblxuICBwZXJzaXN0KCk6IHZvaWQge1xuICAgIHRoaXMuaGFzU2F2ZWRQcm9ncmVzcyA9XG4gICAgICB0aGlzLnN0YWdlICE9PSAnc3R1ZHlfaW5zcGVjdCcgfHxcbiAgICAgIHRoaXMuZGlzY292ZXJlZFBocmFzZXMubGVuZ3RoID4gMCB8fFxuICAgICAgdGhpcy5pbnN0YWxsZWRQYXJ0cy5sZW5ndGggPiAwO1xuICAgIHZvaWQgcGxhdGZvcm0uc2F2ZShTQVZFX0tFWSwgdGhpcy50b1NhdmVEYXRhKCkpO1xuICB9XG5cbiAgYXN5bmMgcmVzZXRGcmVzaChrZWVwQ3VzdG9taXphdGlvbiA9IHRydWUpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCBwcmV2Q3VzdG9tID0geyAuLi50aGlzLmN1c3RvbWl6YXRpb24gfTtcbiAgICBjb25zdCBwcmV2SGFzQ3VzdG9tID0gdGhpcy5oYXNDdXN0b21pemVkO1xuICAgIHRoaXMubG9jYXRpb24gPSBERUZBVUxUX1NBVkUubG9jYXRpb247XG4gICAgdGhpcy5wbGF5ZXJYID0gREVGQVVMVF9TQVZFLnBsYXllclg7XG4gICAgdGhpcy5zdGFnZSA9IERFRkFVTFRfU0FWRS5zdGFnZTtcbiAgICB0aGlzLmludmVudG9yeUlkcyA9IFtdO1xuICAgIHRoaXMuaW5zdGFsbGVkUGFydHMgPSBbXTtcbiAgICB0aGlzLmRpc2NvdmVyZWRQaHJhc2VzID0gW107XG4gICAgdGhpcy5pbnNwZWN0ZWRPYmplY3RzID0gW107XG4gICAgdGhpcy5jb2xsZWN0ZWRTY3JhcHMgPSBbXTtcbiAgICB0aGlzLmludGVydmlld2VkTG9jYWxzID0gW107XG4gICAgdGhpcy50YWlsb3JDbHVlc0ZvdW5kID0gW107XG4gICAgdGhpcy5oYXNTYXZlZFByb2dyZXNzID0gZmFsc2U7XG4gICAgdGhpcy5yZXBhaXJPcGVuID0gZmFsc2U7XG4gICAgdGhpcy5kaWFsb2d1ZU9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLnB1enpsZU9wZW4gPSBmYWxzZTtcbiAgICBpZiAoa2VlcEN1c3RvbWl6YXRpb24pIHtcbiAgICAgIHRoaXMuY3VzdG9taXphdGlvbiA9IHByZXZDdXN0b207XG4gICAgICB0aGlzLmhhc0N1c3RvbWl6ZWQgPSBwcmV2SGFzQ3VzdG9tO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmN1c3RvbWl6YXRpb24gPSB7IC4uLkRFRkFVTFRfQ1VTVE9NSVpBVElPTiB9O1xuICAgICAgdGhpcy5oYXNDdXN0b21pemVkID0gZmFsc2U7XG4gICAgfVxuICAgIGF3YWl0IHBsYXRmb3JtLmNsZWFyKFNBVkVfS0VZKTtcbiAgICBpZiAoa2VlcEN1c3RvbWl6YXRpb24gJiYgcHJldkhhc0N1c3RvbSkge1xuICAgICAgdGhpcy5wZXJzaXN0KCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnKTtcbiAgfVxuXG4gIHNldEN1c3RvbWl6YXRpb24oY3VzdG9tOiBQbGF5ZXJDdXN0b21pemF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5jdXN0b21pemF0aW9uID0ge1xuICAgICAgLi4uY3VzdG9tLFxuICAgICAgbmFtZTogY3VzdG9tLm5hbWUudHJpbSgpID8gY3VzdG9tLm5hbWUudHJpbSgpLnNsaWNlKDAsIDE4KSA6IERFRkFVTFRfQ1VTVE9NSVpBVElPTi5uYW1lLFxuICAgIH07XG4gICAgdGhpcy5oYXNDdXN0b21pemVkID0gdHJ1ZTtcbiAgICB0aGlzLnBlcnNpc3QoKTtcbiAgICB0aGlzLmVtaXQoJ2N1c3RvbWl6YXRpb25DaGFuZ2VkJywgdGhpcy5jdXN0b21pemF0aW9uKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJyk7XG4gIH1cblxuICBzZXRQbGF5ZXJOYW1lKHJhd05hbWU6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGNsZWFuZWQgPSByYXdOYW1lLnRyaW0oKS5zbGljZSgwLCAxOCkgfHwgREVGQVVMVF9DVVNUT01JWkFUSU9OLm5hbWU7XG4gICAgaWYgKHRoaXMuY3VzdG9taXphdGlvbi5uYW1lID09PSBjbGVhbmVkKSByZXR1cm47XG4gICAgdGhpcy5jdXN0b21pemF0aW9uID0ge1xuICAgICAgLi4udGhpcy5jdXN0b21pemF0aW9uLFxuICAgICAgbmFtZTogY2xlYW5lZCxcbiAgICB9O1xuICAgIHRoaXMuaGFzQ3VzdG9taXplZCA9IHRydWU7XG4gICAgdGhpcy5wZXJzaXN0KCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScpO1xuICB9XG5cbiAgc3RhcnRBZHZlbnR1cmUodXNlU2F2ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAoIXVzZVNhdmVkKSB7XG4gICAgICB0aGlzLmxvY2F0aW9uID0gJ3N0dWR5JztcbiAgICAgIHRoaXMucGxheWVyWCA9IDQ2MDtcbiAgICAgIHRoaXMuc3RhZ2UgPSAnc3R1ZHlfaW5zcGVjdCc7XG4gICAgICB0aGlzLmludmVudG9yeUlkcyA9IFtdO1xuICAgICAgdGhpcy5pbnN0YWxsZWRQYXJ0cyA9IFtdO1xuICAgICAgdGhpcy5kaXNjb3ZlcmVkUGhyYXNlcyA9IFtdO1xuICAgICAgdGhpcy5pbnNwZWN0ZWRPYmplY3RzID0gW107XG4gICAgICB0aGlzLmNvbGxlY3RlZFNjcmFwcyA9IFtdO1xuICAgICAgdGhpcy5pbnRlcnZpZXdlZExvY2FscyA9IFtdO1xuICAgICAgdGhpcy50YWlsb3JDbHVlc0ZvdW5kID0gW107XG4gICAgfVxuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnKTtcbiAgICB0aGlzLmVtaXQoJ2xvY2F0aW9uQ2hhbmdlJywgdGhpcy5sb2NhdGlvbiwgdGhpcy5wbGF5ZXJYKTtcbiAgfVxuXG4gIHNldExvY2F0aW9uKGxvYzogTG9jYXRpb25JZCwgc3Bhd25YOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmxvY2F0aW9uID0gbG9jO1xuICAgIHRoaXMucGxheWVyWCA9IHNwYXduWDtcbiAgICB0aGlzLnBlcnNpc3QoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJyk7XG4gICAgdGhpcy5lbWl0KCdsb2NhdGlvbkNoYW5nZScsIGxvYywgc3Bhd25YKTtcbiAgfVxuXG4gIHNldFN0YWdlKHN0YWdlOiBNaXNzaW9uU3RhZ2UpOiB2b2lkIHtcbiAgICB0aGlzLnN0YWdlID0gc3RhZ2U7XG4gICAgdGhpcy5wZXJzaXN0KCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScpO1xuICB9XG5cbiAgYWRkSXRlbShpdGVtSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICghdGhpcy5pbnZlbnRvcnlJZHMuaW5jbHVkZXMoaXRlbUlkKSkge1xuICAgICAgdGhpcy5pbnZlbnRvcnlJZHMucHVzaChpdGVtSWQpO1xuICAgICAgdGhpcy5wZXJzaXN0KCk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJyk7XG4gICAgfVxuICB9XG5cbiAgcmVtb3ZlSXRlbShpdGVtSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGlkeCA9IHRoaXMuaW52ZW50b3J5SWRzLmluZGV4T2YoaXRlbUlkKTtcbiAgICBpZiAoaWR4ICE9PSAtMSkge1xuICAgICAgdGhpcy5pbnZlbnRvcnlJZHMuc3BsaWNlKGlkeCwgMSk7XG4gICAgICB0aGlzLnBlcnNpc3QoKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnKTtcbiAgICB9XG4gIH1cblxuICBoYXNJdGVtKGl0ZW1JZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuaW52ZW50b3J5SWRzLmluY2x1ZGVzKGl0ZW1JZCk7XG4gIH1cblxuICBpbnN0YWxsUGFydChwYXJ0SWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMucmVtb3ZlSXRlbShwYXJ0SWQpO1xuICAgIGlmICghdGhpcy5pbnN0YWxsZWRQYXJ0cy5pbmNsdWRlcyhwYXJ0SWQpKSB7XG4gICAgICB0aGlzLmluc3RhbGxlZFBhcnRzLnB1c2gocGFydElkKTtcbiAgICAgIHRoaXMucGVyc2lzdCgpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScpO1xuICAgIH1cbiAgfVxuXG4gIGlzUGFydEluc3RhbGxlZChwYXJ0SWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmluc3RhbGxlZFBhcnRzLmluY2x1ZGVzKHBhcnRJZCk7XG4gIH1cblxuICBjb2xsZWN0U2NyYXAoc2NyYXBJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmNvbGxlY3RlZFNjcmFwcy5pbmNsdWRlcyhzY3JhcElkKSkge1xuICAgICAgdGhpcy5jb2xsZWN0ZWRTY3JhcHMucHVzaChzY3JhcElkKTtcbiAgICAgIGlmICh0aGlzLmNvbGxlY3RlZFNjcmFwcy5sZW5ndGggPj0gMyAmJiB0aGlzLnN0YWdlID09PSAnY2gyX2ZpbmRfc2NyYXBzJykge1xuICAgICAgICB0aGlzLnN0YWdlID0gJ2NoMl9kZWNvZGVfbWVzc2FnZSc7XG4gICAgICB9XG4gICAgICB0aGlzLnBlcnNpc3QoKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnKTtcbiAgICB9XG4gIH1cblxuICBtYXJrVGFpbG9yQ2x1ZShjbHVlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICghdGhpcy50YWlsb3JDbHVlc0ZvdW5kLmluY2x1ZGVzKGNsdWVJZCkpIHtcbiAgICAgIHRoaXMudGFpbG9yQ2x1ZXNGb3VuZC5wdXNoKGNsdWVJZCk7XG4gICAgICBpZiAodGhpcy50YWlsb3JDbHVlc0ZvdW5kLmxlbmd0aCA+PSAyICYmIHRoaXMuc3RhZ2UgPT09ICdjaDNfaW52ZXN0aWdhdGVfc2hvcCcpIHtcbiAgICAgICAgdGhpcy5zdGFnZSA9ICdjaDNfcmVzb2x2ZV9kaXNwdXRlJztcbiAgICAgIH1cbiAgICAgIHRoaXMucGVyc2lzdCgpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScpO1xuICAgIH1cbiAgfVxuXG4gIG1hcmtJbnRlcnZpZXdlZChsb2NhbElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuaW50ZXJ2aWV3ZWRMb2NhbHMuaW5jbHVkZXMobG9jYWxJZCkpIHtcbiAgICAgIHRoaXMuaW50ZXJ2aWV3ZWRMb2NhbHMucHVzaChsb2NhbElkKTtcbiAgICAgIGlmICh0aGlzLmludGVydmlld2VkTG9jYWxzLmxlbmd0aCA+PSAzICYmIHRoaXMuc3RhZ2UgPT09ICdjaDRfaW50ZXJ2aWV3X2xvY2FscycpIHtcbiAgICAgICAgdGhpcy5zdGFnZSA9ICdjaDRfdm9pY2VfY2hhbGxlbmdlJztcbiAgICAgIH1cbiAgICAgIHRoaXMucGVyc2lzdCgpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScpO1xuICAgIH1cbiAgfVxuXG4gIHVubG9ja1BocmFzZShwaHJhc2VJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuZGlzY292ZXJlZFBocmFzZXMuaW5jbHVkZXMocGhyYXNlSWQpKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgZW50cnkgPSBQSFJBU0VCT09LX0VOVFJJRVMuZmluZCgocCkgPT4gcC5pZCA9PT0gcGhyYXNlSWQpO1xuICAgIGlmICghZW50cnkpIHJldHVybiBmYWxzZTtcbiAgICB0aGlzLmRpc2NvdmVyZWRQaHJhc2VzLnB1c2gocGhyYXNlSWQpO1xuICAgIHRoaXMucGVyc2lzdCgpO1xuICAgIHRoaXMuZW1pdCgncGhyYXNlVW5sb2NrZWQnLCBlbnRyeSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgb3BlbkRpYWxvZ3VlKHBheWxvYWQ6IERpYWxvZ3VlUGF5bG9hZCk6IHZvaWQge1xuICAgIHRoaXMuZGlhbG9ndWVPcGVuID0gdHJ1ZTtcbiAgICB0aGlzLmVtaXQoJ29wZW5EaWFsb2d1ZScsIHBheWxvYWQpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnKTtcbiAgfVxuXG4gIGNsb3NlRGlhbG9ndWUoKTogdm9pZCB7XG4gICAgdGhpcy5kaWFsb2d1ZU9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLmVtaXQoJ2Nsb3NlRGlhbG9ndWUnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJyk7XG4gIH1cblxuICBvcGVuQ3VzdG9taXplcihzdGFydEFmdGVyU2F2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuY3VzdG9taXplck9wZW4gPSB0cnVlO1xuICAgIHRoaXMuZW1pdCgnb3BlbkN1c3RvbWl6ZXInLCBzdGFydEFmdGVyU2F2ZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScpO1xuICB9XG5cbiAgY2xvc2VDdXN0b21pemVyKCk6IHZvaWQge1xuICAgIHRoaXMuY3VzdG9taXplck9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLmVtaXQoJ2Nsb3NlQ3VzdG9taXplcicpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnKTtcbiAgfVxuXG4gIG9wZW5MYW5ndWFnZVB1enpsZShtb2RlOiBMYW5ndWFnZVB1enpsZU1vZGUpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVB1enpsZU1vZGUgPSBtb2RlO1xuICAgIHRoaXMucHV6emxlT3BlbiA9IHRydWU7XG4gICAgdGhpcy5lbWl0KCdvcGVuUHV6emxlJywgbW9kZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScpO1xuICB9XG5cbiAgY2xvc2VMYW5ndWFnZVB1enpsZSgpOiB2b2lkIHtcbiAgICB0aGlzLnB1enpsZU9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLmVtaXQoJ2Nsb3NlUHV6emxlJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScpO1xuICB9XG5cbiAgb3BlblJlcGFpclBhbmVsKG1vZGU/OiBSZXBhaXJNb2RlKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVSZXBhaXJNb2RlID0gbW9kZSA/PyB0aGlzLmluZmVyUmVwYWlyTW9kZSgpO1xuICAgIHRoaXMucmVwYWlyT3BlbiA9IHRydWU7XG4gICAgdGhpcy5lbWl0KCdvcGVuUmVwYWlyJywgdGhpcy5hY3RpdmVSZXBhaXJNb2RlKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJyk7XG4gIH1cblxuICBjbG9zZVJlcGFpclBhbmVsKCk6IHZvaWQge1xuICAgIHRoaXMucmVwYWlyT3BlbiA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnY2xvc2VSZXBhaXInKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJyk7XG4gIH1cblxuICBpbmZlclJlcGFpck1vZGUoKTogUmVwYWlyTW9kZSB7XG4gICAgaWYgKHRoaXMuc3RhZ2UgPT09ICdoYXNfYnJhc3NfZ2VhcicpIHJldHVybiAnZ2Vhcic7XG4gICAgaWYgKHRoaXMuc3RhZ2UgPT09ICdjaDJfaGFzX3NjcmV3cycpIHJldHVybiAnc2NyZXdzJztcbiAgICBpZiAodGhpcy5zdGFnZSA9PT0gJ2NoM19oYXNfY3JhbmsnKSByZXR1cm4gJ2NyYW5rJztcbiAgICBpZiAodGhpcy5zdGFnZSA9PT0gJ2NoNF9oYXNfcmVndWxhdG9yJykgcmV0dXJuICdyZWd1bGF0b3InO1xuICAgIHJldHVybiAnZmluYWwnO1xuICB9XG5cbiAgY29tcGxldGVSZXBhaXIobW9kZTogUmVwYWlyTW9kZSk6IHZvaWQge1xuICAgIHRoaXMucmVwYWlyT3BlbiA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnY2xvc2VSZXBhaXInKTtcblxuICAgIGlmIChtb2RlID09PSAnZ2VhcicpIHtcbiAgICAgIHRoaXMuaW5zdGFsbFBhcnQoJ2JyYXNzX2dlYXInKTtcbiAgICAgIHRoaXMuc3RhZ2UgPSAnY2gyX21lZXRfbmV3c2JveSc7XG4gICAgICB0aGlzLnBlcnNpc3QoKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KCdDaGFwdGVyIDEgQ29tcGxldGUhIFByaW1hcnkgQnJhc3MgR2VhciBpbnN0YWxsZWQgXHUyMDE0IENoYXB0ZXIgMiBVbmxvY2tlZCEnKTtcbiAgICAgIHRoaXMuZW1pdCgnY2hhcHRlckJhbm5lcicsIDIsIFwiVGhlIE5ld3NwYXBlciBCb3kncyBTZWNyZXRcIik7XG4gICAgfSBlbHNlIGlmIChtb2RlID09PSAnc2NyZXdzJykge1xuICAgICAgdGhpcy5pbnN0YWxsUGFydCgnYnJhc3Nfc2NyZXdzJyk7XG4gICAgICB0aGlzLnN0YWdlID0gJ2NoM192aXNpdF90YWlsb3InO1xuICAgICAgdGhpcy5wZXJzaXN0KCk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJyk7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnQ2hhcHRlciAyIENvbXBsZXRlISBCcmFzcyBTY3Jld3Mgc2VjdXJlZCBcdTIwMTQgVGFpbG9yIFNob3Agbm93IG9wZW4hJyk7XG4gICAgICB0aGlzLmVtaXQoJ2NoYXB0ZXJCYW5uZXInLCAzLCBcIlRoZSBUYWlsb3IncyBUcm91YmxlXCIpO1xuICAgIH0gZWxzZSBpZiAobW9kZSA9PT0gJ2NyYW5rJykge1xuICAgICAgdGhpcy5pbnN0YWxsUGFydCgnY3JhbmtfaGFuZGxlJyk7XG4gICAgICB0aGlzLnN0YWdlID0gJ2NoNF92aXNpdF9zcXVhcmUnO1xuICAgICAgdGhpcy5wZXJzaXN0KCk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJyk7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnQ2hhcHRlciAzIENvbXBsZXRlISBDcmFuayBIYW5kbGUgYWN0aXZlIFx1MjAxNCBDb3ZlbnQgTWFya2V0IFNxdWFyZSB1bmxvY2tlZCEnKTtcbiAgICAgIHRoaXMuZW1pdCgnY2hhcHRlckJhbm5lcicsIDQsICdUaGUgVm9pY2VzIG9mIExvbmRvbicpO1xuICAgIH0gZWxzZSBpZiAobW9kZSA9PT0gJ3JlZ3VsYXRvcicpIHtcbiAgICAgIHRoaXMuaW5zdGFsbFBhcnQoJ3Bvd2VyX3JlZ3VsYXRvcicpO1xuICAgICAgdGhpcy5zdGFnZSA9ICdjaDVfZmluYWxfY2FsaWJyYXRpb24nO1xuICAgICAgdGhpcy5wZXJzaXN0KCk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJyk7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnQ2hhcHRlciA0IENvbXBsZXRlISBQb3dlciBSZWd1bGF0b3IgYmFsYW5jZWQgXHUyMDE0IFJlYWR5IGZvciBGaW5hbCBDYWxpYnJhdGlvbiEnKTtcbiAgICAgIHRoaXMuZW1pdCgnY2hhcHRlckJhbm5lcicsIDUsICdUaGUgRmluYWwgUmVwYWlyIFx1MjAxNCBCYWNrIHRvIDIwMjYnKTtcbiAgICB9IGVsc2UgaWYgKG1vZGUgPT09ICdmaW5hbCcpIHtcbiAgICAgIHRoaXMuaW5zdGFsbFBhcnQoJ2ZpbmFsX2NhbGlicmF0aW9uJyk7XG4gICAgICB0aGlzLnN0YWdlID0gJ2NoNV9yZXR1cm5lZF8yMDI2JztcbiAgICAgIHRoaXMucGVyc2lzdCgpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScpO1xuICAgICAgdGhpcy5lbWl0KCd0cmlnZ2VyUmV0dXJuVG8yMDI2Jyk7XG4gICAgfVxuICB9XG5cbiAgc2hvd1RvYXN0KG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBtZXNzYWdlKTtcbiAgfVxuXG4gIGdldENoYXB0ZXJOdW1iZXIoKTogbnVtYmVyIHtcbiAgICBpZiAoXG4gICAgICBbXG4gICAgICAgICdzdHVkeV9pbnNwZWN0JyxcbiAgICAgICAgJ3N0cmVldF9hcnJpdmUnLFxuICAgICAgICAnc3RyZWV0X3RhbGtlZF9yZXNpZGVudCcsXG4gICAgICAgICd3b3Jrc2hvcF9tZXRfY2xvY2ttYWtlcicsXG4gICAgICAgICdzdG9yZV90YXNrXzEnLFxuICAgICAgICAnc3RvcmVfdGFza18yJyxcbiAgICAgICAgJ3N0b3JlX3Rhc2tfMycsXG4gICAgICAgICdoYXNfYnJhc3NfZ2VhcicsXG4gICAgICBdLmluY2x1ZGVzKHRoaXMuc3RhZ2UpXG4gICAgKSB7XG4gICAgICByZXR1cm4gMTtcbiAgICB9XG4gICAgaWYgKFxuICAgICAgW1xuICAgICAgICAnY2gyX21lZXRfbmV3c2JveScsXG4gICAgICAgICdjaDJfZmluZF9zY3JhcHMnLFxuICAgICAgICAnY2gyX2RlY29kZV9tZXNzYWdlJyxcbiAgICAgICAgJ2NoMl9maW5kX3BhY2thZ2UnLFxuICAgICAgICAnY2gyX2hhc19zY3Jld3MnLFxuICAgICAgXS5pbmNsdWRlcyh0aGlzLnN0YWdlKVxuICAgICkge1xuICAgICAgcmV0dXJuIDI7XG4gICAgfVxuICAgIGlmIChcbiAgICAgIFsnY2gzX3Zpc2l0X3RhaWxvcicsICdjaDNfaW52ZXN0aWdhdGVfc2hvcCcsICdjaDNfcmVzb2x2ZV9kaXNwdXRlJywgJ2NoM19oYXNfY3JhbmsnXS5pbmNsdWRlcyhcbiAgICAgICAgdGhpcy5zdGFnZVxuICAgICAgKVxuICAgICkge1xuICAgICAgcmV0dXJuIDM7XG4gICAgfVxuICAgIGlmIChcbiAgICAgIFtcbiAgICAgICAgJ2NoNF92aXNpdF9zcXVhcmUnLFxuICAgICAgICAnY2g0X2ludGVydmlld19sb2NhbHMnLFxuICAgICAgICAnY2g0X3ZvaWNlX2NoYWxsZW5nZScsXG4gICAgICAgICdjaDRfaGFzX3JlZ3VsYXRvcicsXG4gICAgICBdLmluY2x1ZGVzKHRoaXMuc3RhZ2UpXG4gICAgKSB7XG4gICAgICByZXR1cm4gNDtcbiAgICB9XG4gICAgcmV0dXJuIDU7XG4gIH1cblxuICBnZXRDaGFwdGVyVGl0bGUoKTogc3RyaW5nIHtcbiAgICBzd2l0Y2ggKHRoaXMuZ2V0Q2hhcHRlck51bWJlcigpKSB7XG4gICAgICBjYXNlIDE6XG4gICAgICAgIHJldHVybiAnQ2guIDE6IEEgU3RyYW5nZXIgaW4gTG9uZG9uJztcbiAgICAgIGNhc2UgMjpcbiAgICAgICAgcmV0dXJuIFwiQ2guIDI6IFRoZSBOZXdzcGFwZXIgQm95J3MgU2VjcmV0XCI7XG4gICAgICBjYXNlIDM6XG4gICAgICAgIHJldHVybiBcIkNoLiAzOiBUaGUgVGFpbG9yJ3MgVHJvdWJsZVwiO1xuICAgICAgY2FzZSA0OlxuICAgICAgICByZXR1cm4gJ0NoLiA0OiBUaGUgVm9pY2VzIG9mIExvbmRvbic7XG4gICAgICBkZWZhdWx0OlxuICAgICAgICByZXR1cm4gJ0NoLiA1OiBCYWNrIHRvIDIwMjYnO1xuICAgIH1cbiAgfVxuXG4gIGdldExvY2F0aW9uTGFiZWwoKTogc3RyaW5nIHtcbiAgICBzd2l0Y2ggKHRoaXMubG9jYXRpb24pIHtcbiAgICAgIGNhc2UgJ3N0dWR5JzpcbiAgICAgICAgcmV0dXJuICcyMDI2IFN0dWR5JztcbiAgICAgIGNhc2UgJ3N0cmVldCc6XG4gICAgICAgIHJldHVybiAnTG9uZG9uIFN0cmVldCwgMTg0Myc7XG4gICAgICBjYXNlICd3b3Jrc2hvcCc6XG4gICAgICAgIHJldHVybiBcIkNsb2NrbWFrZXIncyBXb3Jrc2hvcFwiO1xuICAgICAgY2FzZSAnc3RvcmUnOlxuICAgICAgICByZXR1cm4gJ1ZpY3RvcmlhbiBHZW5lcmFsIFN0b3JlJztcbiAgICAgIGNhc2UgJ3RhaWxvcic6XG4gICAgICAgIHJldHVybiBcIk1yLiBPc2VpJ3MgVGFpbG9yIFNob3BcIjtcbiAgICAgIGNhc2UgJ3NxdWFyZSc6XG4gICAgICAgIHJldHVybiAnQ292ZW50IE1hcmtldCBTcXVhcmUnO1xuICAgIH1cbiAgfVxuXG4gIGdldE9iamVjdGl2ZVRleHQoKTogc3RyaW5nIHtcbiAgICBzd2l0Y2ggKHRoaXMuc3RhZ2UpIHtcbiAgICAgIGNhc2UgJ3N0dWR5X2luc3BlY3QnOlxuICAgICAgICByZXR1cm4gJ0xvb2sgcmlnaHQgdG93YXJkIHlvdXIgZGVzayBhbmQgaW5zcGVjdCB0aGUgZ2xvd2luZyBhbnRpcXVlIGNvcHkgb2YgQSBDaHJpc3RtYXMgQ2Fyb2wuJztcbiAgICAgIGNhc2UgJ3N0cmVldF9hcnJpdmUnOlxuICAgICAgICByZXR1cm4gJ1NwZWFrIHdpdGggTXIuIEJhcm5hYnkgKGhvbGRpbmcgYSBicmFzcyBsYW50ZXJuKSBvbiBzbm93eSBMb25kb24gU3RyZWV0Lic7XG4gICAgICBjYXNlICdzdHJlZXRfdGFsa2VkX3Jlc2lkZW50JzpcbiAgICAgICAgcmV0dXJuIHRoaXMubG9jYXRpb24gPT09ICd3b3Jrc2hvcCdcbiAgICAgICAgICA/ICdTcGVhayB3aXRoIE1yLiBBbGRyaWRnZSB0aGUgY2xvY2ttYWtlciBhbmQgaW5zcGVjdCB0aGUgVGltZSBNYWNoaW5lLidcbiAgICAgICAgICA6IFwiRW50ZXIgdGhlIENsb2NrbWFrZXIncyBXb3Jrc2hvcCAodW5kZXIgdGhlIGhhbmdpbmcgY2xvY2tzIHNpZ24pLlwiO1xuICAgICAgY2FzZSAnd29ya3Nob3BfbWV0X2Nsb2NrbWFrZXInOlxuICAgICAgICByZXR1cm4gdGhpcy5sb2NhdGlvbiA9PT0gJ3N0b3JlJ1xuICAgICAgICAgID8gJ1NwZWFrIHdpdGggTXJzLiBXaGl0YWtlciBhYm91dCB0aGUgUHJpbWFyeSBCcmFzcyBHZWFyLidcbiAgICAgICAgICA6ICdWaXNpdCB0aGUgVmljdG9yaWFuIEdlbmVyYWwgU3RvcmUgb24gTG9uZG9uIFN0cmVldCBmb3IgdGhlIEJyYXNzIEdlYXIuJztcbiAgICAgIGNhc2UgJ3N0b3JlX3Rhc2tfMSc6XG4gICAgICAgIHJldHVybiB0aGlzLmxvY2F0aW9uID09PSAnc3RvcmUnXG4gICAgICAgICAgPyAnU3RvcmUgVGFzayAxLzM6IEZldGNoIHRoZSBwYXJjZWwgYmVzaWRlIHRoZSBoZWFydGggZm9yIE1ycy4gV2hpdGFrZXIuJ1xuICAgICAgICAgIDogJ1JldHVybiB0byB0aGUgVmljdG9yaWFuIEdlbmVyYWwgU3RvcmUgdG8gaGVscCBNcnMuIFdoaXRha2VyLic7XG4gICAgICBjYXNlICdzdG9yZV90YXNrXzInOlxuICAgICAgICByZXR1cm4gdGhpcy5sb2NhdGlvbiA9PT0gJ3N0b3JlJ1xuICAgICAgICAgID8gJ1N0b3JlIFRhc2sgMi8zOiBGZXRjaCB0aGUgbGVkZ2VyIGZyb20gdGhlIGNvdW50aW5nLWhvdXNlIGRlc2suJ1xuICAgICAgICAgIDogJ1JldHVybiB0byB0aGUgVmljdG9yaWFuIEdlbmVyYWwgU3RvcmUgdG8gaGVscCBNcnMuIFdoaXRha2VyLic7XG4gICAgICBjYXNlICdzdG9yZV90YXNrXzMnOlxuICAgICAgICByZXR1cm4gdGhpcy5sb2NhdGlvbiA9PT0gJ3N0b3JlJ1xuICAgICAgICAgID8gJ1N0b3JlIFRhc2sgMy8zOiBCcmluZyBNcnMuIFdoaXRha2VyIHNvbWV0aGluZyB0byBnaXZlIHdhcm0gbGlnaHQgdG8gYSBkZXN0aXR1dGUgZmFtaWx5LidcbiAgICAgICAgICA6ICdSZXR1cm4gdG8gdGhlIFZpY3RvcmlhbiBHZW5lcmFsIFN0b3JlIHRvIGhlbHAgTXJzLiBXaGl0YWtlci4nO1xuICAgICAgY2FzZSAnaGFzX2JyYXNzX2dlYXInOlxuICAgICAgICByZXR1cm4gdGhpcy5sb2NhdGlvbiA9PT0gJ3dvcmtzaG9wJ1xuICAgICAgICAgID8gJ0luc3BlY3QgdGhlIFRpbWUgTWFjaGluZSB0byBpbnN0YWxsIHRoZSBQcmltYXJ5IEJyYXNzIEdlYXIhJ1xuICAgICAgICAgIDogXCJSZXR1cm4gdG8gdGhlIENsb2NrbWFrZXIncyBXb3Jrc2hvcCB0byBpbnN0YWxsIHRoZSBCcmFzcyBHZWFyLlwiO1xuXG4gICAgICAvLyBDaGFwdGVyIDJcbiAgICAgIGNhc2UgJ2NoMl9tZWV0X25ld3Nib3knOlxuICAgICAgICByZXR1cm4gdGhpcy5sb2NhdGlvbiA9PT0gJ3N0cmVldCdcbiAgICAgICAgICA/ICdTcGVhayB3aXRoIFRvYnkgdGhlIG5ld3NwYXBlciBib3kgb24gTG9uZG9uIFN0cmVldCBhYm91dCBoaXMgbXlzdGVyaW91cyBtZXNzYWdlLidcbiAgICAgICAgICA6ICdIZWFkIG91dCB0byBMb25kb24gU3RyZWV0IGFuZCBzcGVhayB3aXRoIFRvYnkgdGhlIG5ld3NwYXBlciBib3kuJztcbiAgICAgIGNhc2UgJ2NoMl9maW5kX3NjcmFwcyc6XG4gICAgICAgIHJldHVybiB0aGlzLmxvY2F0aW9uID09PSAnc3RyZWV0J1xuICAgICAgICAgID8gYFNlYXJjaCBMb25kb24gU3RyZWV0IGZvciB0b3JuIG1lc3NhZ2Ugc2NyYXBzICgke3RoaXMuY29sbGVjdGVkU2NyYXBzLmxlbmd0aH0vMyBmb3VuZCkuYFxuICAgICAgICAgIDogYFJldHVybiB0byBMb25kb24gU3RyZWV0IHRvIGNvbGxlY3QgdG9ybiBtZXNzYWdlIHNjcmFwcyAoJHt0aGlzLmNvbGxlY3RlZFNjcmFwcy5sZW5ndGh9LzMpLmA7XG4gICAgICBjYXNlICdjaDJfZGVjb2RlX21lc3NhZ2UnOlxuICAgICAgICByZXR1cm4gdGhpcy5sb2NhdGlvbiA9PT0gJ3N0cmVldCdcbiAgICAgICAgICA/ICdCcmluZyBhbGwgMyB0b3JuIHNjcmFwcyBiYWNrIHRvIFRvYnkgdG8gcmVjb25zdHJ1Y3QgdGhlIHNlY3JldCBtZXNzYWdlISdcbiAgICAgICAgICA6ICdSZXR1cm4gdG8gVG9ieSBvbiBMb25kb24gU3RyZWV0IHRvIGRlY29kZSB0aGUgbWVzc2FnZS4nO1xuICAgICAgY2FzZSAnY2gyX2ZpbmRfcGFja2FnZSc6XG4gICAgICAgIHJldHVybiB0aGlzLmxvY2F0aW9uID09PSAnc3RyZWV0J1xuICAgICAgICAgID8gdGhpcy5oYXNJdGVtKCdoaWRkZW5fcGFja2FnZScpXG4gICAgICAgICAgICA/ICdCcmluZyB0aGUgSGlkZGVuIEJyYXNzLUJvdW5kIFBhY2thZ2UgYmFjayB0byBUb2J5ISdcbiAgICAgICAgICAgIDogJ0NoZWNrIGJlbmVhdGggdGhlIEJha2VyeSBBd25pbmcgb24gdGhlIHJpZ2h0IHNpZGUgb2YgTG9uZG9uIFN0cmVldCBmb3IgdGhlIGhpZGRlbiBwYWNrYWdlISdcbiAgICAgICAgICA6ICdSZXR1cm4gdG8gTG9uZG9uIFN0cmVldCB0byBmaW5kIHRoZSBoaWRkZW4gcGFja2FnZSBiZW5lYXRoIHRoZSBCYWtlcnkgQXduaW5nLic7XG4gICAgICBjYXNlICdjaDJfaGFzX3NjcmV3cyc6XG4gICAgICAgIHJldHVybiB0aGlzLmxvY2F0aW9uID09PSAnd29ya3Nob3AnXG4gICAgICAgICAgPyAnSW5zcGVjdCB0aGUgVGltZSBNYWNoaW5lIHRvIGRyYWcgYW5kIHRpZ2h0ZW4gdGhlIDQgQnJhc3MgU2NyZXdzISdcbiAgICAgICAgICA6IFwiUmV0dXJuIHRvIHRoZSBDbG9ja21ha2VyJ3MgV29ya3Nob3AgdG8gaW5zdGFsbCB0aGUgU2V0IG9mIEJyYXNzIFNjcmV3cy5cIjtcblxuICAgICAgLy8gQ2hhcHRlciAzXG4gICAgICBjYXNlICdjaDNfdmlzaXRfdGFpbG9yJzpcbiAgICAgICAgcmV0dXJuIHRoaXMubG9jYXRpb24gPT09ICd0YWlsb3InXG4gICAgICAgICAgPyAnU3BlYWsgd2l0aCBNci4gU2FtdWVsIE9zZWkgYW5kIExhZHkgQ2xhcmEgUGVtYmVydG9uIHRvIGxlYXJuIHdoYXQgY2F1c2VkIHRoZWlyIGRpc3B1dGUuJ1xuICAgICAgICAgIDogXCJFbnRlciBNci4gT3NlaSdzIFRhaWxvciBTaG9wIChsZWZ0IHdvb2RlbiBkb29yIG9uIExvbmRvbiBTdHJlZXQpLlwiO1xuICAgICAgY2FzZSAnY2gzX2ludmVzdGlnYXRlX3Nob3AnOlxuICAgICAgICByZXR1cm4gdGhpcy5sb2NhdGlvbiA9PT0gJ3RhaWxvcidcbiAgICAgICAgICA/IGBJbnNwZWN0IHRoZSBPcmRlciBTbGlwIGFuZCBGYWJyaWMgTGVkZ2VyIGluIHRoZSBUYWlsb3IgU2hvcCAoJHt0aGlzLnRhaWxvckNsdWVzRm91bmQubGVuZ3RofS8yIGNsdWVzKS5gXG4gICAgICAgICAgOiBcIlJldHVybiB0byBNci4gT3NlaSdzIFRhaWxvciBTaG9wIHRvIGluc3BlY3QgdGhlIG9yZGVyIGNsdWVzLlwiO1xuICAgICAgY2FzZSAnY2gzX3Jlc29sdmVfZGlzcHV0ZSc6XG4gICAgICAgIHJldHVybiB0aGlzLmxvY2F0aW9uID09PSAndGFpbG9yJ1xuICAgICAgICAgID8gJ1NwZWFrIHdpdGggTXIuIE9zZWkgdG8gYXJyYW5nZSBhIHJlc3BlY3RmdWwgcmVzcG9uc2UgYW5kIHJlc29sdmUgdGhlIG1pc3VuZGVyc3RhbmRpbmchJ1xuICAgICAgICAgIDogXCJSZXR1cm4gdG8gTXIuIE9zZWkncyBUYWlsb3IgU2hvcCB0byByZXNvbHZlIHRoZSBkaXNhZ3JlZW1lbnQuXCI7XG4gICAgICBjYXNlICdjaDNfaGFzX2NyYW5rJzpcbiAgICAgICAgcmV0dXJuIHRoaXMubG9jYXRpb24gPT09ICd3b3Jrc2hvcCdcbiAgICAgICAgICA/ICdJbnNwZWN0IHRoZSBUaW1lIE1hY2hpbmUgdG8gYXR0YWNoIGFuZCB0dXJuIHRoZSBCcmFzcyBDcmFuayBIYW5kbGUhJ1xuICAgICAgICAgIDogXCJSZXR1cm4gdG8gdGhlIENsb2NrbWFrZXIncyBXb3Jrc2hvcCB0byBpbnN0YWxsIHRoZSBCcmFzcyBDcmFuayBIYW5kbGUuXCI7XG5cbiAgICAgIC8vIENoYXB0ZXIgNFxuICAgICAgY2FzZSAnY2g0X3Zpc2l0X3NxdWFyZSc6XG4gICAgICAgIHJldHVybiB0aGlzLmxvY2F0aW9uID09PSAnc3F1YXJlJ1xuICAgICAgICAgID8gJ1NwZWFrIHdpdGggTWFldmUsIEFydGllLCBhbmQgRHIuIEV2ZWx5biBNZW5zYWggaW4gQ292ZW50IE1hcmtldCBTcXVhcmUuJ1xuICAgICAgICAgIDogJ1BhbiB0byB0aGUgZmFyIHJpZ2h0IG9mIExvbmRvbiBTdHJlZXQgdG8gZW50ZXIgQ292ZW50IE1hcmtldCBTcXVhcmUuJztcbiAgICAgIGNhc2UgJ2NoNF9pbnRlcnZpZXdfbG9jYWxzJzpcbiAgICAgICAgcmV0dXJuIHRoaXMubG9jYXRpb24gPT09ICdzcXVhcmUnXG4gICAgICAgICAgPyBgU3BlYWsgd2l0aCBMb25kb25lcnMgaW4gQ292ZW50IE1hcmtldCBTcXVhcmUgKCR7dGhpcy5pbnRlcnZpZXdlZExvY2Fscy5sZW5ndGh9LzMgaW50ZXJ2aWV3ZWQpLmBcbiAgICAgICAgICA6IGBSZXR1cm4gdG8gQ292ZW50IE1hcmtldCBTcXVhcmUgdG8gc3BlYWsgd2l0aCByZXNpZGVudHMgKCR7dGhpcy5pbnRlcnZpZXdlZExvY2Fscy5sZW5ndGh9LzMpLmA7XG4gICAgICBjYXNlICdjaDRfdm9pY2VfY2hhbGxlbmdlJzpcbiAgICAgICAgcmV0dXJuIHRoaXMubG9jYXRpb24gPT09ICdzcXVhcmUnXG4gICAgICAgICAgPyAnU3BlYWsgd2l0aCBEci4gRXZlbHluIE1lbnNhaCB0byBjb21wbGV0ZSB0aGUgVm9pY2VzIG9mIExvbmRvbiBsaXN0ZW5pbmcgY2hhbGxlbmdlISdcbiAgICAgICAgICA6ICdSZXR1cm4gdG8gRHIuIE1lbnNhaCBpbiBDb3ZlbnQgTWFya2V0IFNxdWFyZSB0byBjb21wbGV0ZSB0aGUgbGFuZ3VhZ2UgY2hhbGxlbmdlLic7XG4gICAgICBjYXNlICdjaDRfaGFzX3JlZ3VsYXRvcic6XG4gICAgICAgIHJldHVybiB0aGlzLmxvY2F0aW9uID09PSAnd29ya3Nob3AnXG4gICAgICAgICAgPyAnSW5zcGVjdCB0aGUgVGltZSBNYWNoaW5lIHRvIGluc3RhbGwgYW5kIGJhbGFuY2UgdGhlIFBvd2VyIFJlZ3VsYXRvciEnXG4gICAgICAgICAgOiBcIlJldHVybiB0byB0aGUgQ2xvY2ttYWtlcidzIFdvcmtzaG9wIHRvIGluc3RhbGwgdGhlIFBvd2VyIFJlZ3VsYXRvci5cIjtcblxuICAgICAgLy8gQ2hhcHRlciA1XG4gICAgICBjYXNlICdjaDVfZmluYWxfY2FsaWJyYXRpb24nOlxuICAgICAgICByZXR1cm4gdGhpcy5sb2NhdGlvbiA9PT0gJ3dvcmtzaG9wJ1xuICAgICAgICAgID8gJ0luc3BlY3QgdGhlIFRpbWUgTWFjaGluZSBmb3IgdGhlIEZpbmFsIENhbGlicmF0aW9uIGFuZCBvcGVuIHRoZSBwb3J0YWwgdG8gMjAyNiEnXG4gICAgICAgICAgOiBcIlJldHVybiB0byB0aGUgQ2xvY2ttYWtlcidzIFdvcmtzaG9wIGZvciB0aGUgRmluYWwgQ2FsaWJyYXRpb24hXCI7XG4gICAgICBjYXNlICdjaDVfcmV0dXJuZWRfMjAyNic6XG4gICAgICAgIHJldHVybiAnV2VsY29tZSBiYWNrIHRvIDIwMjYhIEluc3BlY3QgdGhlIGFudGlxdWUgYm9vayBvciByZXZpZXcgeW91ciBjb21wbGV0ZWQgUGhyYXNlYm9vay4nO1xuICAgIH1cbiAgfVxuXG4gIGdldFNjb3JlKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuZGlzY292ZXJlZFBocmFzZXMubGVuZ3RoICogMTAwICsgdGhpcy5pbnN0YWxsZWRQYXJ0cy5sZW5ndGggKiAyNTA7XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IGdhbWVTdGF0ZSA9IG5ldyBHYW1lU3RhdGVTdG9yZSgpO1xuIiwgImltcG9ydCB7IEF1ZGlvU2V0dGluZ3MgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IERFRkFVTFRfQVVESU9fU0VUVElOR1MgfSBmcm9tICcuL2RhdGEvc3RvcnlEYXRhJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnc3RlcF93b29kJ1xuICB8ICdzdGVwX3Nub3cnXG4gIHwgJ2Jvb2tfY2hpbWUnXG4gIHwgJ2RpYWxvZ3VlX2JsaXAnXG4gIHwgJ2Rpc2NvdmVyJ1xuICB8ICdnZWFyX2NsdW5rJ1xuICB8ICdjbG9ja190aWNrJ1xuICB8ICdzdGVhbV9oaXNzJ1xuICB8ICd0aW1lX3BvcnRhbCdcbiAgfCAndWlfY2xpY2snXG4gIHwgJ2Rvb3Jfb3BlbidcbiAgfCAnc2hvcF9iZWxsJ1xuICB8ICdwYXBlcl9ydXN0bGUnXG4gIHwgJ3NjcmV3X3R1cm4nXG4gIHwgJ2NyYW5rX3JhdGNoZXQnXG4gIHwgJ2xldmVyX2NsdW5rJ1xuICB8ICdlbmVyZ3lfaHVtJztcblxuZXhwb3J0IHR5cGUgQW1iaWVuY2Vab25lID0gJ25vbmUnIHwgJ291dGRvb3InIHwgJ2ludGVyaW9yJztcblxuY29uc3QgU0ZYX1VSTFM6IFJlY29yZDxTZnhLZXksIHN0cmluZz4gPSB7XG4gIHN0ZXBfd29vZDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RlcF93b29kLndhdicsXG4gIHN0ZXBfc25vdzogJ2Fzc2V0cy9hdWRpby9zZnhfc3RlcF9zbm93LndhdicsXG4gIGJvb2tfY2hpbWU6ICdhc3NldHMvYXVkaW8vc2Z4X2Jvb2tfY2hpbWUud2F2JyxcbiAgZGlhbG9ndWVfYmxpcDogJ2Fzc2V0cy9hdWRpby9zZnhfZGlhbG9ndWVfYmxpcC53YXYnLFxuICBkaXNjb3ZlcjogJ2Fzc2V0cy9hdWRpby9zZnhfZGlzY292ZXIud2F2JyxcbiAgZ2Vhcl9jbHVuazogJ2Fzc2V0cy9hdWRpby9zZnhfZ2Vhcl9jbHVuay53YXYnLFxuICBjbG9ja190aWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbG9ja190aWNrLndhdicsXG4gIHN0ZWFtX2hpc3M6ICdhc3NldHMvYXVkaW8vc2Z4X3N0ZWFtX2hpc3Mud2F2JyxcbiAgdGltZV9wb3J0YWw6ICdhc3NldHMvYXVkaW8vc2Z4X3RpbWVfcG9ydGFsLndhdicsXG4gIHVpX2NsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF91aV9jbGljay53YXYnLFxuICBkb29yX29wZW46ICdhc3NldHMvYXVkaW8vc2Z4X2Rvb3Jfb3Blbi53YXYnLFxuICBzaG9wX2JlbGw6ICdhc3NldHMvYXVkaW8vc2Z4X3Nob3BfYmVsbC53YXYnLFxuICBwYXBlcl9ydXN0bGU6ICdhc3NldHMvYXVkaW8vc2Z4X3BhcGVyX3J1c3RsZS53YXYnLFxuICBzY3Jld190dXJuOiAnYXNzZXRzL2F1ZGlvL3NmeF9zY3Jld190dXJuLndhdicsXG4gIGNyYW5rX3JhdGNoZXQ6ICdhc3NldHMvYXVkaW8vc2Z4X2NyYW5rX3JhdGNoZXQud2F2JyxcbiAgbGV2ZXJfY2x1bms6ICdhc3NldHMvYXVkaW8vc2Z4X2xldmVyX2NsdW5rLndhdicsXG4gIGVuZXJneV9odW06ICdhc3NldHMvYXVkaW8vc2Z4X2VuZXJneV9odW0ud2F2Jyxcbn07XG5cbmNvbnN0IEFNQklFTkNFX1VSTFM6IFJlY29yZDxFeGNsdWRlPEFtYmllbmNlWm9uZSwgJ25vbmUnPiwgc3RyaW5nPiA9IHtcbiAgb3V0ZG9vcjogJ2Fzc2V0cy9hdWRpby9hbWJfbG9uZG9uX3N0cmVldC5tcDMnLFxuICBpbnRlcmlvcjogJ2Fzc2V0cy9hdWRpby9hbWJfdmljdG9yaWFuX2ludGVyaW9yLm1wMycsXG59O1xuXG5pbnRlcmZhY2UgVm9pY2VQcm9maWxlIHtcbiAgbGFuZzogJ2VuLUdCJyB8ICdlbi1VUyc7XG4gIGdlbmRlcjogJ21hbGUnIHwgJ2ZlbWFsZScgfCAneW91dGgnO1xuICBwaXRjaDogbnVtYmVyO1xuICByYXRlOiBudW1iZXI7XG59XG5cbmNvbnN0IENIQVJBQ1RFUl9WT0lDRV9QUk9GSUxFUzogUmVjb3JkPHN0cmluZywgVm9pY2VQcm9maWxlPiA9IHtcbiAgJ01yLiBBbGRyaWRnZSc6IHsgbGFuZzogJ2VuLUdCJywgZ2VuZGVyOiAnbWFsZScsIHBpdGNoOiAwLjkwLCByYXRlOiAwLjk2IH0sXG4gICdNcnMuIFdoaXRha2VyJzogeyBsYW5nOiAnZW4tR0InLCBnZW5kZXI6ICdmZW1hbGUnLCBwaXRjaDogMS4wOCwgcmF0ZTogMS4wNCB9LFxuICBUb2J5OiB7IGxhbmc6ICdlbi1HQicsIGdlbmRlcjogJ3lvdXRoJywgcGl0Y2g6IDEuMjQsIHJhdGU6IDEuMTIgfSxcbiAgJ01yLiBTYW11ZWwgT3NlaSc6IHsgbGFuZzogJ2VuLUdCJywgZ2VuZGVyOiAnbWFsZScsIHBpdGNoOiAwLjg2LCByYXRlOiAwLjk0IH0sXG4gICdMYWR5IENsYXJhIFBlbWJlcnRvbic6IHsgbGFuZzogJ2VuLUdCJywgZ2VuZGVyOiAnZmVtYWxlJywgcGl0Y2g6IDEuMTQsIHJhdGU6IDAuOTcgfSxcbiAgJ01yLiBCYXJuYWJ5JzogeyBsYW5nOiAnZW4tR0InLCBnZW5kZXI6ICdtYWxlJywgcGl0Y2g6IDAuODIsIHJhdGU6IDAuOTAgfSxcbiAgXCJNYWV2ZSBPJ0Nvbm5vclwiOiB7IGxhbmc6ICdlbi1HQicsIGdlbmRlcjogJ2ZlbWFsZScsIHBpdGNoOiAxLjEwLCByYXRlOiAxLjAyIH0sXG4gICdBcnRodXIgXCJBcnRpZVwiIEZpbmNoJzogeyBsYW5nOiAnZW4tR0InLCBnZW5kZXI6ICdtYWxlJywgcGl0Y2g6IDAuOTYsIHJhdGU6IDEuMDUgfSxcbiAgJ0RyLiBFdmVseW4gTWVuc2FoJzogeyBsYW5nOiAnZW4tR0InLCBnZW5kZXI6ICdmZW1hbGUnLCBwaXRjaDogMS4wMCwgcmF0ZTogMC45NSB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIHN0cmlwSHRtbEZvclNwZWVjaChodG1sOiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCB3aXRob3V0VGFncyA9IGh0bWxcbiAgICAucmVwbGFjZSgvPGJyXFxzKlxcLz8+L2dpLCAnICcpXG4gICAgLnJlcGxhY2UoLzxbXj5dKz4vZywgJyAnKVxuICAgIC5yZXBsYWNlKC8mYW1wOy9nLCAnYW5kJylcbiAgICAucmVwbGFjZSgvJnF1b3Q7L2csICdcIicpXG4gICAgLnJlcGxhY2UoLyYjMzk7L2csIFwiJ1wiKVxuICAgIC5yZXBsYWNlKC8mbmJzcDsvZywgJyAnKVxuICAgIC5yZXBsYWNlKC9cXHMrL2csICcgJylcbiAgICAudHJpbSgpO1xuICByZXR1cm4gd2l0aG91dFRhZ3M7XG59XG5cbmNsYXNzIFNvdW5kTWFuYWdlciB7XG4gIHByaXZhdGUgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBjbG9zaW5nID0gZmFsc2U7XG4gIHByaXZhdGUgYnVmZmVycyA9IG5ldyBNYXA8U2Z4S2V5LCBBdWRpb0J1ZmZlcj4oKTtcbiAgcHJpdmF0ZSBiZ21FbDogSFRNTEF1ZGlvRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFtYkVsOiBIVE1MQXVkaW9FbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYWN0aXZlQW1iWm9uZTogQW1iaWVuY2Vab25lID0gJ25vbmUnO1xuICBwcml2YXRlIHZvaWNlRWw6IEhUTUxBdWRpb0VsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBpc1NwZWFraW5nID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBzZXR0aW5nczogQXVkaW9TZXR0aW5ncyA9IHsgLi4uREVGQVVMVF9BVURJT19TRVRUSU5HUyB9O1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgbG9hZGluZ1N0YXJ0ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0UGxheWVkID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBwcml2YXRlIGNhY2hlZFZvaWNlczogU3BlZWNoU3ludGhlc2lzVm9pY2VbXSA9IFtdO1xuICBwcml2YXRlIGxhc3REaWFsb2d1ZTogeyBzcGVha2VyOiBzdHJpbmc7IHRleHQ6IHN0cmluZzsgdm9pY2VVcmw/OiBzdHJpbmcgfSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuaW5pdFNwZWVjaFZvaWNlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBpbml0U3BlZWNoVm9pY2VzKCk6IHZvaWQge1xuICAgIHRyeSB7XG4gICAgICBpZiAodHlwZW9mIHdpbmRvdyA9PT0gJ3VuZGVmaW5lZCcgfHwgISgnc3BlZWNoU3ludGhlc2lzJyBpbiB3aW5kb3cpKSByZXR1cm47XG4gICAgICBjb25zdCBsb2FkID0gKCkgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHRoaXMuY2FjaGVkVm9pY2VzID0gd2luZG93LnNwZWVjaFN5bnRoZXNpcy5nZXRWb2ljZXMoKSB8fCBbXTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgdGhpcy5jYWNoZWRWb2ljZXMgPSBbXTtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIGxvYWQoKTtcbiAgICAgIGlmICh0eXBlb2Ygd2luZG93LnNwZWVjaFN5bnRoZXNpcy5hZGRFdmVudExpc3RlbmVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHdpbmRvdy5zcGVlY2hTeW50aGVzaXMuYWRkRXZlbnRMaXN0ZW5lcigndm9pY2VzY2hhbmdlZCcsIGxvYWQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgd2luZG93LnNwZWVjaFN5bnRoZXNpcy5vbnZvaWNlc2NoYW5nZWQgPSBsb2FkO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU3BlZWNoIHN5bnRoZXNpcyBub3QgYXZhaWxhYmxlXG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmICh0aGlzLmNsb3NpbmcpIHJldHVybiBudWxsO1xuICAgIGlmICh0aGlzLmN0eCAmJiB0aGlzLmN0eC5zdGF0ZSAhPT0gJ2Nsb3NlZCcpIHtcbiAgICAgIHJldHVybiB0aGlzLmN0eDtcbiAgICB9XG4gICAgdGhpcy5jdHggPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgIHdpbmRvdy5BdWRpb0NvbnRleHQgfHxcbiAgICAgICAgKHdpbmRvdyBhcyB1bmtub3duIGFzIHsgd2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dCB9KS53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICBpZiAoQXVkaW9DdHgpIHtcbiAgICAgICAgdGhpcy5jdHggPSBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIHRoaXMuY3R4ID0gbnVsbDtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXMuY3R4O1xuICB9XG5cbiAgdW5sb2NrKCk6IHZvaWQge1xuICAgIHRoaXMuY2xvc2luZyA9IGZhbHNlO1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmIChjdHggJiYgY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdm9pZCBjdHgucmVzdW1lKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnVubG9ja2VkKSB7XG4gICAgICB0aGlzLmFwcGx5Vm9sdW1lcygpO1xuICAgICAgaWYgKHRoaXMuYmdtRWwgJiYgIXRoaXMuc2V0dGluZ3MubXV0ZWQgJiYgdGhpcy5iZ21FbC5wYXVzZWQpIHtcbiAgICAgICAgdm9pZCB0aGlzLmJnbUVsLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5hbWJFbCAmJiAhdGhpcy5zZXR0aW5ncy5tdXRlZCAmJiB0aGlzLmFjdGl2ZUFtYlpvbmUgIT09ICdub25lJyAmJiB0aGlzLmFtYkVsLnBhdXNlZCkge1xuICAgICAgICB2b2lkIHRoaXMuYW1iRWwucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy51bmxvY2tlZCA9IHRydWU7XG5cbiAgICBpZiAoIXRoaXMuYmdtRWwpIHtcbiAgICAgIHRoaXMuYmdtRWwgPSBuZXcgQXVkaW8oJ2Fzc2V0cy9hdWRpby9iZ21fdmljdG9yaWFuLm1wMycpO1xuICAgICAgdGhpcy5iZ21FbC5sb29wID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXBwbHlWb2x1bWVzKCk7XG4gICAgICBpZiAoIXRoaXMuc2V0dGluZ3MubXV0ZWQpIHtcbiAgICAgICAgdm9pZCB0aGlzLmJnbUVsLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYWN0aXZlQW1iWm9uZSAhPT0gJ25vbmUnKSB7XG4gICAgICB0aGlzLnN0YXJ0QW1iaWVuY2VFbGVtZW50KHRoaXMuYWN0aXZlQW1iWm9uZSk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmxvYWRpbmdTdGFydGVkKSB7XG4gICAgICB0aGlzLmxvYWRpbmdTdGFydGVkID0gdHJ1ZTtcbiAgICAgIHZvaWQgdGhpcy5wcmVsb2FkU2Z4KCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBwcmVsb2FkU2Z4KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghY3R4IHx8IGN0eC5zdGF0ZSA9PT0gJ2Nsb3NlZCcpIHJldHVybjtcbiAgICBjb25zdCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXMoU0ZYX1VSTFMpIGFzIFtTZnhLZXksIHN0cmluZ11bXTtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIGVudHJpZXMubWFwKGFzeW5jIChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2godXJsKTtcbiAgICAgICAgICBpZiAoIXJlcy5vaykgcmV0dXJuO1xuICAgICAgICAgIGNvbnN0IGFyciA9IGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgICAgICAgIGlmICh0aGlzLmN0eCAmJiB0aGlzLmN0eC5zdGF0ZSAhPT0gJ2Nsb3NlZCcpIHtcbiAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IHRoaXMuY3R4LmRlY29kZUF1ZGlvRGF0YShhcnIpO1xuICAgICAgICAgICAgdGhpcy5idWZmZXJzLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmUgaW5kaXZpZHVhbCBkZWNvZGUgZmFpbHVyZXMgb3IgY2xvc2VkIGNvbnRleHRcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICApO1xuICB9XG5cbiAgZ2V0U2V0dGluZ3MoKTogQXVkaW9TZXR0aW5ncyB7XG4gICAgcmV0dXJuIHsgLi4udGhpcy5zZXR0aW5ncyB9O1xuICB9XG5cbiAgdXBkYXRlU2V0dGluZ3MocGFydGlhbDogUGFydGlhbDxBdWRpb1NldHRpbmdzPik6IEF1ZGlvU2V0dGluZ3Mge1xuICAgIHRoaXMuc2V0dGluZ3MgPSB7XG4gICAgICAuLi50aGlzLnNldHRpbmdzLFxuICAgICAgLi4ucGFydGlhbCxcbiAgICAgIG1hc3RlclZvbHVtZTogY2xhbXAwMShwYXJ0aWFsLm1hc3RlclZvbHVtZSA/PyB0aGlzLnNldHRpbmdzLm1hc3RlclZvbHVtZSksXG4gICAgICBtdXNpY1ZvbHVtZTogY2xhbXAwMShwYXJ0aWFsLm11c2ljVm9sdW1lID8/IHRoaXMuc2V0dGluZ3MubXVzaWNWb2x1bWUpLFxuICAgICAgZGlhbG9ndWVWb2x1bWU6IGNsYW1wMDEocGFydGlhbC5kaWFsb2d1ZVZvbHVtZSA/PyB0aGlzLnNldHRpbmdzLmRpYWxvZ3VlVm9sdW1lKSxcbiAgICAgIHNmeFZvbHVtZTogY2xhbXAwMShwYXJ0aWFsLnNmeFZvbHVtZSA/PyB0aGlzLnNldHRpbmdzLnNmeFZvbHVtZSksXG4gICAgfTtcbiAgICB0aGlzLmFwcGx5Vm9sdW1lcygpO1xuICAgIGlmICh0aGlzLnNldHRpbmdzLm11dGVkKSB7XG4gICAgICB0aGlzLnN0b3BWb2ljZSgpO1xuICAgIH0gZWxzZSBpZiAodGhpcy51bmxvY2tlZCkge1xuICAgICAgaWYgKHRoaXMuYmdtRWwgJiYgdGhpcy5iZ21FbC5wYXVzZWQpIHZvaWQgdGhpcy5iZ21FbC5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgaWYgKHRoaXMuYW1iRWwgJiYgdGhpcy5hY3RpdmVBbWJab25lICE9PSAnbm9uZScgJiYgdGhpcy5hbWJFbC5wYXVzZWQpIHtcbiAgICAgICAgdm9pZCB0aGlzLmFtYkVsLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB0aGlzLmdldFNldHRpbmdzKCk7XG4gIH1cblxuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMudXBkYXRlU2V0dGluZ3MoeyBtdXRlZCB9KTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuc2V0dGluZ3MubXV0ZWQ7XG4gIH1cblxuICBwcml2YXRlIGVmZmVjdGl2ZU11c2ljVm9sdW1lKCk6IG51bWJlciB7XG4gICAgaWYgKHRoaXMuc2V0dGluZ3MubXV0ZWQpIHJldHVybiAwO1xuICAgIGNvbnN0IGJhc2UgPSAwLjI4ICogdGhpcy5zZXR0aW5ncy5tYXN0ZXJWb2x1bWUgKiB0aGlzLnNldHRpbmdzLm11c2ljVm9sdW1lO1xuICAgIHJldHVybiB0aGlzLmlzU3BlYWtpbmcgPyBiYXNlICogMC4zNCA6IGJhc2U7XG4gIH1cblxuICBwcml2YXRlIGVmZmVjdGl2ZUFtYmllbmNlVm9sdW1lKCk6IG51bWJlciB7XG4gICAgaWYgKHRoaXMuc2V0dGluZ3MubXV0ZWQpIHJldHVybiAwO1xuICAgIGNvbnN0IGJhc2UgPSAwLjIyICogdGhpcy5zZXR0aW5ncy5tYXN0ZXJWb2x1bWUgKiB0aGlzLnNldHRpbmdzLnNmeFZvbHVtZTtcbiAgICByZXR1cm4gdGhpcy5pc1NwZWFraW5nID8gYmFzZSAqIDAuNDUgOiBiYXNlO1xuICB9XG5cbiAgcHJpdmF0ZSBlZmZlY3RpdmVEaWFsb2d1ZVZvbHVtZSgpOiBudW1iZXIge1xuICAgIGlmICh0aGlzLnNldHRpbmdzLm11dGVkKSByZXR1cm4gMDtcbiAgICByZXR1cm4gTWF0aC5taW4oMSwgdGhpcy5zZXR0aW5ncy5tYXN0ZXJWb2x1bWUgKiB0aGlzLnNldHRpbmdzLmRpYWxvZ3VlVm9sdW1lKTtcbiAgfVxuXG4gIHByaXZhdGUgZWZmZWN0aXZlU2Z4Vm9sdW1lKHNjYWxlOiBudW1iZXIpOiBudW1iZXIge1xuICAgIGlmICh0aGlzLnNldHRpbmdzLm11dGVkKSByZXR1cm4gMDtcbiAgICByZXR1cm4gTWF0aC5taW4oMSwgc2NhbGUgKiB0aGlzLnNldHRpbmdzLm1hc3RlclZvbHVtZSAqIHRoaXMuc2V0dGluZ3Muc2Z4Vm9sdW1lKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlWb2x1bWVzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmJnbUVsKSB7XG4gICAgICB0aGlzLmJnbUVsLnZvbHVtZSA9IGNsYW1wMDEodGhpcy5lZmZlY3RpdmVNdXNpY1ZvbHVtZSgpKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuYW1iRWwpIHtcbiAgICAgIHRoaXMuYW1iRWwudm9sdW1lID0gY2xhbXAwMSh0aGlzLmVmZmVjdGl2ZUFtYmllbmNlVm9sdW1lKCkpO1xuICAgIH1cbiAgICBpZiAodGhpcy52b2ljZUVsKSB7XG4gICAgICB0aGlzLnZvaWNlRWwudm9sdW1lID0gY2xhbXAwMSh0aGlzLmVmZmVjdGl2ZURpYWxvZ3VlVm9sdW1lKCkpO1xuICAgIH1cbiAgfVxuXG4gIHNldEFtYmllbmNlKHpvbmU6IEFtYmllbmNlWm9uZSk6IHZvaWQge1xuICAgIGlmICh0aGlzLmFjdGl2ZUFtYlpvbmUgPT09IHpvbmUgJiYgdGhpcy5hbWJFbCkgcmV0dXJuO1xuICAgIHRoaXMuYWN0aXZlQW1iWm9uZSA9IHpvbmU7XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkKSByZXR1cm47XG4gICAgaWYgKHpvbmUgPT09ICdub25lJykge1xuICAgICAgdGhpcy5zdG9wQW1iaWVuY2UoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGFydEFtYmllbmNlRWxlbWVudCh6b25lKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRBbWJpZW5jZUVsZW1lbnQoem9uZTogRXhjbHVkZTxBbWJpZW5jZVpvbmUsICdub25lJz4pOiB2b2lkIHtcbiAgICBjb25zdCB1cmwgPSBBTUJJRU5DRV9VUkxTW3pvbmVdO1xuICAgIGlmICh0aGlzLmFtYkVsICYmIHRoaXMuYW1iRWwuc3JjLmVuZHNXaXRoKHVybCkpIHtcbiAgICAgIHRoaXMuYXBwbHlWb2x1bWVzKCk7XG4gICAgICBpZiAoIXRoaXMuc2V0dGluZ3MubXV0ZWQgJiYgdGhpcy5hbWJFbC5wYXVzZWQpIHtcbiAgICAgICAgdm9pZCB0aGlzLmFtYkVsLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc3RvcEFtYmllbmNlKCk7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGVsID0gbmV3IEF1ZGlvKHVybCk7XG4gICAgICBlbC5sb29wID0gdHJ1ZTtcbiAgICAgIGVsLnZvbHVtZSA9IGNsYW1wMDEodGhpcy5lZmZlY3RpdmVBbWJpZW5jZVZvbHVtZSgpKTtcbiAgICAgIHRoaXMuYW1iRWwgPSBlbDtcbiAgICAgIGlmICghdGhpcy5zZXR0aW5ncy5tdXRlZCkge1xuICAgICAgICB2b2lkIGVsLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aGlzLmFtYkVsID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0b3BBbWJpZW5jZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5hbWJFbCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgdGhpcy5hbWJFbC5wYXVzZSgpO1xuICAgICAgICB0aGlzLmFtYkVsLmN1cnJlbnRUaW1lID0gMDtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIHRoaXMuYW1iRWwgPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIHBsYXkoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNjUsIG1pbkludGVydmFsTXMgPSA0MCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNldHRpbmdzLm11dGVkIHx8ICF0aGlzLnVubG9ja2VkKSByZXR1cm47XG4gICAgY29uc3QgZWZmVm9sID0gdGhpcy5lZmZlY3RpdmVTZnhWb2x1bWUodm9sdW1lKTtcbiAgICBpZiAoZWZmVm9sIDw9IDAuMDA1KSByZXR1cm47XG5cbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICBpZiAoIWN0eCB8fCBjdHguc3RhdGUgPT09ICdjbG9zZWQnKSByZXR1cm47XG4gICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHZvaWQgY3R4LnJlc3VtZSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG4gICAgY29uc3Qgbm93ID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgY29uc3QgcHJldiA9IHRoaXMubGFzdFBsYXllZC5nZXQoa2V5KSA/PyAwO1xuICAgIGlmIChub3cgLSBwcmV2IDwgbWluSW50ZXJ2YWxNcykgcmV0dXJuO1xuICAgIHRoaXMubGFzdFBsYXllZC5zZXQoa2V5LCBub3cpO1xuXG4gICAgY29uc3QgYnVmID0gdGhpcy5idWZmZXJzLmdldChrZXkpO1xuICAgIGlmICghYnVmKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHNyYyA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIHNyYy5idWZmZXIgPSBidWY7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGVmZlZvbDtcbiAgICAgIHNyYy5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzcmMuc3RhcnQoMCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmUgaWYgY29udGV4dCBjbG9zZWQgbWlkLWNhbGxcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogUGxheXMgYSBwcmUtcmVjb3JkZWQgdm9pY2UgY2xpcCAoZS5nLiBDaGFwdGVyIDQgdm9pY2VzKSB3aXRoIEJHTSBkdWNraW5nLlxuICAgKi9cbiAgcGxheVZvaWNlKHVybDogc3RyaW5nLCBvbkVuZD86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnVubG9jaygpO1xuICAgIHRoaXMuc3RvcFZvaWNlKCk7XG4gICAgY29uc3Qgdm9sID0gdGhpcy5lZmZlY3RpdmVEaWFsb2d1ZVZvbHVtZSgpO1xuICAgIGlmICh0aGlzLnNldHRpbmdzLm11dGVkIHx8IHZvbCA8PSAwLjAxKSB7XG4gICAgICBvbkVuZD8uKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBjb25zdCBlbCA9IG5ldyBBdWRpbyh1cmwpO1xuICAgICAgZWwudm9sdW1lID0gdm9sO1xuICAgICAgdGhpcy5pc1NwZWFraW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXBwbHlWb2x1bWVzKCk7XG4gICAgICBjb25zdCBmaW5pc2ggPSAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnZvaWNlRWwgPT09IGVsKSB7XG4gICAgICAgICAgdGhpcy52b2ljZUVsID0gbnVsbDtcbiAgICAgICAgICB0aGlzLmlzU3BlYWtpbmcgPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLmFwcGx5Vm9sdW1lcygpO1xuICAgICAgICB9XG4gICAgICAgIG9uRW5kPy4oKTtcbiAgICAgIH07XG4gICAgICBlbC5vbmVuZGVkID0gZmluaXNoO1xuICAgICAgZWwub25lcnJvciA9IGZpbmlzaDtcbiAgICAgIHRoaXMudm9pY2VFbCA9IGVsO1xuICAgICAgdm9pZCBlbC5wbGF5KCkuY2F0Y2goZmluaXNoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHRoaXMuaXNTcGVha2luZyA9IGZhbHNlO1xuICAgICAgdGhpcy5hcHBseVZvbHVtZXMoKTtcbiAgICAgIG9uRW5kPy4oKTtcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogU3BlYWtzIGNoYXJhY3RlciBkaWFsb2d1ZSB1c2luZyBwcmUtcmVjb3JkZWQgYXVkaW8gaWYgcHJvdmlkZWQsIG9yIFdlYiBTcGVlY2ggQVBJXG4gICAqIHdpdGggZGlzdGluY3QgYWdlLWFwcHJvcHJpYXRlIGNoYXJhY3RlciB2b2ljZSBwcm9maWxlcy4gR3JhY2VmdWxseSBmYWxscyBiYWNrIHRvXG4gICAqIHNpbGVudCBzdWJ0aXRsZXMgaWYgV2ViIFNwZWVjaCBBUEkgaXMgdW5hdmFpbGFibGUuXG4gICAqL1xuICBzcGVha0RpYWxvZ3VlKFxuICAgIHNwZWFrZXI6IHN0cmluZyxcbiAgICB0ZXh0OiBzdHJpbmcsXG4gICAgdm9pY2VVcmw/OiBzdHJpbmcsXG4gICAgb25FbmQ/OiAoKSA9PiB2b2lkLFxuICAgIHBsYXllclByZXNldDogJ2JveScgfCAnZ2lybCcgPSAnYm95J1xuICApOiB2b2lkIHtcbiAgICBjb25zdCBjbGVhblRleHQgPSBzdHJpcEh0bWxGb3JTcGVlY2godGV4dCk7XG4gICAgdGhpcy5sYXN0RGlhbG9ndWUgPSB7IHNwZWFrZXIsIHRleHQ6IGNsZWFuVGV4dCwgdm9pY2VVcmwgfTtcblxuICAgIGlmICh2b2ljZVVybCkge1xuICAgICAgdGhpcy5wbGF5Vm9pY2Uodm9pY2VVcmwsIG9uRW5kKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnVubG9jaygpO1xuICAgIHRoaXMuc3RvcFZvaWNlKCk7XG5cbiAgICBjb25zdCB2b2wgPSB0aGlzLmVmZmVjdGl2ZURpYWxvZ3VlVm9sdW1lKCk7XG4gICAgaWYgKHRoaXMuc2V0dGluZ3MubXV0ZWQgfHwgdm9sIDw9IDAuMDEgfHwgIWNsZWFuVGV4dCkge1xuICAgICAgb25FbmQ/LigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0eXBlb2Ygd2luZG93ID09PSAndW5kZWZpbmVkJyB8fCAhKCdzcGVlY2hTeW50aGVzaXMnIGluIHdpbmRvdykgfHwgdHlwZW9mIFNwZWVjaFN5bnRoZXNpc1V0dGVyYW5jZSA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgIG9uRW5kPy4oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0cnkge1xuICAgICAgY29uc3QgcHJvZmlsZSA9IHRoaXMuZ2V0Vm9pY2VQcm9maWxlRm9yU3BlYWtlcihzcGVha2VyLCBwbGF5ZXJQcmVzZXQpO1xuICAgICAgY29uc3QgdXR0ZXIgPSBuZXcgU3BlZWNoU3ludGhlc2lzVXR0ZXJhbmNlKGNsZWFuVGV4dCk7XG4gICAgICB1dHRlci5sYW5nID0gcHJvZmlsZS5sYW5nO1xuICAgICAgdXR0ZXIucGl0Y2ggPSBwcm9maWxlLnBpdGNoO1xuICAgICAgdXR0ZXIucmF0ZSA9IHByb2ZpbGUucmF0ZTtcbiAgICAgIHV0dGVyLnZvbHVtZSA9IHZvbDtcblxuICAgICAgY29uc3Qgc2VsZWN0ZWRWb2ljZSA9IHRoaXMucGlja1NwZWVjaFZvaWNlKHByb2ZpbGUpO1xuICAgICAgaWYgKHNlbGVjdGVkVm9pY2UpIHtcbiAgICAgICAgdXR0ZXIudm9pY2UgPSBzZWxlY3RlZFZvaWNlO1xuICAgICAgfVxuXG4gICAgICB0aGlzLmlzU3BlYWtpbmcgPSB0cnVlO1xuICAgICAgdGhpcy5hcHBseVZvbHVtZXMoKTtcblxuICAgICAgbGV0IGRvbmUgPSBmYWxzZTtcbiAgICAgIGNvbnN0IGZpbmlzaCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGRvbmUpIHJldHVybjtcbiAgICAgICAgZG9uZSA9IHRydWU7XG4gICAgICAgIHRoaXMuaXNTcGVha2luZyA9IGZhbHNlO1xuICAgICAgICB0aGlzLmFwcGx5Vm9sdW1lcygpO1xuICAgICAgICBvbkVuZD8uKCk7XG4gICAgICB9O1xuICAgICAgdXR0ZXIub25lbmQgPSBmaW5pc2g7XG4gICAgICB1dHRlci5vbmVycm9yID0gZmluaXNoO1xuXG4gICAgICB3aW5kb3cuc3BlZWNoU3ludGhlc2lzLmNhbmNlbCgpO1xuICAgICAgd2luZG93LnNwZWVjaFN5bnRoZXNpcy5zcGVhayh1dHRlcik7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aGlzLmlzU3BlYWtpbmcgPSBmYWxzZTtcbiAgICAgIHRoaXMuYXBwbHlWb2x1bWVzKCk7XG4gICAgICBvbkVuZD8uKCk7XG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIFNwZWFrcyBhIHNob3J0IGNvbXBhcmlzb24gY2xpcCBpbiBtb2Rlcm4gQnJpdGlzaCAoZW4tR0IpIG9yIEFtZXJpY2FuIChlbi1VUykgRW5nbGlzaFxuICAgKiBmb3IgQ2hhcHRlciA0IChcIlRoZSBWb2ljZXMgb2YgTG9uZG9uXCIpLlxuICAgKi9cbiAgc3BlYWtDb21wYXJpc29uKHRleHQ6IHN0cmluZywgYWNjZW50OiAnZW4tR0InIHwgJ2VuLVVTJywgb25FbmQ/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy51bmxvY2soKTtcbiAgICB0aGlzLnN0b3BWb2ljZSgpO1xuICAgIGNvbnN0IHZvbCA9IHRoaXMuZWZmZWN0aXZlRGlhbG9ndWVWb2x1bWUoKTtcbiAgICBpZiAodGhpcy5zZXR0aW5ncy5tdXRlZCB8fCB2b2wgPD0gMC4wMSkge1xuICAgICAgb25FbmQ/LigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodHlwZW9mIHdpbmRvdyA9PT0gJ3VuZGVmaW5lZCcgfHwgISgnc3BlZWNoU3ludGhlc2lzJyBpbiB3aW5kb3cpIHx8IHR5cGVvZiBTcGVlY2hTeW50aGVzaXNVdHRlcmFuY2UgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICBvbkVuZD8uKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBjb25zdCBwcm9maWxlOiBWb2ljZVByb2ZpbGUgPSB7XG4gICAgICAgIGxhbmc6IGFjY2VudCxcbiAgICAgICAgZ2VuZGVyOiBhY2NlbnQgPT09ICdlbi1HQicgPyAnZmVtYWxlJyA6ICdtYWxlJyxcbiAgICAgICAgcGl0Y2g6IGFjY2VudCA9PT0gJ2VuLUdCJyA/IDEuMDQgOiAwLjk4LFxuICAgICAgICByYXRlOiAwLjk1LFxuICAgICAgfTtcbiAgICAgIGNvbnN0IHV0dGVyID0gbmV3IFNwZWVjaFN5bnRoZXNpc1V0dGVyYW5jZSh0ZXh0KTtcbiAgICAgIHV0dGVyLmxhbmcgPSBhY2NlbnQ7XG4gICAgICB1dHRlci5waXRjaCA9IHByb2ZpbGUucGl0Y2g7XG4gICAgICB1dHRlci5yYXRlID0gcHJvZmlsZS5yYXRlO1xuICAgICAgdXR0ZXIudm9sdW1lID0gdm9sO1xuICAgICAgY29uc3QgdiA9IHRoaXMucGlja1NwZWVjaFZvaWNlKHByb2ZpbGUpO1xuICAgICAgaWYgKHYpIHV0dGVyLnZvaWNlID0gdjtcblxuICAgICAgdGhpcy5pc1NwZWFraW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXBwbHlWb2x1bWVzKCk7XG5cbiAgICAgIGxldCBkb25lID0gZmFsc2U7XG4gICAgICBjb25zdCBmaW5pc2ggPSAoKSA9PiB7XG4gICAgICAgIGlmIChkb25lKSByZXR1cm47XG4gICAgICAgIGRvbmUgPSB0cnVlO1xuICAgICAgICB0aGlzLmlzU3BlYWtpbmcgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5hcHBseVZvbHVtZXMoKTtcbiAgICAgICAgb25FbmQ/LigpO1xuICAgICAgfTtcbiAgICAgIHV0dGVyLm9uZW5kID0gZmluaXNoO1xuICAgICAgdXR0ZXIub25lcnJvciA9IGZpbmlzaDtcblxuICAgICAgd2luZG93LnNwZWVjaFN5bnRoZXNpcy5jYW5jZWwoKTtcbiAgICAgIHdpbmRvdy5zcGVlY2hTeW50aGVzaXMuc3BlYWsodXR0ZXIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhpcy5pc1NwZWFraW5nID0gZmFsc2U7XG4gICAgICB0aGlzLmFwcGx5Vm9sdW1lcygpO1xuICAgICAgb25FbmQ/LigpO1xuICAgIH1cbiAgfVxuXG4gIGhhc0xhc3REaWFsb2d1ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5sYXN0RGlhbG9ndWUgIT09IG51bGw7XG4gIH1cblxuICByZXBsYXlMYXN0RGlhbG9ndWUob25FbmQ/OiAoKSA9PiB2b2lkLCBwbGF5ZXJQcmVzZXQ6ICdib3knIHwgJ2dpcmwnID0gJ2JveScpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubGFzdERpYWxvZ3VlKSB7XG4gICAgICBvbkVuZD8uKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc3BlYWtEaWFsb2d1ZShcbiAgICAgIHRoaXMubGFzdERpYWxvZ3VlLnNwZWFrZXIsXG4gICAgICB0aGlzLmxhc3REaWFsb2d1ZS50ZXh0LFxuICAgICAgdGhpcy5sYXN0RGlhbG9ndWUudm9pY2VVcmwsXG4gICAgICBvbkVuZCxcbiAgICAgIHBsYXllclByZXNldFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGdldFZvaWNlUHJvZmlsZUZvclNwZWFrZXIoc3BlYWtlcjogc3RyaW5nLCBwbGF5ZXJQcmVzZXQ6ICdib3knIHwgJ2dpcmwnKTogVm9pY2VQcm9maWxlIHtcbiAgICBpZiAoQ0hBUkFDVEVSX1ZPSUNFX1BST0ZJTEVTW3NwZWFrZXJdKSB7XG4gICAgICByZXR1cm4gQ0hBUkFDVEVSX1ZPSUNFX1BST0ZJTEVTW3NwZWFrZXJdO1xuICAgIH1cbiAgICAvLyBQcm9wcyAvIG5hcnJhdG9yIC8gYW50aXF1ZSBib29rXG4gICAgaWYgKFxuICAgICAgc3BlYWtlci5pbmNsdWRlcygnQm9vaycpIHx8XG4gICAgICBzcGVha2VyLmluY2x1ZGVzKCdFZGl0aW9uJykgfHxcbiAgICAgIHNwZWFrZXIuaW5jbHVkZXMoJ0Nocm9ub21ldGVyJykgfHxcbiAgICAgIHNwZWFrZXIuaW5jbHVkZXMoJ0xlZGdlcicpIHx8XG4gICAgICBzcGVha2VyLmluY2x1ZGVzKCdQYXJjZWwnKSB8fFxuICAgICAgc3BlYWtlci5pbmNsdWRlcygnU2N1dHRsZScpIHx8XG4gICAgICBzcGVha2VyLmluY2x1ZGVzKCdDYW5kbGVzdGljaycpIHx8XG4gICAgICBzcGVha2VyLmluY2x1ZGVzKCdPcmRlciBTbGlwJylcbiAgICApIHtcbiAgICAgIHJldHVybiB7IGxhbmc6ICdlbi1HQicsIGdlbmRlcjogJ2ZlbWFsZScsIHBpdGNoOiAwLjk4LCByYXRlOiAwLjk2IH07XG4gICAgfVxuICAgIC8vIERlZmF1bHQ6IHBsYXllciBjaGFyYWN0ZXIgKG1vZGVybiAyMDI2IG1pZGRsZSBzY2hvb2xlcilcbiAgICByZXR1cm4ge1xuICAgICAgbGFuZzogJ2VuLVVTJyxcbiAgICAgIGdlbmRlcjogcGxheWVyUHJlc2V0ID09PSAnZ2lybCcgPyAnZmVtYWxlJyA6ICd5b3V0aCcsXG4gICAgICBwaXRjaDogcGxheWVyUHJlc2V0ID09PSAnZ2lybCcgPyAxLjE1IDogMS4wOCxcbiAgICAgIHJhdGU6IDEuMDIsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgcGlja1NwZWVjaFZvaWNlKHByb2ZpbGU6IFZvaWNlUHJvZmlsZSk6IFNwZWVjaFN5bnRoZXNpc1ZvaWNlIHwgbnVsbCB7XG4gICAgaWYgKHRoaXMuY2FjaGVkVm9pY2VzLmxlbmd0aCA9PT0gMCAmJiB0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiAnc3BlZWNoU3ludGhlc2lzJyBpbiB3aW5kb3cpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHRoaXMuY2FjaGVkVm9pY2VzID0gd2luZG93LnNwZWVjaFN5bnRoZXNpcy5nZXRWb2ljZXMoKSB8fCBbXTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuY2FjaGVkVm9pY2VzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIG51bGw7XG5cbiAgICBjb25zdCBsYW5nUHJlZml4ID0gcHJvZmlsZS5sYW5nLnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3QgZXhhY3RMYW5nID0gdGhpcy5jYWNoZWRWb2ljZXMuZmlsdGVyKCh2KSA9PiB2LmxhbmcudG9Mb3dlckNhc2UoKS5zdGFydHNXaXRoKGxhbmdQcmVmaXgpKTtcbiAgICBjb25zdCBlbmdsaXNoID0gdGhpcy5jYWNoZWRWb2ljZXMuZmlsdGVyKCh2KSA9PiB2LmxhbmcudG9Mb3dlckNhc2UoKS5zdGFydHNXaXRoKCdlbicpKTtcbiAgICBjb25zdCBwb29sID0gZXhhY3RMYW5nLmxlbmd0aCA+IDAgPyBleGFjdExhbmcgOiBlbmdsaXNoLmxlbmd0aCA+IDAgPyBlbmdsaXNoIDogdGhpcy5jYWNoZWRWb2ljZXM7XG5cbiAgICBjb25zdCBmZW1hbGVIaW50cyA9IC9mZW1hbGV8d29tYW58a2F0ZXxzZXJlbmF8bWFydGhhfHNhbWFudGhhfHZpY3RvcmlhfGthcmVufGZpb25hfG1vaXJhfGxpYmJ5fHNvbmlhfGhhemVsfHN1c2FufHppcmF8Z29vZ2xlIHVrIGVuZ2xpc2ggZmVtYWxlfGdvb2dsZSB1cyBlbmdsaXNoL2k7XG4gICAgY29uc3QgbWFsZUhpbnRzID0gL21hbGV8bWFufGRhbmllbHxhcnRodXJ8b2xpdmVyfGdlb3JnZXxhbGV4fGRhdmlkfG1hcmt8amFtZXN8cnlhbnxnb29nbGUgdWsgZW5nbGlzaCBtYWxlL2k7XG5cbiAgICBpZiAocHJvZmlsZS5nZW5kZXIgPT09ICdmZW1hbGUnKSB7XG4gICAgICBjb25zdCBtYXRjaCA9IHBvb2wuZmluZCgodikgPT4gZmVtYWxlSGludHMudGVzdCh2Lm5hbWUpKTtcbiAgICAgIGlmIChtYXRjaCkgcmV0dXJuIG1hdGNoO1xuICAgIH0gZWxzZSBpZiAocHJvZmlsZS5nZW5kZXIgPT09ICdtYWxlJykge1xuICAgICAgY29uc3QgbWF0Y2ggPSBwb29sLmZpbmQoKHYpID0+IG1hbGVIaW50cy50ZXN0KHYubmFtZSkgJiYgIWZlbWFsZUhpbnRzLnRlc3Qodi5uYW1lKSk7XG4gICAgICBpZiAobWF0Y2gpIHJldHVybiBtYXRjaDtcbiAgICB9XG5cbiAgICByZXR1cm4gcG9vbFswXSB8fCBudWxsO1xuICB9XG5cbiAgc3RvcFZvaWNlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnZvaWNlRWwpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHRoaXMudm9pY2VFbC5wYXVzZSgpO1xuICAgICAgICB0aGlzLnZvaWNlRWwuY3VycmVudFRpbWUgPSAwO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgdGhpcy52b2ljZUVsID0gbnVsbDtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiAnc3BlZWNoU3ludGhlc2lzJyBpbiB3aW5kb3cpIHtcbiAgICAgICAgd2luZG93LnNwZWVjaFN5bnRoZXNpcy5jYW5jZWwoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICB0aGlzLmlzU3BlYWtpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmFwcGx5Vm9sdW1lcygpO1xuICB9XG5cbiAgY2xvc2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY2xvc2luZykgcmV0dXJuO1xuICAgIHRoaXMuY2xvc2luZyA9IHRydWU7XG4gICAgdGhpcy5zdG9wVm9pY2UoKTtcbiAgICB0aGlzLnN0b3BBbWJpZW5jZSgpO1xuICAgIGlmICh0aGlzLmJnbUVsKSB7XG4gICAgICB0cnkge1xuICAgICAgICB0aGlzLmJnbUVsLnBhdXNlKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuY3R4O1xuICAgIHRoaXMuY3R4ID0gbnVsbDtcbiAgICBpZiAodGFyZ2V0ICYmIHRhcmdldC5zdGF0ZSAhPT0gJ2Nsb3NlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHAgPSB0YXJnZXQuY2xvc2UoKTtcbiAgICAgICAgaWYgKHAgJiYgdHlwZW9mIHAuY2F0Y2ggPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICBwLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIEd1YXJkIGFnYWluc3QgSW52YWxpZFN0YXRlRXJyb3IgaWYgYWxyZWFkeSBjbG9zaW5nL2Nsb3NlZFxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBOdW1iZXIuaXNGaW5pdGUodikgPyB2IDogMC44KSk7XG59XG5cbmV4cG9ydCBjb25zdCBzb3VuZCA9IG5ldyBTb3VuZE1hbmFnZXIoKTtcbiIsICJpbXBvcnQgeyBMb2NhdGlvbklkIH0gZnJvbSAnLi90eXBlcyc7XG5cbi8qKlxuICogVW5pZmllZCB3b3JsZCBzY2FsZSBzeXN0ZW0gYW5jaG9yZWQgdG8gZWFjaCBzY2VuZSdzIGFyY2hpdGVjdHVyYWwgcHJvcG9ydGlvbnNcbiAqIChkb29ycyA9IDExNS0xMzAlIG9mIGFkdWx0IGhlaWdodCwgZGVza3MvdGFibGVzID0gNDAtNDglLCBjb3VudGVycyA9IDQ4LTU4JSxcbiAqIG1pZGRsZSBzY2hvb2wgcGxheWVyID0gODklIG9mIGFkdWx0IGhlaWdodCwgeW91bmcgY2hpbGQgPSA3MCUgb2YgYWR1bHQgaGVpZ2h0KS5cbiAqL1xuZXhwb3J0IGludGVyZmFjZSBTY2VuZVNjYWxlUHJvZmlsZSB7XG4gIGdyb3VuZFk6IG51bWJlcjtcbiAgYWR1bHRIZWlnaHRQeDogbnVtYmVyO1xuICBwbGF5ZXJSYXRpbzogbnVtYmVyOyAvLyB+MC44OSBvZiBhZHVsdFxuICBjaGlsZFJhdGlvOiBudW1iZXI7ICAvLyB+MC43MCBvZiBhZHVsdFxuICBtaW5YOiBudW1iZXI7XG4gIG1heFg6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IFNDRU5FX1NDQUxFUzogUmVjb3JkPExvY2F0aW9uSWQsIFNjZW5lU2NhbGVQcm9maWxlPiA9IHtcbiAgc3R1ZHk6IHtcbiAgICBncm91bmRZOiA5MTIsXG4gICAgYWR1bHRIZWlnaHRQeDogNTQwLFxuICAgIHBsYXllclJhdGlvOiAwLjg5LCAvLyA0ODEgcHggXHUyMDE0IGRlc2sgKDI3MHB4KSBzaXRzIGF0IHdhaXN0IGhlaWdodCwgZG9vciAoNjc1cHgpIGlzIDEyNSUgYWR1bHQhXG4gICAgY2hpbGRSYXRpbzogMC43MCxcbiAgICBtaW5YOiAxNjUsXG4gICAgbWF4WDogMTkyMCxcbiAgfSxcbiAgc3RyZWV0OiB7XG4gICAgZ3JvdW5kWTogOTQyLFxuICAgIGFkdWx0SGVpZ2h0UHg6IDI1NixcbiAgICBwbGF5ZXJSYXRpbzogMC44OSwgLy8gMjI4IHB4IFx1MjAxNCBkb29ycyAoMjk1LTMxNXB4KSBhcmUgMTE1LTEyMyUgYWR1bHQhXG4gICAgY2hpbGRSYXRpbzogMC43MCwgIC8vIDE3OSBweCBcdTIwMTQgVG9ieSB0aGUgbmV3c3BhcGVyIGJveSFcbiAgICBtaW5YOiAxMTAsXG4gICAgbWF4WDogMTk0MCxcbiAgfSxcbiAgd29ya3Nob3A6IHtcbiAgICBncm91bmRZOiA4OTIsXG4gICAgYWR1bHRIZWlnaHRQeDogMzg4LFxuICAgIHBsYXllclJhdGlvOiAwLjg5LCAvLyAzNDUgcHggXHUyMDE0IGJhY2sgbG93ZXIgY2FiaW5ldHMgKH4xODVweCBlcS4pIGFyZSB3YWlzdCBoZWlnaHQhXG4gICAgY2hpbGRSYXRpbzogMC43MCxcbiAgICBtaW5YOiAxNjAsXG4gICAgbWF4WDogMTg5MCxcbiAgfSxcbiAgc3RvcmU6IHtcbiAgICBncm91bmRZOiA5MDUsXG4gICAgYWR1bHRIZWlnaHRQeDogNDcyLFxuICAgIHBsYXllclJhdGlvOiAwLjg5LCAvLyA0MjAgcHggXHUyMDE0IGNvdW50ZXIgKH4yMTVweCkgYXQgd2Fpc3QgaGVpZ2h0LCBkb29yICg2MDVweCkgaXMgMTI4JSBhZHVsdCFcbiAgICBjaGlsZFJhdGlvOiAwLjcwLFxuICAgIG1pblg6IDE2NSxcbiAgICBtYXhYOiAxOTAwLFxuICB9LFxuICB0YWlsb3I6IHtcbiAgICBncm91bmRZOiA5MDUsXG4gICAgYWR1bHRIZWlnaHRQeDogNDc4LFxuICAgIHBsYXllclJhdGlvOiAwLjg5LCAvLyA0MjUgcHggXHUyMDE0IGN1dHRpbmcgdGFibGUgKDIyNXB4KSBpcyA0NyUgYWR1bHQsIGRvb3IgKDYwNXB4KSBpcyAxMjYlIGFkdWx0IVxuICAgIGNoaWxkUmF0aW86IDAuNzAsXG4gICAgbWluWDogMTY1LFxuICAgIG1heFg6IDE5MDAsXG4gIH0sXG4gIHNxdWFyZToge1xuICAgIGdyb3VuZFk6IDkxOCxcbiAgICBhZHVsdEhlaWdodFB4OiAyNzQsXG4gICAgcGxheWVyUmF0aW86IDAuODksIC8vIDI0NCBweCBcdTIwMTQgbWF0Y2hlcyBMb25kb24gU3RyZWV0IGV4dGVyaW9yIHNjYWxlIGNsZWFubHkhXG4gICAgY2hpbGRSYXRpbzogMC43MCxcbiAgICBtaW5YOiAxMTAsXG4gICAgbWF4WDogMTk0MCxcbiAgfSxcbn07XG5cbi8qKlxuICogRXhhY3QgbWVhc3VyZWQgb3BhcXVlIHZlcnRpY2FsIHBpeGVsIGhlaWdodCBvZiBlYWNoIGNoYXJhY3Rlci9wcm9wIHNwcml0ZVxuICogKGZyb20gUElMIGdldGJib3goKSkgc28gc2NhbGluZyBhbHdheXMgcHJvZHVjZXMgZXhhY3Qgd29ybGQgaGVpZ2h0cyB3aXRob3V0XG4gKiBkaXN0b3J0aW9uIGZyb20gdHJhbnNwYXJlbnQgcGFkZGluZy5cbiAqL1xuZXhwb3J0IGNvbnN0IFNQUklURV9PUEFRVUVfSEVJR0hUOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge1xuICBucGNfcmVzaWRlbnQ6IDMyMCxcbiAgbnBjX2Nsb2NrbWFrZXI6IDMxOCxcbiAgbnBjX3Nob3BrZWVwZXI6IDMyMCxcbiAgbnBjX25ld3Nib3k6IDM2MCxcbiAgbnBjX3RhaWxvcjogNDU4LFxuICBucGNfY3VzdG9tZXI6IDQ2MCxcbiAgbnBjX3NjaG9sYXI6IDQ1OCxcbiAgbnBjX2Jvb2tzdGFsbDogNDQ4LFxuICBucGNfcG9ydGVyOiA0NjgsXG4gIHByb3BfdGltZV9tYWNoaW5lOiA0NzksXG4gIHByb3BfYW50aXF1ZV9ib29rOiAyNDgsXG4gIHByb3Bfc3RvcmVfaXRlbXM6IDI3MixcbiAgY3VzdG9tX3BsYXllcjogNDQwLCAvLyBvdXIgcHJvY2VkdXJhbCBpbGx1c3RyYXRlZCBhdmF0YXIncyBleGFjdCBkcmF3biBoZWlnaHQgaW5zaWRlIDUxMnB4IGNhbnZhc1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIHNjYWxlRm9ySGVpZ2h0KHNwcml0ZUtleTogc3RyaW5nLCB0YXJnZXRIZWlnaHRQeDogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3Qgb3BhcXVlSCA9IFNQUklURV9PUEFRVUVfSEVJR0hUW3Nwcml0ZUtleV0gPz8gMzIwO1xuICByZXR1cm4gdGFyZ2V0SGVpZ2h0UHggLyBvcGFxdWVIO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q2hhcmFjdGVyVGFyZ2V0SGVpZ2h0KFxuICBsb2M6IExvY2F0aW9uSWQsXG4gIHJvbGU6ICdhZHVsdCcgfCAncGxheWVyJyB8ICdjaGlsZCcsXG4gIGhlaWdodE1vZCA9IDEuMFxuKTogbnVtYmVyIHtcbiAgY29uc3QgcHJvZiA9IFNDRU5FX1NDQUxFU1tsb2NdO1xuICBpZiAocm9sZSA9PT0gJ3BsYXllcicpIHJldHVybiBwcm9mLmFkdWx0SGVpZ2h0UHggKiBwcm9mLnBsYXllclJhdGlvICogaGVpZ2h0TW9kO1xuICBpZiAocm9sZSA9PT0gJ2NoaWxkJykgcmV0dXJuIHByb2YuYWR1bHRIZWlnaHRQeCAqIHByb2YuY2hpbGRSYXRpbyAqIGhlaWdodE1vZDtcbiAgcmV0dXJuIHByb2YuYWR1bHRIZWlnaHRQeCAqIGhlaWdodE1vZDtcbn1cbiIsICJpbXBvcnQgeyBzb3VuZCB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IGdhbWVTdGF0ZSB9IGZyb20gJy4uL3N0YXRlL2dhbWVTdGF0ZSc7XG5pbXBvcnQgeyBSZXBhaXJNb2RlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgUGFydGljbGUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIHNpemU6IG51bWJlcjtcbiAga2luZDogJ3NwYXJrJyB8ICdzdGVhbSc7XG59XG5cbmludGVyZmFjZSBTY3Jld1N0YXRlIHtcbiAgaWQ6IG51bWJlcjtcbiAgaG9sZVJ4OiBudW1iZXI7XG4gIGhvbGVSeTogbnVtYmVyO1xuICB0cmF5SWR4OiBudW1iZXI7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBwbGFjZWQ6IGJvb2xlYW47XG4gIGFuZ2xlOiBudW1iZXI7XG4gIHR1cm5zUmFkOiBudW1iZXI7XG4gIHRhcmdldFJhZDogbnVtYmVyO1xuICB0aWdodGVuZWQ6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBMZXZlclN0YXRlIHtcbiAgaWQ6IHN0cmluZztcbiAgbGFiZWw6IHN0cmluZztcbiAgdGFyZ2V0TGFiZWw6IHN0cmluZztcbiAgcng6IG51bWJlcjtcbiAgdG9wUnk6IG51bWJlcjtcbiAgYm90Unk6IG51bWJlcjtcbiAgdmFsdWU6IG51bWJlcjsgLy8gMCAodG9wKSAuLiAxIChib3R0b20pXG4gIHRhcmdldFZhbHVlOiBudW1iZXI7IC8vIDAuLjFcbiAgdG9sZXJhbmNlOiBudW1iZXI7XG4gIGxvY2tlZDogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIFJlcGFpclBhbmVsQ29udHJvbGxlciB7XG4gIHByaXZhdGUgbW9kYWxFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcbiAgcHJpdmF0ZSB0aXRsZUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGVwUGlsbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaGludEVsOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGdlYXJJbWcgPSBuZXcgSW1hZ2UoKTtcbiAgcHJpdmF0ZSBjcmFua0ltZyA9IG5ldyBJbWFnZSgpO1xuICBwcml2YXRlIHJlZ3VsYXRvckltZyA9IG5ldyBJbWFnZSgpO1xuXG4gIHByaXZhdGUgYWN0aXZlID0gZmFsc2U7XG4gIHByaXZhdGUgbW9kZTogUmVwYWlyTW9kZSA9ICdnZWFyJztcbiAgcHJpdmF0ZSByYWZJZCA9IDA7XG4gIHByaXZhdGUgbGFzdFRzID0gMDtcbiAgcHJpdmF0ZSB3aWR0aCA9IDkwMDtcbiAgcHJpdmF0ZSBoZWlnaHQgPSA1MDA7XG5cbiAgLy8gU2hhcmVkIHBvaW50ZXIgLyBDaHJvbWVib29rIGNsaWNrLXRvLWdyYWIgc3RhdGVcbiAgcHJpdmF0ZSBwb2ludGVyWCA9IDA7XG4gIHByaXZhdGUgcG9pbnRlclkgPSAwO1xuICBwcml2YXRlIGxhc3RQb2ludGVyQW5nbGUgPSAwO1xuICBwcml2YXRlIHRpY2tBY2N1bSA9IDA7XG4gIHByaXZhdGUgZmVlZGJhY2tNc2cgPSAnJztcbiAgcHJpdmF0ZSBmZWVkYmFja1RpbWVyID0gMDtcbiAgcHJpdmF0ZSBzaGFrZVRpbWVyID0gMDtcbiAgcHJpdmF0ZSBwYXJ0aWNsZXM6IFBhcnRpY2xlW10gPSBbXTtcbiAgcHJpdmF0ZSBrZXlzSGVsZCA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuXG4gIC8vIC0tLSBNb2RlIDEgKEdlYXIpICsgU2hhcmVkIEdlYXIgLS0tXG4gIHByaXZhdGUgZ2VhclN0ZXA6ICdkcmFnJyB8ICdhbGlnbicgfCAnY3JhbmsnIHwgJ2RvbmUnID0gJ2RyYWcnO1xuICBwcml2YXRlIGdlYXJYID0gMTEwO1xuICBwcml2YXRlIGdlYXJZID0gMjYwO1xuICBwcml2YXRlIGdlYXJBbmdsZSA9IDIuMTU7XG4gIHByaXZhdGUgZ2VhckdyYWJiZWQgPSBmYWxzZTsgLy8gd29ya3MgZm9yIGhvbGQtZHJhZyBBTkQgdHJhY2twYWQgY2xpY2stdG8tZ3JhYlxuICBwcml2YXRlIGdlYXJSb3RhdGluZyA9IGZhbHNlO1xuICBwcml2YXRlIGdyYWJTdGFydGVkQXQgPSAwO1xuXG4gIC8vIC0tLSBNb2RlIDIgKFNjcmV3cykgLS0tXG4gIHByaXZhdGUgc2NyZXdzOiBTY3Jld1N0YXRlW10gPSBbXTtcbiAgcHJpdmF0ZSBhY3RpdmVTY3Jld0lkOiBudW1iZXIgfCBudWxsID0gbnVsbDsgLy8gZHJhZ2dpbmcgb3IgdGlnaHRlbmluZ1xuICBwcml2YXRlIHNjcmV3QWN0aW9uOiAnbm9uZScgfCAnZHJhZycgfCAndGlnaHRlbicgPSAnbm9uZSc7XG5cbiAgLy8gLS0tIE1vZGUgMyAoQ3JhbmspIC0tLVxuICBwcml2YXRlIGNyYW5rU3RlcDogJ2RyYWcnIHwgJ3R1cm4nIHwgJ2RvbmUnID0gJ2RyYWcnO1xuICBwcml2YXRlIGNyYW5rSXRlbVggPSAxMTA7XG4gIHByaXZhdGUgY3JhbmtJdGVtWSA9IDI2MDtcbiAgcHJpdmF0ZSBjcmFua0dyYWJiZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBjcmFua0FuZ2xlID0gMDtcbiAgcHJpdmF0ZSBjcmFua1RvdGFsUmFkID0gMDtcbiAgcHJpdmF0ZSB0YXJnZXRDcmFua1JhZCA9IE1hdGguUEkgKiAyICogMztcbiAgcHJpdmF0ZSBsYXN0Q3JhbmtNaWxlc3RvbmUgPSAwO1xuICBwcml2YXRlIGNyYW5rVHVybmluZyA9IGZhbHNlO1xuXG4gIC8vIC0tLSBNb2RlIDQgKFJlZ3VsYXRvcikgLS0tXG4gIHByaXZhdGUgcmVnU3RlcDogJ2RyYWcnIHwgJ2RpYWwnIHwgJ2RvbmUnID0gJ2RyYWcnO1xuICBwcml2YXRlIHJlZ1ggPSAxMTA7XG4gIHByaXZhdGUgcmVnWSA9IDI2MDtcbiAgcHJpdmF0ZSByZWdHcmFiYmVkID0gZmFsc2U7XG4gIHByaXZhdGUgZGlhbEFuZ2xlID0gLTEuNjtcbiAgcHJpdmF0ZSBkaWFsVHVybmluZyA9IGZhbHNlO1xuICBwcml2YXRlIGVuZXJneUxldmVsID0gMC4yNTsgLy8gMC4uMVxuICBwcml2YXRlIGJhbGFuY2VIb2xkVGltZSA9IDA7XG4gIHByaXZhdGUgZHJpZnRQaGFzZSA9IDA7XG5cbiAgLy8gLS0tIE1vZGUgNSAoRmluYWwgQ2FsaWJyYXRpb24pIC0tLVxuICBwcml2YXRlIGZpbmFsUGhhc2U6ICdnZWFyJyB8ICdzY3Jld3MnIHwgJ2xldmVycycgfCAnY3JhbmsnIHwgJ2RpYWwnIHwgJ2NpcGhlcicgfCAnc3dpdGNoJyB8ICdkb25lJyA9ICdnZWFyJztcbiAgcHJpdmF0ZSBsZXZlcnM6IExldmVyU3RhdGVbXSA9IFtdO1xuICBwcml2YXRlIGFjdGl2ZUxldmVySWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBvcnRhbFN3aXRjaFZhbCA9IDA7IC8vIDAgKHRvcCkgLT4gMSAoYm90dG9tKVxuICBwcml2YXRlIHBvcnRhbFN3aXRjaEdyYWJiZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBvbk9wZW5DaXBoZXI6ICgob25TdWNjZXNzOiAoKSA9PiB2b2lkKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubW9kYWxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXBhaXItbW9kYWwnKSE7XG4gICAgdGhpcy5jYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwYWlyLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICAgIHRoaXMuY3R4ID0gdGhpcy5jYW52YXMuZ2V0Q29udGV4dCgnMmQnKSE7XG4gICAgdGhpcy50aXRsZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlcGFpci10aXRsZScpITtcbiAgICB0aGlzLnN0ZXBQaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlcGFpci1zdGVwLXBpbGwnKSE7XG4gICAgdGhpcy5oaW50RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwYWlyLWhpbnQnKSE7XG5cbiAgICB0aGlzLmdlYXJJbWcuc3JjID0gJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1fYnJhc3NfZ2Vhci5wbmcnO1xuICAgIHRoaXMuY3JhbmtJbWcuc3JjID0gJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1fY3JhbmtfaGFuZGxlLnBuZyc7XG4gICAgdGhpcy5yZWd1bGF0b3JJbWcuc3JjID0gJ2Fzc2V0cy9zcHJpdGVzL2l0ZW1fcG93ZXJfcmVndWxhdG9yLnBuZyc7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHNldENpcGhlckNhbGxiYWNrKGNiOiAob25TdWNjZXNzOiAoKSA9PiB2b2lkKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy5vbk9wZW5DaXBoZXIgPSBjYjtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLXJlcGFpcicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ3VpX2NsaWNrJyk7XG4gICAgICBnYW1lU3RhdGUuY2xvc2VSZXBhaXJQYW5lbCgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXBhaXItcmVwbGF5LWhpbnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC5wbGF5KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5zaG93RmVlZGJhY2sodGhpcy5oaW50RWwudGV4dENvbnRlbnQgfHwgJ0ZvbGxvdyB0aGUgc3RlcCBpbmRpY2F0b3IgYWJvdmUhJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIChlKSA9PiB0aGlzLm9uUG9pbnRlckRvd24oZSkpO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIChlKSA9PiB0aGlzLm9uUG9pbnRlck1vdmUoZSkpO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCAoZSkgPT4gdGhpcy5vblBvaW50ZXJVcChlKSk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4gdGhpcy5vbktleURvd24oZSkpO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXl1cCcsIChlKSA9PiB0aGlzLmtleXNIZWxkLmRlbGV0ZShlLmNvZGUpKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuYWN0aXZlKSB0aGlzLnJlc2l6ZSgpO1xuICAgIH0pO1xuICB9XG5cbiAgb3Blbihtb2RlOiBSZXBhaXJNb2RlID0gJ2dlYXInKTogdm9pZCB7XG4gICAgdGhpcy5tb2RlID0gbW9kZTtcbiAgICB0aGlzLmFjdGl2ZSA9IHRydWU7XG4gICAgdGhpcy5tb2RhbEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMucmVzaXplKCk7XG4gICAgdGhpcy5yZXNldE1lY2hhbmlzbSgpO1xuICAgIHRoaXMubGFzdFRzID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgdGhpcy5sb29wKHRoaXMubGFzdFRzKTtcbiAgfVxuXG4gIGNsb3NlKCk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5tb2RhbEVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLnJhZklkKSB7XG4gICAgICBjYW5jZWxBbmltYXRpb25GcmFtZSh0aGlzLnJhZklkKTtcbiAgICAgIHRoaXMucmFmSWQgPSAwO1xuICAgIH1cbiAgICB0aGlzLmNsZWFyR3JhYlN0YXRlcygpO1xuICAgIHRoaXMua2V5c0hlbGQuY2xlYXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgY2xlYXJHcmFiU3RhdGVzKCk6IHZvaWQge1xuICAgIHRoaXMuZ2VhckdyYWJiZWQgPSBmYWxzZTtcbiAgICB0aGlzLmdlYXJSb3RhdGluZyA9IGZhbHNlO1xuICAgIHRoaXMuYWN0aXZlU2NyZXdJZCA9IG51bGw7XG4gICAgdGhpcy5zY3Jld0FjdGlvbiA9ICdub25lJztcbiAgICB0aGlzLmNyYW5rR3JhYmJlZCA9IGZhbHNlO1xuICAgIHRoaXMuY3JhbmtUdXJuaW5nID0gZmFsc2U7XG4gICAgdGhpcy5yZWdHcmFiYmVkID0gZmFsc2U7XG4gICAgdGhpcy5kaWFsVHVybmluZyA9IGZhbHNlO1xuICAgIHRoaXMuYWN0aXZlTGV2ZXJJZCA9IG51bGw7XG4gICAgdGhpcy5wb3J0YWxTd2l0Y2hHcmFiYmVkID0gZmFsc2U7XG4gIH1cblxuICBwcml2YXRlIHJlc2V0TWVjaGFuaXNtKCk6IHZvaWQge1xuICAgIHRoaXMuY2xlYXJHcmFiU3RhdGVzKCk7XG4gICAgdGhpcy5wYXJ0aWNsZXMgPSBbXTtcbiAgICB0aGlzLmZlZWRiYWNrTXNnID0gJyc7XG4gICAgdGhpcy5mZWVkYmFja1RpbWVyID0gMDtcbiAgICB0aGlzLnNoYWtlVGltZXIgPSAwO1xuXG4gICAgY29uc3QgdHJheSA9IHRoaXMuZ2V0VHJheUNlbnRlcigpO1xuICAgIGNvbnN0IGNlbnRlciA9IHRoaXMuZ2V0TWFpblNoYWZ0KCk7XG5cbiAgICAvLyBSZXNldCBnZWFyXG4gICAgdGhpcy5nZWFyU3RlcCA9ICdkcmFnJztcbiAgICB0aGlzLmdlYXJYID0gdHJheS54O1xuICAgIHRoaXMuZ2VhclkgPSB0cmF5Lnk7XG4gICAgdGhpcy5nZWFyQW5nbGUgPSAyLjE1O1xuXG4gICAgLy8gUmVzZXQgc2NyZXdzXG4gICAgdGhpcy5zY3Jld3MgPSBbXG4gICAgICB7IGlkOiAwLCBob2xlUng6IDAuMzYsIGhvbGVSeTogMC4yOCwgdHJheUlkeDogMCwgeDogMCwgeTogMCwgcGxhY2VkOiBmYWxzZSwgYW5nbGU6IDAsIHR1cm5zUmFkOiAwLCB0YXJnZXRSYWQ6IE1hdGguUEkgKiA0LjUsIHRpZ2h0ZW5lZDogZmFsc2UgfSxcbiAgICAgIHsgaWQ6IDEsIGhvbGVSeDogMC43MiwgaG9sZVJ5OiAwLjI4LCB0cmF5SWR4OiAxLCB4OiAwLCB5OiAwLCBwbGFjZWQ6IGZhbHNlLCBhbmdsZTogMC41LCB0dXJuc1JhZDogMCwgdGFyZ2V0UmFkOiBNYXRoLlBJICogNC41LCB0aWdodGVuZWQ6IGZhbHNlIH0sXG4gICAgICB7IGlkOiAyLCBob2xlUng6IDAuMzYsIGhvbGVSeTogMC43NiwgdHJheUlkeDogMiwgeDogMCwgeTogMCwgcGxhY2VkOiBmYWxzZSwgYW5nbGU6IDEuMCwgdHVybnNSYWQ6IDAsIHRhcmdldFJhZDogTWF0aC5QSSAqIDQuNSwgdGlnaHRlbmVkOiBmYWxzZSB9LFxuICAgICAgeyBpZDogMywgaG9sZVJ4OiAwLjcyLCBob2xlUnk6IDAuNzYsIHRyYXlJZHg6IDMsIHg6IDAsIHk6IDAsIHBsYWNlZDogZmFsc2UsIGFuZ2xlOiAxLjUsIHR1cm5zUmFkOiAwLCB0YXJnZXRSYWQ6IE1hdGguUEkgKiA0LjUsIHRpZ2h0ZW5lZDogZmFsc2UgfSxcbiAgICBdO1xuICAgIHRoaXMucG9zaXRpb25UcmF5U2NyZXdzKCk7XG5cbiAgICAvLyBSZXNldCBjcmFua1xuICAgIHRoaXMuY3JhbmtTdGVwID0gJ2RyYWcnO1xuICAgIHRoaXMuY3JhbmtJdGVtWCA9IHRyYXkueDtcbiAgICB0aGlzLmNyYW5rSXRlbVkgPSB0cmF5Lnk7XG4gICAgdGhpcy5jcmFua0FuZ2xlID0gMDtcbiAgICB0aGlzLmNyYW5rVG90YWxSYWQgPSAwO1xuICAgIHRoaXMubGFzdENyYW5rTWlsZXN0b25lID0gMDtcbiAgICB0aGlzLnRhcmdldENyYW5rUmFkID0gdGhpcy5tb2RlID09PSAnY3JhbmsnID8gTWF0aC5QSSAqIDIgKiA0IDogTWF0aC5QSSAqIDIgKiAyO1xuXG4gICAgLy8gUmVzZXQgcmVndWxhdG9yXG4gICAgdGhpcy5yZWdTdGVwID0gJ2RyYWcnO1xuICAgIHRoaXMucmVnWCA9IHRyYXkueDtcbiAgICB0aGlzLnJlZ1kgPSB0cmF5Lnk7XG4gICAgdGhpcy5kaWFsQW5nbGUgPSAtMS42O1xuICAgIHRoaXMuZW5lcmd5TGV2ZWwgPSAwLjI1O1xuICAgIHRoaXMuYmFsYW5jZUhvbGRUaW1lID0gMDtcblxuICAgIC8vIFJlc2V0IEZpbmFsIENhbGlicmF0aW9uXG4gICAgdGhpcy5maW5hbFBoYXNlID0gJ2dlYXInO1xuICAgIHRoaXMucG9ydGFsU3dpdGNoVmFsID0gMDtcbiAgICB0aGlzLmxldmVycyA9IFtcbiAgICAgIHsgaWQ6ICdlcmEnLCBsYWJlbDogJ0VSQScsIHRhcmdldExhYmVsOiAnMjAyNicsIHJ4OiAwLjMxLCB0b3BSeTogMC4yOCwgYm90Unk6IDAuNzIsIHZhbHVlOiAwLjg1LCB0YXJnZXRWYWx1ZTogMC4xOCwgdG9sZXJhbmNlOiAwLjExLCBsb2NrZWQ6IGZhbHNlIH0sXG4gICAgICB7IGlkOiAnZmx1eCcsIGxhYmVsOiAnRkxVWCcsIHRhcmdldExhYmVsOiAnTUlEJywgcng6IDAuNDAsIHRvcFJ5OiAwLjI4LCBib3RSeTogMC43MiwgdmFsdWU6IDAuMTIsIHRhcmdldFZhbHVlOiAwLjUwLCB0b2xlcmFuY2U6IDAuMTEsIGxvY2tlZDogZmFsc2UgfSxcbiAgICAgIHsgaWQ6ICdsb2NrJywgbGFiZWw6ICdTRUFMJywgdGFyZ2V0TGFiZWw6ICdMT0NLJywgcng6IDAuNDksIHRvcFJ5OiAwLjI4LCBib3RSeTogMC43MiwgdmFsdWU6IDAuMjAsIHRhcmdldFZhbHVlOiAwLjgyLCB0b2xlcmFuY2U6IDAuMTEsIGxvY2tlZDogZmFsc2UgfSxcbiAgICBdO1xuXG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ2ZpbmFsJykge1xuICAgICAgdGhpcy5nZWFyWCA9IGNlbnRlci54O1xuICAgICAgdGhpcy5nZWFyWSA9IGNlbnRlci55O1xuICAgICAgdGhpcy5nZWFyQW5nbGUgPSAxLjk7XG4gICAgICAvLyAyIGxvb3NlIHNjcmV3cyBpbiBmaW5hbCBjYWxpYnJhdGlvblxuICAgICAgdGhpcy5zY3Jld3MgPSBbXG4gICAgICAgIHsgaWQ6IDAsIGhvbGVSeDogMC4zNiwgaG9sZVJ5OiAwLjI4LCB0cmF5SWR4OiAwLCB4OiB0aGlzLndpZHRoICogMC4zNiwgeTogdGhpcy5oZWlnaHQgKiAwLjI4LCBwbGFjZWQ6IHRydWUsIGFuZ2xlOiAwLjQsIHR1cm5zUmFkOiAwLCB0YXJnZXRSYWQ6IE1hdGguUEkgKiAzLjUsIHRpZ2h0ZW5lZDogZmFsc2UgfSxcbiAgICAgICAgeyBpZDogMSwgaG9sZVJ4OiAwLjcyLCBob2xlUnk6IDAuNzYsIHRyYXlJZHg6IDEsIHg6IHRoaXMud2lkdGggKiAwLjcyLCB5OiB0aGlzLmhlaWdodCAqIDAuNzYsIHBsYWNlZDogdHJ1ZSwgYW5nbGU6IDEuMiwgdHVybnNSYWQ6IDAsIHRhcmdldFJhZDogTWF0aC5QSSAqIDMuNSwgdGlnaHRlbmVkOiBmYWxzZSB9LFxuICAgICAgXTtcbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZVByb21wdHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgcG9zaXRpb25UcmF5U2NyZXdzKCk6IHZvaWQge1xuICAgIGNvbnN0IHRyYXkgPSB0aGlzLmdldFRyYXlDZW50ZXIoKTtcbiAgICBmb3IgKGNvbnN0IHMgb2YgdGhpcy5zY3Jld3MpIHtcbiAgICAgIGlmICghcy5wbGFjZWQpIHtcbiAgICAgICAgcy54ID0gdHJheS54O1xuICAgICAgICBzLnkgPSB0aGlzLmhlaWdodCAqICgwLjI1ICsgcy50cmF5SWR4ICogMC4xNyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzLnggPSB0aGlzLndpZHRoICogcy5ob2xlUng7XG4gICAgICAgIHMueSA9IHRoaXMuaGVpZ2h0ICogcy5ob2xlUnk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZXNpemUoKTogdm9pZCB7XG4gICAgY29uc3QgcmVjdCA9IHRoaXMuY2FudmFzLnBhcmVudEVsZW1lbnQ/LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGlmICghcmVjdCkgcmV0dXJuO1xuICAgIGNvbnN0IGRwciA9IE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpO1xuICAgIHRoaXMud2lkdGggPSBNYXRoLm1heCgzMjAsIE1hdGguZmxvb3IocmVjdC53aWR0aCkpO1xuICAgIHRoaXMuaGVpZ2h0ID0gTWF0aC5tYXgoMjYwLCBNYXRoLmZsb29yKHJlY3QuaGVpZ2h0KSk7XG4gICAgdGhpcy5jYW52YXMud2lkdGggPSBNYXRoLmZsb29yKHRoaXMud2lkdGggKiBkcHIpO1xuICAgIHRoaXMuY2FudmFzLmhlaWdodCA9IE1hdGguZmxvb3IodGhpcy5oZWlnaHQgKiBkcHIpO1xuICAgIHRoaXMuY3R4LnNldFRyYW5zZm9ybShkcHIsIDAsIDAsIGRwciwgMCwgMCk7XG5cbiAgICBjb25zdCB0cmF5ID0gdGhpcy5nZXRUcmF5Q2VudGVyKCk7XG4gICAgY29uc3QgY2VudGVyID0gdGhpcy5nZXRNYWluU2hhZnQoKTtcbiAgICBpZiAodGhpcy5tb2RlID09PSAnZ2VhcicpIHtcbiAgICAgIGlmICh0aGlzLmdlYXJTdGVwID09PSAnZHJhZycgJiYgIXRoaXMuZ2VhckdyYWJiZWQpIHtcbiAgICAgICAgdGhpcy5nZWFyWCA9IHRyYXkueDtcbiAgICAgICAgdGhpcy5nZWFyWSA9IHRyYXkueTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5nZWFyU3RlcCAhPT0gJ2RyYWcnKSB7XG4gICAgICAgIHRoaXMuZ2VhclggPSBjZW50ZXIueDtcbiAgICAgICAgdGhpcy5nZWFyWSA9IGNlbnRlci55O1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlID09PSAnc2NyZXdzJykge1xuICAgICAgdGhpcy5wb3NpdGlvblRyYXlTY3Jld3MoKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJ2NyYW5rJyAmJiB0aGlzLmNyYW5rU3RlcCA9PT0gJ2RyYWcnICYmICF0aGlzLmNyYW5rR3JhYmJlZCkge1xuICAgICAgdGhpcy5jcmFua0l0ZW1YID0gdHJheS54O1xuICAgICAgdGhpcy5jcmFua0l0ZW1ZID0gdHJheS55O1xuICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlID09PSAncmVndWxhdG9yJyAmJiB0aGlzLnJlZ1N0ZXAgPT09ICdkcmFnJyAmJiAhdGhpcy5yZWdHcmFiYmVkKSB7XG4gICAgICB0aGlzLnJlZ1ggPSB0cmF5Lng7XG4gICAgICB0aGlzLnJlZ1kgPSB0cmF5Lnk7XG4gICAgfSBlbHNlIGlmICh0aGlzLm1vZGUgPT09ICdmaW5hbCcpIHtcbiAgICAgIHRoaXMuZ2VhclggPSBjZW50ZXIueDtcbiAgICAgIHRoaXMuZ2VhclkgPSBjZW50ZXIueTtcbiAgICAgIHRoaXMucG9zaXRpb25UcmF5U2NyZXdzKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBnZXRUcmF5Q2VudGVyKCk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHsgeDogTWF0aC5tYXgoODIsIHRoaXMud2lkdGggKiAwLjExNSksIHk6IHRoaXMuaGVpZ2h0ICogMC41MiB9O1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRNYWluU2hhZnQoKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4geyB4OiB0aGlzLndpZHRoICogMC41NCwgeTogdGhpcy5oZWlnaHQgKiAwLjUyIH07XG4gIH1cblxuICBwcml2YXRlIGdldENyYW5rUGl2b3QoKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgYXJtTGVuOiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMud2lkdGggKiAwLjgzLFxuICAgICAgeTogdGhpcy5oZWlnaHQgKiAwLjU1LFxuICAgICAgYXJtTGVuOiBNYXRoLm1pbig3OCwgdGhpcy5oZWlnaHQgKiAwLjE2NSksXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0UmVndWxhdG9yQmF5KCk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHI6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy53aWR0aCAqIDAuNTgsXG4gICAgICB5OiB0aGlzLmhlaWdodCAqIDAuNTQsXG4gICAgICByOiBNYXRoLm1pbig3NiwgTWF0aC5taW4odGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpICogMC4xNiksXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0R2VhclJhZGl1cygpOiBudW1iZXIge1xuICAgIHJldHVybiBNYXRoLm1pbig3OCwgTWF0aC5taW4odGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpICogMC4xNTUpO1xuICB9XG5cbiAgcHJpdmF0ZSBjYW52YXNDb29yZHMoZTogUG9pbnRlckV2ZW50KTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICBjb25zdCByZWN0ID0gdGhpcy5jYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgcmV0dXJuIHsgeDogZS5jbGllbnRYIC0gcmVjdC5sZWZ0LCB5OiBlLmNsaWVudFkgLSByZWN0LnRvcCB9O1xuICB9XG5cbiAgcHJpdmF0ZSBub3JtYWxpemVBbmdsZShhOiBudW1iZXIpOiBudW1iZXIge1xuICAgIGxldCByID0gYSAlIChNYXRoLlBJICogMik7XG4gICAgaWYgKHIgPiBNYXRoLlBJKSByIC09IE1hdGguUEkgKiAyO1xuICAgIGlmIChyIDwgLU1hdGguUEkpIHIgKz0gTWF0aC5QSSAqIDI7XG4gICAgcmV0dXJuIHI7XG4gIH1cblxuICBwcml2YXRlIGlzR2VhckFsaWduZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIE1hdGguYWJzKHRoaXMubm9ybWFsaXplQW5nbGUodGhpcy5nZWFyQW5nbGUpKSA8IDAuMjQ7XG4gIH1cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PSBQT0lOVEVSIElOUFVUIChNb3VzZSBEcmFnICsgVHJhY2twYWQgQ2xpY2stdG8tR3JhYikgPT09PT09PT09PT09PT09PT09PT1cblxuICBwcml2YXRlIG9uUG9pbnRlckRvd24oZTogUG9pbnRlckV2ZW50KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZSkgcmV0dXJuO1xuICAgIHNvdW5kLnVubG9jaygpO1xuICAgIGNvbnN0IHsgeCwgeSB9ID0gdGhpcy5jYW52YXNDb29yZHMoZSk7XG4gICAgdGhpcy5wb2ludGVyWCA9IHg7XG4gICAgdGhpcy5wb2ludGVyWSA9IHk7XG4gICAgY29uc3Qgbm93ID0gcGVyZm9ybWFuY2Uubm93KCk7XG5cbiAgICBpZiAodGhpcy5tb2RlID09PSAnZ2VhcicpIHtcbiAgICAgIHRoaXMuaGFuZGxlR2VhclBvaW50ZXJEb3duKHgsIHksIG5vdywgZS5wb2ludGVySWQpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlID09PSAnc2NyZXdzJykge1xuICAgICAgdGhpcy5oYW5kbGVTY3Jld3NQb2ludGVyRG93bih4LCB5LCBub3csIGUucG9pbnRlcklkKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJ2NyYW5rJykge1xuICAgICAgdGhpcy5oYW5kbGVDcmFua1BvaW50ZXJEb3duKHgsIHksIG5vdywgZS5wb2ludGVySWQpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlID09PSAncmVndWxhdG9yJykge1xuICAgICAgdGhpcy5oYW5kbGVSZWd1bGF0b3JQb2ludGVyRG93bih4LCB5LCBub3csIGUucG9pbnRlcklkKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJ2ZpbmFsJykge1xuICAgICAgdGhpcy5oYW5kbGVGaW5hbFBvaW50ZXJEb3duKHgsIHksIG5vdywgZS5wb2ludGVySWQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25Qb2ludGVyTW92ZShlOiBQb2ludGVyRXZlbnQpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlKSByZXR1cm47XG4gICAgY29uc3QgeyB4LCB5IH0gPSB0aGlzLmNhbnZhc0Nvb3JkcyhlKTtcbiAgICB0aGlzLnBvaW50ZXJYID0geDtcbiAgICB0aGlzLnBvaW50ZXJZID0geTtcblxuICAgIGlmICh0aGlzLm1vZGUgPT09ICdnZWFyJykge1xuICAgICAgaWYgKHRoaXMuZ2VhclN0ZXAgPT09ICdkcmFnJyAmJiB0aGlzLmdlYXJHcmFiYmVkKSB7XG4gICAgICAgIHRoaXMuZ2VhclggPSBNYXRoLm1heCg0MCwgTWF0aC5taW4odGhpcy53aWR0aCAtIDQwLCB4KSk7XG4gICAgICAgIHRoaXMuZ2VhclkgPSBNYXRoLm1heCg0MCwgTWF0aC5taW4odGhpcy5oZWlnaHQgLSA0MCwgeSkpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmdlYXJTdGVwID09PSAnYWxpZ24nICYmIHRoaXMuZ2VhclJvdGF0aW5nKSB7XG4gICAgICAgIGNvbnN0IGMgPSB0aGlzLmdldE1haW5TaGFmdCgpO1xuICAgICAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKHkgLSBjLnksIHggLSBjLngpO1xuICAgICAgICBjb25zdCBkZWx0YSA9IHRoaXMubm9ybWFsaXplQW5nbGUoYW5nIC0gdGhpcy5sYXN0UG9pbnRlckFuZ2xlKTtcbiAgICAgICAgdGhpcy5sYXN0UG9pbnRlckFuZ2xlID0gYW5nO1xuICAgICAgICB0aGlzLnJvdGF0ZUdlYXJCeShkZWx0YSk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuZ2VhclN0ZXAgPT09ICdjcmFuaycgJiYgdGhpcy5jcmFua1R1cm5pbmcpIHtcbiAgICAgICAgdGhpcy50dXJuQ3JhbmtGcm9tUG9pbnRlcih4LCB5KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJ3NjcmV3cycpIHtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZVNjcmV3SWQgIT09IG51bGwpIHtcbiAgICAgICAgY29uc3Qgc2MgPSB0aGlzLnNjcmV3cy5maW5kKChzKSA9PiBzLmlkID09PSB0aGlzLmFjdGl2ZVNjcmV3SWQpO1xuICAgICAgICBpZiAoIXNjKSByZXR1cm47XG4gICAgICAgIGlmICh0aGlzLnNjcmV3QWN0aW9uID09PSAnZHJhZycpIHtcbiAgICAgICAgICBzYy54ID0gTWF0aC5tYXgoMzYsIE1hdGgubWluKHRoaXMud2lkdGggLSAzNiwgeCkpO1xuICAgICAgICAgIHNjLnkgPSBNYXRoLm1heCgzNiwgTWF0aC5taW4odGhpcy5oZWlnaHQgLSAzNiwgeSkpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuc2NyZXdBY3Rpb24gPT09ICd0aWdodGVuJykge1xuICAgICAgICAgIGNvbnN0IGFuZyA9IE1hdGguYXRhbjIoeSAtIHNjLnksIHggLSBzYy54KTtcbiAgICAgICAgICBjb25zdCBkZWx0YSA9IHRoaXMubm9ybWFsaXplQW5nbGUoYW5nIC0gdGhpcy5sYXN0UG9pbnRlckFuZ2xlKTtcbiAgICAgICAgICB0aGlzLmxhc3RQb2ludGVyQW5nbGUgPSBhbmc7XG4gICAgICAgICAgaWYgKE1hdGguYWJzKGRlbHRhKSA+IDAuMDAzICYmIE1hdGguYWJzKGRlbHRhKSA8IDEuMikge1xuICAgICAgICAgICAgdGhpcy50aWdodGVuU2NyZXcoc2MsIE1hdGguYWJzKGRlbHRhKSwgTWF0aC5zaWduKGRlbHRhKSB8fCAxKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJ2NyYW5rJykge1xuICAgICAgaWYgKHRoaXMuY3JhbmtTdGVwID09PSAnZHJhZycgJiYgdGhpcy5jcmFua0dyYWJiZWQpIHtcbiAgICAgICAgdGhpcy5jcmFua0l0ZW1YID0gTWF0aC5tYXgoNDAsIE1hdGgubWluKHRoaXMud2lkdGggLSA0MCwgeCkpO1xuICAgICAgICB0aGlzLmNyYW5rSXRlbVkgPSBNYXRoLm1heCg0MCwgTWF0aC5taW4odGhpcy5oZWlnaHQgLSA0MCwgeSkpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmNyYW5rU3RlcCA9PT0gJ3R1cm4nICYmIHRoaXMuY3JhbmtUdXJuaW5nKSB7XG4gICAgICAgIHRoaXMudHVybkNyYW5rRnJvbVBvaW50ZXIoeCwgeSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLm1vZGUgPT09ICdyZWd1bGF0b3InKSB7XG4gICAgICBpZiAodGhpcy5yZWdTdGVwID09PSAnZHJhZycgJiYgdGhpcy5yZWdHcmFiYmVkKSB7XG4gICAgICAgIHRoaXMucmVnWCA9IE1hdGgubWF4KDQwLCBNYXRoLm1pbih0aGlzLndpZHRoIC0gNDAsIHgpKTtcbiAgICAgICAgdGhpcy5yZWdZID0gTWF0aC5tYXgoNDAsIE1hdGgubWluKHRoaXMuaGVpZ2h0IC0gNDAsIHkpKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5yZWdTdGVwID09PSAnZGlhbCcgJiYgdGhpcy5kaWFsVHVybmluZykge1xuICAgICAgICBjb25zdCBiYXkgPSB0aGlzLmdldFJlZ3VsYXRvckJheSgpO1xuICAgICAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKHkgLSBiYXkueSwgeCAtIGJheS54KTtcbiAgICAgICAgY29uc3QgZGVsdGEgPSB0aGlzLm5vcm1hbGl6ZUFuZ2xlKGFuZyAtIHRoaXMubGFzdFBvaW50ZXJBbmdsZSk7XG4gICAgICAgIHRoaXMubGFzdFBvaW50ZXJBbmdsZSA9IGFuZztcbiAgICAgICAgaWYgKE1hdGguYWJzKGRlbHRhKSA8IDEuMSkge1xuICAgICAgICAgIHRoaXMuYWRqdXN0RGlhbChkZWx0YSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJ2ZpbmFsJykge1xuICAgICAgdGhpcy5oYW5kbGVGaW5hbFBvaW50ZXJNb3ZlKHgsIHkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25Qb2ludGVyVXAoZTogUG9pbnRlckV2ZW50KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZSkgcmV0dXJuO1xuICAgIGlmICh0aGlzLmNhbnZhcy5oYXNQb2ludGVyQ2FwdHVyZT8uKGUucG9pbnRlcklkKSkge1xuICAgICAgdGhpcy5jYW52YXMucmVsZWFzZVBvaW50ZXJDYXB0dXJlKGUucG9pbnRlcklkKTtcbiAgICB9XG4gICAgY29uc3QgZWxhcHNlZCA9IHBlcmZvcm1hbmNlLm5vdygpIC0gdGhpcy5ncmFiU3RhcnRlZEF0O1xuICAgIC8vIENocm9tZWJvb2sgVHJhY2twYWQgc3VwcG9ydDogYSBxdWljayBjbGljayAoPDIzMG1zKSBrZWVwcyB0aGUgaXRlbSBncmFiYmVkIHNvIHRoZSB1c2VyIGNhbiBtb3ZlIGFuZCBjbGljayBhZ2FpbiB0byByZWxlYXNlIVxuICAgIGNvbnN0IGlzUXVpY2tDbGljayA9IGVsYXBzZWQgPCAyMzA7XG5cbiAgICBpZiAodGhpcy5tb2RlID09PSAnZ2VhcicpIHtcbiAgICAgIGlmICh0aGlzLmdlYXJTdGVwID09PSAnZHJhZycgJiYgdGhpcy5nZWFyR3JhYmJlZCAmJiAhaXNRdWlja0NsaWNrKSB7XG4gICAgICAgIHRoaXMuZ2VhckdyYWJiZWQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5ldmFsdWF0ZUdlYXJEcm9wKCk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuZ2VhclN0ZXAgPT09ICdhbGlnbicgJiYgdGhpcy5nZWFyUm90YXRpbmcpIHtcbiAgICAgICAgdGhpcy5nZWFyUm90YXRpbmcgPSBmYWxzZTtcbiAgICAgICAgaWYgKHRoaXMuaXNHZWFyQWxpZ25lZCgpKSB0aGlzLnNlYXRBbGlnbmVkR2VhcigpO1xuICAgICAgICBlbHNlIHRoaXMuc2hvd0ZlZWRiYWNrKCdLZWVwIHR1cm5pbmcgdW50aWwgdGhlIGNyaW1zb24gYXJyb3cgcG9pbnRzIHN0cmFpZ2h0IHVwIGF0IHRoZSBicmFzcyBub3RjaCEnKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5nZWFyU3RlcCA9PT0gJ2NyYW5rJyAmJiB0aGlzLmNyYW5rVHVybmluZykge1xuICAgICAgICB0aGlzLmNyYW5rVHVybmluZyA9IGZhbHNlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlID09PSAnc2NyZXdzJykge1xuICAgICAgaWYgKHRoaXMuc2NyZXdBY3Rpb24gPT09ICdkcmFnJyAmJiAhaXNRdWlja0NsaWNrKSB7XG4gICAgICAgIHRoaXMuZXZhbHVhdGVTY3Jld0Ryb3AoKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zY3Jld0FjdGlvbiA9PT0gJ3RpZ2h0ZW4nKSB7XG4gICAgICAgIHRoaXMuYWN0aXZlU2NyZXdJZCA9IG51bGw7XG4gICAgICAgIHRoaXMuc2NyZXdBY3Rpb24gPSAnbm9uZSc7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLm1vZGUgPT09ICdjcmFuaycpIHtcbiAgICAgIGlmICh0aGlzLmNyYW5rU3RlcCA9PT0gJ2RyYWcnICYmIHRoaXMuY3JhbmtHcmFiYmVkICYmICFpc1F1aWNrQ2xpY2spIHtcbiAgICAgICAgdGhpcy5jcmFua0dyYWJiZWQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5ldmFsdWF0ZUNyYW5rRHJvcCgpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmNyYW5rU3RlcCA9PT0gJ3R1cm4nICYmIHRoaXMuY3JhbmtUdXJuaW5nKSB7XG4gICAgICAgIHRoaXMuY3JhbmtUdXJuaW5nID0gZmFsc2U7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLm1vZGUgPT09ICdyZWd1bGF0b3InKSB7XG4gICAgICBpZiAodGhpcy5yZWdTdGVwID09PSAnZHJhZycgJiYgdGhpcy5yZWdHcmFiYmVkICYmICFpc1F1aWNrQ2xpY2spIHtcbiAgICAgICAgdGhpcy5yZWdHcmFiYmVkID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZXZhbHVhdGVSZWd1bGF0b3JEcm9wKCk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMucmVnU3RlcCA9PT0gJ2RpYWwnICYmIHRoaXMuZGlhbFR1cm5pbmcpIHtcbiAgICAgICAgdGhpcy5kaWFsVHVybmluZyA9IGZhbHNlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlID09PSAnZmluYWwnKSB7XG4gICAgICB0aGlzLmhhbmRsZUZpbmFsUG9pbnRlclVwKCk7XG4gICAgfVxuICB9XG5cbiAgLy8gLS0tLSBNb2RlIDE6IEdlYXIgSGFuZGxlcnMgLS0tLVxuICBwcml2YXRlIGhhbmRsZUdlYXJQb2ludGVyRG93bih4OiBudW1iZXIsIHk6IG51bWJlciwgbm93OiBudW1iZXIsIHBvaW50ZXJJZDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZ2VhclIgPSB0aGlzLmdldEdlYXJSYWRpdXMoKTtcbiAgICBpZiAodGhpcy5nZWFyU3RlcCA9PT0gJ2RyYWcnKSB7XG4gICAgICBpZiAodGhpcy5nZWFyR3JhYmJlZCkge1xuICAgICAgICB0aGlzLmdlYXJHcmFiYmVkID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZXZhbHVhdGVHZWFyRHJvcCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoTWF0aC5oeXBvdCh4IC0gdGhpcy5nZWFyWCwgeSAtIHRoaXMuZ2VhclkpIDw9IGdlYXJSICogMS4yKSB7XG4gICAgICAgIHRoaXMuZ2VhckdyYWJiZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmdyYWJTdGFydGVkQXQgPSBub3c7XG4gICAgICAgIHRoaXMuY2FudmFzLnNldFBvaW50ZXJDYXB0dXJlPy4ocG9pbnRlcklkKTtcbiAgICAgICAgc291bmQucGxheSgndWlfY2xpY2snLCAwLjUpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5nZWFyU3RlcCA9PT0gJ2FsaWduJykge1xuICAgICAgY29uc3QgYyA9IHRoaXMuZ2V0TWFpblNoYWZ0KCk7XG4gICAgICBpZiAoTWF0aC5oeXBvdCh4IC0gYy54LCB5IC0gYy55KSA8PSBnZWFyUiAqIDEuNCkge1xuICAgICAgICB0aGlzLmdlYXJSb3RhdGluZyA9IHRydWU7XG4gICAgICAgIHRoaXMubGFzdFBvaW50ZXJBbmdsZSA9IE1hdGguYXRhbjIoeSAtIGMueSwgeCAtIGMueCk7XG4gICAgICAgIHRoaXMuY2FudmFzLnNldFBvaW50ZXJDYXB0dXJlPy4ocG9pbnRlcklkKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuZ2VhclN0ZXAgPT09ICdjcmFuaycpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmdldENyYW5rUGl2b3QoKTtcbiAgICAgIGlmIChNYXRoLmh5cG90KHggLSBwLngsIHkgLSBwLnkpIDw9IHAuYXJtTGVuICsgNTUpIHtcbiAgICAgICAgdGhpcy5jcmFua1R1cm5pbmcgPSB0cnVlO1xuICAgICAgICB0aGlzLmxhc3RQb2ludGVyQW5nbGUgPSBNYXRoLmF0YW4yKHkgLSBwLnksIHggLSBwLngpO1xuICAgICAgICB0aGlzLmNhbnZhcy5zZXRQb2ludGVyQ2FwdHVyZT8uKHBvaW50ZXJJZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBldmFsdWF0ZUdlYXJEcm9wKCk6IHZvaWQge1xuICAgIGNvbnN0IGNlbnRlciA9IHRoaXMuZ2V0TWFpblNoYWZ0KCk7XG4gICAgaWYgKE1hdGguaHlwb3QodGhpcy5nZWFyWCAtIGNlbnRlci54LCB0aGlzLmdlYXJZIC0gY2VudGVyLnkpIDwgODgpIHtcbiAgICAgIHRoaXMuZ2VhclggPSBjZW50ZXIueDtcbiAgICAgIHRoaXMuZ2VhclkgPSBjZW50ZXIueTtcbiAgICAgIHRoaXMuZ2VhclN0ZXAgPSAnYWxpZ24nO1xuICAgICAgc291bmQucGxheSgnZ2Vhcl9jbHVuaycsIDAuNyk7XG4gICAgICB0aGlzLnNwYXduU3BhcmtzKGNlbnRlci54LCBjZW50ZXIueSwgMTApO1xuICAgICAgdGhpcy5zaG93RmVlZGJhY2soJ0dvb2QgZml0ISBOb3cgcm90YXRlIHRoZSBnZWFyIHVudGlsIGl0cyBjcmltc29uIGFycm93IGFsaWducyB3aXRoIHRoZSB0b3AgYnJhc3Mgbm90Y2guJyk7XG4gICAgICB0aGlzLnVwZGF0ZVByb21wdHMoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc291bmQucGxheSgnY2xvY2tfdGljaycsIDAuNik7XG4gICAgdGhpcy5zaGFrZVRpbWVyID0gMC4yO1xuICAgIHRoaXMuc2hvd0ZlZWRiYWNrKCdEcm9wIHRoZSBCcmFzcyBHZWFyIGRpcmVjdGx5IG9udG8gdGhlIGhleGFnb25hbCBDZW50ZXIgTWFpbiBEcml2ZSBTaGFmdCEnKTtcbiAgICBjb25zdCB0cmF5ID0gdGhpcy5nZXRUcmF5Q2VudGVyKCk7XG4gICAgdGhpcy5nZWFyWCA9IHRyYXkueDtcbiAgICB0aGlzLmdlYXJZID0gdHJheS55O1xuICB9XG5cbiAgcHJpdmF0ZSByb3RhdGVHZWFyQnkoZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZ2VhckFuZ2xlICs9IGRlbHRhO1xuICAgIHRoaXMudGlja0FjY3VtICs9IE1hdGguYWJzKGRlbHRhKTtcbiAgICBpZiAodGhpcy50aWNrQWNjdW0gPj0gMC4zNCkge1xuICAgICAgdGhpcy50aWNrQWNjdW0gPSAwO1xuICAgICAgc291bmQucGxheSgnY2xvY2tfdGljaycsIDAuNDUsIDU1KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNlYXRBbGlnbmVkR2VhcigpOiB2b2lkIHtcbiAgICB0aGlzLmdlYXJBbmdsZSA9IDA7XG4gICAgc291bmQucGxheSgnZ2Vhcl9jbHVuaycsIDAuOSk7XG4gICAgY29uc3QgYyA9IHRoaXMuZ2V0TWFpblNoYWZ0KCk7XG4gICAgdGhpcy5zcGF3blNwYXJrcyhjLngsIGMueSwgMTgpO1xuICAgIGlmICh0aGlzLm1vZGUgPT09ICdnZWFyJykge1xuICAgICAgdGhpcy5nZWFyU3RlcCA9ICdjcmFuayc7XG4gICAgICB0aGlzLnNob3dGZWVkYmFjaygnTG9ja2VkIGluISBOb3cgdHVybiB0aGUgYnJhc3MgdGVzdCBjcmFuayBpbiBjaXJjbGVzIGZvciAyIGZ1bGwgcmV2b2x1dGlvbnMhJyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLm1vZGUgPT09ICdmaW5hbCcpIHtcbiAgICAgIHRoaXMuZmluYWxQaGFzZSA9ICdzY3Jld3MnO1xuICAgICAgdGhpcy5zaG93RmVlZGJhY2soJ0dlYXIgYWxpZ25lZCEgTm93IHRpZ2h0ZW4gdGhlIDIgbG9vc2UgYnJhc3Mgc2NyZXdzIHVzaW5nIGNpcmN1bGFyIHBvaW50ZXIgbW90aW9ucyEnKTtcbiAgICB9XG4gICAgdGhpcy51cGRhdGVQcm9tcHRzKCk7XG4gIH1cblxuICAvLyAtLS0tIE1vZGUgMjogU2NyZXdzIEhhbmRsZXJzIC0tLS1cbiAgcHJpdmF0ZSBoYW5kbGVTY3Jld3NQb2ludGVyRG93bih4OiBudW1iZXIsIHk6IG51bWJlciwgbm93OiBudW1iZXIsIHBvaW50ZXJJZDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZXdBY3Rpb24gPT09ICdkcmFnJyAmJiB0aGlzLmFjdGl2ZVNjcmV3SWQgIT09IG51bGwpIHtcbiAgICAgIHRoaXMuZXZhbHVhdGVTY3Jld0Ryb3AoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgLy8gRmlyc3QgY2hlY2sgaWYgY2xpY2tpbmcgYW4gdW50aWdodGVuZWQgcGxhY2VkIHNjcmV3IHRvIHRpZ2h0ZW4gaXRcbiAgICBmb3IgKGNvbnN0IHNjIG9mIHRoaXMuc2NyZXdzKSB7XG4gICAgICBpZiAoc2MucGxhY2VkICYmICFzYy50aWdodGVuZWQgJiYgTWF0aC5oeXBvdCh4IC0gc2MueCwgeSAtIHNjLnkpIDw9IDQ0KSB7XG4gICAgICAgIHRoaXMuYWN0aXZlU2NyZXdJZCA9IHNjLmlkO1xuICAgICAgICB0aGlzLnNjcmV3QWN0aW9uID0gJ3RpZ2h0ZW4nO1xuICAgICAgICB0aGlzLmxhc3RQb2ludGVyQW5nbGUgPSBNYXRoLmF0YW4yKHkgLSBzYy55LCB4IC0gc2MueCk7XG4gICAgICAgIHRoaXMuY2FudmFzLnNldFBvaW50ZXJDYXB0dXJlPy4ocG9pbnRlcklkKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICAvLyBPdGhlcndpc2UgcGljayB1cCBhbiB1bnBsYWNlZCBzY3JldyBmcm9tIHRyYXlcbiAgICBmb3IgKGNvbnN0IHNjIG9mIHRoaXMuc2NyZXdzKSB7XG4gICAgICBpZiAoIXNjLnBsYWNlZCAmJiBNYXRoLmh5cG90KHggLSBzYy54LCB5IC0gc2MueSkgPD0gNDApIHtcbiAgICAgICAgdGhpcy5hY3RpdmVTY3Jld0lkID0gc2MuaWQ7XG4gICAgICAgIHRoaXMuc2NyZXdBY3Rpb24gPSAnZHJhZyc7XG4gICAgICAgIHRoaXMuZ3JhYlN0YXJ0ZWRBdCA9IG5vdztcbiAgICAgICAgdGhpcy5jYW52YXMuc2V0UG9pbnRlckNhcHR1cmU/Lihwb2ludGVySWQpO1xuICAgICAgICBzb3VuZC5wbGF5KCd1aV9jbGljaycsIDAuNSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGV2YWx1YXRlU2NyZXdEcm9wKCk6IHZvaWQge1xuICAgIGNvbnN0IHNjID0gdGhpcy5zY3Jld3MuZmluZCgocykgPT4gcy5pZCA9PT0gdGhpcy5hY3RpdmVTY3Jld0lkKTtcbiAgICB0aGlzLmFjdGl2ZVNjcmV3SWQgPSBudWxsO1xuICAgIHRoaXMuc2NyZXdBY3Rpb24gPSAnbm9uZSc7XG4gICAgaWYgKCFzYykgcmV0dXJuO1xuXG4gICAgLy8gU25hcCBpbnRvIEFOWSB1bm9jY3VwaWVkIHRocmVhZGVkIGhvbGVcbiAgICBmb3IgKGNvbnN0IGhvbGUgb2YgdGhpcy5zY3Jld3MpIHtcbiAgICAgIGNvbnN0IGh4ID0gdGhpcy53aWR0aCAqIGhvbGUuaG9sZVJ4O1xuICAgICAgY29uc3QgaHkgPSB0aGlzLmhlaWdodCAqIGhvbGUuaG9sZVJ5O1xuICAgICAgY29uc3Qgb2NjdXBpZWQgPSB0aGlzLnNjcmV3cy5zb21lKChvKSA9PiBvLnBsYWNlZCAmJiBNYXRoLmh5cG90KG8ueCAtIGh4LCBvLnkgLSBoeSkgPCAxOCk7XG4gICAgICBpZiAoIW9jY3VwaWVkICYmIE1hdGguaHlwb3Qoc2MueCAtIGh4LCBzYy55IC0gaHkpIDwgNTgpIHtcbiAgICAgICAgc2MucGxhY2VkID0gdHJ1ZTtcbiAgICAgICAgc2MuaG9sZVJ4ID0gaG9sZS5ob2xlUng7XG4gICAgICAgIHNjLmhvbGVSeSA9IGhvbGUuaG9sZVJ5O1xuICAgICAgICBzYy54ID0gaHg7XG4gICAgICAgIHNjLnkgPSBoeTtcbiAgICAgICAgc291bmQucGxheSgnZ2Vhcl9jbHVuaycsIDAuNjUpO1xuICAgICAgICB0aGlzLnNwYXduU3BhcmtzKGh4LCBoeSwgOCk7XG4gICAgICAgIHRoaXMuc2hvd0ZlZWRiYWNrKCdTY3JldyBzZWF0ZWQhIE5vdyBtb3ZlIHlvdXIgcG9pbnRlciBpbiBjaXJjbGVzIGFyb3VuZCB0aGUgc2NyZXcgaGVhZCB0byB0aWdodGVuIGl0IScpO1xuICAgICAgICB0aGlzLnVwZGF0ZVByb21wdHMoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBzb3VuZC5wbGF5KCdjbG9ja190aWNrJywgMC41KTtcbiAgICB0aGlzLnBvc2l0aW9uVHJheVNjcmV3cygpO1xuICB9XG5cbiAgcHJpdmF0ZSB0aWdodGVuU2NyZXcoc2M6IFNjcmV3U3RhdGUsIGFic0RlbHRhOiBudW1iZXIsIGRpcjogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHNjLnRpZ2h0ZW5lZCkgcmV0dXJuO1xuICAgIHNjLmFuZ2xlICs9IGFic0RlbHRhICogZGlyO1xuICAgIHNjLnR1cm5zUmFkID0gTWF0aC5taW4oc2MudGFyZ2V0UmFkLCBzYy50dXJuc1JhZCArIGFic0RlbHRhKTtcbiAgICB0aGlzLnRpY2tBY2N1bSArPSBhYnNEZWx0YTtcbiAgICBpZiAodGhpcy50aWNrQWNjdW0gPj0gMC40Mikge1xuICAgICAgdGhpcy50aWNrQWNjdW0gPSAwO1xuICAgICAgc291bmQucGxheSgnc2NyZXdfdHVybicsIDAuNTgsIDU1KTtcbiAgICB9XG4gICAgaWYgKHNjLnR1cm5zUmFkID49IHNjLnRhcmdldFJhZCkge1xuICAgICAgc2MudGlnaHRlbmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYWN0aXZlU2NyZXdJZCA9IG51bGw7XG4gICAgICB0aGlzLnNjcmV3QWN0aW9uID0gJ25vbmUnO1xuICAgICAgc291bmQucGxheSgnZ2Vhcl9jbHVuaycsIDAuODUpO1xuICAgICAgdGhpcy5zcGF3blNwYXJrcyhzYy54LCBzYy55LCAxNCk7XG4gICAgICB0aGlzLmNoZWNrU2NyZXdzQ29tcGxldGUoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNoZWNrU2NyZXdzQ29tcGxldGUoKTogdm9pZCB7XG4gICAgY29uc3QgYWxsVGlnaHQgPSB0aGlzLnNjcmV3cy5ldmVyeSgocykgPT4gcy50aWdodGVuZWQpO1xuICAgIGlmICghYWxsVGlnaHQpIHtcbiAgICAgIHRoaXMudXBkYXRlUHJvbXB0cygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGhpcy5tb2RlID09PSAnc2NyZXdzJykge1xuICAgICAgc291bmQucGxheSgnZGlzY292ZXInLCAwLjg1KTtcbiAgICAgIHNvdW5kLnBsYXkoJ3N0ZWFtX2hpc3MnLCAwLjYpO1xuICAgICAgdGhpcy5zcGF3blN0ZWFtKHRoaXMud2lkdGggKiAwLjU0LCB0aGlzLmhlaWdodCAqIDAuMiwgMTgpO1xuICAgICAgdGhpcy5zdGVwUGlsbC50ZXh0Q29udGVudCA9ICdCcm9uemUgSG91c2luZyBTZWN1cmVkISc7XG4gICAgICB0aGlzLnNob3dGZWVkYmFjaygnQWxsIDQgQnJhc3MgU2NyZXdzIHRpZ2h0ZW5lZCBmbHVzaCEgVGhlIHNlY29uZGFyeSBmbHl3aGVlbCBpcyBodW1taW5nIScpO1xuICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmFjdGl2ZSkgZ2FtZVN0YXRlLmNvbXBsZXRlUmVwYWlyKCdzY3Jld3MnKTtcbiAgICAgIH0sIDEyNTApO1xuICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlID09PSAnZmluYWwnKSB7XG4gICAgICB0aGlzLmZpbmFsUGhhc2UgPSAnbGV2ZXJzJztcbiAgICAgIHNvdW5kLnBsYXkoJ2Rpc2NvdmVyJywgMC42NSk7XG4gICAgICB0aGlzLnNob3dGZWVkYmFjaygnTG9vc2Ugc2NyZXdzIHRpZ2h0ZW5lZCEgTm93IGRyYWcgYWxsIDMgTWVjaGFuaWNhbCBMZXZlcnMgaW50byB0aGVpciBnb2xkZW4gZGV0ZW50cyEnKTtcbiAgICAgIHRoaXMudXBkYXRlUHJvbXB0cygpO1xuICAgIH1cbiAgfVxuXG4gIC8vIC0tLS0gTW9kZSAzOiBDcmFuayBIYW5kbGVycyAtLS0tXG4gIHByaXZhdGUgaGFuZGxlQ3JhbmtQb2ludGVyRG93bih4OiBudW1iZXIsIHk6IG51bWJlciwgbm93OiBudW1iZXIsIHBvaW50ZXJJZDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY3JhbmtTdGVwID09PSAnZHJhZycpIHtcbiAgICAgIGlmICh0aGlzLmNyYW5rR3JhYmJlZCkge1xuICAgICAgICB0aGlzLmNyYW5rR3JhYmJlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmV2YWx1YXRlQ3JhbmtEcm9wKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChNYXRoLmh5cG90KHggLSB0aGlzLmNyYW5rSXRlbVgsIHkgLSB0aGlzLmNyYW5rSXRlbVkpIDw9IDc1KSB7XG4gICAgICAgIHRoaXMuY3JhbmtHcmFiYmVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5ncmFiU3RhcnRlZEF0ID0gbm93O1xuICAgICAgICB0aGlzLmNhbnZhcy5zZXRQb2ludGVyQ2FwdHVyZT8uKHBvaW50ZXJJZCk7XG4gICAgICAgIHNvdW5kLnBsYXkoJ3VpX2NsaWNrJywgMC41KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuY3JhbmtTdGVwID09PSAndHVybicpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmdldENyYW5rUGl2b3QoKTtcbiAgICAgIGlmIChNYXRoLmh5cG90KHggLSBwLngsIHkgLSBwLnkpIDw9IHAuYXJtTGVuICsgNjApIHtcbiAgICAgICAgdGhpcy5jcmFua1R1cm5pbmcgPSB0cnVlO1xuICAgICAgICB0aGlzLmxhc3RQb2ludGVyQW5nbGUgPSBNYXRoLmF0YW4yKHkgLSBwLnksIHggLSBwLngpO1xuICAgICAgICB0aGlzLmNhbnZhcy5zZXRQb2ludGVyQ2FwdHVyZT8uKHBvaW50ZXJJZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBldmFsdWF0ZUNyYW5rRHJvcCgpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5nZXRDcmFua1Bpdm90KCk7XG4gICAgaWYgKE1hdGguaHlwb3QodGhpcy5jcmFua0l0ZW1YIC0gcC54LCB0aGlzLmNyYW5rSXRlbVkgLSBwLnkpIDwgOTUpIHtcbiAgICAgIHRoaXMuY3JhbmtTdGVwID0gJ3R1cm4nO1xuICAgICAgc291bmQucGxheSgnZ2Vhcl9jbHVuaycsIDAuODUpO1xuICAgICAgdGhpcy5zcGF3blNwYXJrcyhwLngsIHAueSwgMTQpO1xuICAgICAgdGhpcy5zaG93RmVlZGJhY2soJ0NyYW5rIHNlY3VyZWQgb24gdGhlIGRyaXZlIHNwaW5kbGUhIE5vdyBwaHlzaWNhbGx5IHR1cm4gaXQgaW4gY2lyY2xlcyAoNCBmdWxsIHR1cm5zKSEnKTtcbiAgICAgIHRoaXMudXBkYXRlUHJvbXB0cygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCB0cmF5ID0gdGhpcy5nZXRUcmF5Q2VudGVyKCk7XG4gICAgdGhpcy5jcmFua0l0ZW1YID0gdHJheS54O1xuICAgIHRoaXMuY3JhbmtJdGVtWSA9IHRyYXkueTtcbiAgICB0aGlzLnNob3dGZWVkYmFjaygnRHJhZyB0aGUgQnJhc3MgQ3JhbmsgSGFuZGxlIG9udG8gdGhlIHNxdWFyZSBzcGluZGxlIG9uIHRoZSByaWdodCBzaWRlIScpO1xuICB9XG5cbiAgcHJpdmF0ZSB0dXJuQ3JhbmtGcm9tUG9pbnRlcih4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHAgPSB0aGlzLmdldENyYW5rUGl2b3QoKTtcbiAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKHkgLSBwLnksIHggLSBwLngpO1xuICAgIGNvbnN0IGRlbHRhID0gdGhpcy5ub3JtYWxpemVBbmdsZShhbmcgLSB0aGlzLmxhc3RQb2ludGVyQW5nbGUpO1xuICAgIHRoaXMubGFzdFBvaW50ZXJBbmdsZSA9IGFuZztcbiAgICBpZiAoTWF0aC5hYnMoZGVsdGEpID4gMC4wMDIgJiYgTWF0aC5hYnMoZGVsdGEpIDwgMS4yKSB7XG4gICAgICB0aGlzLmFkdmFuY2VDcmFuayhNYXRoLmFicyhkZWx0YSksIE1hdGguc2lnbihkZWx0YSkgfHwgMSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlQ3JhbmsoYWJzRGVsdGE6IG51bWJlciwgZGlyOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmNyYW5rQW5nbGUgKz0gYWJzRGVsdGEgKiBkaXI7XG4gICAgdGhpcy5jcmFua1RvdGFsUmFkID0gTWF0aC5taW4odGhpcy50YXJnZXRDcmFua1JhZCwgdGhpcy5jcmFua1RvdGFsUmFkICsgYWJzRGVsdGEpO1xuICAgIHRoaXMuZ2VhckFuZ2xlIC09IGFic0RlbHRhICogZGlyICogMC44NTtcblxuICAgIHRoaXMudGlja0FjY3VtICs9IGFic0RlbHRhO1xuICAgIGlmICh0aGlzLnRpY2tBY2N1bSA+PSAwLjM4KSB7XG4gICAgICB0aGlzLnRpY2tBY2N1bSA9IDA7XG4gICAgICBzb3VuZC5wbGF5KCdjcmFua19yYXRjaGV0JywgMC41NiwgNTUpO1xuICAgICAgY29uc3QgY2VudGVyID0gdGhpcy5nZXRNYWluU2hhZnQoKTtcbiAgICAgIHRoaXMuc3Bhd25TcGFya3MoY2VudGVyLnggKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA1NSwgY2VudGVyLnkgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA1NSwgMik7XG4gICAgfVxuXG4gICAgY29uc3QgbWlsZXN0b25lID0gTWF0aC5mbG9vcigodGhpcy5jcmFua1RvdGFsUmFkIC8gdGhpcy50YXJnZXRDcmFua1JhZCkgKiAzKTtcbiAgICBpZiAobWlsZXN0b25lID4gdGhpcy5sYXN0Q3JhbmtNaWxlc3RvbmUpIHtcbiAgICAgIHRoaXMubGFzdENyYW5rTWlsZXN0b25lID0gbWlsZXN0b25lO1xuICAgICAgc291bmQucGxheSgnc3RlYW1faGlzcycsIDAuNik7XG4gICAgICB0aGlzLnNwYXduU3RlYW0odGhpcy53aWR0aCAqIDAuNTQsIHRoaXMuaGVpZ2h0ICogMC4xOCwgMTIpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmNyYW5rVG90YWxSYWQgPj0gdGhpcy50YXJnZXRDcmFua1JhZCkge1xuICAgICAgdGhpcy5jcmFua1R1cm5pbmcgPSBmYWxzZTtcbiAgICAgIHNvdW5kLnBsYXkoJ2Rpc2NvdmVyJywgMC44KTtcbiAgICAgIGlmICh0aGlzLm1vZGUgPT09ICdnZWFyJyAmJiB0aGlzLmdlYXJTdGVwID09PSAnY3JhbmsnKSB7XG4gICAgICAgIHRoaXMuZ2VhclN0ZXAgPSAnZG9uZSc7XG4gICAgICAgIHRoaXMudXBkYXRlUHJvbXB0cygpO1xuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICBpZiAodGhpcy5hY3RpdmUpIGdhbWVTdGF0ZS5jb21wbGV0ZVJlcGFpcignZ2VhcicpO1xuICAgICAgICB9LCAxMTUwKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlID09PSAnY3JhbmsnICYmIHRoaXMuY3JhbmtTdGVwID09PSAndHVybicpIHtcbiAgICAgICAgdGhpcy5jcmFua1N0ZXAgPSAnZG9uZSc7XG4gICAgICAgIHRoaXMudXBkYXRlUHJvbXB0cygpO1xuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICBpZiAodGhpcy5hY3RpdmUpIGdhbWVTdGF0ZS5jb21wbGV0ZVJlcGFpcignY3JhbmsnKTtcbiAgICAgICAgfSwgMTE1MCk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJ2ZpbmFsJyAmJiB0aGlzLmZpbmFsUGhhc2UgPT09ICdjcmFuaycpIHtcbiAgICAgICAgdGhpcy5maW5hbFBoYXNlID0gJ2RpYWwnO1xuICAgICAgICB0aGlzLmJhbGFuY2VIb2xkVGltZSA9IDA7XG4gICAgICAgIHRoaXMuc2hvd0ZlZWRiYWNrKCdDYXBhY2l0b3IgY2hhcmdlZCEgTm93IHJvdGF0ZSB0aGUgUG93ZXIgUmVndWxhdG9yIERpYWwgdG8gc3RhYmlsaXplIHRoZSBlbmVyZ3kgZ2F1Z2UhJyk7XG4gICAgICAgIHRoaXMudXBkYXRlUHJvbXB0cygpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIC0tLS0gTW9kZSA0OiBQb3dlciBSZWd1bGF0b3IgSGFuZGxlcnMgLS0tLVxuICBwcml2YXRlIGhhbmRsZVJlZ3VsYXRvclBvaW50ZXJEb3duKHg6IG51bWJlciwgeTogbnVtYmVyLCBub3c6IG51bWJlciwgcG9pbnRlcklkOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5yZWdTdGVwID09PSAnZHJhZycpIHtcbiAgICAgIGlmICh0aGlzLnJlZ0dyYWJiZWQpIHtcbiAgICAgICAgdGhpcy5yZWdHcmFiYmVkID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZXZhbHVhdGVSZWd1bGF0b3JEcm9wKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChNYXRoLmh5cG90KHggLSB0aGlzLnJlZ1gsIHkgLSB0aGlzLnJlZ1kpIDw9IDcyKSB7XG4gICAgICAgIHRoaXMucmVnR3JhYmJlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuZ3JhYlN0YXJ0ZWRBdCA9IG5vdztcbiAgICAgICAgdGhpcy5jYW52YXMuc2V0UG9pbnRlckNhcHR1cmU/Lihwb2ludGVySWQpO1xuICAgICAgICBzb3VuZC5wbGF5KCd1aV9jbGljaycsIDAuNSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLnJlZ1N0ZXAgPT09ICdkaWFsJykge1xuICAgICAgY29uc3QgYmF5ID0gdGhpcy5nZXRSZWd1bGF0b3JCYXkoKTtcbiAgICAgIGlmIChNYXRoLmh5cG90KHggLSBiYXkueCwgeSAtIGJheS55KSA8PSBiYXkuciArIDQ1KSB7XG4gICAgICAgIHRoaXMuZGlhbFR1cm5pbmcgPSB0cnVlO1xuICAgICAgICB0aGlzLmxhc3RQb2ludGVyQW5nbGUgPSBNYXRoLmF0YW4yKHkgLSBiYXkueSwgeCAtIGJheS54KTtcbiAgICAgICAgdGhpcy5jYW52YXMuc2V0UG9pbnRlckNhcHR1cmU/Lihwb2ludGVySWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZXZhbHVhdGVSZWd1bGF0b3JEcm9wKCk6IHZvaWQge1xuICAgIGNvbnN0IGJheSA9IHRoaXMuZ2V0UmVndWxhdG9yQmF5KCk7XG4gICAgaWYgKE1hdGguaHlwb3QodGhpcy5yZWdYIC0gYmF5LngsIHRoaXMucmVnWSAtIGJheS55KSA8IDk1KSB7XG4gICAgICB0aGlzLnJlZ1N0ZXAgPSAnZGlhbCc7XG4gICAgICB0aGlzLmVuZXJneUxldmVsID0gMC4yNTtcbiAgICAgIHRoaXMuYmFsYW5jZUhvbGRUaW1lID0gMDtcbiAgICAgIHNvdW5kLnBsYXkoJ2dlYXJfY2x1bmsnLCAwLjg1KTtcbiAgICAgIHRoaXMuc3Bhd25TcGFya3MoYmF5LngsIGJheS55LCAxNik7XG4gICAgICB0aGlzLnNob3dGZWVkYmFjaygnUmVndWxhdG9yIHNlYXRlZCEgUm90YXRlIHRoZSBicmFzcyBkaWFsIHNtb290aGx5IHRvIGhvbGQgdGhlIGdhdWdlIG5lZWRsZSBpbiB0aGUgR29sZGVuIFpvbmUhJyk7XG4gICAgICB0aGlzLnVwZGF0ZVByb21wdHMoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgdHJheSA9IHRoaXMuZ2V0VHJheUNlbnRlcigpO1xuICAgIHRoaXMucmVnWCA9IHRyYXkueDtcbiAgICB0aGlzLnJlZ1kgPSB0cmF5Lnk7XG4gICAgdGhpcy5zaG93RmVlZGJhY2soJ0RyYWcgdGhlIFBvd2VyIFJlZ3VsYXRvciBpbnRvIHRoZSBnbG93aW5nIFJlZ3VsYXRvciBCYXkgaW4gdGhlIGNlbnRlciEnKTtcbiAgfVxuXG4gIHByaXZhdGUgYWRqdXN0RGlhbChkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5kaWFsQW5nbGUgKz0gZGVsdGE7XG4gICAgdGhpcy5lbmVyZ3lMZXZlbCA9IE1hdGgubWF4KDAuMDUsIE1hdGgubWluKDAuOTgsIHRoaXMuZW5lcmd5TGV2ZWwgKyBkZWx0YSAqIDAuMTQpKTtcbiAgICB0aGlzLnRpY2tBY2N1bSArPSBNYXRoLmFicyhkZWx0YSk7XG4gICAgaWYgKHRoaXMudGlja0FjY3VtID49IDAuMzUpIHtcbiAgICAgIHRoaXMudGlja0FjY3VtID0gMDtcbiAgICAgIHNvdW5kLnBsYXkoJ2Nsb2NrX3RpY2snLCAwLjM1LCA1NSk7XG4gICAgfVxuICB9XG5cbiAgLy8gLS0tLSBNb2RlIDU6IEZpbmFsIENhbGlicmF0aW9uIEhhbmRsZXJzIC0tLS1cbiAgcHJpdmF0ZSBoYW5kbGVGaW5hbFBvaW50ZXJEb3duKHg6IG51bWJlciwgeTogbnVtYmVyLCBfbm93OiBudW1iZXIsIHBvaW50ZXJJZDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZmluYWxQaGFzZSA9PT0gJ2dlYXInKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5nZXRNYWluU2hhZnQoKTtcbiAgICAgIGlmIChNYXRoLmh5cG90KHggLSBjLngsIHkgLSBjLnkpIDw9IHRoaXMuZ2V0R2VhclJhZGl1cygpICogMS40KSB7XG4gICAgICAgIHRoaXMuZ2VhclJvdGF0aW5nID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5sYXN0UG9pbnRlckFuZ2xlID0gTWF0aC5hdGFuMih5IC0gYy55LCB4IC0gYy54KTtcbiAgICAgICAgdGhpcy5jYW52YXMuc2V0UG9pbnRlckNhcHR1cmU/Lihwb2ludGVySWQpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5maW5hbFBoYXNlID09PSAnc2NyZXdzJykge1xuICAgICAgZm9yIChjb25zdCBzYyBvZiB0aGlzLnNjcmV3cykge1xuICAgICAgICBpZiAoIXNjLnRpZ2h0ZW5lZCAmJiBNYXRoLmh5cG90KHggLSBzYy54LCB5IC0gc2MueSkgPD0gNDYpIHtcbiAgICAgICAgICB0aGlzLmFjdGl2ZVNjcmV3SWQgPSBzYy5pZDtcbiAgICAgICAgICB0aGlzLnNjcmV3QWN0aW9uID0gJ3RpZ2h0ZW4nO1xuICAgICAgICAgIHRoaXMubGFzdFBvaW50ZXJBbmdsZSA9IE1hdGguYXRhbjIoeSAtIHNjLnksIHggLSBzYy54KTtcbiAgICAgICAgICB0aGlzLmNhbnZhcy5zZXRQb2ludGVyQ2FwdHVyZT8uKHBvaW50ZXJJZCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdsZXZlcnMnKSB7XG4gICAgICBmb3IgKGNvbnN0IGx2IG9mIHRoaXMubGV2ZXJzKSB7XG4gICAgICAgIGlmIChsdi5sb2NrZWQpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBseCA9IHRoaXMud2lkdGggKiBsdi5yeDtcbiAgICAgICAgY29uc3QgbHkgPSB0aGlzLmhlaWdodCAqIChsdi50b3BSeSArIChsdi5ib3RSeSAtIGx2LnRvcFJ5KSAqIGx2LnZhbHVlKTtcbiAgICAgICAgaWYgKE1hdGguaHlwb3QoeCAtIGx4LCB5IC0gbHkpIDw9IDQyIHx8IChNYXRoLmFicyh4IC0gbHgpIDwgMjggJiYgeSA+PSB0aGlzLmhlaWdodCAqIGx2LnRvcFJ5ICYmIHkgPD0gdGhpcy5oZWlnaHQgKiBsdi5ib3RSeSkpIHtcbiAgICAgICAgICB0aGlzLmFjdGl2ZUxldmVySWQgPSBsdi5pZDtcbiAgICAgICAgICB0aGlzLmNhbnZhcy5zZXRQb2ludGVyQ2FwdHVyZT8uKHBvaW50ZXJJZCk7XG4gICAgICAgICAgc291bmQucGxheSgndWlfY2xpY2snLCAwLjQ1KTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuZmluYWxQaGFzZSA9PT0gJ2NyYW5rJykge1xuICAgICAgY29uc3QgcCA9IHRoaXMuZ2V0Q3JhbmtQaXZvdCgpO1xuICAgICAgaWYgKE1hdGguaHlwb3QoeCAtIHAueCwgeSAtIHAueSkgPD0gcC5hcm1MZW4gKyA2MCkge1xuICAgICAgICB0aGlzLmNyYW5rVHVybmluZyA9IHRydWU7XG4gICAgICAgIHRoaXMubGFzdFBvaW50ZXJBbmdsZSA9IE1hdGguYXRhbjIoeSAtIHAueSwgeCAtIHAueCk7XG4gICAgICAgIHRoaXMuY2FudmFzLnNldFBvaW50ZXJDYXB0dXJlPy4ocG9pbnRlcklkKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuZmluYWxQaGFzZSA9PT0gJ2RpYWwnKSB7XG4gICAgICBjb25zdCBiYXkgPSB0aGlzLmdldFJlZ3VsYXRvckJheSgpO1xuICAgICAgaWYgKE1hdGguaHlwb3QoeCAtIGJheS54LCB5IC0gYmF5LnkpIDw9IGJheS5yICsgNTApIHtcbiAgICAgICAgdGhpcy5kaWFsVHVybmluZyA9IHRydWU7XG4gICAgICAgIHRoaXMubGFzdFBvaW50ZXJBbmdsZSA9IE1hdGguYXRhbjIoeSAtIGJheS55LCB4IC0gYmF5LngpO1xuICAgICAgICB0aGlzLmNhbnZhcy5zZXRQb2ludGVyQ2FwdHVyZT8uKHBvaW50ZXJJZCk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdjaXBoZXInKSB7XG4gICAgICAvLyBDbGlja2luZyB0aGUgZ2xvd2luZyBQaHJhc2Vib29rIENpcGhlciBTZWFsIG9wZW5zIHRoZSBpbnRlcmFjdGl2ZSBsYW5ndWFnZSBwdXp6bGVcbiAgICAgIGlmIChNYXRoLmh5cG90KHggLSB0aGlzLndpZHRoICogMC41NCwgeSAtIHRoaXMuaGVpZ2h0ICogMC41MikgPD0gMTMwKSB7XG4gICAgICAgIHNvdW5kLnBsYXkoJ2Jvb2tfY2hpbWUnLCAwLjcpO1xuICAgICAgICB0aGlzLm9uT3BlbkNpcGhlcj8uKCgpID0+IHtcbiAgICAgICAgICB0aGlzLmZpbmFsUGhhc2UgPSAnc3dpdGNoJztcbiAgICAgICAgICB0aGlzLnNob3dGZWVkYmFjaygnUGhyYXNlYm9vayBTZWFsIHVubG9ja2VkISBQdWxsIHRoZSBNYXN0ZXIgUG9ydGFsIFN3aXRjaCBhbGwgdGhlIHdheSBkb3duIScpO1xuICAgICAgICAgIHRoaXMudXBkYXRlUHJvbXB0cygpO1xuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuZmluYWxQaGFzZSA9PT0gJ3N3aXRjaCcpIHtcbiAgICAgIGNvbnN0IHN4ID0gdGhpcy53aWR0aCAqIDAuNTQ7XG4gICAgICBjb25zdCB0b3BZID0gdGhpcy5oZWlnaHQgKiAwLjI2O1xuICAgICAgY29uc3QgYm90WSA9IHRoaXMuaGVpZ2h0ICogMC43NjtcbiAgICAgIGlmIChNYXRoLmFicyh4IC0gc3gpIDw9IDY1ICYmIHkgPj0gdG9wWSAtIDMwICYmIHkgPD0gYm90WSArIDMwKSB7XG4gICAgICAgIHRoaXMucG9ydGFsU3dpdGNoR3JhYmJlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuY2FudmFzLnNldFBvaW50ZXJDYXB0dXJlPy4ocG9pbnRlcklkKTtcbiAgICAgICAgc291bmQucGxheSgndWlfY2xpY2snLCAwLjUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlRmluYWxQb2ludGVyTW92ZSh4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdnZWFyJyAmJiB0aGlzLmdlYXJSb3RhdGluZykge1xuICAgICAgY29uc3QgYyA9IHRoaXMuZ2V0TWFpblNoYWZ0KCk7XG4gICAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKHkgLSBjLnksIHggLSBjLngpO1xuICAgICAgY29uc3QgZGVsdGEgPSB0aGlzLm5vcm1hbGl6ZUFuZ2xlKGFuZyAtIHRoaXMubGFzdFBvaW50ZXJBbmdsZSk7XG4gICAgICB0aGlzLmxhc3RQb2ludGVyQW5nbGUgPSBhbmc7XG4gICAgICB0aGlzLnJvdGF0ZUdlYXJCeShkZWx0YSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdzY3Jld3MnICYmIHRoaXMuYWN0aXZlU2NyZXdJZCAhPT0gbnVsbCkge1xuICAgICAgY29uc3Qgc2MgPSB0aGlzLnNjcmV3cy5maW5kKChzKSA9PiBzLmlkID09PSB0aGlzLmFjdGl2ZVNjcmV3SWQpO1xuICAgICAgaWYgKHNjKSB7XG4gICAgICAgIGNvbnN0IGFuZyA9IE1hdGguYXRhbjIoeSAtIHNjLnksIHggLSBzYy54KTtcbiAgICAgICAgY29uc3QgZGVsdGEgPSB0aGlzLm5vcm1hbGl6ZUFuZ2xlKGFuZyAtIHRoaXMubGFzdFBvaW50ZXJBbmdsZSk7XG4gICAgICAgIHRoaXMubGFzdFBvaW50ZXJBbmdsZSA9IGFuZztcbiAgICAgICAgaWYgKE1hdGguYWJzKGRlbHRhKSA+IDAuMDAzICYmIE1hdGguYWJzKGRlbHRhKSA8IDEuMikge1xuICAgICAgICAgIHRoaXMudGlnaHRlblNjcmV3KHNjLCBNYXRoLmFicyhkZWx0YSksIE1hdGguc2lnbihkZWx0YSkgfHwgMSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuZmluYWxQaGFzZSA9PT0gJ2xldmVycycgJiYgdGhpcy5hY3RpdmVMZXZlcklkKSB7XG4gICAgICBjb25zdCBsdiA9IHRoaXMubGV2ZXJzLmZpbmQoKGwpID0+IGwuaWQgPT09IHRoaXMuYWN0aXZlTGV2ZXJJZCk7XG4gICAgICBpZiAobHYpIHtcbiAgICAgICAgY29uc3QgdG9wWSA9IHRoaXMuaGVpZ2h0ICogbHYudG9wUnk7XG4gICAgICAgIGNvbnN0IGJvdFkgPSB0aGlzLmhlaWdodCAqIGx2LmJvdFJ5O1xuICAgICAgICBsdi52YWx1ZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsICh5IC0gdG9wWSkgLyAoYm90WSAtIHRvcFkpKSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdjcmFuaycgJiYgdGhpcy5jcmFua1R1cm5pbmcpIHtcbiAgICAgIHRoaXMudHVybkNyYW5rRnJvbVBvaW50ZXIoeCwgeSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdkaWFsJyAmJiB0aGlzLmRpYWxUdXJuaW5nKSB7XG4gICAgICBjb25zdCBiYXkgPSB0aGlzLmdldFJlZ3VsYXRvckJheSgpO1xuICAgICAgY29uc3QgYW5nID0gTWF0aC5hdGFuMih5IC0gYmF5LnksIHggLSBiYXkueCk7XG4gICAgICBjb25zdCBkZWx0YSA9IHRoaXMubm9ybWFsaXplQW5nbGUoYW5nIC0gdGhpcy5sYXN0UG9pbnRlckFuZ2xlKTtcbiAgICAgIHRoaXMubGFzdFBvaW50ZXJBbmdsZSA9IGFuZztcbiAgICAgIGlmIChNYXRoLmFicyhkZWx0YSkgPCAxLjEpIHRoaXMuYWRqdXN0RGlhbChkZWx0YSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdzd2l0Y2gnICYmIHRoaXMucG9ydGFsU3dpdGNoR3JhYmJlZCkge1xuICAgICAgY29uc3QgdG9wWSA9IHRoaXMuaGVpZ2h0ICogMC4yNjtcbiAgICAgIGNvbnN0IGJvdFkgPSB0aGlzLmhlaWdodCAqIDAuNzY7XG4gICAgICB0aGlzLnBvcnRhbFN3aXRjaFZhbCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsICh5IC0gdG9wWSkgLyAoYm90WSAtIHRvcFkpKSk7XG4gICAgICBpZiAodGhpcy5wb3J0YWxTd2l0Y2hWYWwgPj0gMC45NCkge1xuICAgICAgICB0aGlzLnBvcnRhbFN3aXRjaFZhbCA9IDE7XG4gICAgICAgIHRoaXMucG9ydGFsU3dpdGNoR3JhYmJlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmZpbmFsUGhhc2UgPSAnZG9uZSc7XG4gICAgICAgIHNvdW5kLnBsYXkoJ3RpbWVfcG9ydGFsJywgMC45KTtcbiAgICAgICAgdGhpcy5zcGF3blNwYXJrcyh0aGlzLndpZHRoICogMC41NCwgdGhpcy5oZWlnaHQgKiAwLjUyLCAzNik7XG4gICAgICAgIHRoaXMudXBkYXRlUHJvbXB0cygpO1xuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICBpZiAodGhpcy5hY3RpdmUpIGdhbWVTdGF0ZS5jb21wbGV0ZVJlcGFpcignZmluYWwnKTtcbiAgICAgICAgfSwgMTA1MCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVGaW5hbFBvaW50ZXJVcCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5maW5hbFBoYXNlID09PSAnZ2VhcicgJiYgdGhpcy5nZWFyUm90YXRpbmcpIHtcbiAgICAgIHRoaXMuZ2VhclJvdGF0aW5nID0gZmFsc2U7XG4gICAgICBpZiAodGhpcy5pc0dlYXJBbGlnbmVkKCkpIHRoaXMuc2VhdEFsaWduZWRHZWFyKCk7XG4gICAgICBlbHNlIHRoaXMuc2hvd0ZlZWRiYWNrKCdLZWVwIHR1cm5pbmcgdW50aWwgdGhlIGNyaW1zb24gYXJyb3cgbGluZXMgdXAgd2l0aCB0aGUgdG9wIG5vdGNoIScpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5maW5hbFBoYXNlID09PSAnc2NyZXdzJykge1xuICAgICAgdGhpcy5hY3RpdmVTY3Jld0lkID0gbnVsbDtcbiAgICAgIHRoaXMuc2NyZXdBY3Rpb24gPSAnbm9uZSc7XG4gICAgfSBlbHNlIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdsZXZlcnMnICYmIHRoaXMuYWN0aXZlTGV2ZXJJZCkge1xuICAgICAgY29uc3QgbHYgPSB0aGlzLmxldmVycy5maW5kKChsKSA9PiBsLmlkID09PSB0aGlzLmFjdGl2ZUxldmVySWQpO1xuICAgICAgdGhpcy5hY3RpdmVMZXZlcklkID0gbnVsbDtcbiAgICAgIGlmIChsdiAmJiBNYXRoLmFicyhsdi52YWx1ZSAtIGx2LnRhcmdldFZhbHVlKSA8PSBsdi50b2xlcmFuY2UpIHtcbiAgICAgICAgbHYudmFsdWUgPSBsdi50YXJnZXRWYWx1ZTtcbiAgICAgICAgbHYubG9ja2VkID0gdHJ1ZTtcbiAgICAgICAgc291bmQucGxheSgnbGV2ZXJfY2x1bmsnLCAwLjg1KTtcbiAgICAgICAgdGhpcy5zcGF3blNwYXJrcyhcbiAgICAgICAgICB0aGlzLndpZHRoICogbHYucngsXG4gICAgICAgICAgdGhpcy5oZWlnaHQgKiAobHYudG9wUnkgKyAobHYuYm90UnkgLSBsdi50b3BSeSkgKiBsdi52YWx1ZSksXG4gICAgICAgICAgMTJcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKHRoaXMubGV2ZXJzLmV2ZXJ5KChsKSA9PiBsLmxvY2tlZCkpIHtcbiAgICAgICAgICB0aGlzLmZpbmFsUGhhc2UgPSAnY3JhbmsnO1xuICAgICAgICAgIHRoaXMuY3JhbmtUb3RhbFJhZCA9IDA7XG4gICAgICAgICAgdGhpcy50YXJnZXRDcmFua1JhZCA9IE1hdGguUEkgKiAyICogMjtcbiAgICAgICAgICB0aGlzLnNob3dGZWVkYmFjaygnQWxsIDMgbGV2ZXJzIGxvY2tlZCEgTm93IHR1cm4gdGhlIEJyYXNzIENyYW5rIGluIGNpcmNsZXMgKDIgZnVsbCB0dXJucykhJyk7XG4gICAgICAgICAgdGhpcy51cGRhdGVQcm9tcHRzKCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAobHYpIHtcbiAgICAgICAgdGhpcy5zaG93RmVlZGJhY2soYFNsaWRlIHRoZSAke2x2LmxhYmVsfSBsZXZlciByaWdodCBvbnRvIGl0cyBnbG93aW5nIGdvbGRlbiBcIiR7bHYudGFyZ2V0TGFiZWx9XCIgbWFyayFgKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuZmluYWxQaGFzZSA9PT0gJ2NyYW5rJykge1xuICAgICAgdGhpcy5jcmFua1R1cm5pbmcgPSBmYWxzZTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuZmluYWxQaGFzZSA9PT0gJ2RpYWwnKSB7XG4gICAgICB0aGlzLmRpYWxUdXJuaW5nID0gZmFsc2U7XG4gICAgfSBlbHNlIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdzd2l0Y2gnKSB7XG4gICAgICB0aGlzLnBvcnRhbFN3aXRjaEdyYWJiZWQgPSBmYWxzZTtcbiAgICAgIGlmICh0aGlzLnBvcnRhbFN3aXRjaFZhbCA8IDAuOTQpIHtcbiAgICAgICAgdGhpcy5wb3J0YWxTd2l0Y2hWYWwgPSBNYXRoLm1heCgwLCB0aGlzLnBvcnRhbFN3aXRjaFZhbCAtIDAuMTUpO1xuICAgICAgICB0aGlzLnNob3dGZWVkYmFjaygnUHVsbCB0aGUgTWFzdGVyIFBvcnRhbCBTd2l0Y2ggYWxsIHRoZSB3YXkgZG93biB0byB0aGUgMjAyNiBsYXRjaCEnKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PSBLRVlCT0FSRCBGQUxMQkFDSyAoQ2hyb21lYm9vayBBY2Nlc3NpYmlsaXR5KSA9PT09PT09PT09PT09PT09PT09PVxuXG4gIHByaXZhdGUgb25LZXlEb3duKGU6IEtleWJvYXJkRXZlbnQpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlKSByZXR1cm47XG4gICAgaWYgKFsnQXJyb3dMZWZ0JywgJ0Fycm93UmlnaHQnLCAnQXJyb3dVcCcsICdBcnJvd0Rvd24nLCAnU3BhY2UnLCAnS2V5UScsICdLZXlFJ10uaW5jbHVkZXMoZS5jb2RlKSkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIH1cbiAgICB0aGlzLmtleXNIZWxkLmFkZChlLmNvZGUpO1xuXG4gICAgaWYgKFxuICAgICAgKHRoaXMubW9kZSA9PT0gJ2dlYXInICYmIHRoaXMuZ2VhclN0ZXAgPT09ICdhbGlnbicpIHx8XG4gICAgICAodGhpcy5tb2RlID09PSAnZmluYWwnICYmIHRoaXMuZmluYWxQaGFzZSA9PT0gJ2dlYXInKVxuICAgICkge1xuICAgICAgaWYgKChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnRW50ZXInKSAmJiB0aGlzLmlzR2VhckFsaWduZWQoKSkge1xuICAgICAgICB0aGlzLnNlYXRBbGlnbmVkR2VhcigpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlS2V5Ym9hcmQoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChcbiAgICAgICh0aGlzLm1vZGUgPT09ICdnZWFyJyAmJiB0aGlzLmdlYXJTdGVwID09PSAnYWxpZ24nKSB8fFxuICAgICAgKHRoaXMubW9kZSA9PT0gJ2ZpbmFsJyAmJiB0aGlzLmZpbmFsUGhhc2UgPT09ICdnZWFyJylcbiAgICApIHtcbiAgICAgIGlmICh0aGlzLmtleXNIZWxkLmhhcygnS2V5UScpIHx8IHRoaXMua2V5c0hlbGQuaGFzKCdBcnJvd0xlZnQnKSkgdGhpcy5yb3RhdGVHZWFyQnkoLTIuMCAqIGR0KTtcbiAgICAgIGlmICh0aGlzLmtleXNIZWxkLmhhcygnS2V5RScpIHx8IHRoaXMua2V5c0hlbGQuaGFzKCdBcnJvd1JpZ2h0JykpIHRoaXMucm90YXRlR2VhckJ5KDIuMCAqIGR0KTtcbiAgICB9IGVsc2UgaWYgKFxuICAgICAgKHRoaXMubW9kZSA9PT0gJ2dlYXInICYmIHRoaXMuZ2VhclN0ZXAgPT09ICdjcmFuaycpIHx8XG4gICAgICAodGhpcy5tb2RlID09PSAnY3JhbmsnICYmIHRoaXMuY3JhbmtTdGVwID09PSAndHVybicpIHx8XG4gICAgICAodGhpcy5tb2RlID09PSAnZmluYWwnICYmIHRoaXMuZmluYWxQaGFzZSA9PT0gJ2NyYW5rJylcbiAgICApIHtcbiAgICAgIGlmICh0aGlzLmtleXNIZWxkLmhhcygnQXJyb3dSaWdodCcpIHx8IHRoaXMua2V5c0hlbGQuaGFzKCdLZXlFJykpIHtcbiAgICAgICAgdGhpcy5hZHZhbmNlQ3JhbmsoMy4wICogZHQsIDEpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoXG4gICAgICAodGhpcy5tb2RlID09PSAncmVndWxhdG9yJyAmJiB0aGlzLnJlZ1N0ZXAgPT09ICdkaWFsJykgfHxcbiAgICAgICh0aGlzLm1vZGUgPT09ICdmaW5hbCcgJiYgdGhpcy5maW5hbFBoYXNlID09PSAnZGlhbCcpXG4gICAgKSB7XG4gICAgICBpZiAodGhpcy5rZXlzSGVsZC5oYXMoJ0Fycm93TGVmdCcpIHx8IHRoaXMua2V5c0hlbGQuaGFzKCdLZXlRJykpIHRoaXMuYWRqdXN0RGlhbCgtMS42ICogZHQpO1xuICAgICAgaWYgKHRoaXMua2V5c0hlbGQuaGFzKCdBcnJvd1JpZ2h0JykgfHwgdGhpcy5rZXlzSGVsZC5oYXMoJ0tleUUnKSkgdGhpcy5hZGp1c3REaWFsKDEuNiAqIGR0KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNob3dGZWVkYmFjayhtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuZmVlZGJhY2tNc2cgPSBtc2c7XG4gICAgdGhpcy5mZWVkYmFja1RpbWVyID0gNC40O1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQcm9tcHRzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLm1vZGUgPT09ICdnZWFyJykge1xuICAgICAgdGhpcy50aXRsZUVsLnRleHRDb250ZW50ID0gJ0NoYXB0ZXIgMSBSZXBhaXIgXHUyMDE0IFByaW1hcnkgQnJhc3MgR2Vhcic7XG4gICAgICBpZiAodGhpcy5nZWFyU3RlcCA9PT0gJ2RyYWcnKSB7XG4gICAgICAgIHRoaXMuc3RlcFBpbGwudGV4dENvbnRlbnQgPSAnU3RlcCAxLzM6IFBsYWNlIEJyYXNzIEdlYXIgb24gQ2VudGVyIFNoYWZ0JztcbiAgICAgICAgdGhpcy5oaW50RWwudGV4dENvbnRlbnQgPVxuICAgICAgICAgICdEcmFnIChvciBjbGljayB0byBncmFiLCBtb3ZlLCBhbmQgY2xpY2sgdG8gZHJvcCkgdGhlIEJyYXNzIEdlYXIgb250byB0aGUgaGV4YWdvbmFsIENlbnRlciBTaGFmdC4nO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmdlYXJTdGVwID09PSAnYWxpZ24nKSB7XG4gICAgICAgIHRoaXMuc3RlcFBpbGwudGV4dENvbnRlbnQgPSAnU3RlcCAyLzM6IFJvdGF0ZSBHZWFyIHRvIEFsaWduIE1hcmtzJztcbiAgICAgICAgdGhpcy5oaW50RWwudGV4dENvbnRlbnQgPVxuICAgICAgICAgICdEcmFnIGluIGFuIGFyYyBhcm91bmQgdGhlIGdlYXIgdW50aWwgdGhlIGNyaW1zb24gYXJyb3cgbWVldHMgdGhlIHRvcCBicmFzcyBub3RjaCwgdGhlbiByZWxlYXNlLic7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuZ2VhclN0ZXAgPT09ICdjcmFuaycpIHtcbiAgICAgICAgdGhpcy5zdGVwUGlsbC50ZXh0Q29udGVudCA9ICdTdGVwIDMvMzogVHVybiBUZXN0IENyYW5rICgyIENpcmNsZXMpJztcbiAgICAgICAgdGhpcy5oaW50RWwudGV4dENvbnRlbnQgPVxuICAgICAgICAgICdHcmFiIHRoZSByaWdodC1oYW5kIHRlc3QgY3JhbmsgYW5kIG1vdmUgeW91ciBwb2ludGVyIGluIGNpcmNsZXMgdG8gc3BpbiB0aGUgZHJpdmUgdHJhaW4uJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc3RlcFBpbGwudGV4dENvbnRlbnQgPSAnUHJpbWFyeSBHZWFyIEluc3RhbGxlZCEnO1xuICAgICAgICB0aGlzLmhpbnRFbC50ZXh0Q29udGVudCA9ICdUaGUgUHJpbWFyeSBCcmFzcyBHZWFyIGlzIHR1cm5pbmcgc21vb3RobHkhJztcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJ3NjcmV3cycpIHtcbiAgICAgIGNvbnN0IGRvbmUgPSB0aGlzLnNjcmV3cy5maWx0ZXIoKHMpID0+IHMudGlnaHRlbmVkKS5sZW5ndGg7XG4gICAgICB0aGlzLnRpdGxlRWwudGV4dENvbnRlbnQgPSAnQ2hhcHRlciAyIFJlcGFpciBcdTIwMTQgRmFzdGVuIEJyYXNzIFNjcmV3cyc7XG4gICAgICB0aGlzLnN0ZXBQaWxsLnRleHRDb250ZW50ID0gYFNjcmV3cyBUaWdodGVuZWQ6ICR7ZG9uZX0gLyA0YDtcbiAgICAgIHRoaXMuaGludEVsLnRleHRDb250ZW50ID1cbiAgICAgICAgJ0RyYWcgKG9yIGNsaWNrLWdyYWIvY2xpY2stZHJvcCkgZWFjaCBCcmFzcyBTY3JldyBpbnRvIGEgY29ybmVyIGhvbGUsIHRoZW4gY2lyY2xlIHlvdXIgcG9pbnRlciBhcm91bmQgZWFjaCBzY3JldyBoZWFkIHRvIHRpZ2h0ZW4gaXQhJztcbiAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJ2NyYW5rJykge1xuICAgICAgdGhpcy50aXRsZUVsLnRleHRDb250ZW50ID0gJ0NoYXB0ZXIgMyBSZXBhaXIgXHUyMDE0IEF0dGFjaCAmIFR1cm4gQ3JhbmsgSGFuZGxlJztcbiAgICAgIGlmICh0aGlzLmNyYW5rU3RlcCA9PT0gJ2RyYWcnKSB7XG4gICAgICAgIHRoaXMuc3RlcFBpbGwudGV4dENvbnRlbnQgPSAnU3RlcCAxLzI6IEZpdCBDcmFuayBIYW5kbGUgb250byBTcGluZGxlJztcbiAgICAgICAgdGhpcy5oaW50RWwudGV4dENvbnRlbnQgPVxuICAgICAgICAgICdEcmFnIChvciBjbGljay1ncmFiL2NsaWNrLWRyb3ApIHRoZSBCcmFzcyBDcmFuayBIYW5kbGUgb250byB0aGUgc3F1YXJlIGRyaXZlIHNwaW5kbGUgb24gdGhlIHJpZ2h0Lic7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuY3JhbmtTdGVwID09PSAndHVybicpIHtcbiAgICAgICAgdGhpcy5zdGVwUGlsbC50ZXh0Q29udGVudCA9ICdTdGVwIDIvMjogUGh5c2ljYWxseSBUdXJuIENyYW5rICg0IEZ1bGwgQ2lyY2xlcyknO1xuICAgICAgICB0aGlzLmhpbnRFbC50ZXh0Q29udGVudCA9XG4gICAgICAgICAgJ0dyYWIgdGhlIGNyYW5rIGdyaXAgYW5kIG1vdmUgeW91ciBwb2ludGVyIGluIGZ1bGwgY2lyY2xlcyBhcm91bmQgdGhlIHBpdm90XHUyMDE0ZXZlcnkgZ2VhciByb3RhdGVzIGRpcmVjdGx5IHdpdGggeW91ciBoYW5kISc7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnN0ZXBQaWxsLnRleHRDb250ZW50ID0gJ0ZseXdoZWVsIFBvd2VyZWQhJztcbiAgICAgICAgdGhpcy5oaW50RWwudGV4dENvbnRlbnQgPSAnVGhlIEJyYXNzIENyYW5rIEhhbmRsZSBhbmQgZ2VhciB0cmFpbiBhcmUgcnVubmluZyBpbiBoYXJtb255ISc7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLm1vZGUgPT09ICdyZWd1bGF0b3InKSB7XG4gICAgICB0aGlzLnRpdGxlRWwudGV4dENvbnRlbnQgPSAnQ2hhcHRlciA0IFJlcGFpciBcdTIwMTQgQmFsYW5jZSBQb3dlciBSZWd1bGF0b3InO1xuICAgICAgaWYgKHRoaXMucmVnU3RlcCA9PT0gJ2RyYWcnKSB7XG4gICAgICAgIHRoaXMuc3RlcFBpbGwudGV4dENvbnRlbnQgPSAnU3RlcCAxLzI6IFNlYXQgUG93ZXIgUmVndWxhdG9yIE1vZHVsZSc7XG4gICAgICAgIHRoaXMuaGludEVsLnRleHRDb250ZW50ID1cbiAgICAgICAgICAnRHJhZyAob3IgY2xpY2stZ3JhYi9jbGljay1kcm9wKSB0aGUgUG93ZXIgUmVndWxhdG9yIGZyb20gdGhlIHRyYXkgaW50byB0aGUgZ2xvd2luZyBSZWd1bGF0b3IgQmF5Lic7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMucmVnU3RlcCA9PT0gJ2RpYWwnKSB7XG4gICAgICAgIHRoaXMuc3RlcFBpbGwudGV4dENvbnRlbnQgPSAnU3RlcCAyLzI6IFJvdGF0ZSBEaWFsIGludG8gR29sZGVuIEJhbmQnO1xuICAgICAgICB0aGlzLmhpbnRFbC50ZXh0Q29udGVudCA9XG4gICAgICAgICAgJ0RyYWcgaW4gYW4gYXJjIGFyb3VuZCB0aGUgYnJhc3MgZGlhbCB0byBzdGVlciB0aGUgZW5lcmd5IG5lZWRsZSBpbnRvIHRoZSBHb2xkZW4gWm9uZSAoNjglXHUyMDEzODIlKSBhbmQgaG9sZCBzdGVhZHkhJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc3RlcFBpbGwudGV4dENvbnRlbnQgPSAnVGVtcG9yYWwgRW5lcmd5IFN0YWJpbGl6ZWQhJztcbiAgICAgICAgdGhpcy5oaW50RWwudGV4dENvbnRlbnQgPSAnVGhlIFBvd2VyIFJlZ3VsYXRvciBpcyBob2xkaW5nIHN0ZWFkeSBpbiB0aGUgZ29sZGVuIG9wZXJhdGluZyBiYW5kISc7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVFbC50ZXh0Q29udGVudCA9ICdDaGFwdGVyIDUgXHUyMDE0IEZpbmFsIENhbGlicmF0aW9uOiBCYWNrIHRvIDIwMjYnO1xuICAgICAgY29uc3QgbGFiZWxzOiBSZWNvcmQ8dHlwZW9mIHRoaXMuZmluYWxQaGFzZSwgW3N0cmluZywgc3RyaW5nXT4gPSB7XG4gICAgICAgIGdlYXI6IFsnQ2FsaWJyYXRpb24gMS83OiBBbGlnbiBNYWluIEdlYXInLCAnUm90YXRlIHRoZSBQcmltYXJ5IEdlYXIgYXJvdW5kIGl0cyBjZW50ZXIgdW50aWwgdGhlIGNyaW1zb24gYXJyb3cgbWVldHMgdGhlIHRvcCBub3RjaC4nXSxcbiAgICAgICAgc2NyZXdzOiBbJ0NhbGlicmF0aW9uIDIvNzogVGlnaHRlbiAyIExvb3NlIFNjcmV3cycsICdNb3ZlIHlvdXIgcG9pbnRlciBpbiBjaXJjbGVzIGFyb3VuZCBib3RoIHZpYnJhdGluZyBjb3JuZXIgc2NyZXdzIHVudGlsIGZsdXNoISddLFxuICAgICAgICBsZXZlcnM6IFsnQ2FsaWJyYXRpb24gMy83OiBTZXQgMyBNZWNoYW5pY2FsIExldmVycycsICdEcmFnIGVhY2ggYnJhc3MgbGV2ZXIgYWxvbmcgaXRzIHZlcnRpY2FsIHRyYWNrIG9udG8gaXRzIGdsb3dpbmcgdGFyZ2V0IGRldGVudC4nXSxcbiAgICAgICAgY3Jhbms6IFsnQ2FsaWJyYXRpb24gNC83OiBDcmFuayB0byBCdWlsZCBQb3dlcicsICdUdXJuIHRoZSBCcmFzcyBDcmFuayBpbiAyIGZ1bGwgY2lyY3VsYXIgbW90aW9ucyB0byBjaGFyZ2UgdGhlIHRlbXBvcmFsIGNvaWxzISddLFxuICAgICAgICBkaWFsOiBbJ0NhbGlicmF0aW9uIDUvNzogQmFsYW5jZSBQb3dlciBEaWFsJywgJ1JvdGF0ZSB0aGUgYnJhc3MgUmVndWxhdG9yIERpYWwgdG8gaG9sZCB0aGUgZW5lcmd5IG5lZWRsZSBpbiB0aGUgR29sZGVuIFRhcmdldCBab25lISddLFxuICAgICAgICBjaXBoZXI6IFsnQ2FsaWJyYXRpb24gNi83OiBQaHJhc2Vib29rIENpcGhlciBMb2NrJywgJ0NsaWNrIHRoZSBnbG93aW5nIFBocmFzZWJvb2sgU2VhbCBpbiB0aGUgY2VudGVyIHRvIHVubG9jayB0aGUgZmluYWwgdm9jYWJ1bGFyeSBsb2NrISddLFxuICAgICAgICBzd2l0Y2g6IFsnQ2FsaWJyYXRpb24gNy83OiBQdWxsIE1hc3RlciBQb3J0YWwgU3dpdGNoIScsICdEcmFnIHRoZSBnb2xkZW4gTWFzdGVyIFBvcnRhbCBTd2l0Y2ggYWxsIHRoZSB3YXkgZG93biBpdHMgdHJhY2sgdG8gcmV0dXJuIHRvIDIwMjYhJ10sXG4gICAgICAgIGRvbmU6IFsnUG9ydGFsIHRvIDIwMjYgT3BlbiEnLCAnSG9sZCB0aWdodFx1MjAxNHN0ZXBwaW5nIHRocm91Z2ggdGhlIGdvbGRlbiBjbG9ja3dvcmsgcG9ydGFsIGJhY2sgdG8gMjAyNiEnXSxcbiAgICAgIH07XG4gICAgICB0aGlzLnN0ZXBQaWxsLnRleHRDb250ZW50ID0gbGFiZWxzW3RoaXMuZmluYWxQaGFzZV1bMF07XG4gICAgICB0aGlzLmhpbnRFbC50ZXh0Q29udGVudCA9IGxhYmVsc1t0aGlzLmZpbmFsUGhhc2VdWzFdO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TcGFya3MoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGEgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICBjb25zdCBzcGQgPSA2MCArIE1hdGgucmFuZG9tKCkgKiAxNDA7XG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgeCwgeSxcbiAgICAgICAgdng6IE1hdGguY29zKGEpICogc3BkLFxuICAgICAgICB2eTogTWF0aC5zaW4oYSkgKiBzcGQgLSAyMCxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMC4zNSArIE1hdGgucmFuZG9tKCkgKiAwLjM1LFxuICAgICAgICBzaXplOiAyLjUgKyBNYXRoLnJhbmRvbSgpICogMyxcbiAgICAgICAga2luZDogJ3NwYXJrJyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TdGVhbSh4OiBudW1iZXIsIHk6IG51bWJlciwgY291bnQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIHg6IHggKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAzMCxcbiAgICAgICAgeTogeSArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDE0LFxuICAgICAgICB2eDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMzYsXG4gICAgICAgIHZ5OiAtMzUgLSBNYXRoLnJhbmRvbSgpICogNTIsXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDAuNyArIE1hdGgucmFuZG9tKCkgKiAwLjY1LFxuICAgICAgICBzaXplOiAxMCArIE1hdGgucmFuZG9tKCkgKiAxNCxcbiAgICAgICAga2luZDogJ3N0ZWFtJyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IExPT1AgJiBTSU1VTEFUSU9OID09PT09PT09PT09PT09PT09PT09XG5cbiAgcHJpdmF0ZSBsb29wID0gKHRzOiBudW1iZXIpOiB2b2lkID0+IHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlKSByZXR1cm47XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBNYXRoLm1heCgwLjAwMSwgKHRzIC0gdGhpcy5sYXN0VHMpIC8gMTAwMCkpO1xuICAgIHRoaXMubGFzdFRzID0gdHM7XG5cbiAgICB0aGlzLnVwZGF0ZUtleWJvYXJkKGR0KTtcbiAgICBpZiAodGhpcy5mZWVkYmFja1RpbWVyID4gMCkgdGhpcy5mZWVkYmFja1RpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5mZWVkYmFja1RpbWVyIC0gZHQpO1xuICAgIGlmICh0aGlzLnNoYWtlVGltZXIgPiAwKSB0aGlzLnNoYWtlVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLnNoYWtlVGltZXIgLSBkdCk7XG5cbiAgICAvLyBMaXZlIHJlZ3VsYXRvciBlbmVyZ3kgc3RhYmlsaXphdGlvbiBjaGVja1xuICAgIGNvbnN0IGluRGlhbE1vZGUgPVxuICAgICAgKHRoaXMubW9kZSA9PT0gJ3JlZ3VsYXRvcicgJiYgdGhpcy5yZWdTdGVwID09PSAnZGlhbCcpIHx8XG4gICAgICAodGhpcy5tb2RlID09PSAnZmluYWwnICYmIHRoaXMuZmluYWxQaGFzZSA9PT0gJ2RpYWwnKTtcbiAgICBpZiAoaW5EaWFsTW9kZSkge1xuICAgICAgdGhpcy5kcmlmdFBoYXNlICs9IGR0ICogMS42O1xuICAgICAgLy8gR2VudGxlIG5hdHVyYWwgb3NjaWxsYXRpb24gc28gcGxheWVyIGFjdGl2ZWx5IGJhbGFuY2VzIHRoZSBkaWFsXG4gICAgICBpZiAoIXRoaXMuZGlhbFR1cm5pbmcpIHtcbiAgICAgICAgdGhpcy5lbmVyZ3lMZXZlbCA9IE1hdGgubWF4KFxuICAgICAgICAgIDAuMDgsXG4gICAgICAgICAgTWF0aC5taW4oMC45NSwgdGhpcy5lbmVyZ3lMZXZlbCArIE1hdGguc2luKHRoaXMuZHJpZnRQaGFzZSkgKiAwLjAyNSAqIGR0KVxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuZW5lcmd5TGV2ZWwgPj0gMC42OCAmJiB0aGlzLmVuZXJneUxldmVsIDw9IDAuODIpIHtcbiAgICAgICAgc291bmQucGxheSgnZW5lcmd5X2h1bScsIDAuNDUsIDc1MCk7XG4gICAgICAgIHRoaXMuYmFsYW5jZUhvbGRUaW1lICs9IGR0O1xuICAgICAgICBpZiAodGhpcy5iYWxhbmNlSG9sZFRpbWUgPj0gMS43NSkge1xuICAgICAgICAgIHRoaXMuZGlhbFR1cm5pbmcgPSBmYWxzZTtcbiAgICAgICAgICBzb3VuZC5wbGF5KCdkaXNjb3ZlcicsIDAuODUpO1xuICAgICAgICAgIHNvdW5kLnBsYXkoJ3N0ZWFtX2hpc3MnLCAwLjYpO1xuICAgICAgICAgIGNvbnN0IGJheSA9IHRoaXMuZ2V0UmVndWxhdG9yQmF5KCk7XG4gICAgICAgICAgdGhpcy5zcGF3blNwYXJrcyhiYXkueCwgYmF5LnksIDIyKTtcbiAgICAgICAgICBpZiAodGhpcy5tb2RlID09PSAncmVndWxhdG9yJykge1xuICAgICAgICAgICAgdGhpcy5yZWdTdGVwID0gJ2RvbmUnO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9tcHRzKCk7XG4gICAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgICAgaWYgKHRoaXMuYWN0aXZlKSBnYW1lU3RhdGUuY29tcGxldGVSZXBhaXIoJ3JlZ3VsYXRvcicpO1xuICAgICAgICAgICAgfSwgMTE1MCk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuZmluYWxQaGFzZSA9ICdjaXBoZXInO1xuICAgICAgICAgICAgdGhpcy5zaG93RmVlZGJhY2soJ0VuZXJneSBzdGFiaWxpemVkISBDbGljayB0aGUgZ2xvd2luZyBQaHJhc2Vib29rIENpcGhlciBTZWFsIGluIHRoZSBjZW50ZXIhJyk7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVByb21wdHMoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuYmFsYW5jZUhvbGRUaW1lID0gTWF0aC5tYXgoMCwgdGhpcy5iYWxhbmNlSG9sZFRpbWUgLSBkdCAqIDAuOSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMucGFydGljbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wYXJ0aWNsZXNbaV07XG4gICAgICBwLmxpZmUgKz0gZHQ7XG4gICAgICBpZiAocC5saWZlID49IHAubWF4TGlmZSkge1xuICAgICAgICB0aGlzLnBhcnRpY2xlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgcC54ICs9IHAudnggKiBkdDtcbiAgICAgIHAueSArPSBwLnZ5ICogZHQ7XG4gICAgICBpZiAocC5raW5kID09PSAnc3BhcmsnKSBwLnZ5ICs9IDIyMCAqIGR0O1xuICAgICAgZWxzZSBwLnNpemUgKz0gMTQgKiBkdDtcbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICAgIHRoaXMucmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGhpcy5sb29wKTtcbiAgfTtcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PSBSRU5ERVJJTkcgPT09PT09PT09PT09PT09PT09PT1cblxuICBwcml2YXRlIGRyYXdQcm9jZWR1cmFsR2VhcihcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHJhZGl1czogbnVtYmVyLFxuICAgIHRlZXRoOiBudW1iZXIsXG4gICAgYW5nbGU6IG51bWJlcixcbiAgICBmaWxsOiBzdHJpbmcsXG4gICAgc3Ryb2tlOiBzdHJpbmdcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHgudHJhbnNsYXRlKHgsIHkpO1xuICAgIGN0eC5yb3RhdGUoYW5nbGUpO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjb25zdCBvdXRlclIgPSByYWRpdXMgKyA3O1xuICAgIGNvbnN0IGlubmVyUiA9IHJhZGl1cyAtIDI7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0ZWV0aDsgaSsrKSB7XG4gICAgICBjb25zdCBhMCA9IChpIC8gdGVldGgpICogTWF0aC5QSSAqIDI7XG4gICAgICBjb25zdCBhMSA9ICgoaSArIDAuMzUpIC8gdGVldGgpICogTWF0aC5QSSAqIDI7XG4gICAgICBjb25zdCBhMiA9ICgoaSArIDAuNSkgLyB0ZWV0aCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGNvbnN0IGEzID0gKChpICsgMC44NSkgLyB0ZWV0aCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGlmIChpID09PSAwKSBjdHgubW92ZVRvKE1hdGguY29zKGEwKSAqIGlubmVyUiwgTWF0aC5zaW4oYTApICogaW5uZXJSKTtcbiAgICAgIGVsc2UgY3R4LmxpbmVUbyhNYXRoLmNvcyhhMCkgKiBpbm5lclIsIE1hdGguc2luKGEwKSAqIGlubmVyUik7XG4gICAgICBjdHgubGluZVRvKE1hdGguY29zKGExKSAqIG91dGVyUiwgTWF0aC5zaW4oYTEpICogb3V0ZXJSKTtcbiAgICAgIGN0eC5saW5lVG8oTWF0aC5jb3MoYTIpICogb3V0ZXJSLCBNYXRoLnNpbihhMikgKiBvdXRlclIpO1xuICAgICAgY3R4LmxpbmVUbyhNYXRoLmNvcyhhMykgKiBpbm5lclIsIE1hdGguc2luKGEzKSAqIGlubmVyUik7XG4gICAgfVxuICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICBjdHguZmlsbFN0eWxlID0gZmlsbDtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5saW5lV2lkdGggPSAyLjI7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gc3Ryb2tlO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKDAsIDAsIHJhZGl1cyAqIDAuNjIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyMxYjExMGInO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gZmlsbDtcbiAgICBjdHgubGluZVdpZHRoID0gNjtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgY29uc3QgYSA9IChpICogTWF0aC5QSSkgLyAyO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbygwLCAwKTtcbiAgICAgIGN0eC5saW5lVG8oTWF0aC5jb3MoYSkgKiByYWRpdXMgKiAwLjYyLCBNYXRoLnNpbihhKSAqIHJhZGl1cyAqIDAuNjIpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYygwLCAwLCByYWRpdXMgKiAwLjIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbFN0eWxlID0gc3Ryb2tlO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0JyYXNzU2NyZXcoc2M6IFNjcmV3U3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICBjb25zdCBwcm9ncmVzcyA9IE1hdGgubWluKDEsIHNjLnR1cm5zUmFkIC8gc2MudGFyZ2V0UmFkKTtcbiAgICBjb25zdCBzY2FsZSA9IHNjLnBsYWNlZCA/IDEuMTUgLSBwcm9ncmVzcyAqIDAuMjUgOiAxLjA1O1xuICAgIGNvbnN0IHIgPSAyMCAqIHNjYWxlO1xuXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHgudHJhbnNsYXRlKHNjLngsIHNjLnkpO1xuXG4gICAgLy8gQ2lyY3VsYXIgdGlnaHRlbmluZyBndWlkZSByaW5nIHdoZW4gcGxhY2VkIGFuZCB1bnRpZ2h0ZW5lZFxuICAgIGlmIChzYy5wbGFjZWQgJiYgIXNjLnRpZ2h0ZW5lZCkge1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYygwLCAwLCAzMiwgLU1hdGguUEkgLyAyLCAtTWF0aC5QSSAvIDIgKyBNYXRoLlBJICogMiAqIHByb2dyZXNzKTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjNWVlODhiJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSA0O1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKDAsIDAsIDMyLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgyNDIsIDE5MywgOTAsIDAuNDUpJztcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbNSwgNV0pO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguc2V0TGluZURhc2goW10pO1xuICAgIH1cblxuICAgIGN0eC5yb3RhdGUoc2MuYW5nbGUpO1xuICAgIGlmICghc2MudGlnaHRlbmVkKSB7XG4gICAgICBjdHguc2hhZG93Q29sb3IgPSAncmdiYSgwLDAsMCwwLjYpJztcbiAgICAgIGN0eC5zaGFkb3dCbHVyID0gMTAgKiAoMSAtIHByb2dyZXNzKTtcbiAgICAgIGN0eC5zaGFkb3dPZmZzZXRZID0gNSAqICgxIC0gcHJvZ3Jlc3MpO1xuICAgIH1cblxuICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoLTUsIC01LCAyLCAwLCAwLCByKTtcbiAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAnI2ZmZjBiOCcpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNTUsICcjZDY5ZDNiJyk7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJyM3YTRlMTUnKTtcbiAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYygwLCAwLCByLCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHgubGluZVdpZHRoID0gMi41O1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IHNjLnRpZ2h0ZW5lZCA/ICcjNWVlODhiJyA6ICcjMmQxYTBiJztcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBTY3JldyBzbG90XG4gICAgY3R4LnNoYWRvd0JsdXIgPSAwO1xuICAgIGN0eC5zaGFkb3dPZmZzZXRZID0gMDtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzNjMjIwYyc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDQuNTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbygtciAqIDAuNzIsIDApO1xuICAgIGN0eC5saW5lVG8ociAqIDAuNzIsIDApO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Q3JhbmtBc3NlbWJseShpbnRlcmFjdGl2ZTogYm9vbGVhbiwgc2hvd0luc3RhbGxlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgIGNvbnN0IHAgPSB0aGlzLmdldENyYW5rUGl2b3QoKTtcbiAgICBjb25zdCBwcm9ncmVzcyA9IE1hdGgubWluKDEsIHRoaXMuY3JhbmtUb3RhbFJhZCAvIHRoaXMudGFyZ2V0Q3JhbmtSYWQpO1xuXG4gICAgLy8gU3F1YXJlIHNwaW5kbGUgc29ja2V0XG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYyhwLngsIHAueSwgMjgsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyMyNDE1MGMnO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDM7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gaW50ZXJhY3RpdmUgPyAnI2YyYzE1YScgOiAnIzhhNWQyMic7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjYzk5MjNiJztcbiAgICBjdHguZmlsbFJlY3QocC54IC0gMTAsIHAueSAtIDEwLCAyMCwgMjApO1xuICAgIGN0eC5zdHJva2VSZWN0KHAueCAtIDEwLCBwLnkgLSAxMCwgMjAsIDIwKTtcblxuICAgIGlmIChzaG93SW5zdGFsbGVkKSB7XG4gICAgICBpZiAoaW50ZXJhY3RpdmUpIHtcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHguYXJjKHAueCwgcC55LCBwLmFybUxlbiArIDE0LCAtTWF0aC5QSSAvIDIsIC1NYXRoLlBJIC8gMiArIE1hdGguUEkgKiAyICogcHJvZ3Jlc3MpO1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzVlZTg4Yic7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSA1O1xuICAgICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHguYXJjKHAueCwgcC55LCBwLmFybUxlbiArIDE0LCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDI0MiwgMTkzLCA5MCwgMC4zOCknO1xuICAgICAgICBjdHguc2V0TGluZURhc2goWzcsIDZdKTtcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgICAgY3R4LnNldExpbmVEYXNoKFtdKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgaHggPSBwLnggKyBNYXRoLmNvcyh0aGlzLmNyYW5rQW5nbGUpICogcC5hcm1MZW47XG4gICAgICBjb25zdCBoeSA9IHAueSArIE1hdGguc2luKHRoaXMuY3JhbmtBbmdsZSkgKiBwLmFybUxlbjtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjZDhhMjQ1JztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAxMztcbiAgICAgIGN0eC5saW5lQ2FwID0gJ3JvdW5kJztcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8ocC54LCBwLnkpO1xuICAgICAgY3R4LmxpbmVUbyhoeCwgaHkpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKGh4LCBoeSwgMTksIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBpbnRlcmFjdGl2ZSA/ICcjOGYyYzM0JyA6ICcjNjUyMjI4JztcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjZjRkMTgyJztcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZjRkZmI0JztcbiAgICAgIGN0eC5mb250ID0gJzcwMCAxM3B4IFNwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZic7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICBjdHguZmlsbFRleHQoYENSQU5LICR7TWF0aC5yb3VuZChwcm9ncmVzcyAqIDEwMCl9JWAsIHAueCwgcC55ICsgcC5hcm1MZW4gKyAzNik7XG4gICAgfSBlbHNlIHtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2Y0ZGZiNCc7XG4gICAgICBjdHguZm9udCA9ICc3MDAgMTNweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgY3R4LmZpbGxUZXh0KCdEUklWRSBTUElORExFJywgcC54LCBwLnkgKyA0Nik7XG4gICAgfVxuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdFbmVyZ3lHYXVnZSh4OiBudW1iZXIsIHk6IG51bWJlciwgcjogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYyh4LCB5LCByLCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjZjNlNWM3JztcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5saW5lV2lkdGggPSA1O1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjYzk5MjNiJztcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBHb2xkZW4gVGFyZ2V0IEJhbmQgKDAuNjguLjAuODIpXG4gICAgY29uc3Qgc3RhcnRBID0gTWF0aC5QSSAqIDAuNzUgKyAwLjY4ICogTWF0aC5QSSAqIDEuNTtcbiAgICBjb25zdCBlbmRBID0gTWF0aC5QSSAqIDAuNzUgKyAwLjgyICogTWF0aC5QSSAqIDEuNTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYyh4LCB5LCByIC0gOSwgc3RhcnRBLCBlbmRBKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzM4YTg1Yyc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDEwO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIC8vIE5lZWRsZVxuICAgIGNvbnN0IG5lZWRsZUEgPSBNYXRoLlBJICogMC43NSArIHRoaXMuZW5lcmd5TGV2ZWwgKiBNYXRoLlBJICogMS41O1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKHgsIHkpO1xuICAgIGN0eC5saW5lVG8oeCArIE1hdGguY29zKG5lZWRsZUEpICogKHIgLSAxMiksIHkgKyBNYXRoLnNpbihuZWVkbGVBKSAqIChyIC0gMTIpKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzhiMWUyNic7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDMuNTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYyh4LCB5LCA2LCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjMmQxYzBkJztcbiAgICBjdHguZmlsbCgpO1xuXG4gICAgLy8gSG9sZCBzdGFiaWxpemF0aW9uIHJpbmdcbiAgICBpZiAodGhpcy5iYWxhbmNlSG9sZFRpbWUgPiAwKSB7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKHgsIHksIHIgKyA4LCAtTWF0aC5QSSAvIDIsIC1NYXRoLlBJIC8gMiArIE1hdGguUEkgKiAyICogTWF0aC5taW4oMSwgdGhpcy5iYWxhbmNlSG9sZFRpbWUgLyAxLjc1KSk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzVlZTg4Yic7XG4gICAgICBjdHgubGluZVdpZHRoID0gNDtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG5cbiAgICBjdHguZmlsbFN0eWxlID0gJyNmNmUxYjInO1xuICAgIGN0eC5mb250ID0gJzcwMCAxMnB4IFNwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZic7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgIGN0eC5maWxsVGV4dChgT1VUUFVUICR7TWF0aC5yb3VuZCh0aGlzLmVuZXJneUxldmVsICogMTAwKX0lYCwgeCwgeSArIHIgKyAyNCk7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyKCk6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgIGNvbnN0IHcgPSB0aGlzLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLmhlaWdodDtcblxuICAgIGN0eC5zYXZlKCk7XG4gICAgaWYgKHRoaXMuc2hha2VUaW1lciA+IDApIHtcbiAgICAgIGN0eC50cmFuc2xhdGUoKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNiwgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNik7XG4gICAgfVxuXG4gICAgLy8gQmFja2dyb3VuZCBicmFzcyBob3VzaW5nXG4gICAgY29uc3QgYmdHcmFkID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KHcgKiAwLjU0LCBoICogMC41LCA0MCwgdyAqIDAuNTQsIGggKiAwLjUsIHcgKiAwLjY1KTtcbiAgICBiZ0dyYWQuYWRkQ29sb3JTdG9wKDAsICcjMzYyMzE1Jyk7XG4gICAgYmdHcmFkLmFkZENvbG9yU3RvcCgxLCAnIzE0MGMwOCcpO1xuICAgIGN0eC5maWxsU3R5bGUgPSBiZ0dyYWQ7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuXG4gICAgLy8gQ29wcGVyIHBpcGVzXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJyM5YTViMzInO1xuICAgIGN0eC5saW5lV2lkdGggPSAxMjtcbiAgICBjdHgubGluZUNhcCA9ICdyb3VuZCc7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8odyAqIDAuMjUsIGggKiAwLjEzKTtcbiAgICBjdHgubGluZVRvKHcgKiAwLjgyLCBoICogMC4xMyk7XG4gICAgY3R4Lm1vdmVUbyh3ICogMC4yNSwgaCAqIDAuODkpO1xuICAgIGN0eC5saW5lVG8odyAqIDAuODIsIGggKiAwLjg5KTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBTYXRjaGVsIFRyYXkgKHNob3duIGluIG1vZGVzIDEtNClcbiAgICBpZiAodGhpcy5tb2RlICE9PSAnZmluYWwnKSB7XG4gICAgICBjb25zdCB0cmF5VyA9IE1hdGgubWF4KDEyNSwgdyAqIDAuMik7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjAsIDEyLCA3LCAwLjg0KSc7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2M5OTIzYic7XG4gICAgICBjdHgubGluZVdpZHRoID0gMjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5yb3VuZFJlY3QoMTQsIDIyLCB0cmF5VywgaCAtIDQ0LCAxMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gJyNlY2M1NmYnO1xuICAgICAgY3R4LmZvbnQgPSAnNzAwIDEzcHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJztcbiAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgIGN0eC5maWxsVGV4dCgnU0FUQ0hFTCBUUkFZJywgMTQgKyB0cmF5VyAvIDIsIDQ2KTtcbiAgICB9XG5cbiAgICBjb25zdCBjZW50ZXIgPSB0aGlzLmdldE1haW5TaGFmdCgpO1xuICAgIGNvbnN0IGdlYXJSID0gdGhpcy5nZXRHZWFyUmFkaXVzKCk7XG5cbiAgICAvLyBNb2RlLXNwZWNpZmljIHdvcmtzcGFjZSByZW5kZXJpbmdcbiAgICBpZiAodGhpcy5tb2RlID09PSAnZ2VhcicgfHwgdGhpcy5tb2RlID09PSAnY3JhbmsnKSB7XG4gICAgICAvLyBDaGFtYmVyICYgbWVzaGVkIGdlYXJzXG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKGNlbnRlci54LCBjZW50ZXIueSwgTWF0aC5taW4odyAqIDAuMjMsIGggKiAwLjM5KSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjMTgwZjA5JztcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHgubGluZVdpZHRoID0gNTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjYTQ3MDI4JztcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgY29uc3QgbWVzaGVkQW5nbGUgPSAtdGhpcy5nZWFyQW5nbGUgKiAxLjE1O1xuICAgICAgdGhpcy5kcmF3UHJvY2VkdXJhbEdlYXIoY2VudGVyLngsIGNlbnRlci55IC0gZ2VhclIgKiAxLjQyLCA0MCwgMTAsIG1lc2hlZEFuZ2xlLCAnI2I4ODIzMicsICcjNWIzYjEyJyk7XG4gICAgICB0aGlzLmRyYXdQcm9jZWR1cmFsR2VhcihjZW50ZXIueCArIGdlYXJSICogMS4zMiwgY2VudGVyLnkgKyBnZWFyUiAqIDAuNSwgMzQsIDksIC1tZXNoZWRBbmdsZSAqIDEuMSwgJyNhOTc1MmEnLCAnIzUzMzUxMCcpO1xuXG4gICAgICAvLyBIZXhhZ29uYWwgY2VudGVyIHNoYWZ0XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY7IGkrKykge1xuICAgICAgICBjb25zdCBhID0gKGkgKiBNYXRoLlBJKSAvIDMgLSBNYXRoLlBJIC8gNjtcbiAgICAgICAgY29uc3QgcHggPSBjZW50ZXIueCArIE1hdGguY29zKGEpICogMTk7XG4gICAgICAgIGNvbnN0IHB5ID0gY2VudGVyLnkgKyBNYXRoLnNpbihhKSAqIDE5O1xuICAgICAgICBpZiAoaSA9PT0gMCkgY3R4Lm1vdmVUbyhweCwgcHkpO1xuICAgICAgICBlbHNlIGN0eC5saW5lVG8ocHgsIHB5KTtcbiAgICAgIH1cbiAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2M4OWI0OSc7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyMyZDFjMGQnO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIGlmICh0aGlzLm1vZGUgPT09ICdnZWFyJykge1xuICAgICAgICBpZiAodGhpcy5nZWFyU3RlcCA9PT0gJ2FsaWduJyB8fCB0aGlzLmdlYXJTdGVwID09PSAnY3JhbmsnIHx8IHRoaXMuZ2VhclN0ZXAgPT09ICdkb25lJykge1xuICAgICAgICAgIHRoaXMuZHJhd0FsaWdubWVudE5vdGNoKGNlbnRlci54LCBjZW50ZXIueSAtIGdlYXJSIC0gMTIsIHRoaXMuZ2VhclN0ZXAgIT09ICdhbGlnbicgfHwgdGhpcy5pc0dlYXJBbGlnbmVkKCkpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZHJhd0dlYXJTcHJpdGUodGhpcy5nZWFyWCwgdGhpcy5nZWFyWSwgZ2VhclIsIHRoaXMuZ2VhckFuZ2xlLCB0aGlzLmdlYXJHcmFiYmVkKTtcbiAgICAgICAgdGhpcy5kcmF3Q3JhbmtBc3NlbWJseSh0aGlzLmdlYXJTdGVwID09PSAnY3JhbmsnLCB0cnVlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIE1vZGUgMzogQ3JhbmsgXHUyMDE0IGdlYXIgYWxyZWFkeSBpbnN0YWxsZWQgaW4gY2VudGVyXG4gICAgICAgIHRoaXMuZHJhd0dlYXJTcHJpdGUoY2VudGVyLngsIGNlbnRlci55LCBnZWFyUiwgdGhpcy5nZWFyQW5nbGUsIGZhbHNlKTtcbiAgICAgICAgdGhpcy5kcmF3Q3JhbmtBc3NlbWJseSh0aGlzLmNyYW5rU3RlcCA9PT0gJ3R1cm4nLCB0aGlzLmNyYW5rU3RlcCAhPT0gJ2RyYWcnKTtcbiAgICAgICAgaWYgKHRoaXMuY3JhbmtTdGVwID09PSAnZHJhZycpIHtcbiAgICAgICAgICBjdHguc2F2ZSgpO1xuICAgICAgICAgIGN0eC50cmFuc2xhdGUodGhpcy5jcmFua0l0ZW1YLCB0aGlzLmNyYW5rSXRlbVkpO1xuICAgICAgICAgIGlmICh0aGlzLmNyYW5rSW1nLmNvbXBsZXRlICYmIHRoaXMuY3JhbmtJbWcubmF0dXJhbFdpZHRoID4gMCkge1xuICAgICAgICAgICAgY3R4LmRyYXdJbWFnZSh0aGlzLmNyYW5rSW1nLCAtNjgsIC0zNCwgMTM2LCA2OCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJ3NjcmV3cycpIHtcbiAgICAgIC8vIEJyb256ZSBob3VzaW5nIHBsYXRlIHdpdGggNCBjb3JuZXIgaG9sZXNcbiAgICAgIGNvbnN0IHB4ID0gdyAqIDAuMzA7XG4gICAgICBjb25zdCBweSA9IGggKiAwLjIwO1xuICAgICAgY29uc3QgcHcgPSB3ICogMC40ODtcbiAgICAgIGNvbnN0IHBoID0gaCAqIDAuNjQ7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJyMyYjFiMTEnO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyNjOTkyM2InO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDQ7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgucm91bmRSZWN0KHB4LCBweSwgcHcsIHBoLCAxNik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAvLyBCYWNrZ3JvdW5kIGdlYXIgdHVybmluZyBzbGlnaHRseSBhcyBzY3Jld3MgbG9ja1xuICAgICAgY29uc3QgbG9ja2VkQ291bnQgPSB0aGlzLnNjcmV3cy5maWx0ZXIoKHMpID0+IHMudGlnaHRlbmVkKS5sZW5ndGg7XG4gICAgICB0aGlzLmRyYXdHZWFyU3ByaXRlKHcgKiAwLjU0LCBoICogMC41MiwgZ2VhclIgKiAwLjksIGxvY2tlZENvdW50ICogMC41NSwgZmFsc2UpO1xuXG4gICAgICAvLyBUaHJlYWRlZCBob2xlc1xuICAgICAgZm9yIChjb25zdCBzYyBvZiB0aGlzLnNjcmV3cykge1xuICAgICAgICBjb25zdCBoeCA9IHcgKiBzYy5ob2xlUng7XG4gICAgICAgIGNvbnN0IGh5ID0gaCAqIHNjLmhvbGVSeTtcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHguYXJjKGh4LCBoeSwgMjIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjMTIwYTA2JztcbiAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDM7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjZDY5ZDNiJztcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgfVxuICAgICAgLy8gRHJhdyBhbGwgNCBzY3Jld3NcbiAgICAgIGZvciAoY29uc3Qgc2Mgb2YgdGhpcy5zY3Jld3MpIHtcbiAgICAgICAgdGhpcy5kcmF3QnJhc3NTY3JldyhzYyk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLm1vZGUgPT09ICdyZWd1bGF0b3InKSB7XG4gICAgICBjb25zdCBiYXkgPSB0aGlzLmdldFJlZ3VsYXRvckJheSgpO1xuICAgICAgLy8gQmF5IG91dGxpbmVcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoYmF5LngsIGJheS55LCBiYXkuciArIDEyLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJyMxYTEwMDknO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5saW5lV2lkdGggPSA0O1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gdGhpcy5yZWdTdGVwID09PSAnZHJhZycgPyAnI2YyYzE1YScgOiAnIzVlZTg4Yic7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIGlmICh0aGlzLnJlZ1N0ZXAgPT09ICdkcmFnJykge1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJyNmNmRmYjAnO1xuICAgICAgICBjdHguZm9udCA9ICc3MDAgMTRweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICAgIGN0eC5maWxsVGV4dCgnUkVHVUxBVE9SIEJBWScsIGJheS54LCBiYXkueSArIDUpO1xuXG4gICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgIGN0eC50cmFuc2xhdGUodGhpcy5yZWdYLCB0aGlzLnJlZ1kpO1xuICAgICAgICBpZiAodGhpcy5yZWd1bGF0b3JJbWcuY29tcGxldGUgJiYgdGhpcy5yZWd1bGF0b3JJbWcubmF0dXJhbFdpZHRoID4gMCkge1xuICAgICAgICAgIGN0eC5kcmF3SW1hZ2UodGhpcy5yZWd1bGF0b3JJbWcsIC01NiwgLTU2LCAxMTIsIDExMik7XG4gICAgICAgIH1cbiAgICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZHJhd1JlZ3VsYXRvckRpYWwoYmF5LngsIGJheS55LCBiYXkucik7XG4gICAgICAgIHRoaXMuZHJhd0VuZXJneUdhdWdlKHcgKiAwLjg0LCBoICogMC40NCwgTWF0aC5taW4oNTgsIGggKiAwLjEzKSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLm1vZGUgPT09ICdmaW5hbCcpIHtcbiAgICAgIHRoaXMucmVuZGVyRmluYWxDYWxpYnJhdGlvbih3LCBoKTtcbiAgICB9XG5cbiAgICAvLyBQYXJ0aWNsZXNcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wYXJ0aWNsZXMpIHtcbiAgICAgIGNvbnN0IGFscGhhID0gTWF0aC5tYXgoMCwgMSAtIHAubGlmZSAvIHAubWF4TGlmZSk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gcC5raW5kID09PSAnc3BhcmsnID8gYHJnYmEoMjU1LCAyMjIsIDExMCwgJHthbHBoYX0pYCA6IGByZ2JhKDI0MCwgMjMyLCAyMTUsICR7YWxwaGEgKiAwLjQ1fSlgO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyhwLngsIHAueSwgcC5zaXplLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgIH1cblxuICAgIC8vIEZlZWRiYWNrIHRvYXN0IGluc2lkZSBjYW52YXNcbiAgICBpZiAodGhpcy5mZWVkYmFja1RpbWVyID4gMCAmJiB0aGlzLmZlZWRiYWNrTXNnKSB7XG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4LmZvbnQgPSAnNzAwIDE0cHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJztcbiAgICAgIGNvbnN0IHR3ID0gTWF0aC5taW4odyAtIDQwLCBjdHgubWVhc3VyZVRleHQodGhpcy5mZWVkYmFja01zZykud2lkdGggKyAzMik7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjgsIDE2LCA5LCAwLjk0KSc7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2VjYzU2Zic7XG4gICAgICBjdHgubGluZVdpZHRoID0gMjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5yb3VuZFJlY3QodyAvIDIgLSB0dyAvIDIsIGggLSA1MiwgdHcsIDM2LCA4KTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJyNmZmY1ZGMnO1xuICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgY3R4LmZpbGxUZXh0KHRoaXMuZmVlZGJhY2tNc2csIHcgLyAyLCBoIC0gMjksIHcgLSA1Nik7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cblxuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckZpbmFsQ2FsaWJyYXRpb24odzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICBjb25zdCBjZW50ZXIgPSB0aGlzLmdldE1haW5TaGFmdCgpO1xuICAgIGNvbnN0IGdlYXJSID0gdGhpcy5nZXRHZWFyUmFkaXVzKCk7XG5cbiAgICAvLyBMZWZ0IHByb2dyZXNzIGNoZWNrbGlzdFxuICAgIGNvbnN0IHN0ZXBzOiB7IGlkOiB0eXBlb2YgdGhpcy5maW5hbFBoYXNlOyBsYWJlbDogc3RyaW5nIH1bXSA9IFtcbiAgICAgIHsgaWQ6ICdnZWFyJywgbGFiZWw6ICcxLiBBbGlnbiBHZWFyJyB9LFxuICAgICAgeyBpZDogJ3NjcmV3cycsIGxhYmVsOiAnMi4gVGlnaHRlbiBTY3Jld3MnIH0sXG4gICAgICB7IGlkOiAnbGV2ZXJzJywgbGFiZWw6ICczLiBTZXQgMyBMZXZlcnMnIH0sXG4gICAgICB7IGlkOiAnY3JhbmsnLCBsYWJlbDogJzQuIFR1cm4gQ3JhbmsnIH0sXG4gICAgICB7IGlkOiAnZGlhbCcsIGxhYmVsOiAnNS4gQmFsYW5jZSBEaWFsJyB9LFxuICAgICAgeyBpZDogJ2NpcGhlcicsIGxhYmVsOiAnNi4gUGhyYXNlIENpcGhlcicgfSxcbiAgICAgIHsgaWQ6ICdzd2l0Y2gnLCBsYWJlbDogJzcuIFBvcnRhbCBTd2l0Y2gnIH0sXG4gICAgXTtcbiAgICBjb25zdCBvcmRlciA9IHN0ZXBzLm1hcCgocykgPT4gcy5pZCk7XG4gICAgY29uc3QgY3VySWR4ID0gdGhpcy5maW5hbFBoYXNlID09PSAnZG9uZScgPyA5OSA6IG9yZGVyLmluZGV4T2YodGhpcy5maW5hbFBoYXNlKTtcblxuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyMCwgMTIsIDcsIDAuODUpJztcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2M5OTIzYic7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5yb3VuZFJlY3QoMTQsIDIyLCBNYXRoLm1heCgxNTAsIHcgKiAwLjIpLCBoIC0gNDQsIDEyKTtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyNlY2M1NmYnO1xuICAgIGN0eC5mb250ID0gJzcwMCAxM3B4IFNwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZic7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdsZWZ0JztcbiAgICBjdHguZmlsbFRleHQoJ0NBTElCUkFUSU9OJywgMjgsIDQ4KTtcbiAgICBzdGVwcy5mb3JFYWNoKChzdCwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBkb25lID0gaWR4IDwgY3VySWR4O1xuICAgICAgY29uc3QgYWN0aXZlID0gaWR4ID09PSBjdXJJZHg7XG4gICAgICBjdHguZmlsbFN0eWxlID0gZG9uZSA/ICcjN2RmMmE1JyA6IGFjdGl2ZSA/ICcjZmZmNGQ0JyA6ICcjOWM4NjZiJztcbiAgICAgIGN0eC5mb250ID0gYWN0aXZlID8gJzcwMCAxM3B4IFNwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicgOiAnMTIuNXB4IFNwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZic7XG4gICAgICBjdHguZmlsbFRleHQoYCR7ZG9uZSA/ICdcdTI3MTMgJyA6IGFjdGl2ZSA/ICdcdTI1QjYgJyA6ICdcdTI1Q0IgJ30ke3N0LmxhYmVsfWAsIDI2LCA3OCArIGlkeCAqIDM4KTtcbiAgICB9KTtcblxuICAgIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdnZWFyJykge1xuICAgICAgdGhpcy5kcmF3QWxpZ25tZW50Tm90Y2goY2VudGVyLngsIGNlbnRlci55IC0gZ2VhclIgLSAxMiwgdGhpcy5pc0dlYXJBbGlnbmVkKCkpO1xuICAgICAgdGhpcy5kcmF3R2VhclNwcml0ZShjZW50ZXIueCwgY2VudGVyLnksIGdlYXJSLCB0aGlzLmdlYXJBbmdsZSwgZmFsc2UpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5maW5hbFBoYXNlID09PSAnc2NyZXdzJykge1xuICAgICAgdGhpcy5kcmF3R2VhclNwcml0ZShjZW50ZXIueCwgY2VudGVyLnksIGdlYXJSICogMC44NSwgMCwgZmFsc2UpO1xuICAgICAgZm9yIChjb25zdCBzYyBvZiB0aGlzLnNjcmV3cykgdGhpcy5kcmF3QnJhc3NTY3JldyhzYyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdsZXZlcnMnKSB7XG4gICAgICBmb3IgKGNvbnN0IGx2IG9mIHRoaXMubGV2ZXJzKSB7XG4gICAgICAgIGNvbnN0IGx4ID0gdyAqIGx2LnJ4O1xuICAgICAgICBjb25zdCB0b3BZID0gaCAqIGx2LnRvcFJ5O1xuICAgICAgICBjb25zdCBib3RZID0gaCAqIGx2LmJvdFJ5O1xuICAgICAgICBjb25zdCB0YXJnZXRZID0gdG9wWSArIChib3RZIC0gdG9wWSkgKiBsdi50YXJnZXRWYWx1ZTtcbiAgICAgICAgY29uc3QgaGFuZGxlWSA9IHRvcFkgKyAoYm90WSAtIHRvcFkpICogbHYudmFsdWU7XG5cbiAgICAgICAgLy8gVHJhY2sgc2xvdFxuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzE0MGIwNic7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAxNDtcbiAgICAgICAgY3R4LmxpbmVDYXAgPSAncm91bmQnO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8obHgsIHRvcFkpO1xuICAgICAgICBjdHgubGluZVRvKGx4LCBib3RZKTtcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAgIC8vIFRhcmdldCBkZXRlbnQgZ2xvd1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gbHYubG9ja2VkID8gJ3JnYmEoOTQsIDIzMiwgMTM5LCAwLjM1KScgOiAncmdiYSgyNDIsIDE5MywgOTAsIDAuNCknO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5yb3VuZFJlY3QobHggLSAyNiwgdGFyZ2V0WSAtIDEyLCA1MiwgMjQsIDYpO1xuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJyNmZmYxY2MnO1xuICAgICAgICBjdHguZm9udCA9ICc3MDAgMTFweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICAgIGN0eC5maWxsVGV4dChsdi50YXJnZXRMYWJlbCwgbHggKyA0MiwgdGFyZ2V0WSArIDQpO1xuXG4gICAgICAgIC8vIEhhbmRsZSBrbm9iXG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBsdi5sb2NrZWQgPyAnIzNjYTg2MicgOiAnIzliMmEzMyc7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjZjVkMjgyJztcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDM7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4LnJvdW5kUmVjdChseCAtIDIyLCBoYW5kbGVZIC0gMTQsIDQ0LCAyOCwgOCk7XG4gICAgICAgIGN0eC5maWxsKCk7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgICBjdHguZmlsbFN0eWxlID0gJyNmMmMxNWEnO1xuICAgICAgICBjdHguZm9udCA9ICc3MDAgMTNweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgICAgICBjdHguZmlsbFRleHQobHYubGFiZWwsIGx4LCB0b3BZIC0gMjIpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5maW5hbFBoYXNlID09PSAnY3JhbmsnKSB7XG4gICAgICB0aGlzLmRyYXdHZWFyU3ByaXRlKGNlbnRlci54LCBjZW50ZXIueSwgZ2VhclIsIHRoaXMuZ2VhckFuZ2xlLCBmYWxzZSk7XG4gICAgICB0aGlzLmRyYXdDcmFua0Fzc2VtYmx5KHRydWUsIHRydWUpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5maW5hbFBoYXNlID09PSAnZGlhbCcpIHtcbiAgICAgIGNvbnN0IGJheSA9IHRoaXMuZ2V0UmVndWxhdG9yQmF5KCk7XG4gICAgICB0aGlzLmRyYXdSZWd1bGF0b3JEaWFsKGJheS54LCBiYXkueSwgYmF5LnIpO1xuICAgICAgdGhpcy5kcmF3RW5lcmd5R2F1Z2UodyAqIDAuODQsIGggKiAwLjQ0LCBNYXRoLm1pbig1OCwgaCAqIDAuMTMpKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuZmluYWxQaGFzZSA9PT0gJ2NpcGhlcicpIHtcbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKGNlbnRlci54LCBjZW50ZXIueSwgMTE4LCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjE0LCAxNTcsIDU5LCAwLjIyKSc7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDQ7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2Y1ZDI4Mic7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2ZmZjRkNCc7XG4gICAgICBjdHguZm9udCA9ICc3MDAgMjBweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgY3R4LmZpbGxUZXh0KCdQSFJBU0VCT09LIFNFQUwnLCBjZW50ZXIueCwgY2VudGVyLnkgLSAxMik7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJyNmNWQyODInO1xuICAgICAgY3R4LmZvbnQgPSAnNzAwIDE1cHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJztcbiAgICAgIGN0eC5maWxsVGV4dCgnQ2xpY2sgdG8gVW5sb2NrIEZpbmFsIENpcGhlcicsIGNlbnRlci54LCBjZW50ZXIueSArIDE4KTtcbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmZpbmFsUGhhc2UgPT09ICdzd2l0Y2gnIHx8IHRoaXMuZmluYWxQaGFzZSA9PT0gJ2RvbmUnKSB7XG4gICAgICBjb25zdCBzeCA9IGNlbnRlci54O1xuICAgICAgY29uc3QgdG9wWSA9IGggKiAwLjI2O1xuICAgICAgY29uc3QgYm90WSA9IGggKiAwLjc2O1xuICAgICAgY29uc3QgaHkgPSB0b3BZICsgKGJvdFkgLSB0b3BZKSAqIHRoaXMucG9ydGFsU3dpdGNoVmFsO1xuXG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzEyMGEwNic7XG4gICAgICBjdHgubGluZVdpZHRoID0gMjI7XG4gICAgICBjdHgubGluZUNhcCA9ICdyb3VuZCc7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKHN4LCB0b3BZKTtcbiAgICAgIGN0eC5saW5lVG8oc3gsIGJvdFkpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gJyNmNWQyODInO1xuICAgICAgY3R4LmZvbnQgPSAnNzAwIDE1cHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJztcbiAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgIGN0eC5maWxsVGV4dCgnMTg0MyBMT05ET04nLCBzeCwgdG9wWSAtIDI0KTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzdkZjJhNSc7XG4gICAgICBjdHguZmlsbFRleHQoJ1x1MjVCQyAyMDI2IEhPTUUgUE9SVEFMIFx1MjVCQycsIHN4LCBib3RZICsgMzQpO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gdGhpcy5maW5hbFBoYXNlID09PSAnZG9uZScgPyAnIzVlZTg4YicgOiAnI2RjYTQ0Nyc7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2ZmZjVkNic7XG4gICAgICBjdHgubGluZVdpZHRoID0gMy41O1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LnJvdW5kUmVjdChzeCAtIDQ2LCBoeSAtIDIwLCA5MiwgNDAsIDEwKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzIzMTQwOSc7XG4gICAgICBjdHguZm9udCA9ICc3MDAgMTRweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgICAgY3R4LmZpbGxUZXh0KCdQVUxMIERPV04nLCBzeCwgaHkgKyA1KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdHZWFyU3ByaXRlKHg6IG51bWJlciwgeTogbnVtYmVyLCByOiBudW1iZXIsIGFuZ2xlOiBudW1iZXIsIGxpZnRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LnRyYW5zbGF0ZSh4LCB5KTtcbiAgICBjdHgucm90YXRlKGFuZ2xlKTtcbiAgICBpZiAobGlmdGVkKSB7XG4gICAgICBjdHguc2hhZG93Q29sb3IgPSAncmdiYSgwLDAsMCwwLjY1KSc7XG4gICAgICBjdHguc2hhZG93Qmx1ciA9IDE2O1xuICAgICAgY3R4LnNoYWRvd09mZnNldFkgPSA4O1xuICAgIH1cbiAgICBpZiAodGhpcy5nZWFySW1nLmNvbXBsZXRlICYmIHRoaXMuZ2VhckltZy5uYXR1cmFsV2lkdGggPiAwKSB7XG4gICAgICBjdHguZHJhd0ltYWdlKHRoaXMuZ2VhckltZywgLXIsIC1yLCByICogMiwgciAqIDIpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRyYXdQcm9jZWR1cmFsR2VhcigwLCAwLCByICogMC44NSwgMTIsIDAsICcjZDhhMjQ1JywgJyM2ODQzMTInKTtcbiAgICB9XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0FsaWdubWVudE5vdGNoKHg6IG51bWJlciwgeTogbnVtYmVyLCBhbGlnbmVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyh4LCB5ICsgMTQpO1xuICAgIGN0eC5saW5lVG8oeCAtIDEwLCB5IC0gNCk7XG4gICAgY3R4LmxpbmVUbyh4ICsgMTAsIHkgLSA0KTtcbiAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGFsaWduZWQgPyAnIzVlZTg4YicgOiAnI2YyYzE1YSc7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzIyMTQwOSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9IGFsaWduZWQgPyAnIzllZmZiYycgOiAnI2Y3ZGNhMCc7XG4gICAgY3R4LmZvbnQgPSAnNzAwIDEzcHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJztcbiAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgY3R4LmZpbGxUZXh0KGFsaWduZWQgPyAnQUxJR05FRCBcdTIwMTQgUmVsZWFzZSEnIDogJ0FMSUdOIENSSU1TT04gQVJST1cgSEVSRScsIHgsIHkgLSAxMik7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JlZ3VsYXRvckRpYWwoeDogbnVtYmVyLCB5OiBudW1iZXIsIHI6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LnRyYW5zbGF0ZSh4LCB5KTtcbiAgICBpZiAodGhpcy5yZWd1bGF0b3JJbWcuY29tcGxldGUgJiYgdGhpcy5yZWd1bGF0b3JJbWcubmF0dXJhbFdpZHRoID4gMCkge1xuICAgICAgY3R4LmRyYXdJbWFnZSh0aGlzLnJlZ3VsYXRvckltZywgLXIsIC1yLCByICogMiwgciAqIDIpO1xuICAgIH1cbiAgICAvLyBSb3RhdGFibGUgZm9yZWdyb3VuZCBicmFzcyBkaWFsIGtub2JcbiAgICBjdHgucm90YXRlKHRoaXMuZGlhbEFuZ2xlKTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYygwLCAwLCByICogMC40NSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgIGN0eC5maWxsU3R5bGUgPSAnI2M5OTIzYic7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHgubGluZVdpZHRoID0gMy41O1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjZmZmMGI4JztcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBQb2ludGVyIHJpZGdlIG9uIGtub2JcbiAgICBjdHguZmlsbFN0eWxlID0gJyM3YzFmMjcnO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgucm91bmRSZWN0KC01LCAtciAqIDAuNDIsIDEwLCByICogMC40NSwgNCk7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjZjZlMWIyJztcbiAgICBjdHguZm9udCA9ICc3MDAgMTNweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHguZmlsbFRleHQoJ0RSQUcgQVJPVU5EIERJQUwgVE8gVFVSTicsIHgsIHkgKyByICsgMjgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgc291bmQgfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBVS19VU19DT01QQVJJU09OUyB9IGZyb20gJy4uL2RhdGEvc3RvcnlEYXRhJztcbmltcG9ydCB7IGdhbWVTdGF0ZSB9IGZyb20gJy4uL3N0YXRlL2dhbWVTdGF0ZSc7XG5pbXBvcnQgeyBMYW5ndWFnZVB1enpsZU1vZGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBDYXJkSXRlbSB7XG4gIGlkOiBzdHJpbmc7XG4gIHRleHQ6IHN0cmluZztcbiAgc3ViPzogc3RyaW5nO1xufVxuXG5pbnRlcmZhY2UgU2xvdERlZiB7XG4gIGlkOiBzdHJpbmc7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIHByb21wdEh0bWw6IHN0cmluZztcbiAgY29ycmVjdENhcmRJZDogc3RyaW5nO1xuICB2b2ljZVVybD86IHN0cmluZztcbiAgc3BlYWtlckxhYmVsPzogc3RyaW5nO1xufVxuXG5leHBvcnQgY2xhc3MgTGFuZ3VhZ2VQdXp6bGVDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBtb2RhbEVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0aXRsZUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdWJ0aXRsZUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBib2R5RWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGZlZWRiYWNrRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNoZWNrQnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBjbG9zZUJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBtb2RlOiBMYW5ndWFnZVB1enpsZU1vZGUgPSAnY2gyX21lc3NhZ2UnO1xuICBwcml2YXRlIHNsb3RzOiBTbG90RGVmW10gPSBbXTtcbiAgcHJpdmF0ZSBjYXJkczogQ2FyZEl0ZW1bXSA9IFtdO1xuICBwcml2YXRlIHBsYWNlbWVudHMgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpOyAvLyBzbG90SWQgLT4gY2FyZElkXG4gIHByaXZhdGUgc2VsZWN0ZWRDYXJkSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsOyAvLyBjbGljay10by1wbGFjZSBzdXBwb3J0IGZvciBDaHJvbWVib29rcyFcbiAgcHJpdmF0ZSBvbkNpcGhlclN1Y2Nlc3M6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubW9kYWxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwdXp6bGUtbW9kYWwnKSE7XG4gICAgdGhpcy50aXRsZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3B1enpsZS10aXRsZScpITtcbiAgICB0aGlzLnN1YnRpdGxlRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHV6emxlLXN1YnRpdGxlJykhO1xuICAgIHRoaXMuYm9keUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3B1enpsZS1ib2R5JykhO1xuICAgIHRoaXMuZmVlZGJhY2tFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwdXp6bGUtZmVlZGJhY2snKSE7XG4gICAgdGhpcy5jaGVja0J0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcHV6emxlLWNoZWNrJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5jbG9zZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtcHV6emxlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLmNoZWNrQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5ldmFsdWF0ZSgpKTtcbiAgICB0aGlzLmNsb3NlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQuc3RvcFZvaWNlKCk7XG4gICAgICBzb3VuZC5wbGF5KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5jbG9zZSgpO1xuICAgIH0pO1xuICB9XG5cbiAgb3Blbihtb2RlOiBMYW5ndWFnZVB1enpsZU1vZGUsIG9uQ2lwaGVyU3VjY2Vzcz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLm1vZGUgPSBtb2RlO1xuICAgIHRoaXMub25DaXBoZXJTdWNjZXNzID0gb25DaXBoZXJTdWNjZXNzID8/IG51bGw7XG4gICAgdGhpcy5wbGFjZW1lbnRzLmNsZWFyKCk7XG4gICAgdGhpcy5zZWxlY3RlZENhcmRJZCA9IG51bGw7XG4gICAgdGhpcy5mZWVkYmFja0VsLmNsYXNzTmFtZSA9ICdwdXp6bGUtZmVlZGJhY2sgaGlkZGVuJztcbiAgICB0aGlzLmZlZWRiYWNrRWwudGV4dENvbnRlbnQgPSAnJztcblxuICAgIHRoaXMuY29uZmlndXJlTW9kZShtb2RlKTtcbiAgICB0aGlzLnJlbmRlcigpO1xuICAgIHRoaXMubW9kYWxFbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIGNsb3NlKCk6IHZvaWQge1xuICAgIHNvdW5kLnN0b3BWb2ljZSgpO1xuICAgIHRoaXMubW9kYWxFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICBpZiAoZ2FtZVN0YXRlLnB1enpsZU9wZW4pIHtcbiAgICAgIGdhbWVTdGF0ZS5jbG9zZUxhbmd1YWdlUHV6emxlKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjb25maWd1cmVNb2RlKG1vZGU6IExhbmd1YWdlUHV6emxlTW9kZSk6IHZvaWQge1xuICAgIGlmIChtb2RlID09PSAnY2gyX21lc3NhZ2UnKSB7XG4gICAgICB0aGlzLnRpdGxlRWwudGV4dENvbnRlbnQgPSBcIkNoYXB0ZXIgMjogUmVjb25zdHJ1Y3QgVG9ieSdzIFRvcm4gTWVzc2FnZVwiO1xuICAgICAgdGhpcy5zdWJ0aXRsZUVsLnRleHRDb250ZW50ID1cbiAgICAgICAgJ0RyYWcgKG9yIGNsaWNrIHRvIHBpY2sgdXAsIHRoZW4gY2xpY2sgYSBzbG90KSBlYWNoIG1vZGVybiBtZWFuaW5nIG9udG8gdGhlIG1hdGNoaW5nIDE4NDMgdG9ybiBzY3JhcCB1c2luZyBpdHMgY29udGV4dCBjbHVlcy4nO1xuICAgICAgdGhpcy5jaGVja0J0bi50ZXh0Q29udGVudCA9ICdEZWNvZGUgU2VjcmV0IE1lc3NhZ2UnO1xuICAgICAgdGhpcy5zbG90cyA9IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnczEnLFxuICAgICAgICAgIGxhYmVsOiAnU2NyYXAgMSBcdTIwMTQgVXJnZW5jeScsXG4gICAgICAgICAgcHJvbXB0SHRtbDpcbiAgICAgICAgICAgICdcIkRlbGl2ZXIgdGhpcyBicmFzcy1ib3VuZCBwYXJjZWwgPHNwYW4gY2xhc3M9XCJ2b2NhYi1oaWdobGlnaHRcIj5wb3N0LWhhc3RlPC9zcGFuPiBiZWZvcmUgdGhlIHNub3cgYnVyaWVzIHRoZSBsYW5lIVwiJyxcbiAgICAgICAgICBjb3JyZWN0Q2FyZElkOiAnY19wb3N0X2hhc3RlJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnczInLFxuICAgICAgICAgIGxhYmVsOiAnU2NyYXAgMiBcdTIwMTQgVGltZSBTcGFuJyxcbiAgICAgICAgICBwcm9tcHRIdG1sOlxuICAgICAgICAgICAgJ1wiV2UgY2Fubm90IHdhaXQgYSA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPmZvcnRuaWdodDwvc3Bhbj5cdTIwMTR0aGUgY2xvY2ttYWtlciBuZWVkcyBpdCB3ZWxsIGJlZm9yZSBDaHJpc3RtYXMgRXZlIVwiJyxcbiAgICAgICAgICBjb3JyZWN0Q2FyZElkOiAnY19mb3J0bmlnaHQnLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdzMycsXG4gICAgICAgICAgbGFiZWw6ICdTY3JhcCAzIFx1MjAxNCBWYWx1ZSAmIExvY2F0aW9uJyxcbiAgICAgICAgICBwcm9tcHRIdG1sOlxuICAgICAgICAgICAgJ1wiSGlkZGVuIGJlbmVhdGggdGhlIDxzdHJvbmc+YmFrZXJ5IGF3bmluZzwvc3Ryb25nPlx1MjAxNHdvcnRoIGZhciBtb3JlIHRoYW4gYSA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPmZhcnRoaW5nPC9zcGFuPiFcIicsXG4gICAgICAgICAgY29ycmVjdENhcmRJZDogJ2NfZmFydGhpbmcnLFxuICAgICAgICB9LFxuICAgICAgXTtcbiAgICAgIHRoaXMuY2FyZHMgPSBbXG4gICAgICAgIHsgaWQ6ICdjX2ZvcnRuaWdodCcsIHRleHQ6ICdUd28gd2Vla3MgKGZvdXJ0ZWVuIG5pZ2h0cyknLCBzdWI6ICdUaW1lIGV4cHJlc3Npb24nIH0sXG4gICAgICAgIHsgaWQ6ICdjX2ZhcnRoaW5nJywgdGV4dDogJ0EgdGlueSBjb2luIHdvcnRoIDEvNCBwZW5ueSAodmVyeSBsaXR0bGUgdmFsdWUpJywgc3ViOiAnMTg0MyBjdXJyZW5jeScgfSxcbiAgICAgICAgeyBpZDogJ2NfcG9zdF9oYXN0ZScsIHRleHQ6ICdXaXRoIGdyZWF0IHNwZWVkOyByaWdodCBhd2F5Jywgc3ViOiAnVXJnZW5jeSBwaHJhc2UnIH0sXG4gICAgICAgIHsgaWQ6ICdjX2Rpc3RyYWN0b3InLCB0ZXh0OiAnQSBoZWF2eSBpcm9uIG1haWxib3ggb24gYSBjb3JuZXInLCBzdWI6ICdDb250ZXh0IGNoZWNrJyB9LFxuICAgICAgXTtcbiAgICB9IGVsc2UgaWYgKG1vZGUgPT09ICdjaDNfdGFpbG9yJykge1xuICAgICAgdGhpcy50aXRsZUVsLnRleHRDb250ZW50ID0gXCJDaGFwdGVyIDM6IEJyaWRnZSB0aGUgVGFpbG9yJ3MgRGlzYWdyZWVtZW50XCI7XG4gICAgICB0aGlzLnN1YnRpdGxlRWwudGV4dENvbnRlbnQgPVxuICAgICAgICAnV29yZCBjaG9pY2Ugc2hhcGVzIHRvbmUhIERyYWcgb3IgY2xpY2sgZnJhZ21lbnRzIGludG8gdGhlIDMgc3BlZWNoIHNsb3RzIHRvIGNhbG0gYW4gaW5kaWduYW50IGN1c3RvbWVyIHdpdGhvdXQgc291bmRpbmcgaW1wZXJ0aW5lbnQsIHRoZW4gdGVzdCBob3cgYm90aCBjaGFyYWN0ZXJzIHJlYWN0Lic7XG4gICAgICB0aGlzLmNoZWNrQnRuLnRleHRDb250ZW50ID0gJ1NwZWFrIFRoaXMgUmVzcG9uc2UnO1xuICAgICAgdGhpcy5zbG90cyA9IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAndDEnLFxuICAgICAgICAgIGxhYmVsOiAnMS4gT3BlbmluZyBUb25lJyxcbiAgICAgICAgICBwcm9tcHRIdG1sOiAnSG93IHNob3VsZCB3ZSBiZWdpbiBzbyBMYWR5IFBlbWJlcnRvbiBmZWVscyBoZWFyZCByYXRoZXIgdGhhbiBkaXNtaXNzZWQ/JyxcbiAgICAgICAgICBjb3JyZWN0Q2FyZElkOiAndF9wb2xpdGUnLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICd0MicsXG4gICAgICAgICAgbGFiZWw6ICcyLiBDb250ZXh0IEV2aWRlbmNlJyxcbiAgICAgICAgICBwcm9tcHRIdG1sOiAnV2hhdCBldmlkZW5jZSBmcm9tIHRoZSBzaG9wIGRlc2sgJiBmYWJyaWMgbGVkZ2VyIGV4cGxhaW5zIHRoZSBtaXgtdXA/JyxcbiAgICAgICAgICBjb3JyZWN0Q2FyZElkOiAndF9ldmlkZW5jZScsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3QzJyxcbiAgICAgICAgICBsYWJlbDogJzMuIFdhcm0gUmVzb2x1dGlvbicsXG4gICAgICAgICAgcHJvbXB0SHRtbDogJ0hvdyBjYW4gd2UgdHVybiBmcnVzdHJhdGlvbiBiYWNrIGludG8gZ29vZHdpbGwgYW5kIG1pcnRoPycsXG4gICAgICAgICAgY29ycmVjdENhcmRJZDogJ3RfcmVzb2x2ZScsXG4gICAgICAgIH0sXG4gICAgICBdO1xuICAgICAgdGhpcy5jYXJkcyA9IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAndF9ydWRlJyxcbiAgICAgICAgICB0ZXh0OiAnXCJTdG9wIGJlaW5nIHNvIGluZGlnbmFudCEgWW91IG9idmlvdXNseSBtaXNyZWFkIHlvdXIgb3duIHJlY2VpcHQuXCInLFxuICAgICAgICAgIHN1YjogJ0JsdW50IC8gSW1wZXJ0aW5lbnQgdG9uZScsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3RfcG9saXRlJyxcbiAgICAgICAgICB0ZXh0OiAnXCJQcmF5IGRvIG5vdCB0aGluayB1cyBpbXBlcnRpbmVudCwgTGFkeSBQZW1iZXJ0b25cdTIwMTR3ZSByZXNwZWN0IHlvdXIgdGltZSBhbmQgY2hlY2tlZCBib3RoIHJlY29yZHMuXCInLFxuICAgICAgICAgIHN1YjogJ1Jlc3BlY3RmdWwgVmljdG9yaWFuIHRvbmUnLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICd0X2V2aWRlbmNlJyxcbiAgICAgICAgICB0ZXh0OiAnXCJJbmsgc211ZGdlZCB0aGUgMTJ0aCBpbnRvIHRoZSAxN3RoIG9uIHRoZSBvcmRlciBzbGlwLCB5ZXQgTXIuIE9zZWkgYWxyZWFkeSBzdGl0Y2hlZCB5b3VyIGVtZXJhbGQgd29vbCBjb2F0IVwiJyxcbiAgICAgICAgICBzdWI6ICdGYWN0dWFsIGNsdWUgZnJvbSBzaG9wJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAndF9ndWVzcycsXG4gICAgICAgICAgdGV4dDogJ1wiUGVyaGFwcyBhIHNub3d5IG93bCBzdG9sZSB5b3VyIGNvYXQgZnJvbSB0aGUgd2luZG93LlwiJyxcbiAgICAgICAgICBzdWI6ICdVbmhlbHBmdWwgZ3Vlc3MnLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICd0X3Jlc29sdmUnLFxuICAgICAgICAgIHRleHQ6ICdcIkxldCB1cyBmZXRjaCB5b3VyIGZpbmlzaGVkIGNvYXQgYnkgdGhlIGxhbXAgYW5kIHNoYXJlIGEgd2FybSBjdXAgb2YgdGVhIGluIGdvb2QgbWlydGghXCInLFxuICAgICAgICAgIHN1YjogJ0tpbmQgJiB1bmlmeWluZyBjbG9zaW5nJyxcbiAgICAgICAgfSxcbiAgICAgIF07XG4gICAgfSBlbHNlIGlmIChtb2RlID09PSAnY2g0X3ZvaWNlcycpIHtcbiAgICAgIHRoaXMudGl0bGVFbC50ZXh0Q29udGVudCA9ICdDaGFwdGVyIDQ6IFRoZSBWb2ljZXMgb2YgTG9uZG9uIExpc3RlbmluZyBMYWInO1xuICAgICAgdGhpcy5zdWJ0aXRsZUVsLnRleHRDb250ZW50ID1cbiAgICAgICAgJ0xpc3RlbiB0byBlYWNoIExvbmRvbmVyICh3aXRoIHN1YnRpdGxlcyAmIHJlcGxheSEpLCB0aGVuIGRyYWcgdGhlIG1hdGNoaW5nIGxhbmd1YWdlIGluc2lnaHQgb250byBlYWNoIHZvaWNlIGNhcmQuJztcbiAgICAgIHRoaXMuY2hlY2tCdG4udGV4dENvbnRlbnQgPSAnQ29uZmlybSBMYW5ndWFnZSBGaW5kaW5ncyc7XG4gICAgICB0aGlzLnNsb3RzID0gW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICd2MScsXG4gICAgICAgICAgbGFiZWw6IFwiTWFldmUgTydDb25ub3IgKElyaXNoLUJyaXRpc2ggQm9va3N0YWxsIEtlZXBlcilcIixcbiAgICAgICAgICBzcGVha2VyTGFiZWw6ICdQbGF5IC8gUmVwbGF5IE1hZXZlJyxcbiAgICAgICAgICB2b2ljZVVybDogJ2Fzc2V0cy9hdWRpby92b19tYWV2ZS5tcDMnLFxuICAgICAgICAgIHByb21wdEh0bWw6XG4gICAgICAgICAgICAnXCJCaXR0ZXJseSBjb2xkIG91dCB0b25pZ2h0LCBpc25cXCd0IGl0PyBQdWxsIG9uIGEgdGhpY2sgd29vbGxlbiA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPmp1bXBlcjwvc3Bhbj4gYW5kIGNvbWUgd2FybSB5b3Vyc2VsZiB3aXRoIGEgPHNwYW4gY2xhc3M9XCJ2b2NhYi1oaWdobGlnaHRcIj5iaXNjdWl0PC9zcGFuPiBieSB0aGUgc3RhbGwhXCInLFxuICAgICAgICAgIGNvcnJlY3RDYXJkSWQ6ICd2X3VrX3VzJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAndjInLFxuICAgICAgICAgIGxhYmVsOiAnQXJ0aHVyIFwiQXJ0aWVcIiBGaW5jaCAoRWFzdCBMb25kb24gUG9ydGVyKScsXG4gICAgICAgICAgc3BlYWtlckxhYmVsOiAnUGxheSAvIFJlcGxheSBBcnRpZScsXG4gICAgICAgICAgdm9pY2VVcmw6ICdhc3NldHMvYXVkaW8vdm9fYXJ0aWUubXAzJyxcbiAgICAgICAgICBwcm9tcHRIdG1sOlxuICAgICAgICAgICAgJ1wiUmlnaHQgeW91IGFyZSwgeW91bmcgZnJpZW5kISBBIDxzcGFuIGNsYXNzPVwidm9jYWItaGlnaGxpZ2h0XCI+cXVlZXI8L3NwYW4+IHNpZ2h0IGl0IGlzIHNlZWluZyBzbm93IHRoaXMgdGhpY2sgZm9yIGp1c3QgdHVwcGVuY2UgYSBsb2FmLCBlaD9cIicsXG4gICAgICAgICAgY29ycmVjdENhcmRJZDogJ3ZfMTg0M19zaGlmdCcsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3YzJyxcbiAgICAgICAgICBsYWJlbDogJ0RyLiBFdmVseW4gTWVuc2FoIChMb25kb24gU2Nob2xhciAmIEFudGlxdWFyaWFuKScsXG4gICAgICAgICAgc3BlYWtlckxhYmVsOiAnUGxheSAvIFJlcGxheSBEci4gTWVuc2FoJyxcbiAgICAgICAgICB2b2ljZVVybDogJ2Fzc2V0cy9hdWRpby92b19ldmVseW4ubXAzJyxcbiAgICAgICAgICBwcm9tcHRIdG1sOlxuICAgICAgICAgICAgJ1wiTGFuZ3VhZ2UgaXMgbmV2ZXIgZnJvemVuIGluIGFtYmVyLiBFdmVuIGFjcm9zcyBvbmUgY2l0eSwgZXZlcnkgbmVpZ2hib3VyaG9vZCBjYXJyaWVzIGl0cyBvd24gbXVzaWNcdTIwMTRhbmQgdHJ1ZSA8c3BhbiBjbGFzcz1cInZvY2FiLWhpZ2hsaWdodFwiPmJlbmV2b2xlbmNlPC9zcGFuPiBzcGVha3MgaW4gZXZlcnkgYWNjZW50LlwiJyxcbiAgICAgICAgICBjb3JyZWN0Q2FyZElkOiAndl9hY2NlbnRzJyxcbiAgICAgICAgfSxcbiAgICAgIF07XG4gICAgICB0aGlzLmNhcmRzID0gW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICd2XzE4NDNfc2hpZnQnLFxuICAgICAgICAgIHRleHQ6ICcxODQzIFdvcmQgU2hpZnQ6IFwiUXVlZXJcIiBtZWFudCBcInN0cmFuZ2Ugb3IgdW51c3VhbFwiIGluIFZpY3RvcmlhbiBMb25kb24gKGFuZCBpbiBBIENocmlzdG1hcyBDYXJvbCkuJyxcbiAgICAgICAgICBzdWI6ICdIaXN0b3JpY2FsIG1lYW5pbmcgY2hhbmdlJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAndl91a191cycsXG4gICAgICAgICAgdGV4dDogJ01vZGVybiBVSyB2cy4gVVMgVm9jYWJ1bGFyeTogXCJKdW1wZXJcIiA9IHN3ZWF0ZXIgYW5kIFwiYmlzY3VpdFwiID0gY29va2llXHUyMDE0ZXZlcnlkYXkgcmVnaW9uYWwgd29yZHMhJyxcbiAgICAgICAgICBzdWI6ICdCcml0aXNoIHZzLiBBbWVyaWNhbiBFbmdsaXNoJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAndl9hY2NlbnRzJyxcbiAgICAgICAgICB0ZXh0OiAnUmVnaW9uYWwgRGl2ZXJzaXR5ICYgQmVuZXZvbGVuY2U6IEJyaXRhaW4gaGFzIG1hbnkgYWNjZW50cyBhY3Jvc3MgbmVpZ2hib3Job29kcywgYW5kIGtpbmRuZXNzIHRyYW5zY2VuZHMgaG93IHNvbWVvbmUgc3BlYWtzLicsXG4gICAgICAgICAgc3ViOiAnU29jaWFsIGNvbnRleHQgJiBkaXZlcnNpdHknLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICd2X215dGgnLFxuICAgICAgICAgIHRleHQ6ICdNeXRoOiBFdmVyeSBCcml0aXNoIHBlcnNvbiBzcGVha3Mgd2l0aCBvbmUgc2luZ2xlIGFjY2VudCB0aGF0IG5ldmVyIGNoYW5nZWQgc2luY2UgMTg0My4nLFxuICAgICAgICAgIHN1YjogJ0NvbW1vbiBtaXNjb25jZXB0aW9uJyxcbiAgICAgICAgfSxcbiAgICAgIF07XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIGNoNV9jaXBoZXJcbiAgICAgIHRoaXMudGl0bGVFbC50ZXh0Q29udGVudCA9ICdDaGFwdGVyIDU6IFRlbXBvcmFsIFBocmFzZWJvb2sgQ2lwaGVyIExvY2snO1xuICAgICAgdGhpcy5zdWJ0aXRsZUVsLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1VzZSB0aGUgVmljdG9yaWFuICYgQSBDaHJpc3RtYXMgQ2Fyb2wgdm9jYWJ1bGFyeSBmcm9tIHlvdXIgUGhyYXNlYm9vayB0byBjb21wbGV0ZSB0aGUgZmluYWwgNCBjb250ZXh0IHNlYWxzIGFuZCB1bmxvY2sgdGhlIDIwMjYgUG9ydGFsIFN3aXRjaCEnO1xuICAgICAgdGhpcy5jaGVja0J0bi50ZXh0Q29udGVudCA9ICdVbmxvY2sgVGVtcG9yYWwgU2VhbCc7XG4gICAgICB0aGlzLnNsb3RzID0gW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdmMScsXG4gICAgICAgICAgbGFiZWw6ICdTZWFsIDEgXHUyMDE0IFdhcm10aCAmIEhvbWUnLFxuICAgICAgICAgIHByb21wdEh0bWw6XG4gICAgICAgICAgICAnXCJXZSBnYXRoZXJlZCBjbG9zZSB0byB0aGUgZ2xvd2luZyBicmljayBfX19fX19fX18gYXMgRGVjZW1iZXIgc25vdyBmZWxsIG91dHNpZGUuXCInLFxuICAgICAgICAgIGNvcnJlY3RDYXJkSWQ6ICdmX2hlYXJ0aCcsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2YyJyxcbiAgICAgICAgICBsYWJlbDogJ1NlYWwgMiBcdTIwMTQgQ29tcGFzc2lvbicsXG4gICAgICAgICAgcHJvbXB0SHRtbDpcbiAgICAgICAgICAgICdcIkluIEEgQ2hyaXN0bWFzIENhcm9sLCBTY3Jvb2dlIGxlYXJucyB0byBjYXJlIGZvciBfX19fX19fX18gZmFtaWxpZXMgd2hvIGxhY2sgZnVlbCBhbmQgbGlnaHQuXCInLFxuICAgICAgICAgIGNvcnJlY3RDYXJkSWQ6ICdmX2Rlc3RpdHV0ZScsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2YzJyxcbiAgICAgICAgICBsYWJlbDogJ1NlYWwgMyBcdTIwMTQgR29vZHdpbGwgQWNyb3NzIEdlbmVyYXRpb25zJyxcbiAgICAgICAgICBwcm9tcHRIdG1sOlxuICAgICAgICAgICAgJ1wiSmFjb2IgTWFybGV5IGRlY2xhcmVkIHRoYXQgY2hhcml0eSwgbWVyY3ksIGFuZCBfX19fX19fX18gYXJlIGh1bWFuaXR5XFwncyB0cnVlIGJ1c2luZXNzLlwiJyxcbiAgICAgICAgICBjb3JyZWN0Q2FyZElkOiAnZl9iZW5ldm9sZW5jZScsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2Y0JyxcbiAgICAgICAgICBsYWJlbDogJ1NlYWwgNCBcdTIwMTQgSm95ZnVsIFNwaXJpdCcsXG4gICAgICAgICAgcHJvbXB0SHRtbDpcbiAgICAgICAgICAgICdcIldoZW4gbWlzdW5kZXJzdGFuZGluZ3MgZmFkZSwgY29sZCBzaWxlbmNlIGdpdmVzIHdheSB0byBsYXVnaHRlciBhbmQgd2FybSBfX19fX19fX18uXCInLFxuICAgICAgICAgIGNvcnJlY3RDYXJkSWQ6ICdmX21pcnRoJyxcbiAgICAgICAgfSxcbiAgICAgIF07XG4gICAgICB0aGlzLmNhcmRzID0gW1xuICAgICAgICB7IGlkOiAnZl9iZW5ldm9sZW5jZScsIHRleHQ6ICdiZW5ldm9sZW5jZScsIHN1YjogJ0tpbmRuZXNzICYgZ29vZHdpbGwnIH0sXG4gICAgICAgIHsgaWQ6ICdmX2hlYXJ0aCcsIHRleHQ6ICdoZWFydGgnLCBzdWI6ICdGaXJlc2lkZSBmbG9vcicgfSxcbiAgICAgICAgeyBpZDogJ2ZfbWlydGgnLCB0ZXh0OiAnbWlydGgnLCBzdWI6ICdKb3lmdWwgY2hlZXJmdWxuZXNzJyB9LFxuICAgICAgICB7IGlkOiAnZl9kZXN0aXR1dGUnLCB0ZXh0OiAnZGVzdGl0dXRlJywgc3ViOiAnTGFja2luZyBiYXNpYyBuZWNlc3NpdGllcycgfSxcbiAgICAgICAgeyBpZDogJ2ZfaHVtYnVnJywgdGV4dDogJ2h1bWJ1ZycsIHN1YjogJ05vbnNlbnNlIG9yIHRyaWNrZXJ5JyB9LFxuICAgICAgXTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcigpOiB2b2lkIHtcbiAgICB0aGlzLmJvZHlFbC5pbm5lckhUTUwgPSAnJztcblxuICAgIGlmICh0aGlzLm1vZGUgPT09ICdjaDRfdm9pY2VzJykge1xuICAgICAgY29uc3QgY29tcFNlYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY29tcFNlYy5jbGFzc05hbWUgPSAndWstdXMtc2VjdGlvbic7XG4gICAgICBjb21wU2VjLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInVrLXVzLWhlYWRlclwiPkNvbXBhcmUgTW9kZXJuIEJyaXRpc2ggJmFtcDsgQW1lcmljYW4gRW5nbGlzaCAoUmVwbGF5IEFueXRpbWUpPC9kaXY+XG4gICAgICAgIDxwIGNsYXNzPVwidWstdXMtbm90ZVwiPlxuICAgICAgICAgIEFjY2VudHMgdmFyeSB3aWRlbHkgYWNyb3NzIEJyaXRhaW4gYW5kIGhhdmUgY2hhbmdlZCBvdmVyIHRpbWUgc2luY2UgMTg0My4gQ2xpY2sgYW55IGJ1dHRvbiBiZWxvdyB0byBjb21wYXJlIG1vZGVybiBCcml0aXNoIChVSykgYW5kIEFtZXJpY2FuIChVUykgdm9jYWJ1bGFyeSBhbmQgcHJvbnVuY2lhdGlvblx1MjAxNG1vZGVybiBzeW50aGVzaXplZCB2b2ljZXMgYXJlIHVzZWQgZm9yIGNvbXBhcmlzb24sIG5vdCBoaXN0b3JpY2FsIDE4NDMgcmVjb3JkaW5ncy5cbiAgICAgICAgPC9wPlxuICAgICAgYDtcbiAgICAgIGNvbnN0IGdyaWQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGdyaWQuY2xhc3NOYW1lID0gJ3VrLXVzLWdyaWQnO1xuXG4gICAgICBmb3IgKGNvbnN0IGl0ZW0gb2YgVUtfVVNfQ09NUEFSSVNPTlMpIHtcbiAgICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICBjYXJkLmNsYXNzTmFtZSA9ICd1ay11cy1jYXJkJztcblxuICAgICAgICBjb25zdCB0b3BpYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICB0b3BpYy5jbGFzc05hbWUgPSAndWstdXMtdG9waWMnO1xuICAgICAgICB0b3BpYy50ZXh0Q29udGVudCA9IGl0ZW0udG9waWM7XG5cbiAgICAgICAgY29uc3QgYnRuUm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIGJ0blJvdy5jbGFzc05hbWUgPSAndWstdXMtYnRucyc7XG5cbiAgICAgICAgY29uc3QgdWtCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgdWtCdG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgICB1a0J0bi5jbGFzc05hbWUgPSAndmljLWJ0biBicmFzcyBjb21wYWN0JztcbiAgICAgICAgdWtCdG4udGV4dENvbnRlbnQgPSBgXHVEODNEXHVERDBBICR7aXRlbS51a1dvcmR9YDtcbiAgICAgICAgdWtCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgdWtCdG4udGV4dENvbnRlbnQgPSAnXHVEODNEXHVERDBBIFNwZWFraW5nLi4uJztcbiAgICAgICAgICBzb3VuZC5zcGVha0NvbXBhcmlzb24oaXRlbS51a0V4YW1wbGUsICdlbi1HQicsICgpID0+IHtcbiAgICAgICAgICAgIHVrQnRuLnRleHRDb250ZW50ID0gYFx1RDgzRFx1REQwQSAke2l0ZW0udWtXb3JkfWA7XG4gICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0IHVzQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIHVzQnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgdXNCdG4uY2xhc3NOYW1lID0gJ3ZpYy1idG4gc2Vjb25kYXJ5IGNvbXBhY3QnO1xuICAgICAgICB1c0J0bi50ZXh0Q29udGVudCA9IGBcdUQ4M0RcdUREMEEgJHtpdGVtLnVzV29yZH1gO1xuICAgICAgICB1c0J0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICB1c0J0bi50ZXh0Q29udGVudCA9ICdcdUQ4M0RcdUREMEEgU3BlYWtpbmcuLi4nO1xuICAgICAgICAgIHNvdW5kLnNwZWFrQ29tcGFyaXNvbihpdGVtLnVzRXhhbXBsZSwgJ2VuLVVTJywgKCkgPT4ge1xuICAgICAgICAgICAgdXNCdG4udGV4dENvbnRlbnQgPSBgXHVEODNEXHVERDBBICR7aXRlbS51c1dvcmR9YDtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgYnRuUm93LmFwcGVuZENoaWxkKHVrQnRuKTtcbiAgICAgICAgYnRuUm93LmFwcGVuZENoaWxkKHVzQnRuKTtcblxuICAgICAgICBjb25zdCBub3RlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIG5vdGUuY2xhc3NOYW1lID0gJ3VrLXVzLWNhcmQtbm90ZSc7XG4gICAgICAgIG5vdGUudGV4dENvbnRlbnQgPSBpdGVtLm5vdGU7XG5cbiAgICAgICAgY2FyZC5hcHBlbmRDaGlsZCh0b3BpYyk7XG4gICAgICAgIGNhcmQuYXBwZW5kQ2hpbGQoYnRuUm93KTtcbiAgICAgICAgY2FyZC5hcHBlbmRDaGlsZChub3RlKTtcbiAgICAgICAgZ3JpZC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICAgIH1cblxuICAgICAgY29tcFNlYy5hcHBlbmRDaGlsZChncmlkKTtcbiAgICAgIHRoaXMuYm9keUVsLmFwcGVuZENoaWxkKGNvbXBTZWMpO1xuICAgIH1cblxuICAgIC8vIFNsb3RzIHNlY3Rpb25cbiAgICBjb25zdCBzbG90c1dyYXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBzbG90c1dyYXAuY2xhc3NOYW1lID0gJ3B1enpsZS1zbG90cyc7XG5cbiAgICBmb3IgKGNvbnN0IHNsb3Qgb2YgdGhpcy5zbG90cykge1xuICAgICAgY29uc3QgYm94ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBib3guY2xhc3NOYW1lID0gJ3B1enpsZS1zbG90LWNhcmQnO1xuICAgICAgYm94LmRhdGFzZXQuc2xvdElkID0gc2xvdC5pZDtcblxuICAgICAgY29uc3QgaGVhZGVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBoZWFkZXIuY2xhc3NOYW1lID0gJ3B1enpsZS1zbG90LWhlYWRlcic7XG4gICAgICBoZWFkZXIuaW5uZXJIVE1MID0gYDxzdHJvbmc+JHtzbG90LmxhYmVsfTwvc3Ryb25nPmA7XG5cbiAgICAgIGlmIChzbG90LnZvaWNlVXJsKSB7XG4gICAgICAgIGNvbnN0IGF1ZGlvQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGF1ZGlvQnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgYXVkaW9CdG4uY2xhc3NOYW1lID0gJ3ZpYy1idG4gYnJhc3MgY29tcGFjdCc7XG4gICAgICAgIGF1ZGlvQnRuLnRleHRDb250ZW50ID0gYFx1RDgzRFx1REQwQSAke3Nsb3Quc3BlYWtlckxhYmVsIHx8ICdQbGF5IFZvaWNlJ31gO1xuICAgICAgICBhdWRpb0J0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICAgICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgICBhdWRpb0J0bi50ZXh0Q29udGVudCA9ICdcdUQ4M0RcdUREMEEgUGxheWluZy4uLic7XG4gICAgICAgICAgc291bmQucGxheVZvaWNlKHNsb3Qudm9pY2VVcmwhLCAoKSA9PiB7XG4gICAgICAgICAgICBhdWRpb0J0bi50ZXh0Q29udGVudCA9IGBcdUQ4M0RcdUREMEEgJHtzbG90LnNwZWFrZXJMYWJlbCB8fCAnUmVwbGF5IFZvaWNlJ31gO1xuICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICAgICAgaGVhZGVyLmFwcGVuZENoaWxkKGF1ZGlvQnRuKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgcHJvbXB0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgncCcpO1xuICAgICAgcHJvbXB0LmNsYXNzTmFtZSA9ICdwdXp6bGUtc2xvdC1wcm9tcHQnO1xuICAgICAgcHJvbXB0LmlubmVySFRNTCA9IHNsb3QucHJvbXB0SHRtbDtcblxuICAgICAgY29uc3QgZHJvcFpvbmUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNvbnN0IHBsYWNlZENhcmRJZCA9IHRoaXMucGxhY2VtZW50cy5nZXQoc2xvdC5pZCk7XG4gICAgICBjb25zdCBwbGFjZWRDYXJkID0gdGhpcy5jYXJkcy5maW5kKChjKSA9PiBjLmlkID09PSBwbGFjZWRDYXJkSWQpO1xuICAgICAgZHJvcFpvbmUuY2xhc3NOYW1lID0gYHB1enpsZS1kcm9wem9uZSAke3BsYWNlZENhcmQgPyAnZmlsbGVkJyA6ICcnfSAke1xuICAgICAgICB0aGlzLnNlbGVjdGVkQ2FyZElkID8gJ2F3YWl0aW5nJyA6ICcnXG4gICAgICB9YDtcbiAgICAgIGRyb3Bab25lLnRleHRDb250ZW50ID0gcGxhY2VkQ2FyZFxuICAgICAgICA/IGAke3BsYWNlZENhcmQudGV4dH0gIChjbGljayB0byByZW1vdmUpYFxuICAgICAgICA6IHRoaXMuc2VsZWN0ZWRDYXJkSWRcbiAgICAgICAgICA/ICdDbGljayBoZXJlIHRvIHBsYWNlIHNlbGVjdGVkIGZyYWdtZW50J1xuICAgICAgICAgIDogJ0RyYWcgYSBmcmFnbWVudCBoZXJlIFx1MjAxNCBvciBjbGljayBhIGZyYWdtZW50IGJlbG93LCB0aGVuIGNsaWNrIGhlcmUnO1xuXG4gICAgICAvLyBIVE1MNSBEcmFnICYgRHJvcCArIENsaWNrLXRvLVBsYWNlIGZvciBDaHJvbWVib29rIHRyYWNrcGFkc1xuICAgICAgZHJvcFpvbmUuYWRkRXZlbnRMaXN0ZW5lcignZHJhZ292ZXInLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGRyb3Bab25lLmNsYXNzTGlzdC5hZGQoJ2RyYWctb3ZlcicpO1xuICAgICAgfSk7XG4gICAgICBkcm9wWm9uZS5hZGRFdmVudExpc3RlbmVyKCdkcmFnbGVhdmUnLCAoKSA9PiB7XG4gICAgICAgIGRyb3Bab25lLmNsYXNzTGlzdC5yZW1vdmUoJ2RyYWctb3ZlcicpO1xuICAgICAgfSk7XG4gICAgICBkcm9wWm9uZS5hZGRFdmVudExpc3RlbmVyKCdkcm9wJywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBkcm9wWm9uZS5jbGFzc0xpc3QucmVtb3ZlKCdkcmFnLW92ZXInKTtcbiAgICAgICAgY29uc3QgY2lkID0gZS5kYXRhVHJhbnNmZXI/LmdldERhdGEoJ3RleHQvcGxhaW4nKTtcbiAgICAgICAgaWYgKGNpZCkgdGhpcy5wbGFjZUNhcmRJblNsb3Qoc2xvdC5pZCwgY2lkKTtcbiAgICAgIH0pO1xuICAgICAgZHJvcFpvbmUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNlbGVjdGVkQ2FyZElkKSB7XG4gICAgICAgICAgdGhpcy5wbGFjZUNhcmRJblNsb3Qoc2xvdC5pZCwgdGhpcy5zZWxlY3RlZENhcmRJZCk7XG4gICAgICAgIH0gZWxzZSBpZiAocGxhY2VkQ2FyZCkge1xuICAgICAgICAgIHNvdW5kLnBsYXkoJ3VpX2NsaWNrJywgMC40NSk7XG4gICAgICAgICAgdGhpcy5wbGFjZW1lbnRzLmRlbGV0ZShzbG90LmlkKTtcbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgYm94LmFwcGVuZENoaWxkKGhlYWRlcik7XG4gICAgICBib3guYXBwZW5kQ2hpbGQocHJvbXB0KTtcbiAgICAgIGJveC5hcHBlbmRDaGlsZChkcm9wWm9uZSk7XG4gICAgICBzbG90c1dyYXAuYXBwZW5kQ2hpbGQoYm94KTtcbiAgICB9XG5cbiAgICAvLyBCYW5rIG9mIGRyYWdnYWJsZS9jbGlja2FibGUgY2FyZHNcbiAgICBjb25zdCBiYW5rVGl0bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBiYW5rVGl0bGUuY2xhc3NOYW1lID0gJ3B1enpsZS1iYW5rLXRpdGxlJztcbiAgICBiYW5rVGl0bGUudGV4dENvbnRlbnQgPSAnQXZhaWxhYmxlIEZyYWdtZW50cyAoRHJhZyBpbnRvIGEgc2xvdCwgb3IgY2xpY2sgdG8gc2VsZWN0KTonO1xuXG4gICAgY29uc3QgYmFuayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGJhbmsuY2xhc3NOYW1lID0gJ3B1enpsZS1iYW5rJztcblxuICAgIGNvbnN0IHVzZWRJZHMgPSBuZXcgU2V0KHRoaXMucGxhY2VtZW50cy52YWx1ZXMoKSk7XG4gICAgZm9yIChjb25zdCBjYXJkIG9mIHRoaXMuY2FyZHMpIHtcbiAgICAgIGlmICh1c2VkSWRzLmhhcyhjYXJkLmlkKSkgY29udGludWU7XG4gICAgICBjb25zdCBlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgZWwudHlwZSA9ICdidXR0b24nO1xuICAgICAgZWwuZHJhZ2dhYmxlID0gdHJ1ZTtcbiAgICAgIGVsLmNsYXNzTmFtZSA9IGBwdXp6bGUtY2FyZCAke3RoaXMuc2VsZWN0ZWRDYXJkSWQgPT09IGNhcmQuaWQgPyAnc2VsZWN0ZWQnIDogJyd9YDtcbiAgICAgIGVsLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cInB1enpsZS1jYXJkLW1haW5cIj4ke2NhcmQudGV4dH08L3NwYW4+JHtcbiAgICAgICAgY2FyZC5zdWIgPyBgPHNwYW4gY2xhc3M9XCJwdXp6bGUtY2FyZC1zdWJcIj4ke2NhcmQuc3VifTwvc3Bhbj5gIDogJydcbiAgICAgIH1gO1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignZHJhZ3N0YXJ0JywgKGUpID0+IHtcbiAgICAgICAgZS5kYXRhVHJhbnNmZXI/LnNldERhdGEoJ3RleHQvcGxhaW4nLCBjYXJkLmlkKTtcbiAgICAgICAgdGhpcy5zZWxlY3RlZENhcmRJZCA9IGNhcmQuaWQ7XG4gICAgICB9KTtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBzb3VuZC5wbGF5KCd1aV9jbGljaycsIDAuNDUpO1xuICAgICAgICB0aGlzLnNlbGVjdGVkQ2FyZElkID0gdGhpcy5zZWxlY3RlZENhcmRJZCA9PT0gY2FyZC5pZCA/IG51bGwgOiBjYXJkLmlkO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSk7XG4gICAgICBiYW5rLmFwcGVuZENoaWxkKGVsKTtcbiAgICB9XG5cbiAgICB0aGlzLmJvZHlFbC5hcHBlbmRDaGlsZChzbG90c1dyYXApO1xuICAgIHRoaXMuYm9keUVsLmFwcGVuZENoaWxkKGJhbmtUaXRsZSk7XG4gICAgdGhpcy5ib2R5RWwuYXBwZW5kQ2hpbGQoYmFuayk7XG4gIH1cblxuICBwcml2YXRlIHBsYWNlQ2FyZEluU2xvdChzbG90SWQ6IHN0cmluZywgY2FyZElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBzb3VuZC5wbGF5KCd1aV9jbGljaycsIDAuNTUpO1xuICAgIC8vIFJlbW92ZSBjYXJkIGZyb20gYW55IG90aGVyIHNsb3QgZmlyc3RcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiB0aGlzLnBsYWNlbWVudHMuZW50cmllcygpKSB7XG4gICAgICBpZiAodiA9PT0gY2FyZElkKSB0aGlzLnBsYWNlbWVudHMuZGVsZXRlKGspO1xuICAgIH1cbiAgICB0aGlzLnBsYWNlbWVudHMuc2V0KHNsb3RJZCwgY2FyZElkKTtcbiAgICB0aGlzLnNlbGVjdGVkQ2FyZElkID0gbnVsbDtcbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBldmFsdWF0ZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wbGFjZW1lbnRzLnNpemUgPCB0aGlzLnNsb3RzLmxlbmd0aCkge1xuICAgICAgc291bmQucGxheSgnY2xvY2tfdGljaycsIDAuNik7XG4gICAgICB0aGlzLnNob3dGZWVkYmFjayhcbiAgICAgICAgJ1BsYWNlIGEgZnJhZ21lbnQgaW50byBldmVyeSBzbG90IGZpcnN0IHNvIHdlIGNhbiBjaGVjayB5b3VyIGZ1bGwgaW50ZXJwcmV0YXRpb24hJyxcbiAgICAgICAgZmFsc2VcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgYWxsQ29ycmVjdCA9IHRoaXMuc2xvdHMuZXZlcnkoKHMpID0+IHRoaXMucGxhY2VtZW50cy5nZXQocy5pZCkgPT09IHMuY29ycmVjdENhcmRJZCk7XG5cbiAgICBpZiAoIWFsbENvcnJlY3QpIHtcbiAgICAgIHNvdW5kLnBsYXkoJ2Nsb2NrX3RpY2snLCAwLjcpO1xuICAgICAgaWYgKHRoaXMubW9kZSA9PT0gJ2NoM190YWlsb3InKSB7XG4gICAgICAgIGNvbnN0IHVzZWRSdWRlID0gdGhpcy5wbGFjZW1lbnRzLmdldCgndDEnKSA9PT0gJ3RfcnVkZSc7XG4gICAgICAgIGNvbnN0IHVzZWRHdWVzcyA9IHRoaXMucGxhY2VtZW50cy5nZXQoJ3QyJykgPT09ICd0X2d1ZXNzJztcbiAgICAgICAgaWYgKHVzZWRSdWRlKSB7XG4gICAgICAgICAgdGhpcy5zaG93RmVlZGJhY2soXG4gICAgICAgICAgICAnTGFkeSBQZW1iZXJ0b24gZ2FzcHMsIGxvb2tpbmcgZXZlbiBtb3JlIGluZGlnbmFudDogXCJIb3cgaW1wZXJ0aW5lbnQhIEFjY3VzaW5nIGEgY3VzdG9tZXIgc29sdmVzIG5vdGhpbmchXCIgXHUyMDE0IE1yLiBPc2VpIHdoaXNwZXJzOiBcIlRyeSBhbiBvcGVuaW5nIHRvbmUgdGhhdCBzaG93cyByZXNwZWN0IGFuZCBhY2tub3dsZWRnZXMgYm90aCByZWNvcmRzLlwiJyxcbiAgICAgICAgICAgIGZhbHNlXG4gICAgICAgICAgKTtcbiAgICAgICAgfSBlbHNlIGlmICh1c2VkR3Vlc3MpIHtcbiAgICAgICAgICB0aGlzLnNob3dGZWVkYmFjayhcbiAgICAgICAgICAgICdNci4gT3NlaSBjaHVja2xlcyBuZXJ2b3VzbHk6IFwiQSBzbm93eSBvd2w/IExhZHkgUGVtYmVydG9uIHdhbnRzIHJlYWwgZmFjdHMgZnJvbSB0aGUgb3JkZXIgc2xpcCBhbmQgZmFicmljIGxlZGdlciFcIiBUcnkgbWF0Y2hpbmcgdGhlIGZhY3R1YWwgY2x1ZS4nLFxuICAgICAgICAgICAgZmFsc2VcbiAgICAgICAgICApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc2hvd0ZlZWRiYWNrKFxuICAgICAgICAgICAgJ0FsbW9zdCEgQ2hlY2sgdGhhdCBlYWNoIGZyYWdtZW50IHNpdHMgaW4gdGhlIHJpZ2h0IHN0ZXA6IDEpIFJlc3BlY3RmdWwgT3BlbmluZywgMikgU2hvcCBMZWRnZXIgRXZpZGVuY2UsIDMpIFdhcm0gUmVzb2x1dGlvbi4nLFxuICAgICAgICAgICAgZmFsc2VcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJ2NoNF92b2ljZXMnKSB7XG4gICAgICAgIGNvbnN0IHVzZWRNeXRoID0gQXJyYXkuZnJvbSh0aGlzLnBsYWNlbWVudHMudmFsdWVzKCkpLmluY2x1ZGVzKCd2X215dGgnKTtcbiAgICAgICAgaWYgKHVzZWRNeXRoKSB7XG4gICAgICAgICAgdGhpcy5zaG93RmVlZGJhY2soXG4gICAgICAgICAgICAnV2F0Y2ggb3V0IGZvciB0aGF0IG1pc2NvbmNlcHRpb24hIExpc3RlbiBhZ2FpbiB0byBNYWV2ZSwgQXJ0aWUsIGFuZCBEci4gTWVuc2FoXHUyMDE0QnJpdGFpbiBoYXMgbWFueSBkaXN0aW5jdCByZWdpb25hbCBhY2NlbnRzLCBhbmQgRW5nbGlzaCBpbiAxODQzIGRpZmZlcmVkIGZyb20gbW9kZXJuIEJyaXRpc2ggc3BlZWNoLicsXG4gICAgICAgICAgICBmYWxzZVxuICAgICAgICAgICk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5zaG93RmVlZGJhY2soXG4gICAgICAgICAgICAnTm90IHF1aXRlIG1hdGNoZWQhIFJlcGxheSBlYWNoIHZvaWNlIGNsaXAgYW5kIGNoZWNrIHdoaWNoIHNwZWFrZXIgdXNlZCBcImp1bXBlciAmIGJpc2N1aXQsXCIgd2hpY2ggdXNlZCBcInF1ZWVyXCIgKDE4NDMpLCBhbmQgd2hpY2ggc3Bva2UgYWJvdXQgXCJiZW5ldm9sZW5jZS5cIicsXG4gICAgICAgICAgICBmYWxzZVxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc2hvd0ZlZWRiYWNrKFxuICAgICAgICAgICdPbmUgb3IgbW9yZSBmcmFnbWVudHMgZG8gbm90IG1hdGNoIHRoZSBjb250ZXh0IGNsdWVzLiBSZS1yZWFkIHRoZSBoaWdobGlnaHRlZCB3b3JkcyBjYXJlZnVsbHkgYW5kIGNsaWNrIGFueSBwbGFjZWQgY2FyZCB0byBzd2FwIGl0IScsXG4gICAgICAgICAgZmFsc2VcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBTVUNDRVNTIVxuICAgIHNvdW5kLnBsYXkoJ2Rpc2NvdmVyJywgMC44NSk7XG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ2NoMl9tZXNzYWdlJykge1xuICAgICAgZ2FtZVN0YXRlLnVubG9ja1BocmFzZSgncG9zdF9oYXN0ZScpO1xuICAgICAgZ2FtZVN0YXRlLnVubG9ja1BocmFzZSgnZm9ydG5pZ2h0Jyk7XG4gICAgICBnYW1lU3RhdGUudW5sb2NrUGhyYXNlKCdmYXJ0aGluZycpO1xuICAgICAgZ2FtZVN0YXRlLnNldFN0YWdlKCdjaDJfZmluZF9wYWNrYWdlJyk7XG4gICAgICB0aGlzLnNob3dGZWVkYmFjayhcbiAgICAgICAgJ01lc3NhZ2UgRGVjb2RlZCEgXCJEZWxpdmVyIHRoZSBicmFzcy1ib3VuZCBwYXJjZWwgcmlnaHQgYXdheVx1MjAxNGhpZGRlbiBiZW5lYXRoIHRoZSBiYWtlcnkgYXduaW5nLCB3b3J0aCBmYXIgbW9yZSB0aGFuIGEgcXVhcnRlci1wZW5ueSFcIiBHbyBjaGVjayBiZW5lYXRoIHRoZSBCYWtlcnkgQXduaW5nIScsXG4gICAgICAgIHRydWVcbiAgICAgICk7XG4gICAgICBzZXRUaW1lb3V0KCgpID0+IHRoaXMuY2xvc2UoKSwgMTUwMCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLm1vZGUgPT09ICdjaDNfdGFpbG9yJykge1xuICAgICAgZ2FtZVN0YXRlLnVubG9ja1BocmFzZSgnaW5kaWduYW50Jyk7XG4gICAgICBnYW1lU3RhdGUudW5sb2NrUGhyYXNlKCdpbXBlcnRpbmVudCcpO1xuICAgICAgZ2FtZVN0YXRlLnVubG9ja1BocmFzZSgnbWlydGgnKTtcbiAgICAgIGdhbWVTdGF0ZS5hZGRJdGVtKCdjcmFua19oYW5kbGUnKTtcbiAgICAgIGdhbWVTdGF0ZS5zZXRTdGFnZSgnY2gzX2hhc19jcmFuaycpO1xuICAgICAgdGhpcy5zaG93RmVlZGJhY2soXG4gICAgICAgICdMYWR5IFBlbWJlcnRvbiBzbWlsZXMgd2FybWx5OiBcIk9oISBBbiBpbmsgc211ZGdlXHUyMDE0YW5kIG15IGVtZXJhbGQgY29hdCBpcyBhbHJlYWR5IGZpbmlzaGVkISBXaGF0IGpveWZ1bCBtaXJ0aCFcIiBNci4gT3NlaSBoYW5kcyB5b3UgdGhlIEJyYXNzIENyYW5rIEhhbmRsZSEnLFxuICAgICAgICB0cnVlXG4gICAgICApO1xuICAgICAgc2V0VGltZW91dCgoKSA9PiB0aGlzLmNsb3NlKCksIDE4MDApO1xuICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlID09PSAnY2g0X3ZvaWNlcycpIHtcbiAgICAgIGdhbWVTdGF0ZS51bmxvY2tQaHJhc2UoJ2p1bXBlcl9iaXNjdWl0Jyk7XG4gICAgICBnYW1lU3RhdGUudW5sb2NrUGhyYXNlKCdxdWVlcl8xODQzJyk7XG4gICAgICBnYW1lU3RhdGUudW5sb2NrUGhyYXNlKCdiZW5ldm9sZW5jZScpO1xuICAgICAgZ2FtZVN0YXRlLmFkZEl0ZW0oJ3Bvd2VyX3JlZ3VsYXRvcicpO1xuICAgICAgZ2FtZVN0YXRlLnNldFN0YWdlKCdjaDRfaGFzX3JlZ3VsYXRvcicpO1xuICAgICAgdGhpcy5zaG93RmVlZGJhY2soXG4gICAgICAgICdEci4gRXZlbHluIE1lbnNhaCBiZWFtczogXCJCcmlsbGlhbnQgbGluZ3Vpc3RpYyBkZXRlY3RpdmUgd29yayEgWW91XFwndmUgZWFybmVkIHRoZSBQb3dlciBSZWd1bGF0b3JcdTIwMTRodXJyeSBiYWNrIHRvIE1yLiBBbGRyaWRnZVxcJ3Mgd29ya3Nob3AhXCInLFxuICAgICAgICB0cnVlXG4gICAgICApO1xuICAgICAgc2V0VGltZW91dCgoKSA9PiB0aGlzLmNsb3NlKCksIDE4MDApO1xuICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlID09PSAnY2g1X2NpcGhlcicpIHtcbiAgICAgIHRoaXMuc2hvd0ZlZWRiYWNrKFxuICAgICAgICAnVGVtcG9yYWwgUGhyYXNlYm9vayBTZWFsIFVOTE9DS0VEISBQdWxsIHRoZSBNYXN0ZXIgUG9ydGFsIFN3aXRjaCB0byByZXR1cm4gdG8gMjAyNiEnLFxuICAgICAgICB0cnVlXG4gICAgICApO1xuICAgICAgY29uc3QgY2IgPSB0aGlzLm9uQ2lwaGVyU3VjY2VzcztcbiAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICB0aGlzLmNsb3NlKCk7XG4gICAgICAgIGNiPy4oKTtcbiAgICAgIH0sIDExMDApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2hvd0ZlZWRiYWNrKG1zZzogc3RyaW5nLCBzdWNjZXNzOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5mZWVkYmFja0VsLnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRoaXMuZmVlZGJhY2tFbC5jbGFzc05hbWUgPSBgcHV6emxlLWZlZWRiYWNrICR7c3VjY2VzcyA/ICdzdWNjZXNzJyA6ICdlcnJvcid9YDtcbiAgfVxufVxuIiwgImltcG9ydCB7IGdhbWVTdGF0ZSB9IGZyb20gJy4uL3N0YXRlL2dhbWVTdGF0ZSc7XG5pbXBvcnQgeyBzb3VuZCB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IElURU1TLCBQSFJBU0VCT09LX0VOVFJJRVMgfSBmcm9tICcuLi9kYXRhL3N0b3J5RGF0YSc7XG5pbXBvcnQgeyBEaWFsb2d1ZVBheWxvYWQsIExhbmd1YWdlUHV6emxlTW9kZSwgUGhyYXNlYm9va0VudHJ5LCBSZXBhaXJNb2RlIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgUmVwYWlyUGFuZWxDb250cm9sbGVyIH0gZnJvbSAnLi9yZXBhaXJQYW5lbCc7XG5pbXBvcnQgeyBMYW5ndWFnZVB1enpsZUNvbnRyb2xsZXIgfSBmcm9tICcuL2xhbmd1YWdlUHV6emxlTW9kYWwnO1xuXG5leHBvcnQgY2xhc3MgSHVkT3ZlcmxheUNvbnRyb2xsZXIge1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdGl0bGVOYW1lSW5wdXQ6IEhUTUxJbnB1dEVsZW1lbnQgfCBudWxsO1xuICBwcml2YXRlIG9iamVjdGl2ZUNhcmQ6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG9iamVjdGl2ZVRleHQ6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNoYXB0ZXJQaWxsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBsb2NhdGlvblBpbGw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZEFjdGlvbnM6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGludmVudG9yeUJhcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaW52ZW50b3J5U2xvdHM6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNvbnRyb2xzQ2hpcDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcGhyYXNlQmFkZ2U6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJ0bkF1ZGlvOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Db250aW51ZTogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBkaWFsb2d1ZU92ZXJsYXk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRpYWxvZ3VlUG9ydHJhaXRXcmFwOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkaWFsb2d1ZVBvcnRyYWl0SW1nOiBIVE1MSW1hZ2VFbGVtZW50O1xuICBwcml2YXRlIGRpYWxvZ3VlU3BlYWtlck5hbWU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRpYWxvZ3VlU3BlYWtlclJvbGU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRpYWxvZ3VlVm9pY2VCdG46IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGRpYWxvZ3VlU3RvcEJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgZGlhbG9ndWVUZXh0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkaWFsb2d1ZVN1YnRpdGxlc09mZjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGlhbG9ndWVDbHVlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkaWFsb2d1ZUNob2ljZXM6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGFjdGl2ZURpYWxvZ3VlUGF5bG9hZDogRGlhbG9ndWVQYXlsb2FkIHwgbnVsbCA9IG51bGw7XG5cbiAgcHJpdmF0ZSBwaHJhc2Vib29rTW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHBocmFzZWJvb2tMaXN0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBoZWxwTW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGF1ZGlvTW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNvbXBsZXRlTW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNvbXBsZXRlU3VtbWFyeTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdG9hc3RCYW5uZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHBvcnRhbEZsYXNoOiBIVE1MRWxlbWVudDtcblxuICAvLyBBdWRpbyBzZXR0aW5ncyBjb250cm9sc1xuICBwcml2YXRlIHNsaWRlck1hc3RlcjogSFRNTElucHV0RWxlbWVudDtcbiAgcHJpdmF0ZSBzbGlkZXJNdXNpYzogSFRNTElucHV0RWxlbWVudDtcbiAgcHJpdmF0ZSBzbGlkZXJEaWFsb2d1ZTogSFRNTElucHV0RWxlbWVudDtcbiAgcHJpdmF0ZSBzbGlkZXJTZng6IEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgdmFsTWFzdGVyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxNdXNpYzogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdmFsRGlhbG9ndWU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHZhbFNmeDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQXVkaW9NdXRlOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5BdWRpb1N1YnRpdGxlczogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQXVkaW9SZXBsYXlMYXN0OiBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHRvYXN0VGltZXIgPSAwO1xuICBwdWJsaWMgcmVwYWlyUGFuZWw6IFJlcGFpclBhbmVsQ29udHJvbGxlcjtcbiAgcHVibGljIGxhbmd1YWdlUHV6emxlOiBMYW5ndWFnZVB1enpsZUNvbnRyb2xsZXI7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgICB0aGlzLnRpdGxlTmFtZUlucHV0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW5hbWUtaW5wdXQnKSBhcyBIVE1MSW5wdXRFbGVtZW50IHwgbnVsbDtcbiAgICB0aGlzLm9iamVjdGl2ZUNhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb2JqZWN0aXZlLWNhcmQnKSE7XG4gICAgdGhpcy5vYmplY3RpdmVUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29iamVjdGl2ZS10ZXh0JykhO1xuICAgIHRoaXMuY2hhcHRlclBpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hhcHRlci1waWxsJykhO1xuICAgIHRoaXMubG9jYXRpb25QaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvY2F0aW9uLXBpbGwnKSE7XG4gICAgdGhpcy5odWRBY3Rpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1hY3Rpb25zJykhO1xuICAgIHRoaXMuaW52ZW50b3J5QmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ludmVudG9yeS1iYXInKSE7XG4gICAgdGhpcy5pbnZlbnRvcnlTbG90cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnZlbnRvcnktc2xvdHMnKSE7XG4gICAgdGhpcy5jb250cm9sc0NoaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29udHJvbHMtY2hpcCcpITtcbiAgICB0aGlzLnBocmFzZUJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BocmFzZS1iYWRnZScpITtcbiAgICB0aGlzLmJ0bkF1ZGlvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hdWRpby1zZXR0aW5ncycpITtcbiAgICB0aGlzLmJ0bkNvbnRpbnVlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb250aW51ZS1nYW1lJykhO1xuXG4gICAgdGhpcy5kaWFsb2d1ZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlhbG9ndWUtb3ZlcmxheScpITtcbiAgICB0aGlzLmRpYWxvZ3VlUG9ydHJhaXRXcmFwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RpYWxvZ3VlLXBvcnRyYWl0LXdyYXAnKSE7XG4gICAgdGhpcy5kaWFsb2d1ZVBvcnRyYWl0SW1nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RpYWxvZ3VlLXBvcnRyYWl0LWltZycpIGFzIEhUTUxJbWFnZUVsZW1lbnQ7XG4gICAgdGhpcy5kaWFsb2d1ZVNwZWFrZXJOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RpYWxvZ3VlLXNwZWFrZXItbmFtZScpITtcbiAgICB0aGlzLmRpYWxvZ3VlU3BlYWtlclJvbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlhbG9ndWUtc3BlYWtlci1yb2xlJykhO1xuICAgIHRoaXMuZGlhbG9ndWVWb2ljZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZGlhbG9ndWUtdm9pY2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmRpYWxvZ3VlU3RvcEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZGlhbG9ndWUtc3RvcCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuZGlhbG9ndWVUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RpYWxvZ3VlLXRleHQnKSE7XG4gICAgdGhpcy5kaWFsb2d1ZVN1YnRpdGxlc09mZiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaWFsb2d1ZS1zdWJ0aXRsZXMtb2ZmJykhO1xuICAgIHRoaXMuZGlhbG9ndWVDbHVlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RpYWxvZ3VlLWNsdWUnKSE7XG4gICAgdGhpcy5kaWFsb2d1ZUNob2ljZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlhbG9ndWUtY2hvaWNlcycpITtcblxuICAgIHRoaXMucGhyYXNlYm9va01vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BocmFzZWJvb2stbW9kYWwnKSE7XG4gICAgdGhpcy5waHJhc2Vib29rTGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaHJhc2Vib29rLWxpc3QnKSE7XG4gICAgdGhpcy5oZWxwTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1tb2RhbCcpITtcbiAgICB0aGlzLmF1ZGlvTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXVkaW8tc2V0dGluZ3MtbW9kYWwnKSE7XG4gICAgdGhpcy5jb21wbGV0ZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbXBsZXRlLW1vZGFsJykhO1xuICAgIHRoaXMuY29tcGxldGVTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbXBsZXRlLXN1bW1hcnknKSE7XG4gICAgdGhpcy50b2FzdEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1iYW5uZXInKSE7XG4gICAgdGhpcy5wb3J0YWxGbGFzaCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb3J0YWwtZmxhc2gnKSE7XG5cbiAgICB0aGlzLnNsaWRlck1hc3RlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzbGlkZXItbWFzdGVyLXZvbCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gICAgdGhpcy5zbGlkZXJNdXNpYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzbGlkZXItbXVzaWMtdm9sJykgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgICB0aGlzLnNsaWRlckRpYWxvZ3VlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NsaWRlci1kaWFsb2d1ZS12b2wnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICAgIHRoaXMuc2xpZGVyU2Z4ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NsaWRlci1zZngtdm9sJykgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgICB0aGlzLnZhbE1hc3RlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtbWFzdGVyLXZvbCcpITtcbiAgICB0aGlzLnZhbE11c2ljID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1tdXNpYy12b2wnKSE7XG4gICAgdGhpcy52YWxEaWFsb2d1ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtZGlhbG9ndWUtdm9sJykhO1xuICAgIHRoaXMudmFsU2Z4ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1zZngtdm9sJykhO1xuICAgIHRoaXMuYnRuQXVkaW9NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hdWRpby1tdXRlLXRvZ2dsZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuQXVkaW9TdWJ0aXRsZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWF1ZGlvLXN1YnRpdGxlcy10b2dnbGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmJ0bkF1ZGlvUmVwbGF5TGFzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYXVkaW8tcmVwbGF5LWxhc3QnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMucmVwYWlyUGFuZWwgPSBuZXcgUmVwYWlyUGFuZWxDb250cm9sbGVyKCk7XG4gICAgdGhpcy5sYW5ndWFnZVB1enpsZSA9IG5ldyBMYW5ndWFnZVB1enpsZUNvbnRyb2xsZXIoKTtcblxuICAgIHRoaXMucmVwYWlyUGFuZWwuc2V0Q2lwaGVyQ2FsbGJhY2soKG9uU3VjY2VzcykgPT4ge1xuICAgICAgdGhpcy5sYW5ndWFnZVB1enpsZS5vcGVuKCdjaDVfY2lwaGVyJywgb25TdWNjZXNzKTtcbiAgICB9KTtcblxuICAgIGlmICh0aGlzLnRpdGxlTmFtZUlucHV0ICYmIGdhbWVTdGF0ZS5oYXNDdXN0b21pemVkKSB7XG4gICAgICB0aGlzLnRpdGxlTmFtZUlucHV0LnZhbHVlID0gZ2FtZVN0YXRlLmN1c3RvbWl6YXRpb24ubmFtZTtcbiAgICB9XG5cbiAgICB0aGlzLmJpbmRVaUV2ZW50cygpO1xuICAgIHRoaXMuYmluZFN0YXRlRXZlbnRzKCk7XG4gICAgdGhpcy5zeW5jQXVkaW9TZXR0aW5nc1VpKCk7XG4gICAgdGhpcy51cGRhdGVBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgY29tbWl0VGl0bGVOYW1lKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50aXRsZU5hbWVJbnB1dCkgcmV0dXJuO1xuICAgIGNvbnN0IHZhbCA9IHRoaXMudGl0bGVOYW1lSW5wdXQudmFsdWUudHJpbSgpO1xuICAgIGlmICh2YWwpIHtcbiAgICAgIGdhbWVTdGF0ZS5zZXRQbGF5ZXJOYW1lKHZhbCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBiaW5kVWlFdmVudHMoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICBzb3VuZC5wbGF5KCdib29rX2NoaW1lJywgMC43KTtcbiAgICAgIHRoaXMuY29tbWl0VGl0bGVOYW1lKCk7XG4gICAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIGdhbWVTdGF0ZS5zdGFydEFkdmVudHVyZShmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnRpdGxlTmFtZUlucHV0Py5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmIChlLmtleSA9PT0gJ0VudGVyJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpPy5jbGljaygpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Db250aW51ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgc291bmQucGxheSgnYm9va19jaGltZScsIDAuNyk7XG4gICAgICB0aGlzLmNvbW1pdFRpdGxlTmFtZSgpO1xuICAgICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICBnYW1lU3RhdGUuc3RhcnRBZHZlbnR1cmUodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBocmFzZWJvb2snKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgIHNvdW5kLnBsYXkoJ3BhcGVyX3J1c3RsZScsIDAuNjUpO1xuICAgICAgdGhpcy5vcGVuUGhyYXNlYm9vaygpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1waHJhc2Vib29rJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbHMoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgc291bmQucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMub3BlbkhlbHAoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtaGVscCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlTW9kYWxzKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAtb2snKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC5wbGF5KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5jbG9zZU1vZGFscygpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXNldC1zYXZlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgYXN5bmMgKCkgPT4ge1xuICAgICAgc291bmQucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbHMoKTtcbiAgICAgIGF3YWl0IGdhbWVTdGF0ZS5yZXNldEZyZXNoKHRydWUpO1xuICAgICAgZ2FtZVN0YXRlLnN0YXJ0QWR2ZW50dXJlKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIC8vIEF1ZGlvIFNldHRpbmdzIG1vZGFsXG4gICAgdGhpcy5idG5BdWRpby5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgc291bmQucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMub3BlbkF1ZGlvU2V0dGluZ3MoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtYXVkaW8nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC5wbGF5KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5jbG9zZU1vZGFscygpO1xuICAgIH0pO1xuXG4gICAgY29uc3Qgb25TbGlkZXJJbnB1dCA9ICgpID0+IHtcbiAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgY29uc3QgbmV4dCA9IHNvdW5kLnVwZGF0ZVNldHRpbmdzKHtcbiAgICAgICAgbWFzdGVyVm9sdW1lOiBOdW1iZXIodGhpcy5zbGlkZXJNYXN0ZXIudmFsdWUpIC8gMTAwLFxuICAgICAgICBtdXNpY1ZvbHVtZTogTnVtYmVyKHRoaXMuc2xpZGVyTXVzaWMudmFsdWUpIC8gMTAwLFxuICAgICAgICBkaWFsb2d1ZVZvbHVtZTogTnVtYmVyKHRoaXMuc2xpZGVyRGlhbG9ndWUudmFsdWUpIC8gMTAwLFxuICAgICAgICBzZnhWb2x1bWU6IE51bWJlcih0aGlzLnNsaWRlclNmeC52YWx1ZSkgLyAxMDAsXG4gICAgICB9KTtcbiAgICAgIGdhbWVTdGF0ZS5zZXRBdWRpb1NldHRpbmdzKG5leHQpO1xuICAgICAgdGhpcy5zeW5jQXVkaW9TZXR0aW5nc1VpKCk7XG4gICAgfTtcbiAgICB0aGlzLnNsaWRlck1hc3Rlci5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsIG9uU2xpZGVySW5wdXQpO1xuICAgIHRoaXMuc2xpZGVyTXVzaWMuYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCBvblNsaWRlcklucHV0KTtcbiAgICB0aGlzLnNsaWRlckRpYWxvZ3VlLmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0Jywgb25TbGlkZXJJbnB1dCk7XG4gICAgdGhpcy5zbGlkZXJTZnguYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCBvblNsaWRlcklucHV0KTtcblxuICAgIHRoaXMuYnRuQXVkaW9NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICBjb25zdCBuZXh0ID0gc291bmQudXBkYXRlU2V0dGluZ3MoeyBtdXRlZDogIXNvdW5kLmlzTXV0ZWQoKSB9KTtcbiAgICAgIGdhbWVTdGF0ZS5zZXRBdWRpb1NldHRpbmdzKG5leHQpO1xuICAgICAgdGhpcy5zeW5jQXVkaW9TZXR0aW5nc1VpKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkF1ZGlvU3VidGl0bGVzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQucGxheSgndWlfY2xpY2snKTtcbiAgICAgIGNvbnN0IGN1ciA9IGdhbWVTdGF0ZS5hdWRpb1NldHRpbmdzLnN1YnRpdGxlc0VuYWJsZWQ7XG4gICAgICBjb25zdCBuZXh0ID0gc291bmQudXBkYXRlU2V0dGluZ3MoeyBzdWJ0aXRsZXNFbmFibGVkOiAhY3VyIH0pO1xuICAgICAgZ2FtZVN0YXRlLnNldEF1ZGlvU2V0dGluZ3MobmV4dCk7XG4gICAgICB0aGlzLnN5bmNBdWRpb1NldHRpbmdzVWkoKTtcbiAgICAgIHRoaXMuYXBwbHlTdWJ0aXRsZVZpc2liaWxpdHkoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2hvdy1zdWJ0aXRsZXMtaW5saW5lJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQucGxheSgndWlfY2xpY2snKTtcbiAgICAgIGNvbnN0IG5leHQgPSBzb3VuZC51cGRhdGVTZXR0aW5ncyh7IHN1YnRpdGxlc0VuYWJsZWQ6IHRydWUgfSk7XG4gICAgICBnYW1lU3RhdGUuc2V0QXVkaW9TZXR0aW5ncyhuZXh0KTtcbiAgICAgIHRoaXMuc3luY0F1ZGlvU2V0dGluZ3NVaSgpO1xuICAgICAgdGhpcy5hcHBseVN1YnRpdGxlVmlzaWJpbGl0eSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5BdWRpb1JlcGxheUxhc3QuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgIGlmICghc291bmQuaGFzTGFzdERpYWxvZ3VlKCkpIHtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoJ1NwZWFrIHdpdGggYSBjaGFyYWN0ZXIgZmlyc3QgdG8gcmVwbGF5IHRoZWlyIGRpYWxvZ3VlIScpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICB0aGlzLmJ0bkF1ZGlvUmVwbGF5TGFzdC50ZXh0Q29udGVudCA9ICdcdUQ4M0RcdUREMEEgU3BlYWtpbmcuLi4nO1xuICAgICAgc291bmQucmVwbGF5TGFzdERpYWxvZ3VlKCgpID0+IHtcbiAgICAgICAgdGhpcy5idG5BdWRpb1JlcGxheUxhc3QudGV4dENvbnRlbnQgPSAnXHVEODNEXHVERDBBIFJlcGxheSBMYXN0IERpYWxvZ3VlJztcbiAgICAgIH0sIGdhbWVTdGF0ZS5jdXN0b21pemF0aW9uLnByZXNldCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWF1ZGlvLXRlc3Qtdm9pY2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgIHNvdW5kLnNwZWFrRGlhbG9ndWUoXG4gICAgICAgICdNci4gQWxkcmlkZ2UnLFxuICAgICAgICAnU3BsZW5kaWQhIFRoZSBCcmFzcyBDaHJvbm9tZXRlciBhY291c3RpY3MgYXJlIHR1bmVkIGFuZCByZWFkeSBmb3IgMTg0MyBMb25kb24hJyxcbiAgICAgICAgdW5kZWZpbmVkLFxuICAgICAgICB1bmRlZmluZWQsXG4gICAgICAgIGdhbWVTdGF0ZS5jdXN0b21pemF0aW9uLnByZXNldFxuICAgICAgKTtcbiAgICB9KTtcblxuICAgIC8vIERpYWxvZ3VlIFZvaWNlIFJlcGxheSAmIFN0b3BcbiAgICB0aGlzLmRpYWxvZ3VlVm9pY2VCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuYWN0aXZlRGlhbG9ndWVQYXlsb2FkKSByZXR1cm47XG4gICAgICB0aGlzLnBsYXlBY3RpdmVEaWFsb2d1ZVZvaWNlKHRoaXMuYWN0aXZlRGlhbG9ndWVQYXlsb2FkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZGlhbG9ndWVTdG9wQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQuc3RvcFZvaWNlKCk7XG4gICAgICB0aGlzLmRpYWxvZ3VlVm9pY2VCdG4udGV4dENvbnRlbnQgPSAnXHVEODNEXHVERDBBIFJlcGxheSc7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWNvbXBsZXRlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbHMoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29tcGxldGUtZXhwbG9yZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlTW9kYWxzKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbXBsZXRlLXBocmFzZWJvb2snKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC5wbGF5KCdwYXBlcl9ydXN0bGUnLCAwLjY1KTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbHMoKTtcbiAgICAgIHRoaXMub3BlblBocmFzZWJvb2soKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29tcGxldGUtcmVwbGF5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgYXN5bmMgKCkgPT4ge1xuICAgICAgc291bmQucGxheSgnYm9va19jaGltZScpO1xuICAgICAgdGhpcy5jbG9zZU1vZGFscygpO1xuICAgICAgYXdhaXQgZ2FtZVN0YXRlLnJlc2V0RnJlc2godHJ1ZSk7XG4gICAgICBnYW1lU3RhdGUuc3RhcnRBZHZlbnR1cmUoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKGdhbWVTdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgaWYgKGUuY29kZSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgICAgaWYgKGdhbWVTdGF0ZS5wdXp6bGVPcGVuKSB7XG4gICAgICAgICAgdGhpcy5sYW5ndWFnZVB1enpsZS5jbG9zZSgpO1xuICAgICAgICB9IGVsc2UgaWYgKGdhbWVTdGF0ZS5yZXBhaXJPcGVuKSB7XG4gICAgICAgICAgZ2FtZVN0YXRlLmNsb3NlUmVwYWlyUGFuZWwoKTtcbiAgICAgICAgfSBlbHNlIGlmIChnYW1lU3RhdGUubW9kYWxPcGVuKSB7XG4gICAgICAgICAgdGhpcy5jbG9zZU1vZGFscygpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChnYW1lU3RhdGUucmVwYWlyT3BlbiB8fCBnYW1lU3RhdGUuZGlhbG9ndWVPcGVuIHx8IGdhbWVTdGF0ZS5wdXp6bGVPcGVuKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChlLmNvZGUgPT09ICdLZXlQJykge1xuICAgICAgICBzb3VuZC5wbGF5KCdwYXBlcl9ydXN0bGUnLCAwLjYpO1xuICAgICAgICBpZiAodGhpcy5waHJhc2Vib29rTW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkgdGhpcy5vcGVuUGhyYXNlYm9vaygpO1xuICAgICAgICBlbHNlIHRoaXMuY2xvc2VNb2RhbHMoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnS2V5SCcpIHtcbiAgICAgICAgc291bmQucGxheSgndWlfY2xpY2snKTtcbiAgICAgICAgaWYgKHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHRoaXMub3BlbkhlbHAoKTtcbiAgICAgICAgZWxzZSB0aGlzLmNsb3NlTW9kYWxzKCk7XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0tleU0nKSB7XG4gICAgICAgIGNvbnN0IG5leHQgPSBzb3VuZC51cGRhdGVTZXR0aW5ncyh7IG11dGVkOiAhc291bmQuaXNNdXRlZCgpIH0pO1xuICAgICAgICBnYW1lU3RhdGUuc2V0QXVkaW9TZXR0aW5ncyhuZXh0KTtcbiAgICAgICAgdGhpcy5zeW5jQXVkaW9TZXR0aW5nc1VpKCk7XG4gICAgICAgIHRoaXMuc2hvd1RvYXN0KG5leHQubXV0ZWQgPyAnQXVkaW8gTXV0ZWQgKFN1YnRpdGxlcyBBY3RpdmUpJyA6ICdBdWRpbyBVbm11dGVkJyk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTdGF0ZUV2ZW50cygpOiB2b2lkIHtcbiAgICBnYW1lU3RhdGUub24oJ3N0YXRlQ2hhbmdlJywgKCkgPT4gdGhpcy51cGRhdGVBbGwoKSk7XG4gICAgZ2FtZVN0YXRlLm9uKCdhdWRpb1NldHRpbmdzQ2hhbmdlZCcsICgpID0+IHRoaXMuc3luY0F1ZGlvU2V0dGluZ3NVaSgpKTtcbiAgICBnYW1lU3RhdGUub24oJ3RvYXN0JywgKG1zZzogc3RyaW5nKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcbiAgICBnYW1lU3RhdGUub24oJ3BocmFzZVVubG9ja2VkJywgKGVudHJ5OiBQaHJhc2Vib29rRW50cnkpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ2Rpc2NvdmVyJywgMC43NSk7XG4gICAgICB0aGlzLnNob3dUb2FzdChgUGhyYXNlYm9vayBVbmxvY2tlZDogXCIke2VudHJ5LnRlcm19XCIgXHUyMDE0ICR7ZW50cnkubW9kZXJuTWVhbmluZ31gKTtcbiAgICB9KTtcbiAgICBnYW1lU3RhdGUub24oJ29wZW5EaWFsb2d1ZScsIChwYXlsb2FkOiBEaWFsb2d1ZVBheWxvYWQpID0+IHRoaXMuc2hvd0RpYWxvZ3VlKHBheWxvYWQpKTtcbiAgICBnYW1lU3RhdGUub24oJ2Nsb3NlRGlhbG9ndWUnLCAoKSA9PiB7XG4gICAgICBzb3VuZC5zdG9wVm9pY2UoKTtcbiAgICAgIHRoaXMuYWN0aXZlRGlhbG9ndWVQYXlsb2FkID0gbnVsbDtcbiAgICAgIHRoaXMuZGlhbG9ndWVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuICAgIGdhbWVTdGF0ZS5vbignb3BlblB1enpsZScsIChtb2RlOiBMYW5ndWFnZVB1enpsZU1vZGUpID0+IHtcbiAgICAgIHRoaXMubGFuZ3VhZ2VQdXp6bGUub3Blbihtb2RlKTtcbiAgICB9KTtcbiAgICBnYW1lU3RhdGUub24oJ29wZW5SZXBhaXInLCAobW9kZTogUmVwYWlyTW9kZSkgPT4ge1xuICAgICAgdGhpcy5jbG9zZU1vZGFscygpO1xuICAgICAgdGhpcy5yZXBhaXJQYW5lbC5vcGVuKG1vZGUpO1xuICAgIH0pO1xuICAgIGdhbWVTdGF0ZS5vbignY2xvc2VSZXBhaXInLCAoKSA9PiB7XG4gICAgICB0aGlzLnJlcGFpclBhbmVsLmNsb3NlKCk7XG4gICAgfSk7XG4gICAgZ2FtZVN0YXRlLm9uKCd0cmlnZ2VyUmV0dXJuVG8yMDI2JywgKCkgPT4ge1xuICAgICAgdGhpcy50cmlnZ2VyUG9ydGFsRmxhc2goKCkgPT4ge1xuICAgICAgICBnYW1lU3RhdGUuc2V0TG9jYXRpb24oJ3N0dWR5JywgOTYwKTtcbiAgICAgICAgdGhpcy5vcGVuQ29tcGxldGVNb2RhbCgpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNBdWRpb1NldHRpbmdzVWkoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IGdhbWVTdGF0ZS5hdWRpb1NldHRpbmdzO1xuICAgIHRoaXMuc2xpZGVyTWFzdGVyLnZhbHVlID0gU3RyaW5nKE1hdGgucm91bmQocy5tYXN0ZXJWb2x1bWUgKiAxMDApKTtcbiAgICB0aGlzLnNsaWRlck11c2ljLnZhbHVlID0gU3RyaW5nKE1hdGgucm91bmQocy5tdXNpY1ZvbHVtZSAqIDEwMCkpO1xuICAgIHRoaXMuc2xpZGVyRGlhbG9ndWUudmFsdWUgPSBTdHJpbmcoTWF0aC5yb3VuZChzLmRpYWxvZ3VlVm9sdW1lICogMTAwKSk7XG4gICAgdGhpcy5zbGlkZXJTZngudmFsdWUgPSBTdHJpbmcoTWF0aC5yb3VuZChzLnNmeFZvbHVtZSAqIDEwMCkpO1xuXG4gICAgdGhpcy52YWxNYXN0ZXIudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKHMubWFzdGVyVm9sdW1lICogMTAwKX0lYDtcbiAgICB0aGlzLnZhbE11c2ljLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChzLm11c2ljVm9sdW1lICogMTAwKX0lYDtcbiAgICB0aGlzLnZhbERpYWxvZ3VlLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChzLmRpYWxvZ3VlVm9sdW1lICogMTAwKX0lYDtcbiAgICB0aGlzLnZhbFNmeC50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQocy5zZnhWb2x1bWUgKiAxMDApfSVgO1xuXG4gICAgdGhpcy5idG5BdWRpb011dGUudGV4dENvbnRlbnQgPSBzLm11dGVkID8gJ1x1RDgzRFx1REQwNyBNdXRlZCAoQ2xpY2sgdG8gVW5tdXRlKScgOiAnXHVEODNEXHVERDBBIE11dGUgQWxsJztcbiAgICB0aGlzLmJ0bkF1ZGlvU3VidGl0bGVzLnRleHRDb250ZW50ID0gcy5zdWJ0aXRsZXNFbmFibGVkID8gJ1N1YnRpdGxlczogT24nIDogJ1N1YnRpdGxlczogT2ZmJztcbiAgICB0aGlzLmJ0bkF1ZGlvLnRleHRDb250ZW50ID0gcy5tdXRlZCA/ICdcdUQ4M0RcdUREMDcgQXVkaW8nIDogJ1x1RDgzRFx1REQwQSBBdWRpbyc7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5U3VidGl0bGVWaXNpYmlsaXR5KCk6IHZvaWQge1xuICAgIGNvbnN0IHN1YnNPbiA9IGdhbWVTdGF0ZS5hdWRpb1NldHRpbmdzLnN1YnRpdGxlc0VuYWJsZWQ7XG4gICAgdGhpcy5kaWFsb2d1ZVRleHQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXN1YnNPbik7XG4gICAgdGhpcy5kaWFsb2d1ZVN1YnRpdGxlc09mZi5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdWJzT24pO1xuICB9XG5cbiAgdHJpZ2dlclBvcnRhbEZsYXNoKG9uTWlkcG9pbnQ6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICBzb3VuZC5wbGF5KCd0aW1lX3BvcnRhbCcsIDAuODUpO1xuICAgIHRoaXMucG9ydGFsRmxhc2guY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBvbk1pZHBvaW50KCk7XG4gICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgdGhpcy5wb3J0YWxGbGFzaC5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgICAgIH0sIDMyMCk7XG4gICAgfSwgNjgwKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IHBsYXlpbmcgPSBnYW1lU3RhdGUuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgdGhpcy5vYmplY3RpdmVDYXJkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFwbGF5aW5nKTtcbiAgICB0aGlzLmh1ZEFjdGlvbnMuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXBsYXlpbmcpO1xuICAgIHRoaXMuaW52ZW50b3J5QmFyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFwbGF5aW5nKTtcbiAgICB0aGlzLmNvbnRyb2xzQ2hpcC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhcGxheWluZyk7XG5cbiAgICBpZiAoIXBsYXlpbmcpIHtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5idG5Db250aW51ZS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhZ2FtZVN0YXRlLmhhc1NhdmVkUHJvZ3Jlc3MpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICB0aGlzLmNoYXB0ZXJQaWxsLnRleHRDb250ZW50ID0gZ2FtZVN0YXRlLmdldENoYXB0ZXJUaXRsZSgpO1xuICAgIHRoaXMubG9jYXRpb25QaWxsLnRleHRDb250ZW50ID0gZ2FtZVN0YXRlLmdldExvY2F0aW9uTGFiZWwoKTtcbiAgICB0aGlzLm9iamVjdGl2ZVRleHQudGV4dENvbnRlbnQgPSBnYW1lU3RhdGUuZ2V0T2JqZWN0aXZlVGV4dCgpO1xuICAgIHRoaXMucGhyYXNlQmFkZ2UudGV4dENvbnRlbnQgPSBgJHtnYW1lU3RhdGUuZGlzY292ZXJlZFBocmFzZXMubGVuZ3RofS8ke1BIUkFTRUJPT0tfRU5UUklFUy5sZW5ndGh9YDtcbiAgICB0aGlzLmJ0bkF1ZGlvLnRleHRDb250ZW50ID0gc291bmQuaXNNdXRlZCgpID8gJ1x1RDgzRFx1REQwNyBBdWRpbycgOiAnXHVEODNEXHVERDBBIEF1ZGlvJztcblxuICAgIGlmICh3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXMpIHtcbiAgICAgIHRoaXMuY29udHJvbHNDaGlwLnRleHRDb250ZW50ID0gJ0RyYWcgdG8gbG9vayBhcm91bmQgIHwgIFRhcCBnbG93aW5nIGhvdHNwb3RzIHRvIGludGVyYWN0JztcbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlckludmVudG9yeSgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJJbnZlbnRvcnkoKTogdm9pZCB7XG4gICAgdGhpcy5pbnZlbnRvcnlTbG90cy5pbm5lckhUTUwgPSAnJztcbiAgICBpZiAoZ2FtZVN0YXRlLmludmVudG9yeUlkcy5sZW5ndGggPT09IDApIHtcbiAgICAgIGNvbnN0IHNwYW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBzcGFuLmNsYXNzTmFtZSA9ICdpbnYtZW1wdHknO1xuICAgICAgc3Bhbi50ZXh0Q29udGVudCA9XG4gICAgICAgIGdhbWVTdGF0ZS5pbnN0YWxsZWRQYXJ0cy5sZW5ndGggPiAwXG4gICAgICAgICAgPyBgSW5zdGFsbGVkOiAke01hdGgubWluKDQsIGdhbWVTdGF0ZS5pbnN0YWxsZWRQYXJ0cy5sZW5ndGgpfS80IG1hY2hpbmUgcGFydHNgXG4gICAgICAgICAgOiAnRW1wdHkgXHUyMDE0IGV4cGxvcmUgdG8gZ2F0aGVyIGl0ZW1zJztcbiAgICAgIHRoaXMuaW52ZW50b3J5U2xvdHMuYXBwZW5kQ2hpbGQoc3Bhbik7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBpZCBvZiBnYW1lU3RhdGUuaW52ZW50b3J5SWRzKSB7XG4gICAgICBjb25zdCBpdGVtID0gSVRFTVNbaWRdO1xuICAgICAgaWYgKCFpdGVtKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHNsb3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHNsb3QuY2xhc3NOYW1lID0gJ2ludi1zbG90JztcbiAgICAgIHNsb3QudHlwZSA9ICdidXR0b24nO1xuICAgICAgc2xvdC50aXRsZSA9IGl0ZW0uZGVzY3JpcHRpb247XG4gICAgICBzbG90LmlubmVySFRNTCA9IGA8aW1nIHNyYz1cIiR7aXRlbS5pY29uUGF0aH1cIiBhbHQ9XCIke2l0ZW0ubmFtZX1cIiAvPjxzcGFuPiR7aXRlbS5uYW1lfTwvc3Bhbj5gO1xuICAgICAgc2xvdC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgc291bmQucGxheSgndWlfY2xpY2snKTtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoYCR7aXRlbS5uYW1lfTogJHtpdGVtLmRlc2NyaXB0aW9ufWApO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmludmVudG9yeVNsb3RzLmFwcGVuZENoaWxkKHNsb3QpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGxheUFjdGl2ZURpYWxvZ3VlVm9pY2UocGF5bG9hZDogRGlhbG9ndWVQYXlsb2FkKTogdm9pZCB7XG4gICAgY29uc3Qgc3BlZWNoU291cmNlID0gcGF5bG9hZC5zcGVlY2hUZXh0IHx8IHBheWxvYWQudGV4dEh0bWw7XG4gICAgdGhpcy5kaWFsb2d1ZVZvaWNlQnRuLnRleHRDb250ZW50ID0gJ1x1RDgzRFx1REQwQSBTcGVha2luZy4uLic7XG4gICAgc291bmQuc3BlYWtEaWFsb2d1ZShcbiAgICAgIHBheWxvYWQuc3BlYWtlcixcbiAgICAgIHNwZWVjaFNvdXJjZSxcbiAgICAgIHBheWxvYWQudm9pY2VVcmwsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMuZGlhbG9ndWVWb2ljZUJ0bi50ZXh0Q29udGVudCA9ICdcdUQ4M0RcdUREMEEgUmVwbGF5JztcbiAgICAgIH0sXG4gICAgICBnYW1lU3RhdGUuY3VzdG9taXphdGlvbi5wcmVzZXRcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93RGlhbG9ndWUocGF5bG9hZDogRGlhbG9ndWVQYXlsb2FkKTogdm9pZCB7XG4gICAgc291bmQucGxheSgnZGlhbG9ndWVfYmxpcCcsIDAuMzUpO1xuICAgIHRoaXMuYWN0aXZlRGlhbG9ndWVQYXlsb2FkID0gcGF5bG9hZDtcbiAgICB0aGlzLmRpYWxvZ3VlU3BlYWtlck5hbWUudGV4dENvbnRlbnQgPSBwYXlsb2FkLnNwZWFrZXI7XG4gICAgdGhpcy5kaWFsb2d1ZVNwZWFrZXJSb2xlLnRleHRDb250ZW50ID0gcGF5bG9hZC5yb2xlO1xuICAgIHRoaXMuZGlhbG9ndWVTcGVha2VyUm9sZS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhcGF5bG9hZC5yb2xlKTtcbiAgICB0aGlzLmRpYWxvZ3VlVGV4dC5pbm5lckhUTUwgPSBwYXlsb2FkLnRleHRIdG1sO1xuICAgIHRoaXMuYXBwbHlTdWJ0aXRsZVZpc2liaWxpdHkoKTtcblxuICAgIC8vIEFsd2F5cyBwcm92aWRlIHNwb2tlbiBkaWFsb2d1ZSAmIFJlcGxheSAvIFN0b3AgY29udHJvbHNcbiAgICB0aGlzLmRpYWxvZ3VlVm9pY2VCdG4uY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5kaWFsb2d1ZVN0b3BCdG4uY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5wbGF5QWN0aXZlRGlhbG9ndWVWb2ljZShwYXlsb2FkKTtcblxuICAgIGlmIChwYXlsb2FkLnBvcnRyYWl0VXJsKSB7XG4gICAgICB0aGlzLmRpYWxvZ3VlUG9ydHJhaXRXcmFwLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5kaWFsb2d1ZVBvcnRyYWl0SW1nLnNyYyA9IHBheWxvYWQucG9ydHJhaXRVcmw7XG4gICAgICB0aGlzLmRpYWxvZ3VlUG9ydHJhaXRJbWcuYWx0ID0gcGF5bG9hZC5zcGVha2VyO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRpYWxvZ3VlUG9ydHJhaXRXcmFwLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIGlmIChwYXlsb2FkLmNsdWUpIHtcbiAgICAgIHRoaXMuZGlhbG9ndWVDbHVlLnRleHRDb250ZW50ID0gYENvbnRleHQgQ2x1ZTogJHtwYXlsb2FkLmNsdWV9YDtcbiAgICAgIHRoaXMuZGlhbG9ndWVDbHVlLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRpYWxvZ3VlQ2x1ZS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICB0aGlzLmRpYWxvZ3VlQ2hvaWNlcy5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGNob2ljZSBvZiBwYXlsb2FkLmNob2ljZXMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnY2hvaWNlLWJ0bic7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBjaG9pY2UubGFiZWw7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHNvdW5kLnN0b3BWb2ljZSgpO1xuICAgICAgICBzb3VuZC5wbGF5KCd1aV9jbGljaycsIDAuNSk7XG4gICAgICAgIGNob2ljZS5vblNlbGVjdCgpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmRpYWxvZ3VlQ2hvaWNlcy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cblxuICAgIHRoaXMuZGlhbG9ndWVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuUGhyYXNlYm9vaygpOiB2b2lkIHtcbiAgICBnYW1lU3RhdGUubW9kYWxPcGVuID0gdHJ1ZTtcbiAgICB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmF1ZGlvTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5jb21wbGV0ZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMucGhyYXNlYm9va0xpc3QuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIFBIUkFTRUJPT0tfRU5UUklFUykge1xuICAgICAgY29uc3QgdW5sb2NrZWQgPSBnYW1lU3RhdGUuZGlzY292ZXJlZFBocmFzZXMuaW5jbHVkZXMoZW50cnkuaWQpO1xuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSBgcGhyYXNlLWNhcmQgJHt1bmxvY2tlZCA/ICcnIDogJ2xvY2tlZCd9YDtcbiAgICAgIGlmICh1bmxvY2tlZCkge1xuICAgICAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGhyYXNlLXdvcmRcIj5cbiAgICAgICAgICAgIDxzcGFuPiR7ZW50cnkudGVybX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInNvdXJjZS10YWdcIj5DaC4gJHtlbnRyeS5jaGFwdGVyfSBcdTAwQjcgJHtlbnRyeS5zb3VyY2VMYWJlbH08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3M9XCJwaHJhc2UtbWVhbmluZ1wiPiR7ZW50cnkubW9kZXJuTWVhbmluZ308L3A+XG4gICAgICAgICAgPHAgY2xhc3M9XCJwaHJhc2UtZGV0YWlsXCI+PHN0cm9uZz5JbiAxODQzIExvbmRvbjo8L3N0cm9uZz4gJHtlbnRyeS5leGFtcGxlfTwvcD5cbiAgICAgICAgICA8cCBjbGFzcz1cInBocmFzZS1kZXRhaWxcIj48c3Ryb25nPkNvbnRleHQgQ2x1ZTo8L3N0cm9uZz4gJHtlbnRyeS5jb250ZXh0RXZpZGVuY2V9PC9wPlxuICAgICAgICBgO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBocmFzZS13b3JkXCI+XG4gICAgICAgICAgICA8c3Bhbj4/Pz8gKENoYXB0ZXIgJHtlbnRyeS5jaGFwdGVyfSk8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInNvdXJjZS10YWdcIj5VbmRpc2NvdmVyZWQ8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3M9XCJwaHJhc2UtZGV0YWlsXCI+RXhwbG9yZSBDaGFwdGVyICR7ZW50cnkuY2hhcHRlcn0gaW4gMTg0MyBMb25kb24gYW5kIGludmVzdGlnYXRlIGNvbnRleHQgY2x1ZXMgdG8gdW5sb2NrIHRoaXMgZXhwcmVzc2lvbi48L3A+XG4gICAgICAgIGA7XG4gICAgICB9XG4gICAgICB0aGlzLnBocmFzZWJvb2tMaXN0LmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH1cblxuICAgIHRoaXMucGhyYXNlYm9va01vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuSGVscCgpOiB2b2lkIHtcbiAgICBnYW1lU3RhdGUubW9kYWxPcGVuID0gdHJ1ZTtcbiAgICB0aGlzLnBocmFzZWJvb2tNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmF1ZGlvTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5jb21wbGV0ZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuQXVkaW9TZXR0aW5ncygpOiB2b2lkIHtcbiAgICBnYW1lU3RhdGUubW9kYWxPcGVuID0gdHJ1ZTtcbiAgICB0aGlzLnBocmFzZWJvb2tNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmNvbXBsZXRlTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5zeW5jQXVkaW9TZXR0aW5nc1VpKCk7XG4gICAgdGhpcy5hdWRpb01vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIG9wZW5Db21wbGV0ZU1vZGFsKCk6IHZvaWQge1xuICAgIGdhbWVTdGF0ZS5tb2RhbE9wZW4gPSB0cnVlO1xuICAgIHRoaXMucGhyYXNlYm9va01vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuYXVkaW9Nb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcblxuICAgIGNvbnN0IGNvdW50ID0gZ2FtZVN0YXRlLmRpc2NvdmVyZWRQaHJhc2VzLmxlbmd0aDtcbiAgICBjb25zdCBwbGF5ZXJOYW1lID0gZ2FtZVN0YXRlLmN1c3RvbWl6YXRpb24ubmFtZTtcbiAgICB0aGlzLmNvbXBsZXRlU3VtbWFyeS5pbm5lckhUTUwgPSBgXG4gICAgICA8c3Ryb25nPlRpbWUgVHJhdmVsZXI6PC9zdHJvbmc+ICR7cGxheWVyTmFtZX0gKDd0aCBHcmFkZSBTY2hvbGFyKTxici8+XG4gICAgICA8c3Ryb25nPkFsbCA1IENoYXB0ZXJzIENvbXBsZXRlZDo8L3N0cm9uZz4gUHJpbWFyeSBCcmFzcyBHZWFyLCBCcmFzcyBTY3Jld3MsIEJyYXNzIENyYW5rIEhhbmRsZSwgUG93ZXIgUmVndWxhdG9yLCBhbmQgRmluYWwgMjAyNiBDYWxpYnJhdGlvbiE8YnIvPlxuICAgICAgPHN0cm9uZz5QaHJhc2Vib29rIE1hc3Rlcnk6PC9zdHJvbmc+ICR7Y291bnR9IG9mICR7UEhSQVNFQk9PS19FTlRSSUVTLmxlbmd0aH0gZXhwcmVzc2lvbnMgJmFtcDsgPGVtPkEgQ2hyaXN0bWFzIENhcm9sPC9lbT4gdm9jYWJ1bGFyeSBlbnRyaWVzIHVubG9ja2VkIVxuICAgIGA7XG4gICAgdGhpcy5jb21wbGV0ZU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZU1vZGFscygpOiB2b2lkIHtcbiAgICBnYW1lU3RhdGUubW9kYWxPcGVuID0gZmFsc2U7XG4gICAgdGhpcy5waHJhc2Vib29rTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5oZWxwTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5hdWRpb01vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuY29tcGxldGVNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy50b2FzdEJhbm5lci50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgdGhpcy50b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfSwgNDAwMCk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FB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QUFZLFVBQVU7QUFBQSxVQUN0QixZQUFZLFVBQVUsY0FBYztBQUFBLFVBQ3BDLFFBQVE7QUFBQSxZQUNOLEdBQUcsS0FBSyxNQUFNLFVBQVUsT0FBTztBQUFBLFlBQy9CLEdBQUcsS0FBSyxNQUFNLFVBQVUsT0FBTztBQUFBLFVBQ2pDO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsdUJBQWUsUUFBUSxPQUFPO0FBQUEsTUFDaEM7QUFBQSxNQUNBLFFBQVE7QUFDTixtQkFBVyxNQUFNLE1BQU0sZ0JBQWdCO0FBQUEsTUFDekM7QUFBQSxNQUNBLFNBQVM7QUFDUCxtQkFBVyxNQUFNLE9BQU8sZ0JBQWdCO0FBQUEsTUFDMUM7QUFBQSxNQUNBLGtCQUFrQixPQUFtQixRQUFRO0FBQzNDLGtCQUFVLFNBQVM7QUFDbkIsa0JBQVUsWUFBWSxZQUFZLElBQUk7QUFDdEMsa0JBQVUsZ0JBQWdCLElBQUk7QUFBQSxNQUNoQztBQUFBLE1BQ0EsZUFBZSxLQUFpQjtBQUM5QixrQkFBVSxTQUFTO0FBQ25CLGtCQUFVLFlBQVksS0FBSyxRQUFRLFVBQVUsTUFBTSxRQUFRLFVBQVUsT0FBTyxHQUFHO0FBQUEsTUFDakY7QUFBQSxNQUNBLGdCQUFnQixPQUFxQjtBQUNuQyxrQkFBVSxTQUFTLEtBQUs7QUFBQSxNQUMxQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
