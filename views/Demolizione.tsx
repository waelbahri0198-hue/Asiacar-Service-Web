
import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { Lead } from '../types';

interface DemolizioneProps {
  onLeadCapture: (data: Partial<Lead>) => void;
}

const Demolizione: React.FC<DemolizioneProps> = ({ onLeadCapture }) => {
  const WHATSAPP_MSG = encodeURIComponent("Richiesta Consulenza Rottamazione Certificata presso Sede Comiso.");

  const steps = [
    { title: 'Verifica Doc', desc: 'Analisi istantanea documenti.' },
    { title: 'Certificato', desc: 'Emissione immediata valore fiscale.' },
    { title: 'Recupero', desc: 'Trasporto entro 24 ore.' },
    { title: 'Ambiente', desc: 'Trattamento ecosostenibile.' }
  ];

  const handleBooking = () => {
    const phone = window.prompt("Inserisci il tuo cellulare per essere ricontattato subito:");
    if (!phone) return;

    onLeadCapture({
      customerName: 'Lead Rottamazione',
      phoneNumber: phone, 
      serviceType: 'Demolizione',
      details: 'Interessato a rottamazione certificata.',
    });
    
    window.open(`https://wa.me/3294482997?text=${WHATSAPP_MSG}`, '_blank');
  };

  return (
    <div className="py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="lg:flex gap-12 items-center mb-16 md:mb-32">
          <div className="lg:w-1/2 mb-10 lg:mb-0 text-center lg:text-left">
            <span className="inline-block bg-red-100 text-red-600 font-black uppercase tracking-widest text-[9px] px-3 py-1 rounded-full mb-4">Certificazioni Legali</span>
            <SectionHeading title="Rottamazione" align="left" />
            <p className="text-base md:text-xl text-slate-600 mb-8 leading-relaxed font-medium">
              Gestiamo l'intero ciclo di fine vita del tuo veicolo. Come centro autorizzato, garantiamo la cancellazione istantanea dal PRA.
            </p>
            
            <div className="bg-slate-900 rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 mb-8 shadow-xl">
               <ul className="space-y-4 text-left">
                 {[
                   'Interruzione bollo immediata',
                   'Certificato in 15 minuti',
                   'Recupero veicolo h24',
                 ].map((t, i) => (
                   <li key={i} className="flex items-center text-xs md:text-sm font-black text-slate-200 uppercase italic">
                     <div className="w-5 h-5 bg-yellow-400 rounded-lg flex items-center justify-center text-slate-900 text-[10px] mr-3">✓</div>
                     {t}
                   </li>
                 ))}
               </ul>
            </div>

            <button 
              onClick={handleBooking} 
              className="w-full sm:w-auto bg-slate-900 text-white px-10 py-5 rounded-xl font-black uppercase tracking-widest text-[11px] shadow-xl hover:bg-yellow-400 hover:text-slate-900 transition-all"
            >
              Avvia Pratica Ora
            </button>
          </div>
          <div className="lg:w-1/2">
            <img src="https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?auto=format&fit=crop&q=80&w=800" className="rounded-[2.5rem] md:rounded-[4rem] shadow-2xl grayscale" alt="Demolizione" />
          </div>
        </div>

        {/* Workflow Visuale Compattato */}
        <div className="bg-slate-50 rounded-[3rem] md:rounded-[5rem] p-8 md:p-20 border border-slate-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-[2rem] bg-white shadow-lg flex items-center justify-center mb-4 md:mb-8 mx-auto font-black text-xl md:text-3xl italic text-slate-900 group-hover:bg-yellow-400 transition-all">{idx + 1}</div>
                <h3 className="text-[10px] md:text-lg font-black uppercase mb-1 text-slate-900 italic">{step.title}</h3>
                <p className="text-[8px] md:text-xs text-slate-500 font-bold uppercase tracking-tight">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demolizione;
