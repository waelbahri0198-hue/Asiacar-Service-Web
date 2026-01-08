
import React, { useState } from 'react';

interface SearchWizardProps {
  onSearch: (filters: { year: string; brand: string; model: string }) => void;
}

const SearchWizard: React.FC<SearchWizardProps> = ({ onSearch }) => {
  const [step, setStep] = useState(1);
  const [filters, setFilters] = useState({ year: '', brand: '', model: '' });

  const years = Array.from({ length: 25 }, (_, i) => (new Date().getFullYear() - i).toString());
  const brands = ['Volkswagen', 'Fiat', 'Audi', 'Ford', 'Lancia', 'Renault', 'Jeep', 'Mercedes', 'BMW'];
  const models: Record<string, string[]> = {
    'Volkswagen': ['Golf', 'Polo', 'Tiguan', 'Passat'],
    'Fiat': ['Panda', '500', 'Tipo', 'Punto'],
    'Audi': ['A1', 'A3', 'A4', 'Q3', 'Q5'],
    'Lancia': ['Ypsilon', 'Delta'],
    'Ford': ['Fiesta', 'Focus', 'Kuga'],
  };

  const handleNext = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    if (step < 3) {
      setStep(step + 1);
    } else {
      onSearch(newFilters);
    }
  };

  const reset = () => {
    setStep(1);
    setFilters({ year: '', brand: '', model: '' });
  };

  return (
    <div className="bg-slate-900 p-8 rounded-[3rem] shadow-2xl border-2 border-yellow-400 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">
            Ricerca <span className="text-yellow-400">Rapida</span>
          </h3>
          <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Fase {step} di 3</span>
        </div>

        {/* Barra di Avanzamento */}
        <div className="h-1.5 w-full bg-slate-800 rounded-full mb-10 overflow-hidden">
          <div 
            className="h-full bg-yellow-400 transition-all duration-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]" 
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>

        <div className="min-h-[240px]">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <p className="text-slate-400 text-xs font-black uppercase mb-6 tracking-widest">1. Seleziona l'anno di immatricolazione:</p>
              <div className="grid grid-cols-4 md:grid-cols-5 gap-3">
                {years.map(y => (
                  <button 
                    key={y} 
                    onClick={() => handleNext('year', y)}
                    className="py-3 bg-white/5 border border-white/10 rounded-xl text-white font-bold text-xs hover:bg-yellow-400 hover:text-slate-900 transition-all active:scale-95"
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <p className="text-slate-400 text-xs font-black uppercase mb-6 tracking-widest">2. Scegli la marca del veicolo:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {brands.map(b => (
                  <button 
                    key={b} 
                    onClick={() => handleNext('brand', b)}
                    className="py-4 bg-white/5 border border-white/10 rounded-xl text-white font-bold text-xs hover:border-yellow-400 transition-all flex flex-col items-center justify-center group"
                  >
                    <span className="text-slate-500 group-hover:text-yellow-400 transition-colors mb-1 text-[8px] font-black uppercase">Seleziona</span>
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <p className="text-slate-400 text-xs font-black uppercase mb-6 tracking-widest">3. Modello specifico per {filters.brand}:</p>
              <div className="grid grid-cols-2 gap-3">
                {(models[filters.brand] || ['Generico', 'Altro']).map(m => (
                  <button 
                    key={m} 
                    onClick={() => handleNext('model', m)}
                    className="py-5 bg-yellow-400 text-slate-900 rounded-2xl font-black uppercase text-sm shadow-xl hover:bg-white transition-all active:scale-95"
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {step > 1 && (
          <button 
            onClick={reset}
            className="mt-8 text-slate-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors flex items-center"
          >
            <svg className="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Annulla e ricomincia
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchWizard;
