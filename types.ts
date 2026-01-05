
export type Page = 'home' | 'demolizione' | 'ricambi' | 'auto' | 'noleggio' | 'chisiamo' | 'contatti' | 'privacy';

export interface SparePart {
  id: string;
  name: string;
  category: string;
  brand: string;
  compatibility: string[]; 
  condition: 'Nuovo' | 'Usato' | 'Rigenerato';
  price?: number;
  image: string;
  originalImage?: string; // Mantiene traccia dell'originale se l'AI modifica l'immagine
}

export interface Car {
  id: string;
  model: string;
  brand: string;
  year: number;
  km: number;
  fuel: string;
  price: number;
  image: string;
  features: string[];
}

export interface RentalCar {
  id: string;
  category: string;
  model: string;
  pricePerDay: number;
  image: string;
}
