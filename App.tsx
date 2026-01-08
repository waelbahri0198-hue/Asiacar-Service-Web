
import React, { useState, useEffect } from 'react';
import { Page, Lead } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './views/Home';
import Demolizione from './views/Demolizione';
import Ricambi from './views/Ricambi';
import AutoVendita from './views/AutoVendita';
import Noleggio from './views/Noleggio';
import ChiSiamo from './views/ChiSiamo';
import Contatti from './views/Contatti';
import PrivacyPolicy from './views/PrivacyPolicy';
import Dashboard from './views/Dashboard';
import WhatsAppFloat from './components/WhatsAppFloat';
import AIAppointmentAgent from './components/AIAppointmentAgent';
import { sanitizeInput, checkRateLimit } from './utils/security';
import { sendEmailAutoResponder, sendOwnerNotification } from './utils/notifications';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [initialAIMessage, setInitialAIMessage] = useState<string | undefined>();
  const [automationNotify, setAutomationNotify] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleOpenAI = (msg?: string) => {
    setInitialAIMessage(msg);
    setIsAIOpen(true);
  };

  // Funzione centralizzata per catturare i Lead con controlli di sicurezza e notifiche
  const saveLead = async (leadData: Partial<Lead>) => {
    // 1. Rate Limiting: Max 5 lead all'ora per IP/Sessione
    const limitStatus = checkRateLimit('lead_capture', 5, 3600000);
    if (!limitStatus.allowed) {
      alert("Hai superato il limite di richieste consentite per questa ora. Riprova più tardi o chiamaci direttamente.");
      return;
    }

    // 2. Sanificazione e Validazione rigorosa
    const customerName = sanitizeInput(leadData.customerName || '').slice(0, 100);
    const phoneNumber = sanitizeInput(leadData.phoneNumber || '').slice(0, 20);
    const email = leadData.email ? sanitizeInput(leadData.email).slice(0, 100) : undefined;
    const serviceType = sanitizeInput(leadData.serviceType || 'Generale').slice(0, 50);
    const details = sanitizeInput(leadData.details || '').slice(0, 500);

    const newLead: Lead = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      customerName: customerName || 'Cliente Web',
      phoneNumber: phoneNumber,
      email: email,
      serviceType: serviceType,
      details: details,
      status: 'nuovo',
    };

    // Salvataggio locale
    const existingLeads = JSON.parse(localStorage.getItem('asiacar_leads') || '[]');
    localStorage.setItem('asiacar_leads', JSON.stringify([newLead, ...existingLeads]));

    // Feedback UI immediato
    setAutomationNotify(`Richiesta registrata. Invio notifiche in corso...`);

    // 3. Trigger Notifiche Esterne (Async)
    // Inviamo le notifiche in background per non bloccare l'UI
    Promise.all([
      sendEmailAutoResponder(newLead),
      sendOwnerNotification(newLead)
    ]).then(() => {
      setAutomationNotify(`Lead "${newLead.serviceType}" sincronizzato con successo.`);
    }).catch(() => {
      setAutomationNotify(`Richiesta salvata localmente.`);
    });

    setTimeout(() => setAutomationNotify(null), 5000);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home navigate={setCurrentPage} onOpenAI={() => handleOpenAI()} onLeadCapture={saveLead} />;
      case 'demolizione': return <Demolizione onLeadCapture={saveLead} />;
      case 'ricambi': return <Ricambi onOpenAI={() => handleOpenAI()} />;
      case 'auto': return <AutoVendita />;
      case 'noleggio': return <Noleggio onOpenAI={handleOpenAI} onLeadCapture={saveLead} />;
      case 'chisiamo': return <ChiSiamo />;
      case 'contatti': return <Contatti onLeadCapture={saveLead} />;
      case 'privacy': return <PrivacyPolicy />;
      case 'dashboard': return <Dashboard />;
      default: return <Home navigate={setCurrentPage} onOpenAI={() => handleOpenAI()} onLeadCapture={saveLead} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-grow pt-16 md:pt-20">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
      <WhatsAppFloat />
      
      {automationNotify && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center space-x-3 border border-yellow-400/50 animate-in slide-in-from-top-4 duration-500">
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
          <span className="text-[10px] font-black uppercase tracking-widest">{automationNotify}</span>
        </div>
      )}

      {isAIOpen && (
        <AIAppointmentAgent 
          onClose={() => {
            setIsAIOpen(false);
            setInitialAIMessage(undefined);
          }} 
          initialMessage={initialAIMessage}
          onLeadCapture={saveLead}
        />
      )}
      
      {!isAIOpen && currentPage !== 'dashboard' && (
        <button 
          onClick={() => handleOpenAI()}
          className="fixed bottom-24 right-6 z-50 bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 hover:bg-slate-800 transition-all border border-slate-700 md:bottom-32"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
          </span>
          <span className="text-sm font-black uppercase tracking-widest">Assistente AI</span>
        </button>
      )}
    </div>
  );
};

export default App;
