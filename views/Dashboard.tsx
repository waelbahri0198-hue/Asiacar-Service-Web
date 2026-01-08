
import React, { useState, useEffect } from 'react';
import SectionHeading from '../components/SectionHeading';
import { Lead, LeadStatus } from '../types';

const Dashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState<LeadStatus | 'tutti'>('tutti');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [editNote, setEditNote] = useState('');

  // CONFIGURAZIONE DI SICUREZZA
  const SECRET_PIN = "1234"; // MODIFICA QUESTO CODICE PER LA TUA SICUREZZA

  useEffect(() => {
    const savedLeads = JSON.parse(localStorage.getItem('asiacar_leads') || '[]');
    setLeads(savedLeads);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === SECRET_PIN) {
      setIsAuthenticated(true);
    } else {
      alert("PIN Errato. Accesso negato.");
      setPin('');
    }
  };

  const updateLead = (id: string, updates: Partial<Lead>) => {
    const updated = leads.map(l => l.id === id ? { ...l, ...updates, lastUpdate: Date.now() } : l);
    setLeads(updated);
    localStorage.setItem('asiacar_leads', JSON.stringify(updated));
    if (selectedLead?.id === id) {
      setSelectedLead({ ...selectedLead, ...updates });
    }
  };

  const deleteLead = (id: string) => {
    if (window.confirm("Sei sicuro di voler eliminare definitivamente questo contatto?")) {
      const updated = leads.filter(l => l.id !== id);
      setLeads(updated);
      localStorage.setItem('asiacar_leads', JSON.stringify(updated));
      if (selectedLead?.id === id) setSelectedLead(null);
    }
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Data', 'Cliente', 'Telefono', 'Email', 'Servizio', 'Stato', 'Note'];
    const rows = leads.map(l => [
      l.id,
      new Date(l.timestamp).toLocaleString(),
      l.customerName,
      l.phoneNumber,
      l.email || '',
      l.serviceType,
      l.status,
      (l.notes || '').replace(/,/g, ';')
    ]);

    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `asiacar_leads_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl w-full max-w-md text-center">
          <div className="w-20 h-20 bg-yellow-400 rounded-3xl flex items-center justify-center text-slate-900 text-3xl mb-8 mx-auto shadow-xl">🔒</div>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-4">Accesso Riservato</h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-8">Pannello di Controllo Asiacar Service</p>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Inserisci PIN Operatore</label>
              <input 
                type="password" 
                autoFocus
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl px-6 py-4 text-center text-3xl font-black tracking-[0.5em] outline-none focus:border-yellow-400 focus:bg-white transition-all"
                placeholder="****"
                maxLength={4}
              />
            </div>
            <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-yellow-400 hover:text-slate-900 transition-all shadow-xl active:scale-95">
              Sblocca Sistema
            </button>
          </form>
          <p className="mt-8 text-[9px] font-bold text-slate-300 uppercase tracking-widest">Accesso monitorato IP: 151.xx.xx.xx</p>
        </div>
      </div>
    );
  }

  const filteredLeads = filter === 'tutti' ? leads : leads.filter(l => l.status === filter);
  
  const todayCount = leads.filter(l => {
    const d = new Date(l.timestamp);
    const today = new Date();
    return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
  }).length;

  return (
    <div className="py-12 bg-slate-50 min-h-screen animate-in fade-in duration-700 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <SectionHeading title="Control Room" subtitle="Gestione centralizzata dei contatti e delle opportunità commerciali" align="left" />
          
          <div className="flex gap-3">
            <button 
              onClick={exportToCSV}
              className="bg-white text-slate-900 border-2 border-slate-200 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center shadow-sm"
            >
              Scarica Report CSV
            </button>
            <div className="bg-slate-900 text-white px-6 py-3 rounded-2xl flex items-center space-x-4 shadow-xl border border-yellow-400/20">
              <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-slate-900 font-black italic shadow-inner">!</div>
              <div>
                <p className="text-[8px] font-black uppercase tracking-widest text-yellow-400">Attività Odierna</p>
                <p className="text-[12px] font-black uppercase tracking-tight">{todayCount} Nuove Richieste</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Database Totale', value: leads.length, color: 'bg-white border-slate-200 text-slate-900' },
            { label: 'Da Gestire', value: leads.filter(l => l.status === 'nuovo').length, color: 'bg-yellow-400 border-yellow-500 text-slate-950' },
            { label: 'In Trattativa', value: leads.filter(l => l.status === 'trattativa').length, color: 'bg-slate-900 border-slate-800 text-white' },
            { label: 'Vantaggi Chiusi', value: leads.filter(l => l.status === 'chiuso').length, color: 'bg-green-600 border-green-700 text-white' }
          ].map((s, i) => (
            <div key={i} className={`${s.color} p-8 rounded-[2.5rem] shadow-lg border flex flex-col justify-between h-40 transition-transform hover:scale-[1.02]`}>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">{s.label}</span>
              <span className="text-5xl font-black italic tracking-tighter">{s.value}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-2xl shadow-sm border border-slate-100 inline-flex">
          {['tutti', 'nuovo', 'contattato', 'trattativa', 'chiuso', 'perso'].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s as any)}
              className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === s ? 'bg-slate-900 text-white shadow-xl scale-105' : 'bg-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Lead Table */}
        <div className="bg-white rounded-[3.5rem] shadow-2xl border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-900 text-white text-[9px] font-black uppercase tracking-[0.3em]">
                  <th className="px-10 py-6">Data Ricezione</th>
                  <th className="px-10 py-6">Anagrafica Cliente</th>
                  <th className="px-10 py-6">Unità Business</th>
                  <th className="px-10 py-6">Stato Gestione</th>
                  <th className="px-10 py-6 text-right">Azioni Rapide</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLeads.length > 0 ? filteredLeads.map((lead) => (
                  <tr key={lead.id} className="group hover:bg-slate-50 transition-colors">
                    <td className="px-10 py-8">
                      <p className="text-[11px] font-black text-slate-900">{new Date(lead.timestamp).toLocaleDateString()}</p>
                      <p className="text-[10px] font-bold text-slate-400">{new Date(lead.timestamp).toLocaleTimeString()}</p>
                    </td>
                    <td className="px-10 py-8">
                      <p className="text-sm font-black uppercase text-slate-900 tracking-tight">{lead.customerName}</p>
                      <p className="text-[11px] font-bold text-slate-500">{lead.phoneNumber}</p>
                    </td>
                    <td className="px-10 py-8">
                      <span className={`inline-block px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                        lead.serviceType === 'Noleggio' ? 'bg-blue-50 text-blue-600' :
                        lead.serviceType === 'Demolizione' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {lead.serviceType}
                      </span>
                    </td>
                    <td className="px-10 py-8">
                      <select 
                        value={lead.status}
                        onChange={(e) => updateLead(lead.id, { status: e.target.value as LeadStatus })}
                        className={`text-[10px] font-black uppercase p-3 rounded-xl border-2 bg-transparent outline-none transition-all ${
                          lead.status === 'nuovo' ? 'border-yellow-400 text-yellow-700 bg-yellow-50' :
                          lead.status === 'chiuso' ? 'border-green-500 text-green-700 bg-green-50' : 'border-slate-100 text-slate-400'
                        }`}
                      >
                        <option value="nuovo">🆕 Nuovo</option>
                        <option value="contattato">📞 Contattato</option>
                        <option value="trattativa">🤝 Trattativa</option>
                        <option value="chiuso">✅ Chiuso</option>
                        <option value="perso">❌ Perso</option>
                      </select>
                    </td>
                    <td className="px-10 py-8 text-right">
                      <button 
                        onClick={() => { setSelectedLead(lead); setEditNote(lead.notes || ''); }}
                        className="px-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-yellow-400 hover:text-slate-900 transition-all shadow-md active:scale-95"
                      >
                        Apri Pratica
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="px-10 py-40 text-center">
                      <div className="opacity-20 flex flex-col items-center">
                        <div className="text-6xl mb-4">📭</div>
                        <p className="uppercase font-black text-sm tracking-[0.3em]">Nessun dato registrato</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detail Modal - OTTIMIZZATO: PIÙ PICCOLO E CON X VISIBILE */}
      {selectedLead && (
        <div className="fixed inset-0 z-[120] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300 flex flex-col max-h-[90vh]">
            
            {/* Header Modal - Ridotto */}
            <div className="bg-slate-900 p-6 flex justify-between items-center text-white relative shrink-0">
              <div className="absolute top-0 right-0 w-24 h-full bg-yellow-400/10 -skew-x-12 translate-x-6"></div>
              <div className="relative z-10">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-yellow-400 mb-1">Dettaglio Pratica</p>
                <h3 className="text-xl font-black uppercase tracking-tight italic leading-none truncate max-w-[200px]">{selectedLead.customerName}</h3>
              </div>
              <button 
                onClick={() => setSelectedLead(null)} 
                className="relative z-20 p-2 bg-white/10 rounded-full hover:bg-red-500 transition-all group flex items-center justify-center"
                title="Chiudi"
              >
                <svg className="w-6 h-6 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Body Modal - Scrollabile e compatto */}
            <div className="p-6 overflow-y-auto space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[8px] font-black uppercase text-slate-400 mb-1 tracking-widest">Recapito</p>
                  <p className="text-sm font-black text-slate-900">{selectedLead.phoneNumber}</p>
                  <div className="flex gap-2 mt-2">
                    <a href={`tel:${selectedLead.phoneNumber}`} className="bg-slate-900 text-white p-2 rounded-lg hover:bg-yellow-400 hover:text-slate-900 transition-colors">
                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeWidth={2.5}/></svg>
                    </a>
                    <a href={`https://wa.me/${selectedLead.phoneNumber}`} target="_blank" className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 transition-colors">
                       <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.1-8.5-44-27.1-16.2-14.5-27.1-32.4-30.3-37.9-3.2-5.5-.3-8.5 2.5-11.2 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.5 5.5-9.2 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
                    </a>
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[8px] font-black uppercase text-slate-400 mb-1 tracking-widest">Business</p>
                  <p className="text-sm font-black text-slate-900 uppercase italic truncate">{selectedLead.serviceType}</p>
                  <p className="text-[8px] font-bold text-slate-400 mt-1 uppercase">ID: {selectedLead.id}</p>
                </div>
              </div>

              <div>
                 <p className="text-[9px] font-black uppercase text-slate-400 mb-2">Richiesta:</p>
                 <div className="bg-slate-900 text-white p-4 rounded-2xl text-[12px] font-medium leading-relaxed italic border-l-4 border-yellow-400">
                    "{selectedLead.details}"
                 </div>
              </div>

              <div>
                <p className="text-[9px] font-black uppercase text-slate-400 mb-2">Note CRM:</p>
                <textarea 
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  className="w-full bg-yellow-50 border border-yellow-100 p-4 rounded-2xl text-xs font-bold text-slate-800 outline-none focus:border-yellow-400 transition-all h-24"
                  placeholder="Annota qui l'esito della chiamata..."
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button 
                  onClick={() => { updateLead(selectedLead.id, { notes: editNote }); setSelectedLead(null); }}
                  className="flex-grow bg-slate-900 text-white py-4 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg hover:bg-yellow-400 hover:text-slate-900 transition-all active:scale-95"
                >
                  Aggiorna e Chiudi
                </button>
                <button 
                  onClick={() => deleteLead(selectedLead.id)}
                  className="bg-red-50 text-red-500 px-4 rounded-xl font-black uppercase text-[8px] border border-red-100 hover:bg-red-500 hover:text-white transition-all"
                >
                  Elimina
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
