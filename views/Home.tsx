
import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { Page } from '../types';

interface HomeProps {
  navigate: (page: Page) => void;
  onOpenAI: () => void;
}

const Home: React.FC<HomeProps> = ({ navigate, onOpenAI }) => {
  const [formSent, setFormSent] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({ email: '', phone: '' });
  
  const services = [
    {
      title: 'Demolizione Auto',
      description: 'Ritiro gratuito e gestione burocratica immediata.',
      icon: '🚗',
      link: 'demolizione' as Page
    },
    {
      title: 'Ricambi & Gomme',
      description: 'Catalogo selezionato e garantito al miglior prezzo.',
      icon: '⚙️',
      link: 'ricambi' as Page
    },
    {
      title: 'Auto Usate',
      description: 'Vetture stock selezionate con garanzia tecnica.',
      icon: '🏁',
      link: 'auto' as Page
    },
    {
      title: 'Noleggio Rapido',
      description: 'Noleggio senza burocrazia, auto sempre pronte.',
      icon: '🔑',
      link: 'noleggio' as Page
    }
  ];

  const handleEmailSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setCustomerDetails({
      email: formData.get('email') as string,
      phone: formData.get('phone') as string
    });
    setFormSent(true);
    // In un'applicazione reale, qui invieresti i dati a una API (es. Formspree o SendGrid)
    setTimeout(() => setFormSent(false), 8000);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-16 md:py-36 overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center grayscale scale-110"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:w-2/3">
            <h1 className="inline-block px-3 py-1 bg-yellow-400 text-slate-900 text-[10px] font-black uppercase tracking-widest rounded-md mb-4 shadow-xl">
              Asiacar Service • Comiso
            </h1>
            <h2 className="text-3xl md:text-8xl font-black text-white leading-[1.1] uppercase tracking-tighter mb-6 italic">
              Diamo Nuova Vita <br />
              <span className="text-yellow-400 underline decoration-white decoration-4 md:decoration-8">alla Tua Auto</span>
            </h2>
            <p className="text-base md:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed font-medium">
              Demolizioni certificate, ricambi garantiti e vendita auto d’occasione. Il tuo hub automotive in provincia di Ragusa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('ricambi')}
                className="bg-yellow-400 text-slate-900 px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm text-center shadow-lg hover:bg-yellow-300 transition-all flex items-center justify-center group"
              >
                Cerca Ricambi
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
              <button
                onClick={onOpenAI}
                className="bg-white/10 backdrop-blur-xl text-white border-2 border-white/20 px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm text-center hover:bg-white/20 transition-all flex items-center justify-center"
              >
                Assistente AI
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Email Booking Section */}
      <section className="bg-white -mt-8 md:-mt-12 relative z-20 pb-8 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[2rem] md:rounded-[3rem] p-6 md:p-12 shadow-2xl border-2 md:border-4 border-yellow-400">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
              <div className="lg:col-span-5 text-white">
                <span className="text-yellow-400 font-black uppercase tracking-[0.2em] text-[9px] mb-2 block">Prenotazione Rapida</span>
                <h3 className="text-2xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-none italic">
                  Richiedi <span className="text-yellow-400">Contatto</span>
                </h3>
                <p className="text-xs md:text-base text-slate-400 font-medium leading-relaxed mb-6 md:mb-8">
                  Inviaci i tuoi dati. Riceverai una conferma via email e verrai ricontattato telefonicamente dal nostro staff entro 15 minuti.
                </p>
                <div className="hidden md:flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                   <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-slate-900">
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                   </div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Priorità assoluta per le richieste web</p>
                </div>
              </div>
              
              <div className="lg:col-span-7">
                {!formSent ? (
                  <form onSubmit={handleEmailSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    <div className="relative">
                      <input 
                        name="name"
                        type="text" 
                        required 
                        placeholder="Nome Completo" 
                        className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 text-sm text-white font-bold focus:border-yellow-400 outline-none transition-all pl-10"
                      />
                      <svg className="w-4 h-4 absolute left-4 top-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <div className="relative">
                      <input 
                        name="phone"
                        type="tel" 
                        required 
                        placeholder="Cellulare per ricontatto" 
                        className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 text-sm text-white font-bold focus:border-yellow-400 outline-none transition-all pl-10"
                      />
                      <svg className="w-4 h-4 absolute left-4 top-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div className="relative md:col-span-2">
                      <input 
                        name="email"
                        type="email" 
                        required 
                        placeholder="Email per la conferma" 
                        className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 text-sm text-white font-bold focus:border-yellow-400 outline-none transition-all pl-10"
                      />
                      <svg className="w-4 h-4 absolute left-4 top-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <select 
                      name="service"
                      className="bg-white/10 border border-white/10 rounded-xl px-5 py-3 text-sm text-white font-bold focus:border-yellow-400 outline-none transition-all md:col-span-2"
                      required
                    >
                      <option value="" disabled selected className="text-slate-900">Cosa ti serve?</option>
                      <option value="demolizione" className="text-slate-900">Demolizione Veicolo</option>
                      <option value="ricambi" className="text-slate-900">Ricambi Specifici</option>
                      <option value="auto" className="text-slate-900">Acquisto Auto Usata</option>
                      <option value="noleggio" className="text-slate-900">Noleggio Breve Termine</option>
                    </select>
                    <textarea 
                      name="message"
                      placeholder="Descrivi brevemente la tua necessità (es. Modello auto, ricambio cercato...)" 
                      className="bg-white/10 border border-white/10 rounded-xl px-5 py-3 text-sm text-white font-bold focus:border-yellow-400 outline-none md:col-span-2 h-20 resize-none"
                      required
                    ></textarea>
                    <button 
                      type="submit"
                      className="bg-yellow-400 text-slate-900 md:col-span-2 py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow-lg hover:bg-white transition-all flex items-center justify-center group"
                    >
                      Richiedi Contatto Immediato
                    </button>
                  </form>
                ) : (
                  <div className="bg-yellow-400 rounded-3xl p-8 text-center animate-in zoom-in duration-300">
                    <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-400">
                       <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <h4 className="text-2xl font-black uppercase tracking-tighter text-slate-900 mb-2 italic">Richiesta Presa in Carico!</h4>
                    <p className="text-slate-800 font-bold uppercase text-[10px] tracking-widest leading-relaxed">
                      Abbiamo inviato un'email di conferma a <span className="underline">{customerDetails.email}</span>.<br />
                      Il nostro ufficio ti chiamerà al <span className="underline">{customerDetails.phone}</span> tra pochissimo.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="I Nostri Servizi" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {services.map((s, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50 p-6 md:p-8 rounded-2xl md:rounded-[2.5rem] border border-slate-100 hover:shadow-xl transition-all cursor-pointer group" 
                onClick={() => navigate(s.link)}
              >
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-xl flex items-center justify-center text-3xl mb-4 md:mb-8 shadow-sm group-hover:bg-yellow-400 transition-colors">{s.icon}</div>
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-slate-900 mb-2 md:mb-4">{s.title}</h3>
                <p className="text-xs md:text-sm text-slate-500 mb-4 md:mb-8 leading-relaxed">{s.description}</p>
                <div className="text-slate-900 font-black uppercase text-[9px] tracking-widest flex items-center">
                  Vedi dettagli
                  <svg className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 md:py-32 bg-yellow-400">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-7xl font-black uppercase mb-6 leading-none text-slate-900 tracking-tighter italic">Nessuna attesa.</h2>
          <p className="text-sm md:text-xl text-slate-800 mb-8 max-w-2xl mx-auto font-bold uppercase tracking-tight">Chiama ora o usa l'AI per fissare il tuo appuntamento.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:393931704997" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm shadow-xl">Chiama Subito</a>
            <button onClick={onOpenAI} className="bg-white text-slate-900 px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm shadow-xl border-2 border-slate-900">Usa AI Agent</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
