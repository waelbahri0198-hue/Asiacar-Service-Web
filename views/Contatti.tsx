
import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { Lead } from '../types';

interface ContattiProps {
  onLeadCapture: (data: Partial<Lead>) => void;
}

const Contatti: React.FC<ContattiProps> = ({ onLeadCapture }) => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    onLeadCapture({
      customerName: formData.get('name') as string,
      phoneNumber: formData.get('phone') as string,
      email: formData.get('email') as string,
      serviceType: formData.get('service') as string,
      details: formData.get('message') as string,
    });

    setSent(true);
    setTimeout(() => setSent(false), 5000);
    e.currentTarget.reset();
  };

  return (
    <div className="py-12 md:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Mettiamoci in Contatto" subtitle="Siamo a tua disposizione per preventivi, ordini ricambi o assistenza stradale." />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Methods */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm flex items-start border border-slate-100">
              <div className="bg-yellow-100 p-4 rounded-2xl mr-6 text-yellow-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Telefono & Soccorso</h4>
                <p className="text-lg font-black text-slate-900">+39 393 170 4997</p>
                <p className="text-xs font-bold text-red-500 uppercase mt-1">Sempre Attivo H24</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2rem] shadow-sm flex items-start border border-slate-100">
              <div className="bg-green-100 p-4 rounded-2xl mr-6 text-green-600">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.1-8.5-44-27.1-16.2-14.5-27.1-32.4-30.3-37.9-3.2-5.5-.3-8.5 2.5-11.2 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.5 5.5-9.2 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" /></svg>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">WhatsApp Business</h4>
                <p className="text-lg font-black text-slate-900">+39 393 170 4997</p>
                <a href="https://wa.me/393931704997" target="_blank" className="text-green-600 font-bold text-[10px] uppercase tracking-widest underline decoration-2">Avvia Automazione</a>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-xl">
               <h4 className="text-[10px] font-black uppercase tracking-widest text-yellow-400 mb-4">Orari Segreteria</h4>
               <p className="text-xs font-medium text-slate-400 leading-relaxed italic">
                 Le richieste web vengono elaborate h24 dal nostro sistema di intelligenza artificiale.
               </p>
            </div>
          </div>

          {/* Contact Form Integrated */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100 relative overflow-hidden">
            {sent && (
              <div className="absolute inset-0 bg-yellow-400 z-10 flex flex-col items-center justify-center text-center p-8 animate-in fade-in duration-500">
                <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-yellow-400 mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-black uppercase text-slate-900 italic mb-2">Richiesta Registrata!</h3>
                <p className="text-xs font-bold text-slate-800 uppercase tracking-widest">Ti abbiamo inviato una conferma immediata via mail e WhatsApp.</p>
              </div>
            )}
            
            <h3 className="text-2xl font-black uppercase mb-8">Gestione Richiesta Rapida</h3>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
              <div className="col-span-1">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Nome Completo</label>
                <input name="name" required type="text" className="w-full bg-slate-50 border border-slate-200 px-5 py-4 rounded-xl focus:border-yellow-500 font-bold outline-none" placeholder="Mario Rossi" />
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Cellulare per ricontatto</label>
                <input name="phone" required type="tel" className="w-full bg-slate-50 border border-slate-200 px-5 py-4 rounded-xl focus:border-yellow-500 font-bold outline-none" placeholder="+39 3xx xxxxxxx" />
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Email di Contatto</label>
                <input name="email" required type="email" className="w-full bg-slate-50 border border-slate-200 px-5 py-4 rounded-xl focus:border-yellow-500 font-bold outline-none" placeholder="mario@email.it" />
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Tipo di Servizio</label>
                <select name="service" className="w-full bg-slate-50 border border-slate-200 px-5 py-4 rounded-xl focus:border-yellow-500 font-bold outline-none appearance-none">
                  <option value="Demolizione">Richiesta Demolizione</option>
                  <option value="Ricambi">Ricerca Ricambi</option>
                  <option value="Noleggio">Prenotazione Noleggio</option>
                  <option value="Acquisto">Acquisto Auto</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Dettagli Richiesta</label>
                <textarea name="message" required rows={4} className="w-full bg-slate-50 border border-slate-200 px-5 py-4 rounded-xl focus:border-yellow-500 font-bold outline-none resize-none" placeholder="Modello auto, urgenza, etc..."></textarea>
              </div>
              <div className="col-span-2 pt-4">
                <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center group">
                  Invia e Attiva Automazione
                  <svg className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contatti;
