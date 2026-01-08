
import React, { useState, useRef } from 'react';
import SectionHeading from '../components/SectionHeading';
import ImageCarousel from '../components/ImageCarousel';
import { RENTALS } from '../data/mockData';
import { Lead } from '../types';

interface NoleggioProps {
  onOpenAI: (msg?: string) => void;
  onLeadCapture: (data: Partial<Lead>) => void;
}

const Noleggio: React.FC<NoleggioProps> = ({ onOpenAI, onLeadCapture }) => {
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    phone: '',
    carModel: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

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
    
    // Salvataggio Lead per il database interno
    onLeadCapture({
      customerName: formData.name,
      phoneNumber: formData.phone,
      serviceType: 'Noleggio',
      details: `Richiesta noleggio per ${formData.carModel} in data ${formData.date}.`
    });

    setTimeout(() => {
      const message = `RICHIESTA NOLEGGIO:
      Modello: ${formData.carModel}
      Cliente: ${formData.name}
      Telefono: ${formData.phone}
      Data Inizio: ${formData.date}
      
      Per favore, verifica la disponibilità per questa specifica auto e prenota il primo slot disponibile dalle 09:00 in poi.`;
      
      setIsLoading(false);
      setSent(true);
      
      // Apriamo l'assistente AI con il contesto della prenotazione
      onOpenAI(message);
      
      setTimeout(() => setSent(false), 5000);
      setFormData({ name: '', date: '', phone: '', carModel: '' });
    }, 800);
  };

  return (
    <div className="py-12 md:py-20 bg-slate-900 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="La Nostra Flotta Noleggio" 
          subtitle="Veicoli moderni, sanificati e pronti per ogni tua esigenza di mobilità a Comiso e dintorni." 
          light 
        />

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {RENTALS.map(item => (
            <div 
              key={item.id} 
              className={`bg-white/5 backdrop-blur-lg border p-8 rounded-[2.5rem] flex flex-col transition-all duration-500 group ${
                formData.carModel === item.model 
                  ? 'border-yellow-400 bg-white/10 ring-4 ring-yellow-400/20 scale-[1.02]' 
                  : 'border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-yellow-400 font-black uppercase tracking-widest text-[10px]">{item.category}</span>
                {formData.carModel === item.model && (
                  <span className="bg-yellow-400 text-slate-900 text-[9px] font-black px-3 py-1 rounded-full uppercase animate-pulse">Selezionata</span>
                )}
              </div>
              
              <h3 className="text-2xl font-black uppercase mb-6 tracking-tighter italic">{item.model}</h3>
              
              {/* Carousel for Rentals */}
              <div className="mb-8 rounded-[2rem] overflow-hidden shadow-2xl border border-white/5">
                 <ImageCarousel images={item.images} alt={item.model} aspectRatio="h-56" />
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                  <svg className="w-4 h-4 mr-2 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Assicurazione Kasko Inclusa
                </div>
                <div className="flex items-center text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                  <svg className="w-4 h-4 mr-2 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Sanificazione Certificata
                </div>
              </div>

              <div className="mt-auto flex items-end justify-between">
                <div>
                  <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest block mb-1">Tariffa Standard</span>
                  <div className="text-4xl font-black text-white italic">€{item.pricePerDay}<span className="text-lg text-slate-500 not-italic">/gg</span></div>
                </div>
                <button 
                  onClick={() => scrollToForm(item.model)}
                  className={`p-5 rounded-2xl shadow-2xl transition-all hover:scale-110 active:scale-95 ${
                    formData.carModel === item.model 
                      ? 'bg-white text-slate-900' 
                      : 'bg-yellow-400 text-slate-900 hover:bg-white'
                  }`}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Booking Form Section */}
        <div ref={formRef} className="max-w-4xl mx-auto bg-white text-slate-900 rounded-[4rem] p-8 md:p-20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-3 bg-yellow-400"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8 leading-none italic">Prenota il <br /><span className="text-yellow-500">Tuo Viaggio</span></h3>
              <p className="text-slate-500 font-medium leading-relaxed mb-10">
                Compila i dettagli e lascia che il nostro assistente AI verifichi la disponibilità in tempo reale. Nessun costo nascosto, massima trasparenza.
              </p>
              
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Incluso nel prezzo:</h4>
                <ul className="space-y-4">
                  <li className="flex items-center text-xs font-black uppercase">
                    <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3 text-[10px]">✓</div>
                    Km Illimitati
                  </li>
                  <li className="flex items-center text-xs font-black uppercase">
                    <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3 text-[10px]">✓</div>
                    Secondo Conducente Gratis
                  </li>
                  <li className="flex items-center text-xs font-black uppercase">
                    <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3 text-[10px]">✓</div>
                    Assistenza Stradale H24
                  </li>
                </ul>
              </div>
            </div>

            <div>
              {sent ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 animate-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl mb-4">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h4 className="text-2xl font-black uppercase italic">Richiesta Inviata!</h4>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">L'assistente AI sta elaborando la tua prenotazione...</p>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Nome e Cognome</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-yellow-400 transition-all" 
                      placeholder="Mario Rossi"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Cellulare</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-yellow-400 transition-all" 
                      placeholder="+39 3xx xxxxxxx"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Data Inizio Noleggio</label>
                    <input 
                      type="date" 
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-yellow-400 transition-all" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Modello Veicolo</label>
                    <select 
                      required
                      value={formData.carModel}
                      onChange={(e) => setFormData({...formData, carModel: e.target.value})}
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-yellow-400 transition-all appearance-none"
                    >
                      <option value="" disabled>Scegli un'auto dalla flotta</option>
                      {RENTALS.map(r => <option key={r.id} value={r.model}>{r.model} - €{r.pricePerDay}/gg</option>)}
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:bg-slate-800 transition-all flex items-center justify-center group"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        Verifica Disponibilità
                        <svg className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-10">
           <div className="bg-yellow-400 p-10 rounded-[3rem] text-slate-900 flex items-center space-x-8 shadow-xl">
              <div className="text-5xl">📄</div>
              <div>
                <h4 className="text-xl font-black uppercase italic mb-2 tracking-tighter">Documenti Necessari</h4>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80 leading-relaxed">Patente B valida, Documento d'identità e Carta di Credito per deposito cauzionale.</p>
              </div>
           </div>
           <div className="bg-white/5 backdrop-blur-md p-10 rounded-[3rem] text-white flex items-center space-x-8 border border-white/10 shadow-xl">
              <div className="text-5xl">📍</div>
              <div>
                <h4 className="text-xl font-black uppercase italic mb-2 tracking-tighter">Ritiro e Riconsegna</h4>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 leading-relaxed">Presso la nostra sede di Comiso (Via delle Americhe). Possibile consegna in aeroporto su richiesta.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Noleggio;
