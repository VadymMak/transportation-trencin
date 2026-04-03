export type Locale = "sk" | "en" | "uk";

export interface Route {
  id: string;
  from: string;
  to: string;
  fromCity: string;
  toCity: string;
  duration: string;
  price: number;
  currency: string;
  departureDays: string[];
  departureTime: string;
  seatsTotal: number;
  seatsLeft: number;
  popular: boolean;
}

export interface Advantage {
  id: string;
  icon: string;
  titleKey: string;
  descKey: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  route: string;
}

export interface FaqItem {
  id: string;
  questionKey: string;
  answerKey: string;
}

export interface BusFeature {
  id: string;
  icon: string;
  labelKey: string;
}

export interface CompanyInfo {
  name: string;
  phonesk: string;
  phoneua: string;
  whatsapp: string;
  viber: string;
  email: string;
  foundedYear: number;
}

export interface Departure {
  routeId: string;
  date: string;
  time: string;
  seatsLeft: number;
}
