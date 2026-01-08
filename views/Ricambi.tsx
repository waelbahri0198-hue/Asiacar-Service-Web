
import React, { useState, useMemo } from 'react';
import SectionHeading from '../components/SectionHeading';
import ImageCarousel from '../components/ImageCarousel';
import SearchWizard from '../components/SearchWizard';
import { SPARE_PARTS } from '../data/mockData';
import { SparePart, Lead } from '../types';

interface RicambiProps {
  onOpenAI: (msg?: string) => void;
  onLeadCapture: (data: Partial<Lead>) => void;
}

const Ricambi: React.FC<RicambiProps> = ({ onOpenAI, onLeadCapture }) => {
  const [filter, setFilter] = useState('Tutti');
  const [wizardFilters, setWizardFilters] = useState({ year: '', brand: '', model: '' });
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { label: 'Tutti i Ricambi', value: 'Tutti' },
    { label: 'Sistemi Frenanti', value: 'Sistemi Frenanti' },
    { label: 'Meccanica & Motori', value: 'Meccanica & Motori' },
    { label: 'Carrozzeria Esterna', value: 'Carrozzeria Esterna' },
    { label: 'Sospensioni & Telaio', value: 'Sospensioni & Telaio' }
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

  const handleInquiry = (part: SparePart) => {
    const text = `Salve Asiacar Service, vorrei conoscere la disponibilità del ricambio: ${part.name} (ID: #ASC-${part.id}). È compatibile per ${wizardFilters.brand || part.brand} ${wizardFilters.model || part.model}?`;
    
    // Apriamo l'assistente AI con il messaggio predefinito per catturare i dati del cliente
    onOpenAI(text);
    
    // In background registriamo l'interesse del lead nel CRM
    onLeadCapture({
      customerName: 'Interessato a Ricambio',
      phoneNumber: 'TBD',
      serviceType: 'Ricambi',
      details: `Interesse per ${part.name} - Brand: ${part.brand}`
    });
  };

  return (
    <div className="py-12 md:py-24 bg-white animate-in fade-in duration-700">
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
               <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 italic">Cerca per Denominazione</h4>
               <input 
                 type="text" 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 placeholder="Esempio: Airbag, Frizione, Centralina..."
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
                    <h3 className="text-xl font-black text-slate-900 uppercase leading-tight mb-4 tracking-tighter italic">{part.name}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6 italic">Compatibilità: {part.yearRange}</p>
                    
                    <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                      <div className="text-2xl font-black text-slate-900">€{part.price}</div>
                      <button 
                        onClick={() => handleInquiry(part)}
                        className="bg-slate-900 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-yellow-400 hover:text-slate-900 transition-all active:scale-95 text-[10px] font-black uppercase tracking-widest"
                      >
                        Richiedi Info
                      </button>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="col-span-full py-20 text-center bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
                  <p className="text-slate-400 font-black uppercase text-xs tracking-widest">Nessun ricambio disponibile per i filtri selezionati.</p>
                  <button onClick={() => { setWizardFilters({ year: '', brand: '', model: '' }); setFilter('Tutti'); }} className="mt-4 text-yellow-600 font-bold underline italic">Torna alla lista completa</button>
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
