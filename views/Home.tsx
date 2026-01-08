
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
    { name: 'Carrozzeria & Struttura', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2Febb02340371b5847f043bf79618b64f6cbe97adc.png?generation=1767883706834006&alt=media' },
    { name: 'Sistemi di Sicurezza', image: 'https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2F12e72697adcd28847f79d4ee917.jpg?generation=1767883706921724&alt=media' }
  ];

  return (
    <div className="animate-in fade-in duration-1000">
      {/* Hero Section - Compattata per Mobile */}
      <section className="relative bg-slate-950 py-16 md:py-64 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 scale-105"
          style={{ backgroundImage: 'url(https://storage.googleapis.com/download/storage/v1/b/prd-shared-services.firebasestorage.app/o/h2m-assets%2Ff9974f8683cf67f73e1e838f13115b06f00c424a.jpg?generation=1767883706929566&alt=media)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="lg:w-3/4 text-center lg:text-left">
            <div className="inline-flex items-center bg-yellow-400 text-slate-950 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-6 md:mb-10 shadow-xl">
              Hub Automotive Certificato
            </div>
            <h1 className="text-4xl md:text-9xl font-black text-white leading-tight md:leading-[0.82] uppercase tracking-tighter mb-6 md:mb-10 italic">
              L'Eccellenza <br className="hidden md:block" />
              <span className="text-yellow-400">Automotive.</span>
            </h1>
            <p className="text-base md:text-3xl text-slate-300 mb-10 md:mb-14 max-w-2xl leading-snug font-medium opacity-90">
              Ricambi garantiti e logistica avanzata. Il partner di riferimento per la tua mobilità a Comiso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button onClick={() => navigate('ricambi')} className="bg-white text-slate-950 px-8 py-4 md:px-14 md:py-6 rounded-2xl md:rounded-3xl font-black uppercase tracking-widest text-[10px] md:text-xs shadow-2xl hover:bg-yellow-400 transition-all flex items-center justify-center group">
                Catalogo Ricambi
              </button>
              <button onClick={() => navigate('demolizione')} className="bg-slate-800/20 backdrop-blur-3xl text-white border-2 border-white/10 px-8 py-4 md:px-14 md:py-6 rounded-2xl md:rounded-3xl font-black uppercase tracking-widest text-[10px] md:text-xs hover:bg-white/10 transition-all">Protocollo Rottamazione</button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Hub - Compattato */}
      <section className="py-12 md:py-20 bg-white border-b border-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-8 md:mb-12">Specialisti costruttori europei</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 md:gap-16 items-center opacity-40 hover:opacity-100 transition-opacity">
            {brands.map(b => (
              <div key={b.name} className="flex flex-col items-center group cursor-pointer" onClick={() => navigate('ricambi')}>
                <span className="text-4xl md:text-6xl mb-2 group-hover:scale-110 transition-transform">{b.logo}</span>
                <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid Categorie - Compattata */}
      <section className="py-16 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading 
            title="Settori Operativi" 
            subtitle="Inventario h24. Massima efficienza componentistica." 
          />
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 md:gap-10">
            {categories.map(cat => (
              <div 
                key={cat.name} 
                className="bg-white rounded-[2rem] md:rounded-[3.5rem] border border-slate-200 hover:shadow-xl transition-all overflow-hidden group cursor-pointer" 
                onClick={() => navigate('ricambi')}
              >
                <div className="aspect-square bg-slate-50 flex items-center justify-center p-6 md:p-10 overflow-hidden">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-4 md:p-8 text-center bg-white border-t border-slate-50">
                  <h4 className="font-black uppercase tracking-tighter text-slate-950 text-[10px] md:text-[11px] italic leading-none">{cat.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewSection />
    </div>
  );
};

export default Home;
