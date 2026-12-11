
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
import { syncLeadToCloud } from './utils/supabase';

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

  const saveLead = async (leadData: Partial<Lead>) => {
    const limitStatus = checkRateLimit('lead_capture', 15, 3600000);
    if (!limitStatus.allowed) return;

    const newLead: Lead = {
      id: `ASC-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`.toUpperCase(),
      timestamp: Date.now(),
      customerName: sanitizeInput(leadData.customerName || 'Cliente Web'),
      phoneNumber: sanitizeInput(leadData.phoneNumber || ''),
      email: leadData.email ? sanitizeInput(leadData.email) : undefined,
      serviceType: sanitizeInput(leadData.serviceType || 'Generale'),
      source: (leadData.source as any) || 'Sito',
      details: sanitizeInput(leadData.details || ''),
      status: 'nuovo',
      priority: leadData.details?.toLowerCase().includes('urgente') || leadData.serviceType === 'Soccorso' ? 'Alta' : 'Media',
    };

    // 1. Storage Locale (Sempre attivo per offline/velocità)
    const existingLeads = JSON.parse(localStorage.getItem('asiacar_leads') || '[]');
    localStorage.setItem('asiacar_leads', JSON.stringify([newLead, ...existingLeads]));

    // 2. Sincronizzazione Supabase (Background)
    const cloudRecord = await syncLeadToCloud(newLead);
    
    setAutomationNotify(cloudRecord ? `Lead Sincronizzato Cloud` : `Lead salvato localmente`);

    // 3. Notifiche immediate
    Promise.all([
      sendEmailAutoResponder(newLead),
      sendOwnerNotification(newLead)
    ]).catch(() => console.debug("Notifiche in standby"));

    setTimeout(() => setAutomationNotify(null), 4000);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home navigate={setCurrentPage} onOpenAI={() => handleOpenAI()} onLeadCapture={saveLead} />;
      case 'demolizione': return <Demolizione onLeadCapture={saveLead} />;
      case 'ricambi': return <Ricambi onOpenAI={handleOpenAI} onLeadCapture={saveLead} />;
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
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white px-5 py-2.5 rounded-full shadow-2xl flex items-center space-x-3 border border-yellow-400/30 animate-in slide-in-from-top-4 duration-500">
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
          <span className="text-[9px] font-black uppercase tracking-widest">{automationNotify}</span>
        </div>
      )}

      {isAIOpen && (
        <AIAppointmentAgent 
          onClose={() => {
            setIsAIOpen(false);
            setInitialAIMessage(undefined);
          }} 
          initialMessage={initialAIMessage}
          onLeadCapture={(data) => saveLead({ ...data, source: 'Chat_AI' })}
        />
      )}
      
      {!isAIOpen && currentPage !== 'dashboard' && (
        <button 
          onClick={() => handleOpenAI()}
          className="fixed bottom-24 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 hover:bg-slate-800 transition-all border border-slate-700 md:bottom-32"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
          </span>
          <span className="text-[10px] font-black uppercase tracking-widest italic">AI Assistant</span>
        </button>
      )}
    </div>
  );
};

export default App;
