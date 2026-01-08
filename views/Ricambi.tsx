
import React, { useState, useMemo } from 'react';
import SectionHeading from '../components/SectionHeading';
import ImageCarousel from '../components/ImageCarousel';
import SearchWizard from '../components/SearchWizard';
import { SPARE_PARTS } from '../data/mockData';
import { SparePart } from '../types';

const Ricambi: React.FC = () => {
  const [filter, setFilter] = useState('Tutti');
  const [wizardFilters, setWizardFilters] = useState({ year: '', brand: '', model: '' });
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { label: 'Tutti i Ricambi', value: 'Tutti' },
    { label: 'Meccanica', value: 'Meccanica' },
    { label: 'Carrozzeria', value: 'Carrozzeria' },
    { label: 'Pneumatici', value: 'Pneumatici' },
    { label: 'Elettronica', value: 'Elettronica' }
  ];

  const filteredParts = useMemo(() => {
    return SPARE_PARTS.filter(p => {
      const matchCategory = filter === 'Tutti' || p.category === filter;
      const matchBrand = wizardFilters.brand === '' || p.brand === wizardFilters.brand;
      const matchModel = wizardFilters.model === '' || p.model === wizardFilters.model;
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchYear = true;
      if (wizardFilters.year) {
        const [start, end] = p.yearRange.split('-').map(Number);
        const selectedYear = Number(wizardFilters.year);
        matchYear = selectedYear >= start && selectedYear <= (end || 2024);
      }

      return matchCategory && matchBrand && matchModel && matchYear && matchSearch;
    });
  }, [filter, wizardFilters, searchTerm]);

  const getWhatsAppLink = (part: SparePart) => {
    const text = `Salve Asiacar Service, vorrei conoscere la disponibilità del ricambio: ${part.name} (Codice: #ASC-${part.id}). È compatibile per ${wizardFilters.brand || part.brand} ${wizardFilters.model || part.model}? Grazie!`;
    return `https://wa.me/393931704997?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-4">
            <SectionHeading 
              title="Magazzino Ricambi" 
              subtitle="Trova subito il componente giusto filtrando per anno e modello della tua vettura."
              align="left"
            />
            <SearchWizard onSearch={setWizardFilters} />
            
            <div className="mt-8 bg-slate-50 p-6 rounded-3xl border border-slate-100">
               <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Cerca per Nome del Pezzo</h4>
               <input 
                 type="text" 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 placeholder="Esempio: Paraurti, Alternatore..."
                 className="w-full bg-white border border-slate-200 rounded-xl px-5 py-3 font-bold text-sm outline-none focus:border-yellow-400 transition-all"
               />
            </div>

            {wizardFilters.brand && (
              <button 
                onClick={() => setWizardFilters({ year: '', brand: '', model: '' })}
                className="mt-4 w-full py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:bg-slate-800 transition-all"
              >
                Pulisci Filtri
              </button>
            )}
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setFilter(cat.value)}
                  className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    filter === cat.value ? 'bg-yellow-400 text-slate-900 shadow-lg scale-105' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {filteredParts.length > 0 ? filteredParts.map(part => (
                <div key={part.id} className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col">
                  <div className="relative">
                    <ImageCarousel images={part.images} alt={part.name} aspectRatio="h-56" />
                    <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                      {part.condition}
                    </div>
                  </div>
                  <div className="p-8 flex-grow flex flex-col">
                    <span className="text-yellow-600 text-[10px] font-black uppercase tracking-widest italic mb-2">{part.brand} • {part.category}</span>
                    <h3 className="text-xl font-black text-slate-900 uppercase leading-tight mb-4 tracking-tighter">{part.name}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6 italic">Modelli: {part.yearRange}</p>
                    
                    <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                      <div className="text-2xl font-black text-slate-900">€{part.price}</div>
                      <a 
                        href={getWhatsAppLink(part)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-500 text-white p-3 rounded-xl shadow-lg hover:bg-green-600 transition-all active:scale-95 flex items-center justify-center"
                      >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 448 512">
                          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.1-8.5-44-27.1-16.2-14.5-27.1-32.4-30.3-37.9-3.2-5.5-.3-8.5 2.5-11.2 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.5 5.5-9.2 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="col-span-full py-20 text-center bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
                  <p className="text-slate-400 font-black uppercase text-xs tracking-widest">Nessun ricambio disponibile per i filtri selezionati.</p>
                  <button onClick={() => { setWizardFilters({ year: '', brand: '', model: '' }); setFilter('Tutti'); }} className="mt-4 text-yellow-600 font-bold underline">Torna alla lista completa</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ricambi;
