export interface ProgramItem {
  id: string;
  kanji: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  href?: string;
}

export interface InstructorItem {
  id: string;
  name: string;
  role: string;
  roleKanji: string;
  rank: string;
  rankKanji: string;
  bio: string;
  specialty: string;
}

export interface StudentRecord {
  id: number;
  name: string;
  belt: string;
  dob: string;
  wins: number;
  matches: number;
  attendance: Record<string, "Present" | "Absent" | "Holiday">;
}

export interface MatchRecord {
  id: number;
  date: string;
  redFighter: string;
  blueFighter: string;
  redScore: number;
  blueScore: number;
  winner: string;
}

export const DISCIPLINES: ProgramItem[] = [
  {
    id: "kihon",
    kanji: "基本",
    number: "01",
    title: "Kihon Fundamentals",
    subtitle: "Stances, Blocks, Strikes & Kicks",
    description:
      "The bedrock of karate biomechanics—precision stances, centerline deflection, rotational hip drive, and snapping kicks.",
    href: "/kihon",
  },
  {
    id: "kata",
    kanji: "形",
    number: "02",
    title: "Kata Compendium",
    subtitle: "27 Classical Shotokan Forms",
    description:
      "Choreographed combat libraries preserving centuries of defensive bunkai, breathing cadence, and directional power.",
    href: "/kata",
  },
  {
    id: "kumite",
    kanji: "組手",
    number: "03",
    title: "Kumite & Arena",
    subtitle: "Rankings, Brackets & Match Ledger",
    description:
      "Controlled sparring focused on distance (Maai), timing, composure under pressure, and live tournament competition.",
    href: "/leaderboard",
  },
];

export const INSTRUCTORS: InstructorItem[] = [
  {
    id: "tushar-kumar",
    name: "Sensei Tushar Kumar",
    rank: "1st Dan Black Belt",
    rankKanji: "初段",
    role: "Director & Kumite Instructor",
    roleKanji: "道場長 · 組手指導",
    specialty: "Kumite & Dojo Leadership",
    bio: "Founder and Director of Shadow Fang Karate Academy. Leads overall dojo standards while coaching timing, distance control, and high-pressure kumite strategy.",
  },
  {
    id: "nikhil-tomar",
    name: "Sensei Nikhil Tomar",
    rank: "1st Dan Black Belt",
    rankKanji: "初段",
    role: "Kata Instructor",
    roleKanji: "型指導",
    specialty: "Kata & Technical Form",
    bio: "Specializes in classical Shotokan kata, stance precision, breathing rhythm, and sharp biomechanics across every rank from 9th Kyu to Black Belt.",
  },
];

export const BELT_SYLLABUS = [
  {
    rank: "9th Kyu",
    kanji: "九級",
    color: "White",
    swatch: "#EAE5D9",
    time: "0 Months (Beginner)",
    kata: "Taikyoku Shodan",
    focus: "Dojo etiquette, Zenkutsu-dachi, Gedan Barai, and Chudan Oi-Zuki.",
  },
  {
    rank: "8th Kyu",
    kanji: "八級",
    color: "Yellow",
    swatch: "#D4AF37",
    time: "6 Months",
    kata: "Heian Shodan",
    focus: "Transitioning between front and back stances, Age-Uke, and knife-hand basics.",
  },
  {
    rank: "7th Kyu",
    kanji: "七級",
    color: "Orange",
    swatch: "#C96A2B",
    time: "12 Months",
    kata: "Heian Nidan",
    focus: "Side snap kicks (Yoko-Geri), Gyaku-Zuki, and multi-directional Shuto-Uke.",
  },
  {
    rank: "6th Kyu",
    kanji: "六級",
    color: "Green",
    swatch: "#2E6F40",
    time: "18 Months",
    kata: "Heian Sandan",
    focus: "Kiba-Dachi rooting, forearm deflections, Uraken backfist, and grab escapes.",
  },
  {
    rank: "5th Kyu",
    kanji: "五級",
    color: "Blue",
    swatch: "#2B547E",
    time: "24 Months",
    kata: "Heian Yondan",
    focus: "Dynamic tempo shifts, Morote-Uke, Juji-Uke, knee strikes, and side thrust kicks.",
  },
  {
    rank: "4th Kyu",
    kanji: "四級",
    color: "Purple",
    swatch: "#5C3D6E",
    time: "30 Months",
    kata: "Heian Godan",
    focus: "Crescent kick transitions, aerial evasion, and Kosa-Dachi crossed-feet landing.",
  },
  {
    rank: "3rd Kyu",
    kanji: "三級",
    color: "Brown",
    swatch: "#6B4423",
    time: "36 Months",
    kata: "Tekki Shodan",
    focus: "Linear lateral power in Kiba-Dachi, wave kicks, and close-quarter defense.",
  },
  {
    rank: "2nd Kyu",
    kanji: "二級",
    color: "Brown",
    swatch: "#5A381C",
    time: "42 Months",
    kata: "Tekki Nidan",
    focus: "Lateral hooking blocks, uppercut combos, and defense against body holds.",
  },
  {
    rank: "1st Kyu",
    kanji: "一級",
    color: "Brown",
    swatch: "#4A2D15",
    time: "48 Months",
    kata: "Bassai Dai",
    focus: "Explosive hip rotation, fortress-storming power, and advanced bunkai.",
  },
  {
    rank: "1st Dan",
    kanji: "初段",
    color: "Black",
    swatch: "#141416",
    time: "54 Months",
    kata: "Bassai Dai / Enpi / Jion & All Preceding",
    focus: "Mastery of fundamentals, sharp kumite timing, and dojo leadership.",
  },
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 1,
    name: "Rohan Verma",
    belt: "Black",
    dob: "2004-05-14",
    wins: 14,
    matches: 17,
    attendance: { "2026-12-01": "Present", "2026-12-03": "Present", "2026-12-05": "Absent", "2026-12-08": "Present" },
  },
  {
    id: 2,
    name: "Ananya Iyer",
    belt: "Brown",
    dob: "2009-08-22",
    wins: 11,
    matches: 14,
    attendance: { "2026-12-01": "Present", "2026-12-03": "Present", "2026-12-05": "Present", "2026-12-08": "Holiday" },
  },
  {
    id: 3,
    name: "Kabir Sharma",
    belt: "Blue",
    dob: "2012-02-10",
    wins: 8,
    matches: 11,
    attendance: { "2026-12-01": "Present", "2026-12-03": "Absent", "2026-12-05": "Present", "2026-12-08": "Present" },
  },
  {
    id: 4,
    name: "Meera Nair",
    belt: "Green",
    dob: "2014-11-03",
    wins: 6,
    matches: 9,
    attendance: { "2026-12-01": "Present", "2026-12-03": "Present", "2026-12-05": "Present", "2026-12-08": "Present" },
  },
  {
    id: 5,
    name: "Vikram Singh",
    belt: "Brown",
    dob: "2002-01-29",
    wins: 10,
    matches: 16,
    attendance: { "2026-12-01": "Absent", "2026-12-03": "Present", "2026-12-05": "Present", "2026-12-08": "Present" },
  },
  {
    id: 6,
    name: "Devika Rao",
    belt: "Yellow",
    dob: "2016-06-18",
    wins: 3,
    matches: 5,
    attendance: { "2026-12-01": "Present", "2026-12-03": "Present", "2026-12-05": "Holiday", "2026-12-08": "Present" },
  },
  {
    id: 7,
    name: "Arjun Patel",
    belt: "Purple",
    dob: "2010-09-12",
    wins: 7,
    matches: 12,
    attendance: { "2026-12-01": "Present", "2026-12-03": "Present", "2026-12-05": "Present", "2026-12-08": "Absent" },
  },
  {
    id: 8,
    name: "Zoya Khan",
    belt: "Orange",
    dob: "2015-03-27",
    wins: 4,
    matches: 6,
    attendance: { "2026-12-01": "Present", "2026-12-03": "Present", "2026-12-05": "Present", "2026-12-08": "Present" },
  },
];

export const INITIAL_MATCHES: MatchRecord[] = [
  { id: 101, date: "2026-12-20", redFighter: "Rohan Verma", blueFighter: "Vikram Singh", redScore: 5, blueScore: 2, winner: "Rohan Verma" },
  { id: 102, date: "2026-12-18", redFighter: "Ananya Iyer", blueFighter: "Arjun Patel", redScore: 3, blueScore: 1, winner: "Ananya Iyer" },
  { id: 103, date: "2026-12-15", redFighter: "Kabir Sharma", blueFighter: "Meera Nair", redScore: 4, blueScore: 4, winner: "Kabir Sharma" },
  { id: 104, date: "2026-12-12", redFighter: "Devika Rao", blueFighter: "Zoya Khan", redScore: 1, blueScore: 3, winner: "Zoya Khan" },
];

export const GALLERY_ITEMS = [
  { id: 1, title: "Autumn Belt Grading", kanji: "昇段審査", category: "Ceremony", src: "/logo.png" },
  { id: 2, title: "Evening Kata Session", kanji: "形稽古", category: "Training", src: "/logo.png" },
  { id: 3, title: "State Kumite Finals", kanji: "組手試合", category: "Tournament", src: "/logo.png" },
  { id: 4, title: "Black Belt Conditioning", kanji: "黒帯鍛錬", category: "Training", src: "/logo.png" },
  { id: 5, title: "Youth Dojo Bow-In", kanji: "礼節", category: "Culture", src: "/logo.png" },
  { id: 6, title: "Kihon Line Drills", kanji: "基本稽古", category: "Training", src: "/logo.png" },
];

export function calculateAge(dobString: string, referenceDate?: Date): number {
  const dob = new Date(dobString);
  const today = referenceDate ?? new Date("2026-12-30");
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}