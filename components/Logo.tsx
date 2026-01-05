
import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ className = "h-12", variant = 'dark' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Icona Carroattrezzi stilizzata dal biglietto */}
      <div className="relative w-12 h-10 flex-shrink-0">
        <svg viewBox="0 0 100 60" className="w-full h-full drop-shadow-md">
          {/* Cabina Rossa */}
          <path d="M10 40 L40 40 L40 20 L25 20 Z" fill="#EF4444" />
          <rect x="10" y="35" width="30" height="15" fill="#EF4444" />
          {/* Braccio Giallo */}
          <path d="M35 40 L80 15 L85 20 L40 45 Z" fill="#EAB308" />
          {/* Ruote */}
          <circle cx="18" cy="50" r="6" fill="#1E293B" />
          <circle cx="32" cy="50" r="6" fill="#1E293B" />
          <circle cx="80" cy="50" r="6" fill="#1E293B" />
          {/* Gancio */}
          <path d="M80 15 L80 25" stroke="#475569" strokeWidth="2" fill="none" />
        </svg>
      </div>
      
      {/* Testo Brand */}
      <div className="flex flex-col">
        <div className="flex items-baseline leading-none">
          <span className={`font-black italic text-2xl tracking-tighter uppercase ${variant === 'dark' ? 'text-slate-900' : 'text-white'}`}>
            ASIACAR
          </span>
          <span className="text-yellow-500 font-black italic text-2xl tracking-tighter uppercase ml-1">SERVICE</span>
        </div>
        <span className={`text-[8px] font-black uppercase tracking-[0.4em] mt-0.5 ${variant === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>
          srls • Comiso (RG)
        </span>
      </div>
    </div>
  );
};

export default Logo;
