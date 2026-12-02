export interface Babak2Option {
  index: number; // 1, 2, 3
  label: string;
  image: string;
  isCorrect: boolean;
  popupTitle: string;
  popupText: string;
}

export interface Babak2Round {
  round: number;
  options: Babak2Option[];
}

export const BABAK2_ROUNDS_DATA: Babak2Round[] = [
  {
    round: 1,
    options: [
      {
        index: 1,
        label: "Coban Rondo",
        image: "/assets/babak2/ronde1/cobanrondo.webp",
        isCorrect: true,
        popupTitle: "Bener!",
        popupText:
          'Ukara iki nganggo Aksara Murda "Ba" amarga "Coban Rondo" kuwi kalebu jeneng panggonan.',
      },
      {
        index: 2,
        label: "Taman labirin",
        image: "/assets/babak2/ronde1/tamanlabirin.webp",
        isCorrect: false,
        popupTitle: "Durung bener!",
        popupText:
          "Ukara iki ora nganggo Aksara Murda nanging nganggo Aksara Legena amarga dudu jeneng panggonan nanging taman sajroning wisata Coban Rondo.",
      },
      {
        index: 3,
        label: "Jemparingan",
        image: "/assets/babak2/ronde1/jemparingan.webp",
        isCorrect: false,
        popupTitle: "Durung bener!",
        popupText:
          "Ukara iki ora nganggo Aksara Murda nanging nganggo Aksara Legena amarga dudu jeneng panggonan nanging salah siji wahana dolanan sajroning wisata Coban Rondo.",
      },
    ],
  },
  {
    round: 2,
    options: [
      {
        index: 1,
        label: "Alas pinus",
        image: "/assets/babak2/ronde2/alaspinus.webp",
        isCorrect: false,
        popupTitle: "Durung bener!",
        popupText:
          "Ukara iki ora nganggo Aksara Murda nanging nganggo Aksara Legena amarga dudu jeneng panggonan nanging kalebu wilayah alas sajroning wisata Coban Rondo.",
      },
      {
        index: 2,
        label: "Desa Pandesari",
        image: "/assets/babak2/ronde2/desapadesari.webp",
        isCorrect: true,
        popupTitle: "Bener!",
        popupText:
          'Ukara iki nganggo Aksara Murda "Pa" amarga "Pandesari" kuwi kalebu jeneng panggonan.',
      },
      {
        index: 3,
        label: "Kebon buah",
        image: "/assets/babak2/ronde2/kebonbuah.webp",
        isCorrect: false,
        popupTitle: "Durung bener!",
        popupText:
          "Ukara iki ora nganggo Aksara Murda nanging nganggo Aksara Legena amarga dudu jeneng panggonan nanging kalebu wilayah kebonan woh-wohan sajroning wisata Coban Rondo.",
      },
    ],
  },
  {
    round: 3,
    options: [
      {
        index: 1,
        label: "Pusat kabar",
        image: "/assets/babak2/ronde3/pusatkabar.webp",
        isCorrect: false,
        popupTitle: "Durung bener!",
        popupText:
          "Ukara iki ora nganggo Aksara Murda nanging nganggo Aksara Legena amarga dudu jeneng panggonan nanging kalebu fasilitas kanggo pengunjung ing wisata Coban Rondo.",
      },
      {
        index: 2,
        label: "Kecamatan Pujon",
        image: "/assets/babak2/ronde3/kecamatanpujon.webp",
        isCorrect: true,
        popupTitle: "Bener!",
        popupText:
          'Ukara iki nganggo Aksara Murda "Pa" amarga "Pujon" kuwi kalebu jeneng panggonan.',
      },
      {
        index: 3,
        label: "Panggonan ibadah",
        image: "/assets/babak2/ronde3/panggonanibadah.webp",
        isCorrect: false,
        popupTitle: "Durung bener!",
        popupText:
          "Ukara iki ora nganggo Aksara Murda nanging nganggo Aksara Legena amarga dudu jeneng panggonan nanging kalebu fasilitas kanggo pengunjung ing wisata Coban Rondo.",
      },
    ],
  },
  {
    round: 4,
    options: [
      {
        index: 1,
        label: "Wahana dolanan",
        image: "/assets/babak2/ronde4/wahanadolanan.webp",
        isCorrect: false,
        popupTitle: "Durung bener!",
        popupText:
          "Ukara iki ora nganggo Aksara Murda nanging nganggo Aksara Legena amarga dudu jeneng panggonan nanging salah siji wahana dolanan sajroning wisata Coban Rondo.",
      },
      {
        index: 2,
        label: "Papan Perkemahan",
        image: "/assets/babak2/ronde4/papanperkemahan.webp",
        isCorrect: false,
        popupTitle: "Durung bener!",
        popupText:
          "Ukara iki ora nganggo Aksara Murda nanging nganggo Aksara Legena amarga dudu jeneng panggonan nanging kalebu fasilitas kanggo pengunjung ing wisata Coban Rondo.",
      },
      {
        index: 3,
        label: "Kutha Batu",
        image: "/assets/babak2/ronde4/kuthabatu.webp",
        isCorrect: true,
        popupTitle: "Bener!",
        popupText:
          'Ukara iki nganggo Aksara Murda "Ba" amarga "Batu" kuwi kalebu jeneng panggonan.',
      },
    ],
  },
  {
    round: 5,
    options: [
      {
        index: 1,
        label: "Jawa Timur",
        image: "/assets/babak2/ronde5/jawatimur.webp",
        isCorrect: true,
        popupTitle: "Bener!",
        popupText:
          'Ukara iki nganggo Aksara Murda "Ta" amarga "Jawa Timur" kuwi kalebu jeneng panggonan.',
      },
      {
        index: 2,
        label: "Tempat parkir",
        image: "/assets/babak2/ronde5/panggonanparkir.webp",
        isCorrect: false,
        popupTitle: "Durung bener!",
        popupText:
          "Ukara iki ora nganggo Aksara Murda nanging nganggo Aksara Legena amarga dudu jeneng panggonan nanging kalebu fasilitas kanggo pengunjung ing wisata Coban Rondo.",
      },
      {
        index: 3,
        label: "Panggonan leren",
        image: "/assets/babak2/ronde5/panggonanleren.webp",
        isCorrect: false,
        popupTitle: "Durung bener!",
        popupText:
          "Ukara iki ora nganggo Aksara Murda nanging nganggo Aksara Legena amarga dudu jeneng panggonan nanging kalebu fasilitas kanggo pengunjung ing wisata Coban Rondo.",
      },
    ],
  },
];

