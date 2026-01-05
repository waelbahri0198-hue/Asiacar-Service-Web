
import React from 'react';
import { Page } from '../types';
import Logo from './Logo';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 border-t-[12px] border-yellow-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Company Info */}
          <div>
            <div className="mb-8">
              <Logo variant="light" />
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed font-medium">
              Centro autorizzato per la demolizione e hub multiservizio automotive a Comiso. Professionisti del soccorso stradale e dei ricambi garantiti.
            </p>
            <div className="space-y-4">
              <p className="flex items-center text-slate-300 font-bold uppercase text-[10px] tracking-[0.2em]">
                <svg className="w-5 h-5 mr-4 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Via delle Americhe snc, Comiso (RG)
              </p>
              <div className="space-y-2">
                <p className="flex items-center text-slate-300 font-bold uppercase text-[10px] tracking-[0.2em]">
                  <svg className="w-5 h-5 mr-4 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  +39 393 170 4997
                </p>
                <p className="flex items-center text-slate-300 font-bold uppercase text-[10px] tracking-[0.2em] ml-9">
                  +39 329 448 2997
                </p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-yellow-400 text-xs mb-10">Servizi</h4>
            <ul className="space-y-5">
              <li><button onClick={() => onNavigate('demolizione')} className="text-slate-400 hover:text-white transition-colors uppercase text-sm font-bold tracking-widest">Demolizione Auto</button></li>
              <li><button onClick={() => onNavigate('ricambi')} className="text-slate-400 hover:text-white transition-colors uppercase text-sm font-bold tracking-widest">Ricambi Usati</button></li>
              <li><button onClick={() => onNavigate('auto')} className="text-slate-400 hover:text-white transition-colors uppercase text-sm font-bold tracking-widest">Vendita Auto</button></li>
              <li><button onClick={() => onNavigate('noleggio')} className="text-slate-400 hover:text-white transition-colors uppercase text-sm font-bold tracking-widest">Noleggio Auto</button></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-yellow-400 text-xs mb-10">Azienda</h4>
            <ul className="space-y-5">
              <li><button onClick={() => onNavigate('chisiamo')} className="text-slate-400 hover:text-white transition-colors uppercase text-sm font-bold tracking-widest">Chi Siamo</button></li>
              <li><button onClick={() => onNavigate('contatti')} className="text-slate-400 hover:text-white transition-colors uppercase text-sm font-bold tracking-widest">Contatti</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="text-slate-400 hover:text-white transition-colors uppercase text-sm font-bold tracking-widest">Privacy Policy</button></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-yellow-400 text-xs mb-10">Orari Apertura</h4>
            <ul className="space-y-4 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
              <li className="flex justify-between border-b border-slate-800 pb-2"><span>Lunedì - Venerdì:</span> <span className="text-white">08:30 - 18:30</span></li>
              <li className="flex justify-between border-b border-slate-800 pb-2"><span>Sabato:</span> <span className="text-white">08:30 - 13:00</span></li>
              <li className="flex justify-between border-b border-slate-800 pb-2 text-red-500"><span>Soccorso Stradale:</span> <span className="text-white">H24 / 7GG</span></li>
            </ul>
            <div className="mt-8">
               <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic">Asiacar Service srls - Centro raccolta autorizzato D.Lgs 209/03</p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] gap-4 text-center">
          <p>© {new Date().getFullYear()} Asiacar Service srls. P.IVA: 01859300889.</p>
          <p>Digitalized with Nano Banana AI.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
