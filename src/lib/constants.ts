import type {
  Route,
  Advantage,
  Review,
  FaqItem,
  BusFeature,
  CompanyInfo,
  Departure,
} from "./types";

export const COMPANY: CompanyInfo = {
  name: "TransConnect",
  phonesk: "+421 XXX XXX XXX",
  phoneua: "+380 XX XXX XXXX",
  whatsapp: "+421XXXXXXXXX",
  viber: "+421XXXXXXXXX",
  email: "info@transconnect.sk",
  foundedYear: 2019,
};

export const ROUTES: Route[] = [
  {
    id: "ba-uz",
    from: "Bratislava",
    to: "Užhorod",
    fromCity: "Bratislava",
    toCity: "Užhorod",
    duration: "~6h",
    price: 25,
    currency: "€",
    departureDays: ["friday", "sunday"],
    departureTime: "06:00",
    seatsTotal: 16,
    seatsLeft: 8,
    popular: true,
  },
  {
    id: "ke-uz",
    from: "Košice",
    to: "Užhorod",
    fromCity: "Košice",
    toCity: "Užhorod",
    duration: "~2h",
    price: 15,
    currency: "€",
    departureDays: ["friday", "sunday"],
    departureTime: "09:30",
    seatsTotal: 16,
    seatsLeft: 12,
    popular: false,
  },
  {
    id: "ba-lv",
    from: "Bratislava",
    to: "Ľviv",
    fromCity: "Bratislava",
    toCity: "Ľviv",
    duration: "~10h",
    price: 35,
    currency: "€",
    departureDays: ["friday"],
    departureTime: "05:00",
    seatsTotal: 16,
    seatsLeft: 5,
    popular: false,
  },
];

export const ADVANTAGES: Advantage[] = [
  { id: "comfort", icon: "armchair", titleKey: "whyUs.comfort.title", descKey: "whyUs.comfort.desc" },
  { id: "safety", icon: "shield", titleKey: "whyUs.safety.title", descKey: "whyUs.safety.desc" },
  { id: "punctuality", icon: "clock", titleKey: "whyUs.punctuality.title", descKey: "whyUs.punctuality.desc" },
  { id: "price", icon: "tag", titleKey: "whyUs.price.title", descKey: "whyUs.price.desc" },
  { id: "luggage", icon: "bag", titleKey: "whyUs.luggage.title", descKey: "whyUs.luggage.desc" },
  { id: "support", icon: "headset", titleKey: "whyUs.support.title", descKey: "whyUs.support.desc" },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Mária K.",
    rating: 5,
    text: "Výborná preprava, vodič bol veľmi milý a profesionálny. Určite odporúčam!",
    date: "2024-11-15",
    route: "Bratislava → Užhorod",
  },
  {
    id: "r2",
    name: "Олена В.",
    rating: 5,
    text: "Дуже зручно, комфортний мінібус, приїхали точно за розкладом. Дякую!",
    date: "2024-10-28",
    route: "Košice → Užhorod",
  },
  {
    id: "r3",
    name: "Peter N.",
    rating: 5,
    text: "Jazdím pravidelne mesačne. Najlepšia cena za takú kvalitu. Odporúčam všetkým.",
    date: "2024-12-03",
    route: "Bratislava → Užhorod",
  },
  {
    id: "r4",
    name: "Іван М.",
    rating: 4,
    text: "Хороший сервіс, зручний автобус. Був невеликий затримання на кордоні, але це не залежить від перевізника.",
    date: "2024-09-20",
    route: "Bratislava → Ľviv",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  { id: "f1", questionKey: "faq.q1", answerKey: "faq.a1" },
  { id: "f2", questionKey: "faq.q2", answerKey: "faq.a2" },
  { id: "f3", questionKey: "faq.q3", answerKey: "faq.a3" },
  { id: "f4", questionKey: "faq.q4", answerKey: "faq.a4" },
  { id: "f5", questionKey: "faq.q5", answerKey: "faq.a5" },
  { id: "f6", questionKey: "faq.q6", answerKey: "faq.a6" },
];

export const BUS_FEATURES: BusFeature[] = [
  { id: "ac", icon: "snowflake", labelKey: "bus.features.ac" },
  { id: "wifi", icon: "wifi", labelKey: "bus.features.wifi" },
  { id: "usb", icon: "usb", labelKey: "bus.features.usb" },
  { id: "legroom", icon: "seat", labelKey: "bus.features.legroom" },
  { id: "luggage", icon: "suitcase", labelKey: "bus.features.luggage" },
  { id: "music", icon: "music", labelKey: "bus.features.music" },
];

export const UPCOMING_DEPARTURES: Departure[] = [
  { routeId: "ba-uz", date: "2025-04-04", time: "06:00", seatsLeft: 8 },
  { routeId: "ke-uz", date: "2025-04-04", time: "09:30", seatsLeft: 12 },
  { routeId: "ba-lv", date: "2025-04-04", time: "05:00", seatsLeft: 5 },
  { routeId: "ba-uz", date: "2025-04-06", time: "06:00", seatsLeft: 14 },
];

export const STATS = {
  years: 5,
  passengers: 1000,
  routes: 3,
  seats: 16,
} as const;
