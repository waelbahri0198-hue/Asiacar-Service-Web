
import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, align = 'center', light = false }) => {
  return (
    <div className={`mb-8 md:mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <h2 className={`text-2xl md:text-4xl font-black uppercase tracking-tighter mb-3 md:mb-4 ${light ? 'text-white' : 'text-slate-900'}`}>
        {title}
        <div className={`h-1 w-16 mt-2 ${light ? 'bg-yellow-400' : 'bg-yellow-500'} ${align === 'center' ? 'mx-auto' : ''}`}></div>
      </h2>
      {subtitle && <p className={`text-sm md:text-lg max-w-2xl ${light ? 'text-slate-300' : 'text-slate-500'} ${align === 'center' ? 'mx-auto' : ''}`}>{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;
