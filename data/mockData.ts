
import { SparePart, Car, RentalCar } from '../types';

export const SPARE_PARTS: SparePart[] = [
  { 
    id: '1', 
    name: 'Motore Completo 1.6 TDI CXXB', 
    category: 'Meccanica', 
    brand: 'Volkswagen', 
    compatibility: ['Golf 7', 'Audi A3', 'Seat Leon'],
    condition: 'Usato', 
    price: 1250, 
    image: 'https://images.unsplash.com/photo-1486006396113-c7b349f7131b?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: '2', 
    name: 'Portiera Bianca Ant. DX', 
    category: 'Carrozzeria', 
    brand: 'Fiat', 
    compatibility: ['Panda 2012-2022'],
    condition: 'Usato', 
    price: 150, 
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: '3', 
    name: 'Pneumatici 205/55 R16 (Set 4)', 
    category: 'Pneumatici', 
    brand: 'Michelin', 
    compatibility: ['Universale R16'],
    condition: 'Usato', 
    price: 220, 
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: '4', 
    name: 'Faro LED Sinistro', 
    category: 'Elettronica', 
    brand: 'Audi', 
    compatibility: ['Audi A3 2018-2021'],
    condition: 'Usato', 
    price: 380, 
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800' 
  },
];

export const CARS: Car[] = [
  { 
    id: '1', 
    model: 'Panda 1.2 Fire S&S', 
    brand: 'Fiat', 
    year: 2019, 
    km: 45000, 
    fuel: 'Benzina', 
    price: 9800, 
    image: 'https://images.unsplash.com/photo-1627454820516-dc767bc41370?auto=format&fit=crop&q=80&w=800',
    features: ['Climatizzatore', 'Radio Bluetooth', 'Sensori Parcheggio']
  },
  { 
    id: '2', 
    model: 'Golf VII 1.6 TDI Business', 
    brand: 'Volkswagen', 
    year: 2018, 
    km: 82000, 
    fuel: 'Diesel', 
    price: 14500, 
    image: 'https://images.unsplash.com/photo-1621360341397-9e69212c75a4?auto=format&fit=crop&q=80&w=800',
    features: ['Navigatore', 'Cerchi in lega', 'Cruise Control']
  },
];

export const RENTALS: RentalCar[] = [
  { 
    id: '1', 
    category: 'City Car', 
    model: 'Fiat Panda Hybrid', 
    pricePerDay: 35, 
    image: 'https://images.unsplash.com/photo-1627454820516-dc767bc41370?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: '2', 
    category: 'Berlina Elegante', 
    model: 'Lancia Ypsilon', 
    pricePerDay: 40, 
    image: 'https://images.unsplash.com/photo-1623910543621-e304b8686629?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: '3', 
    category: 'SUV Compatto', 
    model: 'Jeep Renegade', 
    pricePerDay: 60, 
    image: 'https://images.unsplash.com/photo-1619682817481-e99489121f82?auto=format&fit=crop&q=80&w=800' 
  },
];
