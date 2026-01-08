
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { SparePart } from '../types';

interface AIImageEditorProps {
  part: SparePart;
  onUpdate: (newImageUrl: string) => void;
  onClose: () => void;
}

const AIImageEditor: React.FC<AIImageEditorProps> = ({ part, onUpdate, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  // Corretto l'accesso all'array di immagini per evitare crash in fase di build
  const [currentImage, setCurrentImage] = useState(part.images[0] || '');

  const handleEdit = async () => {
    if (!prompt.trim()) return;
    setIsProcessing(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const responseImg = await fetch(currentImage);
      const blob = await responseImg.blob();
      const reader = new FileReader();
      
      const base64Data = await new Promise<string>((resolve) => {
        reader.onloadend = () => {
          const base64String = reader.result as string;
          resolve(base64String.split(',')[1]);
        };
        reader.readAsDataURL(blob);
      });

      const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: 'image/jpeg',
              },
            },
            {
              text: `Ottimizza questa immagine di ricambio automotive: ${prompt}. Assicura un rendering professionale ad alta definizione per cataloghi industriali.`,
            },
          ],
        },
      });

      const parts = result.candidates?.[0]?.content?.parts;
      if (parts) {
        for (const p of parts) {
          if (p.inlineData) {
            const newUrl = `data:image/png;base64,${p.inlineData.data}`;
            setCurrentImage(newUrl);
            onUpdate(newUrl);
          }
        }
      }
    } catch (error) {
      console.error('AI Editing failed:', error);
      alert('Il processore AI è momentaneamente occupato. Si prega di riprovare tra qualche istante.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] bg-slate-900/95 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-[3.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-[600px] md:h-auto max-h-[90vh]">
        <div className="md:w-1/2 bg-slate-100 relative group h-1/2 md:h-auto">
          {currentImage ? (
            <img src={currentImage} alt="Preview HD" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400 font-black uppercase text-[10px]">Image Processing...</div>
          )}
          {isProcessing && (
            <div className="absolute inset-0 bg-slate-900/80 flex items-center justify-center">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mb-6"></div>
                <p className="text-white font-black uppercase text-[10px] tracking-[0.2em] animate-pulse">Generazione HD in corso...</p>
              </div>
            </div>
          )}
        </div>
        <div className="md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
          <button onClick={onClose} className="self-end mb-8 text-slate-400 hover:text-slate-900 transition-colors bg-slate-100 p-2 rounded-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <div className="mb-10">
            <h3 className="text-2xl font-black uppercase tracking-tighter leading-none mb-3 italic">Engine Visual <span className="text-yellow-500">AI</span></h3>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Ottimizzazione visuale e contestualizzazione avanzata del componente.</p>
          </div>
          <div className="space-y-6">
            <div className="bg-slate-50 p-6 rounded-3xl border-2 border-slate-100 focus-within:border-yellow-400 transition-colors">
              <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">Prompt di Rendering</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Esempio: 'Evidenzia i dettagli metallici' o 'Rendi lo sfondo un'officina premium'"
                className="w-full bg-transparent outline-none font-bold text-slate-800 resize-none h-28 text-sm"
              />
            </div>
            <button 
              onClick={handleEdit}
              disabled={isProcessing || !prompt}
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-2xl hover:bg-yellow-400 hover:text-slate-900 disabled:opacity-30 transition-all flex items-center justify-center group"
            >
              Esegui Rendering AI
              <svg className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth={3}/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIImageEditor;
