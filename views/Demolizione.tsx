
import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { Lead } from '../types';

interface DemolizioneProps {
  onLeadCapture: (data: Partial<Lead>) => void;
}

const Demolizione: React.FC<DemolizioneProps> = ({ onLeadCapture }) => {
  const WHATSAPP_MSG = encodeURIComponent("Richiesta Consulenza Rottamazione Certificata presso Sede Comiso.");

  const steps = [
    { title: 'Check-In Documentale', desc: 'Audit immediato dei documenti per garantire la regolarità della pratica.' },
    { title: 'Certificazione PRA', desc: 'Rilascio istantaneo del Certificato di Rottamazione con valore legale.' },
    { title: 'Recupero Logistico', desc: 'Prelievo del veicolo con carroattrezzi specializzato entro 24 ore.' },
    { title: 'Ciclo Ecologico', desc: 'Bonifica e smaltimento ecosostenibile secondo gli standard europei.' }
  ];

  const handleBooking = () => {
    const phone = window.prompt("Inserisci il tuo recapito per ricevere la valutazione prioritaria del tuo veicolo:");
    if (!phone) return;

    onLeadCapture({
      customerName: 'Pratica Rottamazione',
      phoneNumber: phone, 
      serviceType: 'Demolizione',
      details: 'Richiesta avviata da portale web per rottamazione certificata.',
    });
    
    window.open(`https://wa.me/3294482997?text=${WHATSAPP_MSG}`, '_blank');
  };

  return (
    <div className="py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex gap-20 items-center mb-24 md:mb-32">
          <div className="lg:w-1/2 mb-12 lg:mb-0 text-center lg:text-left">
            <span className="inline-block bg-red-100 text-red-600 font-black uppercase tracking-[0.2em] text-[10px] px-4 py-1.5 rounded-full mb-6 italic">Protocollo Sicurezza Attivo</span>
            <SectionHeading title="Rottamazione Certificata H24" align="left" />
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-medium">
              Eliminiamo ogni attrito burocratico nella gestione del fine vita del tuo veicolo. Come centro autorizzato, garantiamo la cancellazione immediata dai registri del PRA e la totale esenzione fiscale.
            </p>
            
            <div className="bg-slate-900 rounded-[3rem] p-10 mb-12 shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
               <h4 className="text-white font-black uppercase text-xs mb-8 tracking-[0.3em] italic">Standard di Servizio Asiacar</h4>
               <ul className="space-y-5">
                 {[
                   'Cancellazione Automatica del Bollo',
                   'Rilascio Certificato Definitivo in 15 min',
                   'Logistica di Recupero dedicata H24',
                   'Tracciabilità totale dello smaltimento'
                 ].map((t, i) => (
                   <li key={i} className="flex items-center text-sm font-black text-slate-200 uppercase italic">
                     <div className="w-6 h-6 bg-yellow-400 rounded-lg flex items-center justify-center text-slate-900 text-[10px] mr-4 shadow-lg group-hover:rotate-12 transition-transform">✓</div>
                     {t}
                   </li>
                 ))}
               </ul>
            </div>

            <button 
              onClick={handleBooking} 
              className="w-full sm:w-auto bg-slate-900 text-white px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl hover:bg-yellow-400 hover:text-slate-900 transition-all active:scale-95"
            >
              Avvia Pratica Rottamazione
            </button>
          </div>
          <div className="lg:w-1/2">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?auto=format&fit=crop&q=80&w=1200" className="rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.15)] border-8 border-slate-50 grayscale hover:grayscale-0 transition-all duration-1000" alt="Protocollo Demolizione Comiso" />
              <div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 hidden md:block">
                 <p className="text-4xl font-black text-slate-900 italic mb-1">100%</p>
                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Garanzia Legale</p>
              </div>
            </div>
          </div>
        </div>

        {/* Workflow Visuale */}
        <div className="bg-slate-50 rounded-[5rem] p-12 md:p-32 border border-slate-200">
          <SectionHeading title="Protocollo Operativo" subtitle="Massima trasparenza in ogni fase del processo di demolizione." />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mt-20">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-[2rem] bg-white shadow-xl flex items-center justify-center mb-8 border-2 border-slate-100 font-black text-3xl italic text-slate-900 group-hover:bg-yellow-400 group-hover:scale-110 transition-all duration-500">{idx + 1}</div>
                <h3 className="text-lg font-black uppercase mb-3 text-slate-900 italic">{step.title}</h3>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demolizione;
