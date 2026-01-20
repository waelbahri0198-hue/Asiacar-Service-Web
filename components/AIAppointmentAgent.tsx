
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { Lead } from '../types';
import { sanitizeInput, checkRateLimit } from '../utils/security';

interface Message {
  role: 'user' | 'model';
  text: string;
  appointmentData?: any; 
}

interface AIAppointmentAgentProps {
  onClose: () => void;
  initialMessage?: string;
  onLeadCapture: (data: Partial<Lead>) => void;
}

const OWNER_PHONE = "3294482997"; 

const AIAppointmentAgent: React.FC<AIAppointmentAgentProps> = ({ onClose, initialMessage, onLeadCapture }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Benvenuto in Asiacar Service. Sono il tuo assistente virtuale dedicato alla provincia di Ragusa. Come posso aiutarti oggi?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>(['Rottamazione Auto', 'Ricambi Usati', 'Noleggio Vettura', 'Vendita Auto']);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasInitialized = useRef(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (initialMessage && !hasInitialized.current) {
      hasInitialized.current = true;
      handleSend(initialMessage);
    }
  }, [initialMessage]);

  const handleSend = async (customInput?: string) => {
    const rawInput = customInput || input.trim();
    if (!rawInput || isTyping || isConfirmed) return;
    
    const messageToSend = sanitizeInput(rawInput).slice(0, 500);
    if (!customInput) setInput('');
    
    const newUserMessage: Message = { role: 'user', text: messageToSend };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsTyping(true);
    setSuggestions([]); 

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const contents = updatedMessages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: contents,
        config: {
          systemInstruction: `Sei l'assistente virtuale di Asiacar Service srls, sede a Comiso (Ragusa). 
          OBIETTIVO: Raccogliere i dati per un appuntamento o richiesta (Nome, Telefono, Tipo Servizio, Data).
          STILE: Italiano professionale, cortese, efficiente, tipicamente siciliano nell'accoglienza ma moderno.
          REGOLE:
          1. RISPONDI SEMPRE IN ITALIANO.
          2. Sii sintetico e diretto.
          3. Raccogli un dato alla volta.
          4. Per soccorso stradale urgente, indica il numero 3294482997.
          5. Quando hai i dati, usa 'saveAppointment'.`,
          tools: [{ functionDeclarations: [{
            name: 'saveAppointment',
            parameters: {
              type: Type.OBJECT,
              properties: {
                customerName: { type: Type.STRING },
                phoneNumber: { type: Type.STRING },
                serviceType: { type: Type.STRING },
                date: { type: Type.STRING },
                time: { type: Type.STRING },
              },
              required: ['customerName', 'phoneNumber', 'serviceType', 'date', 'time'],
            },
          }] }],
        }
      });
      
      if (response.functionCalls) {
        const args = response.functionCalls[0].args as any;
        setMessages(prev => [...prev, { 
          role: 'model', 
          text: `Ecco il riepilogo della richiesta:\n🛠 Servizio: ${args.serviceType}\n📅 Data: ${args.date}\n🕒 Orario: ${args.time}\n👤 Cliente: ${args.customerName}\n📞 Recapito: ${args.phoneNumber}\n\nConfermi questi dati per la registrazione?`,
          appointmentData: args
        }]);
        setIsBooked(true);
        setSuggestions(['Conferma Dati', 'Modifica Richiesta']);
      } else {
        const aiText = response.text || '';
        setMessages(prev => [...prev, { role: 'model', text: aiText }]);
        setSuggestions(['Va bene', 'Ho capito', 'Indietro']);
      }
    } catch (e: any) {
      setMessages(prev => [...prev, { role: 'model', text: 'Servizio momentaneamente non disponibile. Riprova più tardi.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFinalConfirmation = (data: any) => {
    onLeadCapture({
      customerName: sanitizeInput(data.customerName),
      phoneNumber: sanitizeInput(data.phoneNumber),
      serviceType: sanitizeInput(data.serviceType),
      details: `Registrazione AI per il ${sanitizeInput(data.date)} alle ${sanitizeInput(data.time)}`,
    });
    setIsConfirmed(true);
    setSuggestions([]);
    setMessages(prev => [...prev, { role: 'model', text: `Pratica registrata con successo. Ti aspettiamo a Comiso il ${data.date} alle ore ${data.time}. Grazie!` }]);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-2 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-[360px] h-[75vh] md:h-[540px] rounded-[2rem] shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        <div className="bg-slate-900 px-4 py-3 flex justify-between items-center shrink-0 border-b border-white/10">
          <div className="flex items-center space-x-2 text-white">
            <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center text-slate-900 font-black text-sm">AS</div>
            <div>
              <p className="text-[8px] font-black uppercase tracking-widest leading-none text-yellow-400">Hub Digitale</p>
              <p className="text-[10px] font-bold text-white uppercase tracking-tight">Asiacar Service</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1.5 bg-white/5 rounded-full focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 outline-none"
            aria-label="Chiudi assistente"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div
          className="flex-grow overflow-y-auto p-3 md:p-4 space-y-4 bg-slate-50/50"
          aria-live="polite"
        >
          {messages.map((m, i) => (
            <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'} animate-in slide-in-from-bottom-1 duration-300`}>
              <div className={`max-w-[90%] p-3 rounded-2xl text-[12px] font-bold leading-snug shadow-sm ${
                m.role === 'user' 
                  ? 'bg-yellow-400 text-slate-900 rounded-tr-none' 
                  : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
              }`}>
                {m.text.split('\n').map((line, j) => <p key={j} className="mb-0.5 last:mb-0">{line}</p>)}
              </div>
              
              {m.appointmentData && !isConfirmed && (
                <div className="mt-3 w-full">
                  <button 
                    onClick={() => handleFinalConfirmation(m.appointmentData)} 
                    className="w-full bg-slate-900 text-white py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:scale-[1.02] active:scale-95 transition-all focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 outline-none"
                  >
                    CONFERMA ORA
                  </button>
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex items-center space-x-2 bg-white/50 p-2 rounded-xl border border-slate-100 animate-pulse">
              <div className="flex space-x-1">
                <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></div>
                <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-3 bg-white border-t border-slate-100">
          {!isConfirmed && (
            <>
              {suggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {suggestions.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(s)}
                      className="bg-slate-50 hover:bg-yellow-400 hover:text-slate-900 text-slate-500 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-tight transition-all border border-slate-200 focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 outline-none"
                      aria-label={`Suggerimento: ${s}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              
              {!isBooked ? (
                <div className="flex items-center gap-2">
                  <input 
                    type="text" 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Inviaci un messaggio..." 
                    aria-label="Inserisci il tuo messaggio"
                    maxLength={500}
                    className="flex-grow bg-slate-100 rounded-xl px-4 py-3 text-[11px] font-bold outline-none border-2 border-transparent focus:border-yellow-400 transition-all" 
                  />
                  <button 
                    onClick={() => handleSend()} 
                    disabled={!input.trim()}
                    className="bg-slate-900 text-white p-3 rounded-xl shadow-md disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 outline-none"
                    aria-label="Invia messaggio"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => {setIsBooked(false); setSuggestions(['Ricambi', 'Rottamazione', 'Noleggio']);}} 
                  className="w-full bg-slate-50 text-slate-400 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest"
                >
                  Annulla Richiesta
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAppointmentAgent;
