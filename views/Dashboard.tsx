
import React, { useState, useEffect } from 'react';
import SectionHeading from '../components/SectionHeading';
import { Lead, LeadStatus } from '../types';

const Dashboard: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState<LeadStatus | 'tutti'>('tutti');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [editNote, setEditNote] = useState('');

  useEffect(() => {
    const savedLeads = JSON.parse(localStorage.getItem('asiacar_leads') || '[]');
    setLeads(savedLeads);
  }, []);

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

  const filteredLeads = filter === 'tutti' ? leads : leads.filter(l => l.status === filter);
  
  const todayCount = leads.filter(l => {
    const d = new Date(l.timestamp);
    const today = new Date();
    return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
  }).length;

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <SectionHeading title="Gestione Operativa" subtitle="Monitoraggio contatti e pratiche Asiacar Service" align="left" />
          
          <div className="flex gap-3">
            <button 
              onClick={exportToCSV}
              className="bg-white text-slate-900 border-2 border-slate-200 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center shadow-sm"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              Esporta CSV
            </button>
            <div className="bg-slate-900 text-white px-6 py-3 rounded-2xl flex items-center space-x-4 shadow-xl">
              <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-slate-900 font-black italic">!</div>
              <div>
                <p className="text-[8px] font-black uppercase tracking-widest text-yellow-400">Nuovi Oggi</p>
                <p className="text-[12px] font-black uppercase tracking-tight">{todayCount} Richieste</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Totali', value: leads.length, color: 'bg-white' },
            { label: 'Da Gestire', value: leads.filter(l => l.status === 'nuovo').length, color: 'bg-yellow-400' },
            { label: 'In Trattativa', value: leads.filter(l => l.status === 'trattativa').length, color: 'bg-blue-500 text-white' },
            { label: 'Completati', value: leads.filter(l => l.status === 'chiuso').length, color: 'bg-green-600 text-white' }
          ].map((s, i) => (
            <div key={i} className={`${s.color} p-6 rounded-[2rem] shadow-sm border border-slate-200 flex flex-col justify-between h-32`}>
              <span className="text-[10px] font-black uppercase tracking-widest opacity-60">{s.label}</span>
              <span className="text-3xl font-black italic tracking-tighter">{s.value}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {['tutti', 'nuovo', 'contattato', 'trattativa', 'chiuso', 'perso'].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s as any)}
              className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${
                filter === s ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em]">
                  <th className="px-8 py-5">Data Ricezione</th>
                  <th className="px-8 py-5">Contatto</th>
                  <th className="px-8 py-5">Interesse</th>
                  <th className="px-8 py-5">Status Operativo</th>
                  <th className="px-8 py-5 text-right">Azioni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLeads.length > 0 ? filteredLeads.map((lead) => (
                  <tr key={lead.id} className="group hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-6">
                      <p className="text-[11px] font-black text-slate-900">
                        {new Date(lead.timestamp).toLocaleDateString('it-IT')}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">
                        {new Date(lead.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-xs font-black uppercase text-slate-900">{lead.customerName}</p>
                      <p className="text-[10px] font-bold text-slate-500">{lead.phoneNumber}</p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-[9px] font-black uppercase rounded-lg tracking-tighter">
                        {lead.serviceType}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <select 
                        value={lead.status}
                        onChange={(e) => updateLead(lead.id, { status: e.target.value as LeadStatus })}
                        className={`text-[10px] font-black uppercase tracking-widest p-2 rounded-xl border-2 bg-transparent outline-none transition-all ${
                          lead.status === 'nuovo' ? 'border-yellow-400 text-yellow-600' :
                          lead.status === 'chiuso' ? 'border-green-500 text-green-600' :
                          lead.status === 'perso' ? 'border-red-400 text-red-500' : 'border-slate-200 text-slate-400'
                        }`}
                      >
                        <option value="nuovo">Nuovo</option>
                        <option value="contattato">Contattato</option>
                        <option value="trattativa">Trattativa</option>
                        <option value="chiuso">Chiuso</option>
                        <option value="perso">Perso</option>
                      </select>
                    </td>
                    <td className="px-8 py-6 text-right space-x-2">
                      <button 
                        onClick={() => { setSelectedLead(lead); setEditNote(lead.notes || ''); }}
                        className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-900 hover:text-white transition-all shadow-sm"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </button>
                      <button 
                        onClick={() => deleteLead(lead.id)}
                        className="p-3 bg-red-50 text-red-400 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="px-8 py-32 text-center">
                       <div className="flex flex-col items-center opacity-20">
                         <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0a2 2 0 01-2 2H6a2 2 0 01-2-2m16 0l-8 8-8-8" /></svg>
                         <p className="font-black uppercase tracking-[0.3em] text-sm">Nessun Contatto</p>
                       </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CRM Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="bg-slate-900 p-10 flex justify-between items-center text-white">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-yellow-400 mb-1 italic">Gestione Pratica</p>
                <h3 className="text-3xl font-black uppercase tracking-tighter italic">{selectedLead.customerName}</h3>
              </div>
              <button onClick={() => setSelectedLead(null)} className="p-3 bg-white/10 rounded-full hover:bg-red-500 transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-center">
                  <p className="text-[9px] font-black uppercase text-slate-400 mb-2">Contatto Rapido</p>
                  <p className="text-lg font-black text-slate-900">{selectedLead.phoneNumber}</p>
                  <p className="text-[11px] font-bold text-slate-500 lowercase">{selectedLead.email || 'email non fornita'}</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-center">
                  <p className="text-[9px] font-black uppercase text-slate-400 mb-2">Tipo Servizio</p>
                  <p className="text-lg font-black text-yellow-600 uppercase italic">{selectedLead.serviceType}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Status: {selectedLead.status}</p>
                </div>
              </div>

              <div>
                 <p className="text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Dettagli della Richiesta:</p>
                 <div className="bg-slate-900/5 p-6 rounded-3xl text-sm font-medium text-slate-700 leading-relaxed italic border border-slate-100">
                    "{selectedLead.details}"
                 </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest flex items-center">
                  <svg className="w-3 h-3 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" /></svg>
                  Note Operatore (CRM)
                </p>
                <textarea 
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  placeholder="Aggiungi note sull'andamento della trattativa..."
                  className="w-full bg-yellow-50/50 border-2 border-yellow-100 p-6 rounded-3xl text-sm font-bold text-slate-800 outline-none focus:border-yellow-400 transition-all resize-none h-32"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  onClick={() => { updateLead(selectedLead.id, { notes: editNote }); setSelectedLead(null); }}
                  className="flex-grow bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:bg-slate-800 transition-all"
                >
                  Salva e Chiudi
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
