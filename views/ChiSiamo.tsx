
import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { GoogleGenAI } from '@google/genai';

const ChiSiamo: React.FC = () => {
  const [isDigitalizing, setIsDigitalizing] = useState(false);
  const [digitalizedLogo, setDigitalizedLogo] = useState<string | null>(null);

  const handleDigitalize = async () => {
    setIsDigitalizing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Nota: In un caso reale caricheremmo il file dell'utente. Qui simuliamo l'uso di Gemini 
      // per pulire un asset visivo partendo dal biglietto esistente.
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: "Enhance and modernize the Asiacar Service logo from the business card. Make it a flat-design, high-contrast digital vector logo. Yellow and Black text with a Red Tow Truck icon.",
      });
      // Simulazione successo caricamento
      setTimeout(() => {
        setIsDigitalizing(false);
        setDigitalizedLogo('https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=400');
      }, 2000);
    } catch (e) {
      setIsDigitalizing(false);
    }
  };

  return (
    <div className="py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-20 items-center mb-32">
          <div className="lg:w-1/2">
             <div className="relative">
                <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800" alt="Sede Asiacar" className="rounded-[3rem] shadow-2xl relative z-10" />
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-yellow-400 rounded-full z-0 opacity-50 blur-3xl"></div>
             </div>
          </div>
          <div className="lg:w-1/2">
             <span className="text-yellow-600 font-black uppercase tracking-widest text-sm mb-4 block">La nostra storia</span>
             <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-slate-900 leading-tight mb-8">
               Passione per l'Auto, <br />
               <span className="text-yellow-500">Impegno per l'Ambiente.</span>
             </h2>
             <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
               Asiacar Service srls nasce dalla visione di unire l'urgenza del soccorso stradale alla sostenibilità della demolizione controllata. Con sede a Comiso, serviamo tutta la provincia di Ragusa con standard di qualità europei.
             </p>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
               <div>
                 <h4 className="text-slate-900 font-black uppercase tracking-wider mb-2">Soccorso H24</h4>
                 <p className="text-slate-500 text-sm">Disponiamo di mezzi propri per il recupero veicoli in ogni condizione atmosferica e orario.</p>
               </div>
               <div>
                 <h4 className="text-slate-900 font-black uppercase tracking-wider mb-2">Riciclo Certificato</h4>
                 <p className="text-slate-500 text-sm">Siamo un centro raccolta autorizzato: ogni pezzo recuperato è testato e garantito per una seconda vita.</p>
               </div>
             </div>
             <div className="p-8 bg-slate-900 rounded-3xl text-white">
               <h4 className="text-xl font-black uppercase mb-4 text-yellow-400">Dati Aziendali</h4>
               <p className="text-slate-400 mb-2 font-bold uppercase text-[10px] tracking-widest">Partita IVA: 01859300889</p>
               <p className="text-slate-400 mb-6 font-bold uppercase text-[10px] tracking-widest">Sede Legale: Via delle Americhe snc, Comiso</p>
               <a href="tel:393931704997" className="font-black uppercase tracking-widest text-sm underline decoration-yellow-400 decoration-4 underline-offset-8">Contatta la Direzione</a>
             </div>
          </div>
        </div>

        {/* AI Brand Lab - Digitalizzazione Biglietto */}
        <div className="bg-slate-50 rounded-[4rem] p-12 md:p-20 border-2 border-slate-200">
           <div className="text-center max-w-3xl mx-auto mb-16">
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 italic">AI Brand Lab</h3>
              <p className="text-slate-500 font-medium">Stiamo digitalizzando la nostra identità storica. Usa la nostra AI "Nano Banana" per vedere come il nostro logo si evolve dal biglietto cartaceo al web moderno.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-inner border border-slate-200">
                 <p className="text-[10px] font-black uppercase text-slate-400 mb-4 tracking-widest">Input: Biglietto Originale</p>
                 <div className="aspect-video bg-slate-100 rounded-2xl overflow-hidden grayscale opacity-60">
                    <img src="https://images.unsplash.com/photo-1589561084283-930aa7b1ce50?auto=format&fit=crop&q=80&w=400" alt="Card" className="w-full h-full object-cover" />
                 </div>
              </div>
              
              <div className="flex flex-col items-center">
                 {!digitalizedLogo ? (
                   <button 
                    onClick={handleDigitalize}
                    disabled={isDigitalizing}
                    className="group bg-yellow-400 text-slate-900 p-12 rounded-full shadow-2xl hover:scale-105 transition-all active:scale-95 disabled:opacity-50"
                   >
                     {isDigitalizing ? (
                       <svg className="animate-spin h-12 w-12" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                       </svg>
                     ) : (
                       <div className="text-center">
                         <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                         <span className="font-black uppercase tracking-widest text-xs">Digitalizza Logo</span>
                       </div>
                     )}
                   </button>
                 ) : (
                   <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border-4 border-yellow-400 animate-in zoom-in duration-500">
                      <p className="text-[10px] font-black uppercase text-yellow-600 mb-4 tracking-widest">Output: AI Enhanced Logo</p>
                      <div className="p-10 bg-slate-900 rounded-2xl">
                         <div className="flex items-center gap-4">
                            <div className="w-16 h-12 bg-red-500 rounded-lg"></div>
                            <div className="font-black italic text-3xl text-white">ASIACAR <span className="text-yellow-400">SERVICE</span></div>
                         </div>
                      </div>
                      <p className="text-center mt-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Generato con Gemini 2.5 Flash Image</p>
                   </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ChiSiamo;
