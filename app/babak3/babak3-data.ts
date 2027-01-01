export interface Babak3Option {
  id: string;
  latin: string;
  javanese: string;
  isCorrect: boolean;
}

export interface Babak3RoundData {
  round: number;
  aksaraName: string;
  aksaraJava: string;
  promptText: string;
  explanation: string;
  options: Babak3Option[];
}

export const BABAK3_ROUNDS_DATA: Babak3RoundData[] = [
  {
    round: 1,
    aksaraName: "Na",
    aksaraJava: "ꦟ",
    promptText:
      'Aksara ing ndhuwur kalebu Aksara Murda "Na". Kepiye panganggone aksara iki sing bener?',
    explanation:
      'Aksara Murda "Na" digunakake kanggo nulis jeneng wong utawa jeneng khusus, kayata "Nindya".',
    options: [
      {
        id: "b3-r1-1",
        latin: "Nindya lagi sinau ing perpustakaan",
        javanese: "ꦟꦶꦤ꧀ꦢꦾꦭꦒꦶꦱꦶꦤꦲꦸꦲꦶꦁꦥꦼꦂꦥꦸꦱ꧀ꦠꦏꦲꦤ꧀",
        isCorrect: true,
      },
      {
        id: "b3-r1-2",
        latin: "Ibu tuku sega pecel ing pasar",
        javanese: "ꦲꦶꦧꦸꦠꦸꦏꦸꦱꦼꦒꦥꦼꦕꦼꦭ꧀ꦲꦶꦁꦥꦱꦂ",
        isCorrect: false,
      },
      {
        id: "b3-r1-3",
        latin: "Adhik lagi mangan roti",
        javanese: "ꦲꦝꦶꦏ꧀ꦭꦒꦶꦩꦔꦤ꧀ꦫꦺꦴꦠꦶ",
        isCorrect: false,
      },
    ],
  },
  {
    round: 2,
    aksaraName: "Ka",
    aksaraJava: "ꦑ",
    promptText:
      'Aksara ing ndhuwur kalebu Aksara Murda "Ka". Kepiye panganggone aksara iki sing bener?',
    explanation:
      'Aksara Murda "Ka" digunakake kanggo nulis jeneng wong utawa tokoh, kayata "Kartini".',
    options: [
      {
        id: "b3-r2-1",
        latin: "Kucing turu ing ngisor meja",
        javanese: "ꦏꦸꦕꦶꦁꦠꦸꦫꦸꦲꦶꦁꦔꦶꦱꦺꦴꦂꦩꦺꦗ",
        isCorrect: false,
      },
      {
        id: "b3-r2-2",
        latin: "Kartini dikenal minangka pahlawan wanita",
        javanese: "ꦑꦂꦠꦶꦤꦶꦢꦶꦏꦼꦤꦭ꧀ꦩꦶꦤꦁꦏꦥꦃꦭꦮꦤ꧀ꦮꦤꦶꦠ",
        isCorrect: true,
      },
      {
        id: "b3-r2-3",
        latin: "Bapak lagi maca koran",
        javanese: "ꦧꦥꦏ꧀ꦭꦒꦶꦩꦕꦏꦺꦴꦫꦤ꧀",
        isCorrect: false,
      },
    ],
  },
  {
    round: 3,
    aksaraName: "Ta",
    aksaraJava: "ꦡ",
    promptText:
      'Aksara ing ndhuwur kalebu Aksara Murda "Ta". Kepiye panganggone aksara iki sing bener?',
    explanation:
      'Aksara Murda "Ta" digunakake kanggo nulis jeneng wong utawa jeneng khusus, kayata "Taufik".',
    options: [
      {
        id: "b3-r3-1",
        latin: "Taufik dadi ketua kelas",
        javanese: "ꦡꦲꦸꦥ꦳ꦶꦏ꧀ꦢꦢꦶꦏꦼꦠꦸꦮꦏꦼꦭꦱ꧀",
        isCorrect: true,
      },
      {
        id: "b3-r3-2",
        latin: "Tangan adhiku tatu nalika dolanan.",
        javanese: "ꦠꦔꦤ꧀ꦲꦝꦶꦏꦸꦠꦠꦸꦤꦭꦶꦏꦢꦺꦴꦭꦤꦤ꧀",
        isCorrect: false,
      },
      {
        id: "b3-r3-3",
        latin: "Ibu masak sayur bayem.",
        javanese: "ꦲꦶꦧꦸꦩꦱꦏ꧀ꦱꦪꦸꦂꦧꦪꦼꦩ꧀",
        isCorrect: false,
      },
    ],
  },
  {
    round: 4,
    aksaraName: "Sa",
    aksaraJava: "ꦯ",
    promptText:
      'Aksara ing ndhuwur kalebu Aksara Murda "Sa". Kepiye panganggone aksara iki sing bener?',
    explanation:
      'Aksara Murda "Sa" digunakake kanggo nulis jeneng tokoh utawa pahlawan, kayata "Sudirman".',
    options: [
      {
        id: "b3-r4-1",
        latin: "Sapi mangan suket ing sawah.",
        javanese: "ꦱꦥꦶꦩꦔꦤ꧀ꦱꦸꦏꦼꦠ꧀ꦲꦶꦁꦱꦮꦃ",
        isCorrect: false,
      },
      {
        id: "b3-r4-2",
        latin: "Siti lagi maca buku.",
        javanese: "ꦱꦶꦠꦶꦭꦒꦶꦩꦕꦧꦸꦏꦸ",
        isCorrect: false,
      },
      {
        id: "b3-r4-3",
        latin: "Sudirman minangka pahlawan nasional Indonesia.",
        javanese: "ꦯꦸꦢꦶꦂꦩꦤ꧀ꦩꦶꦤꦁꦏꦥꦃꦭꦮꦤ꧀ꦤꦱꦶꦪꦺꦴꦤꦭ꧀ꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦪ",
        isCorrect: true,
      },
    ],
  },
  {
    round: 5,
    aksaraName: "Pa",
    aksaraJava: "ꦦ",
    promptText:
      'Aksara ing ndhuwur kalebu Aksara Murda "Pa". Kepiye panganggone aksara iki sing bener?',
    explanation:
      'Aksara Murda "Pa" digunakake kanggo nulis gelar utawa jeneng tokoh, kayata "Pangeran Diponegoro".',
    options: [
      {
        id: "b3-r5-1",
        latin: "Pangeran Diponegoro minangka pahlawan nasional.",
        javanese: "ꦦꦔꦺꦫꦤ꧀ꦢꦶꦥꦺꦴꦤꦼꦒꦺꦴꦫꦺꦴꦩꦶꦤꦁꦏꦥꦃꦭꦮꦤ꧀ꦤꦱꦶꦪꦺꦴꦤꦭ꧀",
        isCorrect: true,
      },
      {
        id: "b3-r5-2",
        latin: "Bapakku tuku pari ing pasar.",
        javanese: "ꦧꦥꦏ꧀ꦏꦸꦠꦸꦏꦸꦥꦫꦶꦲꦶꦁꦥꦱꦂ",
        isCorrect: false,
      },
      {
        id: "b3-r5-3",
        latin: "Adhik dolanan payung.",
        javanese: "ꦲꦝꦶꦏ꧀ꦢꦺꦴꦭꦤꦤ꧀ꦥꦪꦸꦁ",
        isCorrect: false,
      },
    ],
  },
  {
    round: 6,
    aksaraName: "Nya",
    aksaraJava: "ꦘ",
    promptText:
      'Aksara ing ndhuwur kalebu Aksara Murda "Nya". Kepiye panganggone aksara iki sing bener?',
    explanation:
      'Aksara Murda "Nya" digunakake kanggo nulis jeneng tokoh, kayata "Nyi Ageng Serang".',
    options: [
      {
        id: "b3-r6-1",
        latin: "Adhikku lagi nyapu latar.",
        javanese: "ꦲꦝꦶꦏ꧀ꦏꦸꦭꦒꦶꦚꦥꦸꦭꦠꦂ",
        isCorrect: false,
      },
      {
        id: "b3-r6-2",
        latin: "Nyi Ageng Serang minangka pahlawan nasional.",
        javanese: "ꦘꦶꦲꦒꦼꦁꦱꦺꦫꦁꦩꦶꦤꦁꦏꦥꦃꦭꦮꦤ꧀ꦤꦱꦶꦪꦺꦴꦤꦭ꧀",
        isCorrect: true,
      },
      {
        id: "b3-r6-3",
        latin: "Bocah-bocah padha nyanyi bebarengan.",
        javanese: "ꦧꦺꦴꦕꦃꦧꦺꦴꦕꦃꦥꦝꦚꦚꦶꦧꦼꦧꦉꦔꦤ꧀",
        isCorrect: false,
      },
    ],
  },
  {
    round: 7,
    aksaraName: "Ga",
    aksaraJava: "ꦓ",
    promptText:
      'Aksara ing ndhuwur kalebu Aksara Murda "Ga". Kepiye panganggone aksara iki sing bener?',
    explanation:
      'Aksara Murda "Ga" digunakake kanggo nulis jeneng tokoh pewayangan utawa wong, kayata "Gatotkaca".',
    options: [
      {
        id: "b3-r7-1",
        latin: "Gajah nduweni awak gedhe.",
        javanese: "ꦒꦗꦃꦤ꧀ꦢꦸꦮꦺꦤꦶꦲꦮꦏ꧀ꦒꦼꦝꦺ",
        isCorrect: false,
      },
      {
        id: "b3-r7-2",
        latin: "Gamelan minangka piranti musik tradisional Jawa.",
        javanese: "ꦒꦩꦼꦭꦤ꧀ꦩꦶꦤꦁꦏꦥꦶꦫꦤ꧀ꦠꦶꦩꦸꦱꦶꦏ꧀ꦠꦿꦢꦶꦱꦶꦪꦺꦴꦤꦭ꧀ꦗꦮ",
        isCorrect: false,
      },
      {
        id: "b3-r7-3",
        latin: "Gatotkaca minangka tokoh pewayangan Jawa.",
        javanese: "ꦓꦠꦺꦴꦠ꧀ꦏꦕꦩꦶꦤꦁꦏꦠꦺꦴꦏꦺꦴꦃꦥꦼꦮꦪꦔꦤ꧀ꦗꦮ",
        isCorrect: true,
      },
    ],
  },
  {
    round: 8,
    aksaraName: "Ba",
    aksaraJava: "ꦨ",
    promptText:
      'Aksara ing ndhuwur kalebu Aksara Murda "Ba". Kepiye panganggone aksara iki sing bener?',
    explanation:
      'Aksara Murda "Ba" digunakake kanggo nulis jeneng wong, kayata "Bambang".',
    options: [
      {
        id: "b3-r8-1",
        latin: "Bambang lagi maca buku.",
        javanese: "ꦨꦩ꧀ꦧꦁꦭꦒꦶꦩꦕꦧꦸꦏꦸ",
        isCorrect: true,
      },
      {
        id: "b3-r8-2",
        latin: "Bapak tuku balon abang.",
        javanese: "ꦧꦥꦏ꧀ꦠꦸꦏꦸꦧꦭꦺꦴꦤ꧀ꦲꦧꦁ",
        isCorrect: false,
      },
      {
        id: "b3-r8-3",
        latin: "Bapak lunga menyang pasar.",
        javanese: "ꦧꦥꦏ꧀ꦭꦸꦔꦩꦼꦚꦁꦥꦱꦂ",
        isCorrect: false,
      },
    ],
  },
];

export const DAUN_ASSETS = Array.from({ length: 19 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return `/assets/babak3/Daun ${num}.webp`;
});
