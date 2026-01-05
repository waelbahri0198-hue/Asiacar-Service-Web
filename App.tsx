
import React, { useState, useEffect } from 'react';
import { Page } from './types';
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
import WhatsAppFloat from './components/WhatsAppFloat';
import AIAppointmentAgent from './components/AIAppointmentAgent';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [initialAIMessage, setInitialAIMessage] = useState<string | undefined>();

  // Forza lo scroll in alto al cambio pagina
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleOpenAI = (msg?: string) => {
    setInitialAIMessage(msg);
    setIsAIOpen(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home navigate={setCurrentPage} onOpenAI={() => handleOpenAI()} />;
      case 'demolizione': return <Demolizione />;
      case 'ricambi': return <Ricambi onOpenAI={() => handleOpenAI()} />;
      case 'auto': return <AutoVendita />;
      case 'noleggio': return <Noleggio onOpenAI={handleOpenAI} />;
      case 'chisiamo': return <ChiSiamo />;
      case 'contatti': return <Contatti />;
      case 'privacy': return <PrivacyPolicy />;
      default: return <Home navigate={setCurrentPage} onOpenAI={() => handleOpenAI()} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
      <WhatsAppFloat />
      
      {/* AI Agent Modal */}
      {isAIOpen && (
        <AIAppointmentAgent 
          onClose={() => {
            setIsAIOpen(false);
            setInitialAIMessage(undefined);
          }} 
          initialMessage={initialAIMessage}
        />
      )}
      
      {/* Banner AI Persistente */}
      {!isAIOpen && (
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
