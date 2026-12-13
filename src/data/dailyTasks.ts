export type WordGroup = {
  category: string;
  words: string[];
};

export type WordPyramidTask = {
  title: string;
  instruction: string;
  groups: WordGroup[];
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
};

export type LogicTask = {
  title: string;
  description: string;
  question: string;
  options: string[];
  correctAnswer: string;
};

export const wordPyramidTasks: WordPyramidTask[] = [
  {
    title: "Sanapyramidi",
    instruction:
      "Valitse sanoista ryhmiä. Ensimmäiseen ryhmään kuuluu 5 sanaa, seuraavaan 4, sitten 3, sitten 2 ja lopuksi 1 sana. Kategoriat täytyy päätellä itse.",
    groups: [
      {
        category: "Metsän eläimet",
        words: ["kettu", "jänis", "hirvi", "orava", "karhu"],
      },
      {
        category: "Marjat",
        words: ["mustikka", "puolukka", "vadelma", "lakka"],
      },
      {
        category: "Sääilmiöt",
        words: ["sade", "tuuli", "ukkonen"],
      },
      {
        category: "Vuodenajat",
        words: ["kevät", "syksy"],
      },
      {
        category: "Yksittäinen sana",
        words: ["aurinko"],
      },
    ],
  },
];

export const quizTasks: QuizQuestion[][] = [
  [
    {
      question: "Mikä oli Pete Parkkosen sijoitus Idolsissa vuonna 2008?",
      options: ["Pete parkkonen voitti.", "Hän tuli toiseksi.", "Hän oli kolmas.", "Pete Parkkonen ei ole ollut Idolsissa."],
      correctAnswer: "Hän oli kolmas.",
    },
    {
      question: "Mikä planeetta tunnetaan punaisena planeettana?",
      options: ["Venus", "Mars", "Jupiter", "Merkurius"],
      correctAnswer: "Mars",
    },
    {
      question: "Kuinka monennet Euroviisut järjestetään vuonna 2026?",
      options: ["68.", "69.", "70.", "71."],
      correctAnswer: "70.",
    },
    {
      question: "Mikä rock-yhtyeen kappaleena tunnetaan 'Black dog'? ",
      options: ["AC/DC", "Led Zeppelin", "Deep Purple", "Black Sabbath"],
      correctAnswer: "Led Zeppelin",
    },
    {
      question: "Mikä on typen kemiallinen merkki",
      options: ["N", "R", "T", "H"],
      correctAnswer: "N",
    },
    {
      question: "Mikä on pienin nisäkäs?",
      options: ["Etruskipäästäinen", "Kääpiöhiirimaki", "Kimalaislepakko", "Pussipäästäinen"],
      correctAnswer: "Etruskipäästäinen",
    },
    {
      question: "Mikä lintu on Suomen kansallislintu?",
      options: ["Laulujoutsen", "Varis", "Pöllö", "Peippo"],
      correctAnswer: "Laulujoutsen",
    },
    {
      question: "Mikä oli Russel Crowen roolihahmon nimi elokuvassa Gladiator?",
      options: ["Massimo", "Apollo", "Maximus", "Adonis"],
      correctAnswer: "Maximus",
    },
    {
      question: "Montako päivää on karkausvuoden helmikuussa?",
      options: ["27", "28", "29", "30"],
      correctAnswer: "29",
    },
    {
      question: "Kuinka paljon on 111 × 111?",
      options: ["111000", "12321", "101010", "222222"],
      correctAnswer: "12321",
    },
  ],
];

export const logicTasks: LogicTask[] = [
  {
    title: "Pituusjärjestys",
    description:
      "Järjestä henkilöt pituusjärjestykseen lyhimmästä pisimpään vihjeiden perusteella. Vihjeet: Katri on lyhyempi kuin Leena. Minna on 2 cm lyhyempi kuin Leena, mutta yli 10 cm pidempi kuin Sanna. Sanna ei ole lyhyin.",
    question: "Mikä on pituusjärjestys lyhimmästä pisimpään?",
    options: ["Katri, Minna, Leena, Sanna", "Minna, Sanna, Katri, Leena", "Katri, Sanna, Minna, Leena"],
    correctAnswer: "Katri, Sanna, Minna, Leena",
  },
];
export function getDailyIndex(length: number) {
  const today = new Date();
  const number =
    today.getFullYear() * 10000 +
    (today.getMonth() + 1) * 100 +
    today.getDate();

  return number % length;
}