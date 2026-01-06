
import React, { useState, useRef } from 'react';
import SectionHeading from '../components/SectionHeading';
import { GoogleGenAI } from '@google/genai';

const Demolizione: React.FC = () => {
  const [activeChecklist, setActiveChecklist] = useState<number[]>([]);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  // Fix: Corrected typo 'fileInputRefRef' to 'fileInputRef' and added missing 'const'
  const fileInputRef = useRef<HTMLInputElement>(null);

  const WHATSAPP_MSG = encodeURIComponent("Salve Asiacar Service, vorrei richiedere il servizio di Demolizione Certificata per il mio veicolo. Resto in attesa di istruzioni per i documenti e il ritiro.");

  const steps = [
    { title: 'Contatto', desc: 'Chiamaci per una quotazione immediata.' },
    { title: 'Documenti', desc: 'Prepara Libretto e Certificato di Proprietà.' },
    { title: 'Ritiro', desc: 'Scegliamo insieme giorno e ora.' },
    { title: 'Certificato', desc: 'Ricevi il documento sul posto.' }
  ];

  const preparationChecklist = [
    "Rimuovere oggetti personali dal veicolo.",
    "Controllare Telepass e schede carburante.",
    "Parcheggiare in punto accessibile.",
    "Recuperare entrambe le chiavi.",
    "Verificare la presenza delle targhe."
  ];

  const toggleCheck = (idx: number) => {
    setActiveChecklist(prev => 
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);

    await performAIAnalysis(file);
  };

  const performAIAnalysis = async (file: File) => {
    setIsEvaluating(true);
    setEvaluationResult(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(file);
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: file.type } },
            { text: "Analizza brevemente questa foto per Asiacar Service. Indica stato e componenti recuperabili." },
          ],
        },
      });

      setEvaluationResult(response.text || "Analisi completata.");
    } catch (e) {
      setEvaluationResult("Errore analisi. Usa WhatsApp.");
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="py-8 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex gap-12 items-center mb-16 md:mb-24">
          <div className="lg:w-1/2 mb-8 lg:mb-0 text-center lg:text-left">
            <span className="text-red-600 font-black uppercase tracking-widest text-[10px] mb-2 block">Autorizzato D.Lgs 209/03</span>
            <SectionHeading title="Demolizione Certificata" align="left" />
            <p className="text-sm md:text-lg text-slate-600 mb-6 leading-relaxed">
              Asiacar Service gestisce l'intera filiera legale a Comiso, sollevandoti da ogni responsabilità civile e fiscale. Il nostro centro garantisce il corretto smaltimento dei liquidi inquinanti e il recupero delle materie prime.
            </p>
            
            {/* AI Photo Assistant */}
            <div className="bg-slate-900 rounded-2xl md:rounded-3xl p-6 md:p-8 text-white mb-8 shadow-xl text-left">
              <h4 className="text-yellow-400 font-black uppercase text-[9px] tracking-widest mb-3">AI Evaluator</h4>
              <p className="text-[11px] md:text-sm font-medium mb-4 text-slate-300">Carica una foto: l'AI valuterà bonus extra per ricambi pregiati.</p>
              
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />

              {!evaluationResult ? (
                <div className="space-y-4">
                  {previewUrl && (
                    <div className="relative h-32 w-full rounded-xl overflow-hidden border border-yellow-400/30">
                      <img src={previewUrl} className="w-full h-full object-cover" alt="Preview" />
                      {isEvaluating && (
                        <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
                          <div className="w-6 h-6 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                    </div>
                  )}
                  <button onClick={handleFileClick} disabled={isEvaluating} className="w-full bg-white text-slate-900 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-yellow-400 transition-colors">
                    {isEvaluating ? 'Analizzando...' : 'Carica Foto Veicolo'}
                  </button>
                </div>
              ) : (
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <p className="text-[11px] font-medium leading-relaxed text-slate-200">{evaluationResult}</p>
                  <button onClick={() => {setEvaluationResult(null); setPreviewUrl(null);}} className="mt-2 text-[9px] uppercase font-black text-yellow-400 underline">Rifai</button>
                </div>
              )}
            </div>

            <a 
              href={`https://api.whatsapp.com/send?phone=393931704997&text=${WHATSAPP_MSG}`} 
              className="inline-flex items-center justify-center w-full sm:w-auto bg-green-500 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow-lg hover:bg-green-600 transition-all hover:scale-[1.02]"
            >
              <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.1-8.5-44-27.1-16.2-14.5-27.1-32.4-30.3-37.9-3.2-5.5-.3-8.5 2.5-11.2 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.5 5.5-9.2 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" /></svg>
              Prenota Demolizione
            </a>
          </div>
          <div className="lg:w-1/2 hidden md:block">
            <img src="https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?auto=format&fit=crop&q=80&w=800" className="rounded-[2.5rem] shadow-2xl border-4 border-slate-50 grayscale hover:grayscale-0 transition-all duration-700" alt="Centro Rottamazione Professionale" />
          </div>
        </div>

        {/* Steps Visual Guide */}
        <div className="bg-slate-50 rounded-[2rem] md:rounded-[4rem] p-6 md:p-20 mb-16 border border-slate-200">
          <SectionHeading title="Guida Rapida" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 md:w-20 md:h-20 rounded-xl md:rounded-3xl bg-white shadow-md flex items-center justify-center mb-3 md:mb-6 border-2 border-slate-100 font-black text-lg italic text-slate-900">{idx + 1}</div>
                <h3 className="text-xs md:text-lg font-black uppercase mb-1 text-slate-900">{step.title}</h3>
                <p className="text-[10px] md:text-sm text-slate-500 font-medium">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Checklist */}
        <div className="bg-white border-2 border-slate-100 rounded-[2rem] p-6 md:p-14 shadow-sm mb-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h3 className="text-xl md:text-2xl font-black uppercase mb-2 flex items-center">
                <span className="bg-yellow-400 w-8 h-8 rounded-lg flex items-center justify-center mr-3 text-xs">✓</span>
                Checklist Preparazione
              </h3>
              <p className="text-xs text-slate-500 font-medium">Segui questi passaggi prima dell'arrivo del carroattrezzi.</p>
            </div>
            <a 
              href={`https://api.whatsapp.com/send?phone=393931704997&text=${WHATSAPP_MSG}`}
              className="bg-green-500 text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 shadow-lg"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.1-8.5-44-27.1-16.2-14.5-27.1-32.4-30.3-37.9-3.2-5.5-.3-8.5 2.5-11.2 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.5 5.5-9.2 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" /></svg>
              Richiedi ora
            </a>
          </div>
          <div className="space-y-3">
            {preparationChecklist.map((item, i) => (
              <button key={i} onClick={() => toggleCheck(i)} className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3 ${activeChecklist.includes(i) ? 'bg-yellow-50 border-yellow-400' : 'bg-slate-50 border-transparent'}`}>
                <div className={`mt-1 shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center ${activeChecklist.includes(i) ? 'bg-yellow-400 border-yellow-400' : 'border-slate-300'}`}>
                  {activeChecklist.includes(i) && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
                <span className={`text-xs md:text-sm font-bold ${activeChecklist.includes(i) ? 'text-slate-900' : 'text-slate-500'}`}>{item}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demolizione;
