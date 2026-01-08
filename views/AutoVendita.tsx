
import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ImageCarousel from '../components/ImageCarousel';
import { CARS } from '../data/mockData';

const AutoVendita: React.FC = () => {
  const getWhatsAppLink = (brand: string, model: string, price: number) => {
    const text = `Salve Asiacar Service, sono interessato alla vettura in vendita: ${brand} ${model} (Prezzo indicato: €${price.toLocaleString()}). Posso fissare un appuntamento per vederla a Comiso?`;
    return `https://wa.me/393931704997?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Vetrina Auto Usate" 
          subtitle="Il nostro stock di vetture selezionate, revisionate e pronte per il passaggio di proprietà."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {CARS.map(car => (
            <div key={car.id} className="group bg-white rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row border border-slate-100 hover:border-yellow-400 transition-all shadow-sm hover:shadow-2xl duration-500">
              <div className="md:w-1/2 relative overflow-hidden h-64 md:h-auto">
                <ImageCarousel images={car.images} alt={car.model} aspectRatio="h-full" />
                <div className="absolute top-6 left-6 bg-yellow-400 text-slate-900 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg z-10">
                  Immatricolata {car.year}
                </div>
                <div className="absolute bottom-6 left-6 bg-slate-900/80 backdrop-blur-md text-white px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest z-10">
                  Occasione
                </div>
              </div>
              <div className="md:w-1/2 p-8 lg:p-10 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-yellow-600 font-black uppercase text-[10px] tracking-widest block mb-1">{car.brand}</span>
                    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter leading-none">{car.model}</h3>
                  </div>
                  <div className="text-2xl font-black text-slate-900 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">€{car.price.toLocaleString()}</div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Distanza Percorsa</span>
                    <span className="text-sm font-black text-slate-900 uppercase">{car.km.toLocaleString()} km</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Motore / Carburante</span>
                    <span className="text-sm font-black text-slate-900 uppercase">{car.fuel}</span>
                  </div>
                </div>

                <div className="mb-8">
                   <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3">Accessori inclusi:</h4>
                   <div className="flex flex-wrap gap-1.5">
                     {car.features.map((f, i) => (
                       <span key={i} className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase">{f}</span>
                     ))}
                   </div>
                </div>

                <div className="mt-auto">
                  <a 
                    href={getWhatsAppLink(car.brand, car.model, car.price)} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-3 w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all hover:-translate-y-1 active:scale-95 group"
                  >
                    <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 448 512">
                      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.1-8.5-44-27.1-16.2-14.5-27.1-32.4-30.3-37.9-3.2-5.5-.3-8.5 2.5-11.2 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.5 5.5-9.2 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                    </svg>
                    <span>Contattaci per info</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col md:flex-row items-center justify-between p-12 bg-yellow-50 rounded-[3rem] border-2 border-yellow-200 gap-8 shadow-inner">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-black uppercase text-slate-900 mb-2 italic">Desideri un'auto diversa?</h3>
            <p className="text-slate-600 font-bold uppercase text-xs tracking-widest">Possiamo trovare il veicolo perfetto per te grazie alla nostra rete di partner locali.</p>
          </div>
          <a href="tel:393931704997" className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all flex items-center">
            <svg className="w-5 h-5 mr-3 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            Inviaci una Richiesta
          </a>
        </div>
      </div>
    </div>
  );
};

export default AutoVendita;
