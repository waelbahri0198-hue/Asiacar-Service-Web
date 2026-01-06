
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';

interface Message {
  role: 'user' | 'model';
  text: string;
  appointmentData?: any; 
}

interface AIAppointmentAgentProps {
  onClose: () => void;
  initialMessage?: string;
}

const OWNER_PHONE = "393931704997"; 

const AIAppointmentAgent: React.FC<AIAppointmentAgentProps> = ({ onClose, initialMessage }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Benvenuto in Asiacar Service. Come posso aiutarti con la tua auto oggi?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>(['Demolizione Auto', 'Ricambi Usati', 'Noleggio Rapido', 'Acquisto Auto']);
  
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
    const messageToSend = customInput || input.trim();
    if (!messageToSend || isTyping || isConfirmed) return;
    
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
          systemInstruction: `Sei l'assistente virtuale di Asiacar Service a Comiso. 
          IL TUO OBIETTIVO: Raccogliere Nome, Telefono, Tipo Servizio, Data e Ora.
          REGOLE FONDAMENTALI:
          1. LEGGI LA CRONOLOGIA: Se l'utente ha già fornito un dato (es. Nome o Data), NON chiederlo di nuovo.
          2. ESTRAZIONE: Se l'utente dice "domani 6 gennaio", intendi la data del 6 gennaio.
          3. SINTESI: Rispondi in modo brevissimo e professionale.
          4. FUNZIONE: Appena hai tutti i dati, attiva la funzione 'saveAppointment'.
          5. SUGGERIMENTI: Se manca l'orario, proponi 09:00 o 15:00. Se manca il servizio, proponi quelli principali.`,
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
          text: `Perfetto, ho riepilogato tutto:\n🔧 Servizio: ${args.serviceType}\n📅 Data: ${args.date}\n🕒 Ore: ${args.time}\n👤 Cliente: ${args.customerName}\n📞 Tel: ${args.phoneNumber}\n\nConfermi i dati?`,
          appointmentData: args
        }]);
        setIsBooked(true);
        setSuggestions(['Sì, conferma tutto', 'No, voglio cambiare']);
      } else {
        const aiText = response.text || '';
        setMessages(prev => [...prev, { role: 'model', text: aiText }]);
        
        if (aiText.toLowerCase().includes('orario') || aiText.toLowerCase().includes('ora')) {
          setSuggestions(['Alle 09:00', 'Alle 11:30', 'Alle 15:00', 'Alle 17:00']);
        } else if (aiText.toLowerCase().includes('servizio')) {
          setSuggestions(['Tagliando', 'Revisione', 'Demolizione', 'Ricambi']);
        } else {
          setSuggestions(['Ok procedi', 'Ho finito', 'Annulla']);
        }
      }
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: 'Ops, c\'è stato un errore di connessione. Riprova tra un istante.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFinalConfirmation = (data: any) => {
    setIsConfirmed(true);
    setSuggestions([]);
    setMessages(prev => [...prev, { role: 'model', text: `OTTIMO! Appuntamento registrato. Ti aspettiamo il ${data.date} alle ${data.time}. Riceverai a breve una conferma sul tuo cellulare.` }]);
  };

  const generateWhatsAppLink = (data: any) => {
    const text = `PRENOTAZIONE ASIACAR:\n- Cliente: ${data.customerName}\n- Tel: ${data.phoneNumber}\n- Servizio: ${data.serviceType}\n- Quando: ${data.date} ore ${data.time}`;
    return `https://api.whatsapp.com/send?phone=${OWNER_PHONE}&text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-2 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-[360px] h-[75vh] md:h-[540px] rounded-[2rem] shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        {/* Compact Header */}
        <div className="bg-slate-900 px-4 py-3 flex justify-between items-center shrink-0 border-b border-white/10">
          <div className="flex items-center space-x-2 text-white">
            <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center text-slate-900 font-black text-sm">AS</div>
            <div>
              <p className="text-[8px] font-black uppercase tracking-widest leading-none text-yellow-400">Live Agent</p>
              <p className="text-[10px] font-bold text-white uppercase tracking-tight">Asiacar Service</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors p-1.5 bg-white/5 rounded-full">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Chat Body - Optimized Spacing */}
        <div className="flex-grow overflow-y-auto p-3 md:p-4 space-y-4 bg-slate-50/50">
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
                    className="w-full bg-slate-900 text-white py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    CONFERMA ORA
                  </button>
                </div>
              )}
              
              {isConfirmed && i === messages.length - 1 && (
                <div className="mt-3 w-full">
                  <a 
                    href={generateWhatsAppLink(messages[messages.length-2].appointmentData)} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-center bg-green-500 text-white p-4 rounded-xl shadow-xl hover:bg-green-600 transition-all"
                  >
                    <span className="font-black uppercase tracking-widest text-[10px]">Apri su WhatsApp</span>
                  </a>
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

        {/* Footer with Suggestions and Input - Compact */}
        <div className="p-3 bg-white border-t border-slate-100">
          {!isConfirmed && (
            <>
              {suggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {suggestions.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(s)}
                      className="bg-slate-50 hover:bg-yellow-400 hover:text-slate-900 text-slate-500 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-tight transition-all border border-slate-200"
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
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()} 
                    placeholder="Scrivi qui..." 
                    className="flex-grow bg-slate-100 rounded-xl px-4 py-3 text-[11px] font-bold outline-none border-2 border-transparent focus:border-yellow-400 transition-all" 
                  />
                  <button 
                    onClick={() => handleSend()} 
                    disabled={!input.trim()}
                    className="bg-slate-900 text-white p-3 rounded-xl shadow-md disabled:opacity-30"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => {setIsBooked(false); setSuggestions(['Demolizione Auto', 'Ricambi Usati', 'Noleggio Rapido', 'Acquisto Auto']);}} 
                  className="w-full bg-slate-50 text-slate-400 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest"
                >
                  Modifica Dati
                </button>
              )}
            </>
          )}
          
          {isConfirmed && (
            <button 
              onClick={onClose} 
              className="w-full bg-slate-900 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md"
            >
              CHIUDI
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAppointmentAgent;
