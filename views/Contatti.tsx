
import React from 'react';
import SectionHeading from '../components/SectionHeading';

const Contatti: React.FC = () => {
  return (
    <div className="py-12 md:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Mettiamoci in Contatto" subtitle="Siamo a tua disposizione per preventivi, ordini ricambi o assistenza stradale." />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Methods */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm flex items-start">
              <div className="bg-yellow-100 p-4 rounded-2xl mr-6 text-yellow-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Telefono & Soccorso</h4>
                <p className="text-lg font-black text-slate-900">+39 393 170 4997</p>
                <p className="text-lg font-black text-slate-900">+39 329 448 2997</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2rem] shadow-sm flex items-start">
              <div className="bg-green-100 p-4 rounded-2xl mr-6 text-green-600">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.1-8.5-44-27.1-16.2-14.5-27.1-32.4-30.3-37.9-3.2-5.5-.3-8.5 2.5-11.2 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.5 5.5-9.2 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" /></svg>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">WhatsApp Business</h4>
                <p className="text-lg font-black text-slate-900">+39 393 170 4997</p>
                <a href="https://wa.me/393931704997" className="text-green-600 font-bold text-xs uppercase tracking-widest underline decoration-2">Scrivici Ora</a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2rem] shadow-sm flex items-start">
              <div className="bg-blue-100 p-4 rounded-2xl mr-6 text-blue-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Email Diretta</h4>
                <p className="text-lg font-black text-slate-900">giudices33@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100">
            <h3 className="text-2xl font-black uppercase mb-8">Inviaci un Messaggio</h3>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="col-span-1">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Nome</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 px-5 py-4 rounded-xl focus:border-yellow-500 font-semibold outline-none" placeholder="Il tuo nome" />
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Email</label>
                <input type="email" className="w-full bg-slate-50 border border-slate-200 px-5 py-4 rounded-xl focus:border-yellow-500 font-semibold outline-none" placeholder="La tua email" />
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Motivo del contatto</label>
                <select className="w-full bg-slate-50 border border-slate-200 px-5 py-4 rounded-xl focus:border-yellow-500 font-semibold outline-none appearance-none">
                  <option>Richiesta Demolizione</option>
                  <option>Ricerca Ricambi</option>
                  <option>Prenotazione Noleggio</option>
                  <option>Acquisto Auto</option>
                  <option>Altro</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Messaggio</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 px-5 py-4 rounded-xl focus:border-yellow-500 font-semibold outline-none resize-none" placeholder="Come possiamo aiutarti?"></textarea>
              </div>
              <div className="col-span-2 pt-4">
                <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center">
                  Invia Messaggio
                  <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Map Embed */}
        <div className="mt-20 rounded-[3rem] overflow-hidden h-[500px] shadow-2xl border-8 border-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3202.4842232986423!2d14.611943!3d36.947222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1311096a6058093d%3A0x673574676527586!2sVia%20delle%20Americhe%2C%20Comiso%20RG!5e0!3m2!1sit!2sit!4v1710000000000!5m2!1sit!2sit" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contatti;
