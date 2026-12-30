export interface UlarAksaraItem {
  id: string;
  latin: string;
  javanese: string;
  isMurda: boolean; // true = Aksara Murda (benar), false = Aksara Legena merah (salah)
}

export interface UlarRoundData {
  round: number;
  items: UlarAksaraItem[];
}

export const ULAR_ROUNDS_DATA: UlarRoundData[] = [
  {
    round: 1,
    items: [
      { id: "r1-na", latin: "Na", javanese: "ꦟ", isMurda: true },
      { id: "r1-ba", latin: "Ba", javanese: "ꦨ", isMurda: true },
      { id: "r1-sa", latin: "Sa", javanese: "ꦯ", isMurda: true },
      { id: "r1-ka", latin: "Ka", javanese: "ꦑ", isMurda: true },
      { id: "r1-ga", latin: "Ga", javanese: "ꦓ", isMurda: true },
      { id: "r1-ta", latin: "Ta", javanese: "ꦡ", isMurda: true },
      { id: "r1-nya", latin: "Nya", javanese: "ꦘ", isMurda: true },
      { id: "r1-pa", latin: "Pa", javanese: "ꦦ", isMurda: true },
      { id: "r1-da", latin: "Da", javanese: "ꦢ", isMurda: false },
      { id: "r1-ma", latin: "Ma", javanese: "ꦩ", isMurda: false },
    ],
  },
  {
    round: 2,
    items: [
      { id: "r2-pa", latin: "Pa", javanese: "ꦦ", isMurda: true },
      { id: "r2-ka", latin: "Ka", javanese: "ꦑ", isMurda: true },
      { id: "r2-ta", latin: "Ta", javanese: "ꦡ", isMurda: true },
      { id: "r2-nya", latin: "Nya", javanese: "ꦘ", isMurda: true },
      { id: "r2-ba", latin: "Ba", javanese: "ꦨ", isMurda: true },
      { id: "r2-ga", latin: "Ga", javanese: "ꦓ", isMurda: true },
      { id: "r2-na", latin: "Na", javanese: "ꦟ", isMurda: true },
      { id: "r2-sa", latin: "Sa", javanese: "ꦯ", isMurda: true },
      { id: "r2-la", latin: "La", javanese: "ꦭ", isMurda: false },
      { id: "r2-ca", latin: "Ca", javanese: "ꦕ", isMurda: false },
    ],
  },
  {
    round: 3,
    items: [
      { id: "r3-ga", latin: "Ga", javanese: "ꦓ", isMurda: true },
      { id: "r3-nya", latin: "Nya", javanese: "ꦘ", isMurda: true },
      { id: "r3-na", latin: "Na", javanese: "ꦟ", isMurda: true },
      { id: "r3-ta", latin: "Ta", javanese: "ꦡ", isMurda: true },
      { id: "r3-ka", latin: "Ka", javanese: "ꦑ", isMurda: true },
      { id: "r3-sa", latin: "Sa", javanese: "ꦯ", isMurda: true },
      { id: "r3-pa", latin: "Pa", javanese: "ꦦ", isMurda: true },
      { id: "r3-ba", latin: "Ba", javanese: "ꦨ", isMurda: true },
      { id: "r3-wa", latin: "Wa", javanese: "ꦮ", isMurda: false },
      { id: "r3-ja", latin: "Ja", javanese: "ꦗ", isMurda: false },
    ],
  },
  {
    round: 4,
    items: [
      { id: "r4-sa", latin: "Sa", javanese: "ꦯ", isMurda: true },
      { id: "r4-ta", latin: "Ta", javanese: "ꦡ", isMurda: true },
      { id: "r4-pa", latin: "Pa", javanese: "ꦦ", isMurda: true },
      { id: "r4-ba", latin: "Ba", javanese: "ꦨ", isMurda: true },
      { id: "r4-nya", latin: "Nya", javanese: "ꦘ", isMurda: true },
      { id: "r4-na", latin: "Na", javanese: "ꦟ", isMurda: true },
      { id: "r4-ga", latin: "Ga", javanese: "ꦓ", isMurda: true },
      { id: "r4-ka", latin: "Ka", javanese: "ꦑ", isMurda: true },
      { id: "r4-ya", latin: "Ya", javanese: "ꦪ", isMurda: false },
      { id: "r4-tha", latin: "Tha", javanese: "ꦛ", isMurda: false },
    ],
  },
  {
    round: 5,
    items: [
      { id: "r5-ka", latin: "Ka", javanese: "ꦑ", isMurda: true },
      { id: "r5-ga", latin: "Ga", javanese: "ꦓ", isMurda: true },
      { id: "r5-ba", latin: "Ba", javanese: "ꦨ", isMurda: true },
      { id: "r5-sa", latin: "Sa", javanese: "ꦯ", isMurda: true },
      { id: "r5-ta", latin: "Ta", javanese: "ꦡ", isMurda: true },
      { id: "r5-pa", latin: "Pa", javanese: "ꦦ", isMurda: true },
      { id: "r5-nya", latin: "Nya", javanese: "ꦘ", isMurda: true },
      { id: "r5-na", latin: "Na", javanese: "ꦟ", isMurda: true },
      { id: "r5-nga", latin: "Nga", javanese: "ꦔ", isMurda: false },
      { id: "r5-dha", latin: "Dha", javanese: "ꦝ", isMurda: false },
    ],
  },
];
