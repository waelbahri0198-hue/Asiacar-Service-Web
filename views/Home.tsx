
import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ReviewSection from '../components/ReviewSection';
import { Page, Lead } from '../types';

interface HomeProps {
  navigate: (page: Page) => void;
  onOpenAI: () => void;
  onLeadCapture: (data: Partial<Lead>) => void;
}

const Home: React.FC<HomeProps> = ({ navigate }) => {
  const brands = [
    { name: 'Fiat', logo: '🚗' },
    { name: 'VW', logo: '🚙' },
    { name: 'Audi', logo: '🏎️' },
    { name: 'Ford', logo: '🚐' },
    { name: 'Lancia', logo: '🚕' },
    { name: 'Renault', logo: '🚚' }
  ];

  const categories = [
    { name: 'Meccanica & Motori', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F979dd7f9fbeee9bd61bf06e542ed6c3466a0c804.jpg?generation=1767883706870712&alt=media' },
    { name: 'Trasmissione & Cambio', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F081b14d080b83916a09eca6dca875b24579344dd.jpg?generation=1767883706925241&alt=media' },
    { name: 'Sospensioni & Telaio', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F4105e4ef56d02bcabdc4b2317e4736db93ea9b39.jpg?generation=1767883706954926&alt=media' },
    { name: 'Carrozzeria Esterna', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2Febb02340371b5847f043bf79618b64f6cbe97adc.png?generation=1767883706834006&alt=media' },
    { name: 'Sistemi Frenanti', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F040d30183203362afb095ff797ee325c6f2b4edf.png?generation=1767883706920636&alt=media' },
    { name: 'Elettronica di Bordo', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F85096653aa899f3bb59bfc0b8ed2a111be604c12.jpg?generation=1767883706916551&alt=media' },
    { name: 'Scarichi & Emissioni', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F30d4fcb0a85c0e8f67fa3a0a330a5e9b05ef14c3.jpg?generation=1767883706844746&alt=media' },
    { name: 'Sicurezza & Airbag', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F12e72697adcd28847f79d4ee917.jpg?generation=1767883706921724&alt=media' },
    { name: 'Comfort & Abitacolo', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F3d6975878c6ba108233313efb6a1223ba54d87a9.png?generation=1767883707009183&alt=media' },
    { name: 'Ruote & Assetto', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2Fed54b8a9164cd92d733ee2663aacf5cb1d6fa637.png?generation=1767883707024723&alt=media' }
  ];

  return (
    <div>
      {/* Sezione Hero ad Alto Impatto */}
      <section className="relative bg-slate-900 py-24 md:py-56 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 scale-105 hover:scale-100 transition-transform duration-[10s]"
          style={{ backgroundImage: 'url(https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2Ff9974f8683cf67f73e1e838f13115b06f00c424a.jpg?generation=1767883706929566&alt=media)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:w-2/3 text-center lg:text-left">
            <span className="inline-block bg-yellow-400 text-slate-900 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 animate-bounce">Eccellenza Automotive</span>
            <h1 className="text-5xl md:text-9xl font-black text-white leading-[0.85] uppercase tracking-tighter mb-8 italic">
              L'Elite dei <br />
              <span className="text-yellow-400">Servizi Auto.</span>
            </h1>
            <p className="text-xl md:text-3xl text-slate-200 mb-12 max-w-2xl leading-tight font-medium opacity-90">
              Componentistica certificata, logistica dei ricambi e soluzioni di mobilità premium nel cuore di Comiso.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <button onClick={() => navigate('ricambi')} className="bg-white text-slate-900 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl hover:bg-yellow-400 transition-all flex items-center justify-center group">
                Catalogo Ricambi
                <svg className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
              <button onClick={() => navigate('demolizione')} className="bg-slate-800/40 backdrop-blur-xl text-white border-2 border-white/20 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-all">Rottamazione Certificata</button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner Marchi */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-12 items-center opacity-40 hover:opacity-100 transition-opacity">
            {brands.map(b => (
              <div key={b.name} className="flex flex-col items-center group cursor-pointer" onClick={() => navigate('ricambi')}>
                <span className="text-5xl mb-3 group-hover:scale-125 transition-transform grayscale group-hover:grayscale-0">{b.logo}</span>
                <span className="text-[10px] font-black uppercase text-slate-400 group-hover:text-slate-900 tracking-widest">{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid Categorie Visual HD */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            title="Sistemi e Componenti" 
            subtitle="Accedi all'inventario più fornito della provincia di Ragusa, suddiviso per categorie tecniche ad alta precisione." 
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {categories.map(cat => (
              <div 
                key={cat.name} 
                className="bg-white rounded-[3rem] border border-slate-200 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 overflow-hidden group cursor-pointer" 
                onClick={() => navigate('ricambi')}
              >
                <div className="aspect-square bg-slate-100 flex items-center justify-center p-8 overflow-hidden">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 text-center bg-white">
                  <h4 className="font-black uppercase tracking-tighter text-slate-900 text-[10px] md:text-xs italic group-hover:text-yellow-600 transition-colors leading-none">{cat.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valore Aggiunto & Servizi Premium */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-yellow-400/5 -skew-x-12 translate-x-1/4"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-8 leading-none">
                  Gestione <span className="text-yellow-400">Totale</span> <br /> del Veicolo.
                </h2>
                <div className="space-y-6">
                  {[
                    { t: 'Logistica Ricambi', d: 'Spedizioni rapide e catalogazione digitale immediata per minimizzare i tempi di fermo macchina.' },
                    { t: 'Soccorso Tecnico', d: 'Intervento specializzato H24 con mezzi di recupero di ultima generazione in tutta la Sicilia Sud.' },
                    { t: 'Compliance Legale', d: 'Gestione documentale rigorosa per rottamazioni certificate e passaggi di proprietà istantanei.' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-6">
                      <div className="text-yellow-400 text-2xl font-black">0{idx+1}</div>
                      <div>
                        <h4 className="font-black uppercase text-sm tracking-widest mb-2 italic">{item.t}</h4>
                        <p className="text-slate-400 text-sm font-medium leading-relaxed">{item.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-3xl rounded-[3rem] p-10 border border-white/10 shadow-2xl">
                <h4 className="text-2xl font-black uppercase italic mb-6">Assistenza Prioritaria</h4>
                <p className="text-slate-300 mb-10 text-sm leading-relaxed">Il nostro sistema di gestione lead garantisce una risposta entro 15 minuti dalla richiesta per ogni urgenza meccanica o burocratica.</p>
                <a href="tel:3294482997" className="block w-full bg-yellow-400 text-slate-900 py-5 rounded-2xl text-center font-black uppercase tracking-widest text-xs hover:bg-white transition-all shadow-xl">Contatto Urgente: 329 4482997</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReviewSection />
    </div>
  );
};

export default Home;
