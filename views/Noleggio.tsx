
import React, { useState, useRef } from 'react';
import SectionHeading from '../components/SectionHeading';
import { RENTALS } from '../data/mockData';

interface NoleggioProps {
  onOpenAI: (msg?: string) => void;
}

const Noleggio: React.FC<NoleggioProps> = ({ onOpenAI }) => {
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    phone: '',
    carModel: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const scrollToForm = (model: string) => {
    setFormData(prev => ({ ...prev, carModel: model }));
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.date || !formData.phone || !formData.carModel) {
      alert("Per favore, compila tutti i campi e seleziona un'auto per verificare la disponibilità.");
      return;
    }

    setIsLoading(true);
    
    // Messaggio strutturato per l'AI
    setTimeout(() => {
      const message = `RICHIESTA NOLEGGIO:
      Modello: ${formData.carModel}
      Cliente: ${formData.name}
      Telefono: ${formData.phone}
      Data Inizio: ${formData.date}
      
      Per favore, verifica la disponibilità per questa specifica auto e prenota il primo slot disponibile dalle 09:00 in poi.`;
      
      onOpenAI(message);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="py-12 md:py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="La Nostra Flotta" subtitle="Seleziona il modello ideale per le tue esigenze e prenota in pochi secondi." light />

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {RENTALS.map(item => (
            <div key={item.id} className={`bg-white/5 backdrop-blur-lg border p-8 rounded-[2.5rem] flex flex-col transition-all duration-500 ${formData.carModel === item.model ? 'border-yellow-400 bg-white/10 ring-4 ring-yellow-400/20 scale-[1.02]' : 'border-white/10 hover:bg-white/10'}`}>
              <div className="flex justify-between items-start mb-2">
                <span className="text-yellow-400 font-black uppercase tracking-widest text-xs">{item.category}</span>
                {formData.carModel === item.model && (
                  <span className="bg-yellow-400 text-slate-900 text-[10px] font-black px-3 py-1 rounded-full uppercase animate-pulse">Selezionata</span>
                )}
              </div>
              <h3 className="text-2xl font-black uppercase mb-6 tracking-tighter">{item.model}</h3>
              <div className="mb-8 overflow-hidden rounded-2xl h-48 group">
                 <img src={item.image} alt={item.model} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="mt-auto flex items-end justify-between">
                <div>
                  <span className="text-slate-400 text-sm block">A partire da</span>
                  <div className="text-4xl font-black">€{item.pricePerDay}<span className="text-lg text-slate-500">/gg</span></div>
                </div>
                <button 
                  onClick={() => scrollToForm(item.model)}
                  className={`p-4 rounded-2xl shadow-xl transition-all hover:scale-110 active:scale-95 ${formData.carModel === item.model ? 'bg-white text-slate-900' : 'bg-yellow-400 text-slate-900'}`}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Form Section */}
        <div ref={formRef} className="max-w-4xl mx-auto bg-white text-slate-900 rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-yellow-400"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-8 leading-none">Prenota Ora</h3>
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Modello Auto</label>
                  <select 
                    required
                    value={formData.carModel}
                    onChange={(e) => setFormData({...formData, carModel: e.target.value})}
                    className="w-full bg-slate-100 border-2 border-slate-100 px-5 py-3.5 rounded-xl focus:outline-none focus:border-yellow-400 font-bold appearance-none transition-all"
                  >
                    <option value="" disabled>Seleziona l'auto...</option>
                    {RENTALS.map(r => (
                      <option key={r.id} value={r.model}>{r.model} ({r.category})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Il Tuo Nome</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-100 border-2 border-slate-100 px-5 py-3.5 rounded-xl focus:outline-none focus:border-yellow-400 font-bold transition-all" 
                    placeholder="Il tuo nome" 
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Data Inizio</label>
                    <input 
                      type="date" 
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full bg-slate-100 border-2 border-slate-100 px-5 py-3.5 rounded-xl focus:outline-none focus:border-yellow-400 font-bold transition-all" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Telefono</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-slate-100 border-2 border-slate-100 px-5 py-3.5 rounded-xl focus:outline-none focus:border-yellow-400 font-bold transition-all" 
                      placeholder="393 170 4997" 
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center disabled:opacity-50 group"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 mr-3 text-yellow-400" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      Verifica in corso...
                    </>
                  ) : (
                    <>
                      Verifica Disponibilità
                      <svg className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </>
                  )}
                </button>
              </form>
            </div>
            <div className="space-y-8 flex flex-col justify-center">
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">Vantaggi Inclusi</h3>
              <div className="space-y-6">
                {[
                  { title: 'Km Illimitati', desc: 'Esplora la Sicilia senza limiti.' },
                  { title: 'Full Kasko', desc: 'Assicurazione completa inclusa nel prezzo.' },
                  { title: 'Prenotazione AI', desc: 'Conferma immediata senza attese telefoniche.' }
                ].map((v, i) => (
                  <div key={i} className="flex items-start bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <div className="bg-yellow-400 p-2 rounded-lg mr-4 shadow-sm">
                      <svg className="w-5 h-5 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-black uppercase text-[10px] tracking-wider text-slate-900">{v.title}</h4>
                      <p className="text-xs text-slate-500 font-medium">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-6 bg-slate-900 rounded-3xl text-white">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-yellow-400 mb-2 italic">Supporto d'Urgenza</p>
                <a href="tel:393931704997" className="text-xl font-black block hover:text-yellow-400 transition-colors tracking-tight">+39 393 170 4997</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Noleggio;
