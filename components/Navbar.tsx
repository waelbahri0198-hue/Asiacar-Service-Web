
import React, { useState } from 'react';
import { Page } from '../types';
import Logo from './Logo';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Home', page: 'home' as Page },
    { label: 'Demolizione', page: 'demolizione' as Page },
    { label: 'Ricambi', page: 'ricambi' as Page },
    { label: 'Auto', page: 'auto' as Page },
    { label: 'Noleggio', page: 'noleggio' as Page },
    { label: 'Contatti', page: 'contatti' as Page },
  ];

  const handleNav = (page: Page) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 md:h-20 items-center">
          {/* Logo */}
          <button onClick={() => handleNav('home')} className="focus:outline-none hover:opacity-80 transition-opacity">
            <Logo />
          </button>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-6 items-center">
            {menuItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNav(item.page)}
                className={`text-sm font-semibold uppercase tracking-wider transition-colors focus:outline-none ${
                  currentPage === item.page ? 'text-yellow-600' : 'text-slate-600 hover:text-yellow-500'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="tel:393931704997"
              className="bg-red-600 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-lg shadow-red-500/20 active:scale-95 flex items-center"
            >
              <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
              Soccorso H24
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none h-12 w-12 flex items-center justify-center"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-2xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNav(item.page)}
                className={`block w-full text-left px-3 py-4 text-base font-bold rounded-lg transition-colors ${
                  currentPage === item.page ? 'bg-yellow-50 text-yellow-600' : 'text-slate-600 active:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 px-3">
              <a
                href="tel:393931704997"
                className="block w-full text-center bg-red-600 text-white py-4 rounded-xl font-black uppercase tracking-widest shadow-xl"
              >
                Emergenza H24
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
