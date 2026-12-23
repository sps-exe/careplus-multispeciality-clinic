// Everything here is invented. Times are minutes after midnight, days count from Sunday = 0.
const at = (hour: number) => hour * 60;

export type Look = {
  skin: string;
  hair: string;
  shirt: string;
  style: "short" | "bun" | "long" | "bob";
  glasses?: boolean;
  face?: "moustache" | "beard";
};

export type Doctor = {
  id: string;
  name: string;
  work: string;
  about: string;
  room: number;
  days: number[];
  start: number;
  end: number;
  minutes: number;
  fee: number;
  look: Look;
};

export const clinic = { open: at(9), close: at(20), days: [1, 2, 3, 4, 5, 6] };

export const doctors: Doctor[] = [
  {
    id: "mehta",
    name: "Dr. Arjun Mehta",
    work: "General medicine",
    about: "Fever, cough, stomach trouble, blood pressure and yearly health checks.",
    room: 1,
    days: [1, 2, 3, 4, 5, 6],
    start: at(9),
    end: at(14),
    minutes: 10,
    fee: 500,
    look: { skin: "#c98d5e", hair: "#2a211d", shirt: "#8fb7c4", style: "short", glasses: true }
  },
  {
    id: "bajpai",
    name: "Dr. Sunita Bajpai",
    work: "General medicine",
    about: "The same everyday problems, for people who can only come after work.",
    room: 1,
    days: [1, 2, 3, 4, 5, 6],
    start: at(14),
    end: at(20),
    minutes: 10,
    fee: 500,
    look: { skin: "#d9a273", hair: "#8d8a86", shirt: "#c4553f", style: "bun", glasses: true }
  },
  {
    id: "rastogi",
    name: "Dr. Kavita Rastogi",
    work: "Diabetes care",
    about: "Sugar levels, food, medicines and foot checks, with a plan to take home.",
    room: 2,
    days: [1, 3, 5],
    start: at(10),
    end: at(14),
    minutes: 15,
    fee: 700,
    look: { skin: "#b87a4c", hair: "#1f1816", shirt: "#e0a526", style: "long" }
  },
  {
    id: "siddiqui",
    name: "Dr. Imran Siddiqui",
    work: "Heart",
    about: "Chest pain, breathlessness, blood pressure that will not settle, and ECG reports.",
    room: 3,
    days: [2, 4, 6],
    start: at(16),
    end: at(19),
    minutes: 20,
    fee: 900,
    look: { skin: "#d6a074", hair: "#2b2320", shirt: "#5d8a4e", style: "short", face: "beard" }
  },
  {
    id: "tripathi",
    name: "Dr. Neelam Tripathi",
    work: "Children and vaccines",
    about: "Newborns to age 15, growth checks, and vaccines for children and adults.",
    room: 4,
    days: [1, 2, 3, 4, 5, 6],
    start: at(17),
    end: at(20),
    minutes: 10,
    fee: 600,
    look: { skin: "#c58a5a", hair: "#3a2219", shirt: "#7a4a86", style: "bob" }
  }
];

export const treatments = [
  { title: "Everyday illness", text: "Fever, cough, stomach trouble, aches.", bring: "Any medicines you already take", doctors: ["mehta", "bajpai"] },
  { title: "Yearly health check", text: "Blood pressure, weight, sugar and a talk about the results.", bring: "Last year's reports. Come without breakfast", doctors: ["mehta"] },
  { title: "Diabetes care", text: "Sugar control, food plan, foot and eye checks.", bring: "Your sugar readings from the last two weeks", doctors: ["rastogi"] },
  { title: "Heart consultation", text: "Chest pain, breathlessness, high blood pressure.", bring: "Old ECG and blood reports", doctors: ["siddiqui"] },
  { title: "Vaccines", text: "The childhood schedule, plus flu and travel vaccines for adults.", bring: "The vaccination card", doctors: ["tripathi"] }
];

export const contact = {
  phone: "+91 00000 00000",
  email: "contact@careplus.example",
  place: "Kanpur, Uttar Pradesh",
  map: "https://www.google.com/maps/search/?api=1&query=Kanpur%2C+Uttar+Pradesh"
};

export const faq = [
  { question: "Can I just walk in?", answer: "Yes. The desk gives you the next free token. A token taken earlier only saves you the wait." },
  { question: "What does a visit cost?", answer: "Between ₹500 and ₹900. Each doctor's fee is written under their door." },
  { question: "My token has passed. What now?", answer: "Tell the desk. You go in after the person who is inside now." },
  { question: "Is there an emergency room?", answer: "No. In an emergency call 112 or go to the nearest hospital." }
];
