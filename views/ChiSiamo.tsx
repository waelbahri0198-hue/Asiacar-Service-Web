
import React from 'react';

const ChiSiamo: React.FC = () => {
  return (
    <div className="py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-20 items-center mb-16 md:mb-32">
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

        {/* Brand Mission Section */}
        <div className="bg-slate-50 rounded-[4rem] p-12 md:p-20 border-2 border-slate-200">
           <div className="text-center max-w-3xl mx-auto">
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 italic">Visione Futura</h3>
              <p className="text-slate-500 font-medium leading-relaxed">
                Continuiamo a investire in tecnologie per il recupero di materiali critici dalle batterie e dai componenti elettronici delle auto di nuova generazione. La nostra missione è rendere l'automotive un settore circolare al 100%.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ChiSiamo;
