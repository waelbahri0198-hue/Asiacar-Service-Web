
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type, FunctionDeclaration } from '@google/genai';

interface Message {
  role: 'user' | 'model';
  text: string;
  appointmentData?: any; 
  isComplexAnalysis?: boolean;
}

interface AIAppointmentAgentProps {
  onClose: () => void;
  initialMessage?: string;
}

const OWNER_PHONE = "393931704997"; 

const AIAppointmentAgent: React.FC<AIAppointmentAgentProps> = ({ onClose, initialMessage }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Benvenuto. Sono l\'assistente Asiacar. Come posso aiutarti oggi?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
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
    setMessages(prev => [...prev, { role: 'user', text: messageToSend }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ role: 'user', parts: [{ text: messageToSend }] }],
        config: {
          systemInstruction: "Sei l'assistente di Asiacar Service (Comiso). Raccogli Nome, Tel e Servizio se richiesto. Sii sintetico.",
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
          text: `Ho preparato la richiesta per: ${args.serviceType}. Confermi i dati?`,
          appointmentData: args
        }]);
        setIsBooked(true);
      } else {
        setMessages(prev => [...prev, { role: 'model', text: response.text || '' }]);
      }
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: 'Riprova più tardi.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFinalConfirmation = (data: any) => {
    setIsConfirmed(true);
    setMessages(prev => [...prev, { role: 'model', text: `ECCELLENTE! Appuntamento confermato per il ${data.date}. Ci vediamo a Comiso!` }]);
  };

  const generateWhatsAppLink = (data: any) => {
    const text = `ASIACAR TICKET: ${data.serviceType} | ${data.date} | ${data.customerName}`;
    return `https://api.whatsapp.com/send?phone=${OWNER_PHONE}&text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-2 md:p-4">
      <div className="bg-white w-full max-w-[380px] h-[85vh] md:h-[550px] rounded-[2rem] shadow-2xl flex flex-col overflow-hidden border border-slate-100">
        <div className="bg-slate-900 p-4 flex justify-between items-center shrink-0">
          <div className="flex items-center space-x-2 text-white">
            <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center text-slate-900 font-black text-sm">AS</div>
            <p className="text-[10px] font-black uppercase tracking-widest leading-none">Asiacar Agent AI</p>
          </div>
          <button onClick={onClose} className="text-slate-400 p-2"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg></button>
        </div>

        <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50">
          {messages.map((m, i) => (
            <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[90%] p-3 rounded-xl text-xs font-bold leading-relaxed shadow-sm ${m.role === 'user' ? 'bg-yellow-400 text-slate-900' : 'bg-white text-slate-700 border border-slate-100'}`}>
                {m.text}
              </div>
              {m.appointmentData && !isConfirmed && (
                <button onClick={() => handleFinalConfirmation(m.appointmentData)} className="mt-2 w-full bg-slate-900 text-white p-3 rounded-xl text-[10px] font-black uppercase tracking-widest">Conferma Appuntamento</button>
              )}
              {isConfirmed && i === messages.length - 1 && (
                <a href={generateWhatsAppLink(messages[messages.length-2].appointmentData)} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center bg-green-500 text-white p-4 rounded-xl shadow-lg border-2 border-white">
                  <span className="font-black uppercase tracking-widest text-[10px]">Apri WhatsApp Staff</span>
                </a>
              )}
            </div>
          ))}
          {isTyping && <div className="bg-white p-2 rounded-lg inline-block text-[8px] animate-pulse">AI sta scrivendo...</div>}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-3 bg-white border-t border-slate-100">
          {!isBooked && !isConfirmed ? (
            <div className="flex items-center gap-2">
              <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder="Messaggio..." className="flex-grow bg-slate-100 rounded-xl px-4 py-3 text-xs font-bold outline-none" />
              <button onClick={() => handleSend()} className="bg-slate-900 text-white p-3 rounded-xl"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 12h14M12 5l7 7-7 7" /></svg></button>
            </div>
          ) : (
            <button onClick={onClose} className="w-full bg-slate-100 text-slate-400 py-3 rounded-xl text-[9px] font-black uppercase">Fine Sessione • Chiudi</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAppointmentAgent;
