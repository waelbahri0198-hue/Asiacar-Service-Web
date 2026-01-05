
import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { SPARE_PARTS } from '../data/mockData';
import AIImageEditor from '../components/AIImageEditor';
import { SparePart } from '../types';

interface RicambiProps {
  onOpenAI: () => void;
}

const carModelImages: Record<string, string> = {
  'Golf 7': 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=200',
  'Audi A3': 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=200',
  'Seat Leon': 'https://images.unsplash.com/photo-1551522435-a13afa10f103?auto=format&fit=crop&q=80&w=200',
  'Panda 2012-2022': 'https://images.unsplash.com/photo-1627454820516-dc767bc41370?auto=format&fit=crop&q=80&w=200',
  'Universale R16': 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=200',
  'Audi TT': 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=200',
  'VW Golf GTI': 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=200',
  'Skoda Octavia': 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&q=80&w=200',
  'Audi A3 2018-2021': 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=200',
};

const Ricambi: React.FC<RicambiProps> = ({ onOpenAI }) => {
  const [parts, setParts] = useState<SparePart[]>(SPARE_PARTS);
  const [filter, setFilter] = useState('Tutti');
  const [editingPart, setEditingPart] = useState<SparePart | null>(null);
  
  const categories = ['Tutti', 'Meccanica', 'Carrozzeria', 'Pneumatici', 'Elettronica'];

  const filteredParts = filter === 'Tutti' 
    ? parts 
    : parts.filter(p => p.category === filter);

  const handleUpdateImage = (newUrl: string) => {
    if (!editingPart) return;
    setParts(prev => prev.map(p => p.id === editingPart.id ? { ...p, image: newUrl } : p));
  };

  return (
    <div className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <SectionHeading 
            title="Catalogo Ricambi" 
            subtitle="Ogni pezzo è fotografato dal vivo nel nostro magazzino di Comiso. Qualità garantita al 100%."
            align="left"
          />
          <button 
            onClick={onOpenAI}
            className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl flex items-center mb-12 hover:bg-slate-800 transition-all border-b-4 border-yellow-400 group"
          >
            <span className="w-2.5 h-2.5 bg-yellow-400 rounded-full mr-3 animate-pulse"></span>
            Consulenza Tecnica AI
            <svg className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === cat ? 'bg-yellow-400 text-slate-900 shadow-xl scale-105' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {filteredParts.map(part => (
            <div key={part.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col relative">
              {/* Image Area with Context Overlay */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img src={part.image} alt={part.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                
                {/* AI Edit Button Overlay */}
                <button 
                  onClick={() => setEditingPart(part)}
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-3 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-yellow-400 text-slate-900 shadow-xl"
                  title="Modifica immagine con AI"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                </button>

                <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                  {part.condition}
                </div>

                {/* Visual Context Badge (Compatible Car Preview) */}
                <div className="absolute bottom-4 left-4 flex items-center bg-white/95 backdrop-blur-sm p-1.5 rounded-2xl shadow-2xl border border-white/20 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                   <div className="w-10 h-10 rounded-xl overflow-hidden mr-2.5 border border-slate-100">
                     <img 
                        src={carModelImages[part.compatibility[0]] || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=200'} 
                        alt="Compatibilità" 
                        className="w-full h-full object-cover"
                     />
                   </div>
                   <div className="pr-2">
                     <p className="text-[7px] font-black uppercase text-slate-400 leading-none mb-1 tracking-tighter">Fits Example</p>
                     <p className="text-[9px] font-black text-slate-900 uppercase tracking-tighter leading-none">{part.compatibility[0]}</p>
                   </div>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-8 flex-grow flex flex-col">
                <div className="text-yellow-600 text-[10px] font-black uppercase tracking-widest italic mb-2">{part.brand} • {part.category}</div>
                <h3 className="text-xl font-black text-slate-900 uppercase leading-none mb-6 tracking-tighter h-12 overflow-hidden">{part.name}</h3>
                
                <div className="space-y-3 mb-8">
                   <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <span className="text-[9px] font-black uppercase text-slate-400">Certificazione</span>
                      <span className="text-[10px] font-black text-green-600 uppercase">ISO:9001 TESTED</span>
                   </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3">Modelli Compatibili:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {part.compatibility.map((model, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-600 px-2 py-1 rounded-md text-[9px] font-bold uppercase">{model}</span>
                    ))}
                  </div>
                </div>

                {/* Price & Action */}
                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mb-1">Stock price</span>
                    <div className="text-3xl font-black text-slate-900 tracking-tighter">€{part.price}</div>
                  </div>
                  <a 
                    href={`https://wa.me/393931704997?text=Salve,%20sono%20interessato%20al%20ricambio%20${encodeURIComponent(part.name)}%20(ID:${part.id}).%20È%20ancora%20disponibile?`} 
                    className="bg-green-500 text-white p-4 rounded-2xl shadow-lg hover:bg-green-600 transition-all hover:scale-110 active:scale-95"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.1-8.5-44-27.1-16.2-14.5-27.1-32.4-30.3-37.9-3.2-5.5-.3-8.5 2.5-11.2 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.5 5.5-9.2 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" /></svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Support Banner */}
        <div className="mt-24 bg-slate-900 p-12 md:p-16 rounded-[4rem] text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400 rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
          <h3 className="text-3xl md:text-5xl font-black uppercase mb-6 tracking-tighter italic">Spedizioni H24</h3>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto font-medium">Logistica integrata con tracking in tempo reale. Il tuo ricambio arriva a destinazione in 48 ore.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <a href="tel:393931704997" className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-yellow-400 transition-colors">Call Support</a>
            <button onClick={onOpenAI} className="bg-yellow-400 text-slate-900 px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-white transition-colors">AI Diagnostics</button>
          </div>
        </div>
      </div>

      {editingPart && (
        <AIImageEditor 
          part={editingPart} 
          onUpdate={handleUpdateImage} 
          onClose={() => setEditingPart(null)} 
        />
      )}
    </div>
  );
};

export default Ricambi;
