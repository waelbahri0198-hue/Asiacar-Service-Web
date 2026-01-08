
import { SparePart, Car, RentalCar } from '../types';

export const SPARE_PARTS: SparePart[] = [
  {
    id: '1',
    name: 'Modulo Frenante Anteriore ad Alta Dissipazione',
    category: 'Sistemi Frenanti',
    brand: 'Fiat',
    model: 'Panda',
    yearRange: '2012-2024',
    compatibility: ['Fiat Punto', 'Fiat Panda 2012-2020', 'Lancia Ypsilon'],
    condition: 'Nuovo',
    price: 45,
    images: ['https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F040d30183203362afb095ff797ee325c6f2b4edf.png?generation=1767883706920636&alt=media']
  },
  {
    id: '2',
    name: 'Gruppo Filtrazione Olio Termo-Resistente',
    category: 'Meccanica & Motori',
    brand: 'Volkswagen',
    model: 'Golf',
    yearRange: '2015-2023',
    compatibility: ['Volkswagen Golf', 'VW Polo 2015-2023', 'Audi A3'],
    condition: 'Nuovo',
    price: 12,
    images: ['https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F979dd7f9fbeee9bd61bf06e542ed6c3466a0c804.jpg?generation=1767883706870712&alt=media']
  },
  {
    id: '3',
    name: 'Sospensione Idraulica con Taratura Variabile',
    category: 'Sospensioni & Telaio',
    brand: 'Ford',
    model: 'Fiesta',
    yearRange: '2010-2018',
    compatibility: ['Ford Fiesta', 'Ford Focus 2010-2018'],
    condition: 'Usato',
    price: 89,
    images: ['https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F4105e4ef56d02bcabdc4b2317e4736db93ea9b39.jpg?generation=1767883706954926&alt=media']
  },
  {
    id: '4',
    name: 'Retrovisore Esterno con Regolazione Elettrica DX',
    category: 'Carrozzeria Esterna',
    brand: 'Renault',
    model: 'Clio',
    yearRange: '2016-2022',
    compatibility: ['Renault Clio 2016-2022'],
    condition: 'Usato',
    price: 65,
    images: ['https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2Febb02340371b5847f043bf79618b64f6cbe97adc.png?generation=1767883706834006&alt=media']
  },
  {
    id: '5',
    name: 'Sistema Frizione a Trasmissione Integrata',
    category: 'Trasmissione & Cambio',
    brand: 'Peugeot',
    model: '208',
    yearRange: '2014-2021',
    compatibility: ['Peugeot 208', 'Peugeot 308 2014-2021'],
    condition: 'Usato',
    price: 189,
    images: ['https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F081b14d080b83916a09eca6dca875b24579344dd.jpg?generation=1767883706925241&alt=media']
  },
  {
    id: '6',
    name: 'Unità di Controllo Motore ECU Certificata',
    category: 'Elettronica di Bordo',
    brand: 'BMW',
    model: 'Serie 3',
    yearRange: '2011-2017',
    compatibility: ['BMW Serie 3', 'BMW Serie 5 2011-2017'],
    condition: 'Usato',
    price: 320,
    images: ['https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F85096653aa899f3bb59bfc0b8ed2a111be604c12.jpg?generation=1767883706916551&alt=media']
  },
  {
    id: '7',
    name: 'Terminali di Scarico in Acciaio Inossidabile',
    category: 'Scarichi & Emissioni',
    brand: 'Audi',
    model: 'A3',
    yearRange: '2013-2019',
    compatibility: ['Audi A3', 'Golf 7 GTI'],
    condition: 'Nuovo',
    price: 245,
    images: ['https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F30d4fcb0a85c0e8f67fa3a0a330a5e9b05ef14c3.jpg?generation=1767883706844746&alt=media']
  },
  {
    id: '8',
    name: 'Modulo Airbag Frontale e Passeggero Certificato',
    category: 'Sicurezza & Airbag',
    brand: 'Toyota',
    model: 'Yaris',
    yearRange: '2017-2022',
    compatibility: ['Toyota Yaris', 'Toyota Aygo'],
    condition: 'Usato',
    price: 450,
    images: ['https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F12e72697c7354cc125697adcd28847f79d4ee917.jpg?generation=1767883706921724&alt=media']
  },
  {
    id: '9',
    name: 'Display Virtual Cockpit ad Alta Definizione',
    category: 'Comfort & Abitacolo',
    brand: 'Mercedes-Benz',
    model: 'Classe A',
    yearRange: '2018-2024',
    compatibility: ['Mercedes Classe A W177', 'Mercedes CLA'],
    condition: 'Usato',
    price: 580,
    images: ['https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F3d6975878c6ba108233313efb6a1223ba54d87a9.png?generation=1767883707009183&alt=media']
  },
  {
    id: '10',
    name: 'Set Cerchi in Lega Leggera Diamond Cut 17"',
    category: 'Ruote & Assetto',
    brand: 'Alfa Romeo',
    model: 'Giulietta',
    yearRange: '2010-2020',
    compatibility: ['Alfa Romeo Giulietta'],
    condition: 'Usato',
    price: 390,
    images: ['https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2Fed54b8a9164cd92d733ee2663aacf5cb1d6fa637.png?generation=1767883707024723&alt=media']
  }
];

export const CARS: Car[] = [
  { 
    id: '1', 
    model: 'Panda 1.2 Fire 69cv S&S City', 
    brand: 'Fiat', 
    year: 2021, 
    km: 28500, 
    fuel: 'Benzina/Ibrida', 
    price: 11400, 
    images: ['https://images.unsplash.com/photo-1627454820516-dc767bc41370?auto=format&fit=crop&q=80&w=800'],
    features: ['Uconnect Bluetooth', 'Clima Automatico', 'Comandi al volante']
  },
  { 
    id: '2', 
    model: 'Golf VII 1.6 TDI Executive Business', 
    brand: 'Volkswagen', 
    year: 2019, 
    km: 64000, 
    fuel: 'Diesel Euro 6D', 
    price: 16900, 
    images: ['https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800'],
    features: ['Adaptive Cruise Control', 'App Connect', 'Fari LED']
  }
];

export const RENTALS: RentalCar[] = [
  { id: '1', category: 'City Dynamic', model: 'Fiat Panda Hybrid 2023', pricePerDay: 35, images: ['https://images.unsplash.com/photo-1627454820516-dc767bc41370?auto=format&fit=crop&q=80&w=800'] },
  { id: '2', category: 'Premium SUV', model: 'Jeep Renegade Limited', pricePerDay: 65, images: ['https://images.unsplash.com/photo-1619682817481-e99489121f82?auto=format&fit=crop&q=80&w=800'] }
];
