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
  const [currentImage, setCurrentImage] = useState(part.image);

  const handleEdit = async () => {
    if (!prompt.trim()) return;
    setIsProcessing(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Fetch image to base64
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
              text: `Edit this car part image: ${prompt}. Maintain professional automotive context.`,
            },
          ],
        },
      });

      const parts = result.candidates?.[0]?.content?.parts;
      if (parts) {
        for (const part of parts) {
          if (part.inlineData) {
            const newUrl = `data:image/png;base64,${part.inlineData.data}`;
            setCurrentImage(newUrl);
            onUpdate(newUrl);
          }
        }
      }
    } catch (error) {
      console.error('AI Editing failed:', error);
      alert('Impossibile elaborare la richiesta. Riprova con un comando diverso.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] bg-slate-900/95 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-[600px] md:h-auto max-h-[90vh]">
        <div className="md:w-1/2 bg-slate-100 relative group h-1/2 md:h-auto">
          <img src={currentImage} alt="Preview" className="w-full h-full object-cover" />
          {isProcessing && (
            <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-white font-black uppercase text-[10px] tracking-widest">L'AI sta creando...</p>
              </div>
            </div>
          )}
        </div>
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <button onClick={onClose} className="self-end mb-6 text-slate-400 hover:text-slate-900 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <div className="mb-8">
            <h3 className="text-2xl font-black uppercase tracking-tighter leading-none mb-2">Editor Visuale AI</h3>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Modifica il ricambio con un comando vocale o testuale.</p>
          </div>
          <div className="space-y-6">
            <div className="bg-slate-50 p-6 rounded-2xl border-2 border-slate-100">
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Comando AI</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Esempio: 'Aggiungi un filtro retro' o 'Mostralo montato su una Golf 7 bianca'"
                className="w-full bg-transparent outline-none font-bold text-slate-800 resize-none h-24"
              />
            </div>
            <div className="flex gap-4">
              <button 
                onClick={handleEdit}
                disabled={isProcessing || !prompt}
                className="flex-grow bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-slate-800 disabled:opacity-30 transition-all flex items-center justify-center"
              >
                Applica Modifica AI
              </button>
            </div>
            <div className="pt-4 grid grid-cols-2 gap-2">
              <button onClick={() => setPrompt('Rendi l\'immagine più luminosa e professionale')} className="text-[9px] font-black uppercase tracking-widest p-2 bg-slate-100 rounded-lg hover:bg-yellow-400">✨ Bright Pro</button>
              <button onClick={() => setPrompt('Sostituisci lo sfondo con un officina moderna')} className="text-[9px] font-black uppercase tracking-widest p-2 bg-slate-100 rounded-lg hover:bg-yellow-400">🔧 Background</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIImageEditor;