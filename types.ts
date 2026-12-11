
export type Page = 'home' | 'demolizione' | 'ricambi' | 'auto' | 'noleggio' | 'chisiamo' | 'contatti' | 'privacy' | 'dashboard';

export type LeadStatus = 'nuovo' | 'contattato' | 'trattativa' | 'chiuso' | 'perso';

export interface Lead {
  id: string;
  timestamp: number;
  customerName: string;
  phoneNumber: string;
  email?: string;
  serviceType: string; // 'Ricambi' | 'Demolizione' | 'Auto' | 'Noleggio' | 'Soccorso'
  source: 'Sito' | 'Chat_AI' | 'WhatsApp' | 'Form';
  details: string;
  status: LeadStatus;
  priority: 'Bassa' | 'Media' | 'Alta';
  notes?: string;
  lastUpdate?: number;
}

export interface SparePart {
  id: string;
  name: string;
  category: string;
  brand: string;
  model: string;
  yearRange: string;
  compatibility: string[]; 
  condition: 'Nuovo' | 'Usato' | 'Rigenerato';
  price?: number;
  images: string[];
}

export interface Car {
  id: string;
  model: string;
  brand: string;
  year: number;
  km: number;
  fuel: string;
  price: number;
  images: string[];
  features: string[];
}

export interface RentalCar {
  id: string;
  category: string;
  model: string;
  pricePerDay: number;
  images: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  service: string;
}
