
import React, { useState } from 'react';
import { Page } from '../types';
import Logo from './Logo';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);

  const menuItems = [
    { label: 'Home', page: 'home' as Page },
    { label: 'Ricambi', page: 'ricambi' as Page, mega: true },
    { label: 'Demolizione', page: 'demolizione' as Page },
    { label: 'Auto', page: 'auto' as Page },
    { label: 'Noleggio', page: 'noleggio' as Page },
    { label: 'Contatti', page: 'contatti' as Page },
  ];

  const categories = [
    { name: 'Motore', icon: '⚙️', href: 'ricambi' },
    { name: 'Carrozzeria', icon: '🚗', href: 'ricambi' },
    { name: 'Freni', icon: '🛑', href: 'ricambi' },
    { name: 'Elettronica', icon: '🔌', href: 'ricambi' },
    { name: 'Pneumatici', icon: '🛞', href: 'ricambi' },
  ];

  const brands = ['Fiat', 'Volkswagen', 'Audi', 'Ford', 'Lancia', 'Renault'];

  const handleNav = (page: Page) => {
    onNavigate(page);
    setIsOpen(false);
    setActiveMega(null);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 md:h-20 items-center">
          <button onClick={() => handleNav('home')} className="focus:outline-none hover:opacity-80 transition-opacity">
            <Logo />
          </button>

          <div className="hidden lg:flex space-x-8 items-center h-full">
            {menuItems.map((item) => (
              <div 
                key={item.page} 
                className="h-full flex items-center group relative"
                onMouseEnter={() => item.mega && setActiveMega('ricambi')}
                onMouseLeave={() => setActiveMega(null)}
              >
                <button
                  onClick={() => handleNav(item.page)}
                  className={`text-sm font-bold uppercase tracking-wider transition-colors focus:outline-none flex items-center gap-1 ${
                    currentPage === item.page ? 'text-yellow-600' : 'text-slate-600 hover:text-yellow-500'
                  }`}
                >
                  {item.label}
                  {item.mega && <svg className="w-3 h-3 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>}
                </button>
              </div>
            ))}
            <a
              href="tel:393931704997"
              className="bg-red-600 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-lg active:scale-95 flex items-center"
            >
              Emergenza H24
            </a>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-slate-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? <path d="M6 18L18 6M6 6l12 12" strokeWidth={2} /> : <path d="M4 6h16M4 12h16M4 18h16" strokeWidth={2} />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mega Menu Ricambi */}
      {activeMega === 'ricambi' && (
        <div 
          className="hidden lg:block absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300"
          onMouseEnter={() => setActiveMega('ricambi')}
          onMouseLeave={() => setActiveMega(null)}
        >
          <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-4 gap-12">
            <div className="col-span-2">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Categorie Principali</h4>
              <div className="grid grid-cols-2 gap-4">
                {categories.map(cat => (
                  <button key={cat.name} onClick={() => handleNav('ricambi')} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-yellow-50 transition-colors group">
                    <span className="text-2xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                    <span className="font-bold text-slate-700">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Scegli per Marchio</h4>
              <div className="grid grid-cols-2 gap-2">
                {brands.map(brand => (
                  <button key={brand} onClick={() => handleNav('ricambi')} className="text-left py-2 px-3 text-sm font-bold text-slate-600 hover:text-yellow-600 transition-colors">• {brand}</button>
                ))}
              </div>
            </div>
            <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col justify-between">
              <div>
                <p className="text-yellow-400 font-black text-xs uppercase tracking-widest mb-2">Novità Stock</p>
                <h5 className="text-xl font-black leading-tight mb-4 italic">Ricambi Volkswagen <br />Appena Arrivati</h5>
              </div>
              <button onClick={() => handleNav('ricambi')} className="w-full py-3 bg-white text-slate-900 rounded-xl font-black text-[10px] uppercase tracking-widest">Esplora Stock</button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 p-4 space-y-2">
          {menuItems.map((item) => (
            <button key={item.page} onClick={() => handleNav(item.page)} className="block w-full text-left px-4 py-3 text-lg font-bold text-slate-700 active:bg-slate-50 rounded-xl">{item.label}</button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
