import {
  AudioSettings,
  CharacterPresetId,
  DialogueChoice,
  FaceStyleId,
  GlassesStyleId,
  HairStyleId,
  InventoryItem,
  OutfitStyleId,
  PhrasebookEntry,
  PlayerCustomization,
  PresentationId,
} from '../types';

export const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
  masterVolume: 0.85,
  musicVolume: 0.55,
  dialogueVolume: 0.95,
  sfxVolume: 0.8,
  muted: false,
  subtitlesEnabled: true,
};

export const CHARACTER_PRESETS: {
  id: CharacterPresetId;
  label: string;
  subtitle: string;
  defaultName: string;
  defaultHair: HairStyleId;
}[] = [
  {
    id: 'boy',
    label: 'Boy',
    subtitle: '7th-Grade Traveler',
    defaultName: 'Alex',
    defaultHair: 'short',
  },
  {
    id: 'girl',
    label: 'Girl',
    subtitle: '7th-Grade Traveler',
    defaultName: 'Maya',
    defaultHair: 'wavy',
  },
];

export const DEFAULT_CUSTOMIZATION: PlayerCustomization = {
  name: 'Alex',
  preset: 'boy',
  presentation: 'neutral',
  skinTone: '#eac09d',
  hairStyle: 'short',
  hairColor: '#6c3e22',
  faceStyle: 'warm',
  glasses: 'none',
  outfitStyle: 'hoodie',
  topColor: '#2e6f6b',
  pantsColor: '#334d6e',
  shoeColor: '#5c4033',
};

export interface UkUsComparison {
  id: string;
  topic: string;
  ukWord: string;
  ukExample: string;
  usWord: string;
  usExample: string;
  note: string;
}

export const UK_US_COMPARISONS: UkUsComparison[] = [
  {
    id: 'jumper',
    topic: 'Warm Clothing',
    ukWord: 'Jumper (UK)',
    ukExample: 'Pull on a warm woollen jumper before stepping into the snow.',
    usWord: 'Sweater (US)',
    usExample: 'Put on a warm wool sweater before stepping into the snow.',
    note: 'Everyday clothing vocabulary differs across English-speaking regions.',
  },
  {
    id: 'biscuit',
    topic: 'Baked Treat',
    ukWord: 'Biscuit (UK)',
    ukExample: 'Would you care for a sweet ginger biscuit with your tea?',
    usWord: 'Cookie (US)',
    usExample: 'Would you like a sweet ginger cookie with your tea?',
    note: 'In Britain, a sweet baked treat is a biscuit; in the US, a biscuit is savory.',
  },
  {
    id: 'fortnight',
    topic: 'Time Span',
    ukWord: 'Fortnight (UK & 1843)',
    ukExample: 'The parcel will arrive in a fortnight, not tomorrow.',
    usWord: 'Two Weeks (US)',
    usExample: 'The package will arrive in two weeks, not tomorrow.',
    note: 'Short for "fourteen nights"—common in 1843 London and still used in modern Britain.',
  },
  {
    id: 'schedule',
    topic: 'Pronunciation Shift',
    ukWord: 'Schedule (Modern UK)',
    ukExample: 'Let us check the train schedule at the station.',
    usWord: 'Schedule (Modern US)',
    usExample: 'Let us check the train schedule at the station.',
    note: 'Even the exact same spelling can sound different across British and American speakers—and accents vary across Britain itself!',
  },
];

export const SKIN_TONES: { label: string; hex: string }[] = [
  { label: 'Porcelain', hex: '#f4d3bc' },
  { label: 'Warm Peach', hex: '#eac09d' },
  { label: 'Golden Tan', hex: '#d99b72' },
  { label: 'Caramel', hex: '#b8764c' },
  { label: 'Chestnut', hex: '#8e5534' },
  { label: 'Mahogany', hex: '#683b24' },
  { label: 'Deep Espresso', hex: '#482818' },
];

export const HAIR_STYLES: { id: HairStyleId; label: string }[] = [
  { id: 'short', label: 'Short Crop' },
  { id: 'straight', label: 'Straight' },
  { id: 'wavy', label: 'Wavy' },
  { id: 'curly', label: 'Curly' },
  { id: 'coily', label: 'Coily Puff' },
  { id: 'braided', label: 'Braided' },
  { id: 'locs', label: 'Locs' },
];

export const HAIR_COLORS: { label: string; hex: string }[] = [
  { label: 'Jet Black', hex: '#1c1817' },
  { label: 'Dark Espresso', hex: '#3b2417' },
  { label: 'Warm Chestnut', hex: '#6c3e22' },
  { label: 'Auburn Red', hex: '#8f3b1f' },
  { label: 'Honey Blonde', hex: '#c89b52' },
  { label: 'Soft Ash Brown', hex: '#6b5748' },
];

export const FACE_STYLES: { id: FaceStyleId; label: string }[] = [
  { id: 'warm', label: 'Warm Smile' },
  { id: 'curious', label: 'Bright & Curious' },
  { id: 'freckles', label: 'Cheerful Freckles' },
  { id: 'calm', label: 'Calm & Thoughtful' },
];

export const GLASSES_STYLES: { id: GlassesStyleId; label: string }[] = [
  { id: 'none', label: 'No Glasses' },
  { id: 'round_brass', label: 'Round Brass' },
  { id: 'classic_dark', label: 'Classic Frames' },
];

export const OUTFIT_STYLES: { id: OutfitStyleId; label: string }[] = [
  { id: 'hoodie', label: 'Cozy Hoodie' },
  { id: 'cardigan', label: 'School Cardigan' },
  { id: 'denim_jacket', label: 'Jacket & Tee' },
  { id: 'sweater_overalls', label: 'Sweater & Overalls' },
];

export const TOP_COLORS: { label: string; hex: string }[] = [
  { label: 'Teal', hex: '#2e6f6b' },
  { label: 'Burgundy', hex: '#7c2832' },
  { label: 'Mustard Gold', hex: '#c78f2e' },
  { label: 'Forest Green', hex: '#345e3c' },
  { label: 'Navy Blue', hex: '#2a4066' },
  { label: 'Plum Lavender', hex: '#664a78' },
];

export const PANTS_COLORS: { label: string; hex: string }[] = [
  { label: 'Blue Jeans', hex: '#334d6e' },
  { label: 'Dark Denim', hex: '#242c3b' },
  { label: 'Warm Khaki', hex: '#9c8360' },
  { label: 'Charcoal', hex: '#3c3b3d' },
];

export const SHOE_COLORS: { label: string; hex: string }[] = [
  { label: 'Brown Sneakers', hex: '#5c4033' },
  { label: 'Crimson Canvas', hex: '#852d30' },
  { label: 'Navy High-Tops', hex: '#293954' },
  { label: 'Slate Boots', hex: '#3d3c3a' },
];

export const PRESENTATION_OPTIONS: { id: PresentationId; label: string }[] = [
  { id: 'neutral', label: 'Balanced' },
  { id: 'soft', label: 'Soft Features' },
  { id: 'angular', label: 'Defined Features' },
];

export const PHRASEBOOK_ENTRIES: PhrasebookEntry[] = [
  // Chapter 1
  {
    id: 'pray_tell',
    term: 'Pray tell',
    modernMeaning: 'Please tell me (a polite way of asking for an explanation).',
    example: '"Good day to you, young traveller! Pray tell, why do you look so bewildered?"',
    contextEvidence: 'Mr. Barnaby tipped his hat warmly and followed the phrase with a direct question asking why you looked confused.',
    sourceLabel: '1843 London Expression',
    chapter: 1,
    isDickensQuote: false,
  },
  {
    id: 'humbug',
    term: 'Humbug',
    modernMeaning: 'Nonsense, trickery, or a sham meant to fool someone.',
    example: '"Bah! Humbug!" — and Mr. Barnaby warned against "humbug street-tricksters."',
    contextEvidence: 'Used alongside "street-trickster" with a skeptical frown—and famously spoken by Scrooge when dismissing things he calls foolish.',
    sourceLabel: 'From A Christmas Carol (1843)',
    chapter: 1,
    isDickensQuote: true,
  },
  {
    id: 'faintest_notion',
    term: "I haven't the faintest notion",
    modernMeaning: 'I have no idea at all.',
    example: '"I haven\'t the faintest notion how my Chronometer pulled you through a storybook!"',
    contextEvidence: 'Mr. Aldridge scratched his head in puzzlement while admitting he could not explain how the time-travel happened.',
    sourceLabel: '1843 London Expression',
    chapter: 1,
    isDickensQuote: false,
  },
  {
    id: 'hearth',
    term: 'Hearth',
    modernMeaning: 'The brick or stone floor of a fireplace, and the warm fireside area beside it.',
    example: '"Fetch the parcel beside the hearth—careful not to grab the coal bucket next to it!"',
    contextEvidence: 'Warm crackling flames and glowing embers sat on the brick fireplace floor right next to the twine-wrapped parcel.',
    sourceLabel: 'From A Christmas Carol (1843)',
    chapter: 1,
    isDickensQuote: true,
  },
  {
    id: 'counting_house',
    term: 'Counting-house',
    modernMeaning: 'An office or business desk where accounts, ledgers, and money are tallied.',
    example: '"Bring me the ledger from the counting-house desk—where accounts and shillings are tallied."',
    contextEvidence: 'The tall wooden slant-top writing desk held an ink quill and thick account ledger for recording shillings and pence.',
    sourceLabel: 'From A Christmas Carol (1843)',
    chapter: 1,
    isDickensQuote: true,
  },
  {
    id: 'destitute',
    term: 'Destitute',
    modernMeaning: 'Extremely poor; lacking basic necessities such as warmth, light, food, or shelter.',
    example: '"A family down the lane is destitute this freezing winter, left with neither fuel nor light."',
    contextEvidence: 'Mrs. Whitaker explained they had "neither fuel nor light" in the freezing winter, showing they lacked basic essentials.',
    sourceLabel: 'From A Christmas Carol (1843)',
    chapter: 1,
    isDickensQuote: true,
  },

  // Chapter 2: The Newspaper Boy's Secret
  {
    id: 'post_haste',
    term: 'Post-haste',
    modernMeaning: 'With great speed or urgency; right away.',
    example: '"Deliver this brass-bound package post-haste before the snow buries the lane!"',
    contextEvidence: 'The urgent warning "before the snow buries the lane" shows the delivery must happen as quickly as possible.',
    sourceLabel: '1843 London Expression',
    chapter: 2,
    isDickensQuote: false,
  },
  {
    id: 'fortnight',
    term: 'Fortnight',
    modernMeaning: 'A period of two weeks (fourteen nights).',
    example: '"We cannot wait a fortnight—the clockmaker needs his parcel before Christmas Eve!"',
    contextEvidence: 'Contrasted with needing the parcel immediately, and still used in modern British English to mean two weeks.',
    sourceLabel: 'Victorian & Modern British',
    chapter: 2,
    isDickensQuote: false,
  },
  {
    id: 'farthing',
    term: 'Farthing',
    modernMeaning: 'A tiny British coin worth one-quarter of a penny—used to mean something of very little value.',
    example: '"Worth far more than a farthing—guard it carefully beneath the bakery awning!"',
    contextEvidence: 'Toby explained that even a single penny buys four farthings, so "more than a farthing" signals real value.',
    sourceLabel: 'From A Christmas Carol (1843)',
    chapter: 2,
    isDickensQuote: true,
  },

  // Chapter 3: The Tailor's Trouble
  {
    id: 'indignant',
    term: 'Indignant',
    modernMeaning: 'Feeling angry or annoyed because something seems unfair or disrespectful.',
    example: '"Lady Pemberton grew indignant when she thought her winter coat had been forgotten."',
    contextEvidence: 'Her stiff posture, raised eyebrows, and sharp tone showed she felt unfairly treated over her missing order.',
    sourceLabel: '1843 Tone & Connotation',
    chapter: 3,
    isDickensQuote: false,
  },
  {
    id: 'impertinent',
    term: 'Impertinent',
    modernMeaning: 'Rude, disrespectful, or speaking out of turn.',
    example: '"Pray do not think me impertinent, Madam—the ledger simply had a smudged date!"',
    contextEvidence: 'Mr. Osei used the word while apologizing and trying to sound respectful rather than rude.',
    sourceLabel: '1843 Tone & Connotation',
    chapter: 3,
    isDickensQuote: false,
  },
  {
    id: 'mirth',
    term: 'Mirth',
    modernMeaning: 'Joyful amusement, laughter, and warm cheerfulness.',
    example: '"Once the smudged date was cleared up, their frustration gave way to genuine mirth."',
    contextEvidence: 'In A Christmas Carol, Dickens contrasts gloom and coldness with the "mirth" and laughter of festive gatherings.',
    sourceLabel: 'From A Christmas Carol (1843)',
    chapter: 3,
    isDickensQuote: true,
  },

  // Chapter 4: The Voices of London
  {
    id: 'jumper_biscuit',
    term: 'Jumper & Biscuit (UK)',
    modernMeaning: 'Modern British English for "sweater" (jumper) and "cookie" (biscuit).',
    example: '"Pull on a thick woollen jumper and come warm yourself with a biscuit by the stall!"',
    contextEvidence: 'Maeve pointed to a warm knit sweater and a tin of sweet baked cookies, showing everyday UK vs. US vocabulary differences.',
    sourceLabel: 'Modern British vs. US',
    chapter: 4,
    isDickensQuote: false,
  },
  {
    id: 'queer_1843',
    term: 'Queer (1843 usage)',
    modernMeaning: 'In 1843 English, meant "strange, unusual, or surprising."',
    example: '"A queer sight it is seeing snow this thick for just tuppence a loaf!"',
    contextEvidence: 'Artie shook his head in amazement at the unusual December snowstorm—showing how word meanings shift over centuries.',
    sourceLabel: 'From A Christmas Carol (1843)',
    chapter: 4,
    isDickensQuote: true,
  },
  {
    id: 'benevolence',
    term: 'Benevolence',
    modernMeaning: 'Kindness, goodwill, and the desire to help others.',
    example: '"True benevolence speaks in every accent across London."',
    contextEvidence: 'In A Christmas Carol, Jacob Marley reminds Scrooge that "charity, mercy, forbearance, and benevolence" are humanity\'s true business.',
    sourceLabel: 'From A Christmas Carol (1843)',
    chapter: 4,
    isDickensQuote: true,
  },
];

export const ITEMS: Record<string, InventoryItem> = {
  // Chapter 1 store items & gear
  parcel: {
    id: 'parcel',
    name: 'Twine-Wrapped Parcel',
    description: 'A brown paper parcel sealed with red wax, found resting beside the warm brick hearth.',
    iconPath: 'assets/sprites/icon_parcel.png',
    spriteFrame: 0,
  },
  scuttle: {
    id: 'scuttle',
    name: 'Iron Coal Scuttle',
    description: 'A heavy hammered-iron bucket filled with lumps of coal for feeding the fire.',
    iconPath: 'assets/sprites/icon_scuttle.png',
    spriteFrame: 1,
  },
  ledger: {
    id: 'ledger',
    name: 'Counting-House Ledger',
    description: 'A leather-bound account book with a white feather quill, full of neat columns of shillings and pence.',
    iconPath: 'assets/sprites/icon_ledger.png',
    spriteFrame: 2,
  },
  candlestick: {
    id: 'candlestick',
    name: 'Brass Tallow Candlestick',
    description: 'A sturdy brass saucer candlestick holding a fresh cream tallow candle to brighten a cold, dark room.',
    iconPath: 'assets/sprites/icon_candle.png',
    spriteFrame: 3,
  },
  brass_gear: {
    id: 'brass_gear',
    name: 'Primary Brass Gear',
    description: 'A precision 12-tooth Victorian brass cogwheel with a crimson alignment arrow on its top spoke.',
    iconPath: 'assets/sprites/item_brass_gear.png',
  },

  // Chapter 2 items
  hidden_package: {
    id: 'hidden_package',
    name: 'Hidden Brass-Bound Package',
    description: 'A wax-sealed parcel hidden beneath the bakery awning, decoded from Toby\'s torn message!',
    iconPath: 'assets/sprites/icon_parcel.png',
  },
  brass_screws: {
    id: 'brass_screws',
    name: 'Set of Brass Screws',
    description: 'Four precision-machined Victorian slotted brass screws needed to fasten the Time Machine housing.',
    iconPath: 'assets/sprites/item_brass_screws.png',
  },

  // Chapter 3 item
  crank_handle: {
    id: 'crank_handle',
    name: 'Brass Crank Handle',
    description: 'An ornate brass-and-mahogany hand crank gifted by Mr. Osei to drive the Time Machine flywheel.',
    iconPath: 'assets/sprites/item_crank_handle.png',
  },

  // Chapter 4 item
  power_regulator: {
    id: 'power_regulator',
    name: 'Power Regulator',
    description: 'A Victorian brass-and-glass pressure dial module from Dr. Mensah to balance temporal energy.',
    iconPath: 'assets/sprites/item_power_regulator.png',
  },
};

export function shuffleChoices(choices: DialogueChoice[]): DialogueChoice[] {
  const arr = [...choices];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
