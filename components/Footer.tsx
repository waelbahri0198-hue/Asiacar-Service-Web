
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
          <div>
            <Logo variant="light" className="mb-8" />
            <p className="text-slate-400 mb-8 leading-relaxed font-medium">
              Centro autorizzato per la demolizione e hub multiservizio automotive a Comiso. Professionisti del soccorso stradale e dei ricambi garantiti.
            </p>
            <div className="space-y-4">
              <p className="flex items-center text-slate-300 font-bold uppercase text-[10px] tracking-[0.2em]">
                📍 Via delle Americhe snc, Comiso (RG)
              </p>
              <p className="flex items-center text-slate-300 font-bold uppercase text-[10px] tracking-[0.2em]">
                📞 +39 329 4482997
              </p>
              <p className="flex items-center text-slate-300 font-bold uppercase text-[10px] tracking-[0.2em]">
                ✉️ info@asiacar.store
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-yellow-400 text-xs mb-10">Mappa & Sede</h4>
            <div className="h-48 bg-slate-800 rounded-3xl overflow-hidden border border-white/5">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3164.225217696495!2d14.6067!3d36.9455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDU2JzQzLjgiTiAxNMKwMzYnMjQuMSJF!5e0!3m2!1sit!2sit!4v1700000000000!5m2!1sit!2sit" 
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"></iframe>
            </div>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-yellow-400 text-xs mb-10">Link Rapidi</h4>
            <ul className="space-y-5">
              <li><button onClick={() => onNavigate('ricambi')} className="text-slate-400 hover:text-white transition-colors uppercase text-sm font-bold tracking-widest">Shop Ricambi</button></li>
              <li><button onClick={() => onNavigate('demolizione')} className="text-slate-400 hover:text-white transition-colors uppercase text-sm font-bold tracking-widest">Rottamazioni</button></li>
              <li><button onClick={() => onNavigate('auto')} className="text-slate-400 hover:text-white transition-colors uppercase text-sm font-bold tracking-widest">Auto Usate</button></li>
              <li><button onClick={() => onNavigate('dashboard')} className="text-slate-800/20 hover:text-slate-700 transition-colors uppercase text-[8px] font-black tracking-widest">Area Riservata</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-yellow-400 text-xs mb-10">Orari</h4>
            <ul className="space-y-4 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
              <li className="flex justify-between border-b border-slate-800 pb-2"><span>Lun - Ven:</span> <span className="text-white">08:00 - 18:00</span></li>
              <li className="flex justify-between border-b border-slate-800 pb-2"><span>Sab:</span> <span className="text-white">08:00 - 13:00</span></li>
              <li className="flex justify-between border-b border-slate-800 pb-2 text-red-500"><span>Soccorso:</span> <span className="text-white">H24</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] gap-4">
          <p>© {new Date().getFullYear()} Asiacar Service srls. Tutti i diritti riservati.</p>
          <button onClick={() => onNavigate('privacy')} className="hover:text-white transition-colors">Privacy & Cookie Policy</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
