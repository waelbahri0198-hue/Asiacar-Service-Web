
import React, { useState, useEffect } from 'react';
import SectionHeading from '../components/SectionHeading';
import { Lead, LeadStatus } from '../types';
import { supabase } from '../utils/supabase';

const Dashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState<LeadStatus | 'tutti'>('tutti');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [editNote, setEditNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const SECRET_PIN = "1234";

  const fetchLeads = async () => {
    setIsLoading(true);
    if (supabase) {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (data) {
        const formattedLeads: Lead[] = data.map(d => ({
          id: d.id,
          timestamp: new Date(d.created_at).getTime(),
          customerName: d.customer_name,
          phoneNumber: d.phone_number,
          email: d.email,
          serviceType: d.service_type,
          source: d.source || 'Sito',
          details: d.details,
          status: d.status,
          priority: d.priority,
          notes: d.notes
        }));
        setLeads(formattedLeads);
      }
    } else {
      const savedLeads = JSON.parse(localStorage.getItem('asiacar_leads') || '[]');
      setLeads(savedLeads);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (isAuthenticated) fetchLeads();
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === SECRET_PIN) setIsAuthenticated(true);
    else { alert("PIN Errato."); setPin(''); }
  };

  const updateLead = async (id: string, updates: Partial<Lead>) => {
    const updated = leads.map(l => l.id === id ? { ...l, ...updates, lastUpdate: Date.now() } : l);
    setLeads(updated);
    
    if (supabase) {
      const dbUpdates: any = {};
      if (updates.status) dbUpdates.status = updates.status;
      if (updates.notes !== undefined) dbUpdates.notes = updates.notes;
      await supabase.from('leads').update(dbUpdates).eq('id', id);
    } else {
      localStorage.setItem('asiacar_leads', JSON.stringify(updated));
    }
    
    if (selectedLead?.id === id) setSelectedLead({ ...selectedLead, ...updates });
  };

  const generateWhatsAppFollowUp = (lead: Lead) => {
    const name = lead.customerName.split(' ')[0];
    const service = lead.serviceType.toLowerCase();
    const text = `Ciao ${name}, sono di Asiacar Service. Ti contatto in merito alla tua richiesta per ${service}. Quando possiamo sentirci per definire i dettagli?`;
    window.open(`https://wa.me/${lead.phoneNumber.replace(/\s+/g, '')}?text=${encodeURIComponent(text)}`, '_blank');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-sm text-center border-t-8 border-yellow-400">
          <div className="text-4xl mb-6">🔐</div>
          <h2 className="text-2xl font-black uppercase tracking-tighter mb-2">CRM Control</h2>
          <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-8">Area Riservata Operatori</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl py-4 text-center text-2xl font-black tracking-[0.4em] outline-none focus:border-yellow-400 transition-all"
              placeholder="****"
              maxLength={4}
            />
            <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-yellow-400 hover:text-slate-900 transition-all">
              Accedi al CRM
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredLeads = filter === 'tutti' ? leads : leads.filter(l => l.status === filter);
  
  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === 'nuovo').length,
    conversion: leads.length > 0 ? Math.round((leads.filter(l => l.status === 'chiuso').length / leads.length) * 100) : 0,
    topService: leads.reduce((acc: any, curr) => {
      acc[curr.serviceType] = (acc[curr.serviceType] || 0) + 1;
      return acc;
    }, {})
  };

  return (
    <div className="py-8 bg-slate-50 min-h-screen animate-in fade-in duration-500 pb-32">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
           <SectionHeading title="Lead Manager" align="left" />
           <button onClick={fetchLeads} className={`p-3 rounded-full bg-white shadow-sm border border-slate-200 ${isLoading ? 'animate-spin' : ''}`}>
             🔄
           </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <div className="bg-white p-5 rounded-3xl border border-slate-200">
            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Status Database</p>
            <p className="text-xs font-black text-green-500 uppercase italic leading-none">{supabase ? 'Cloud Sinc' : 'Storage Locale'}</p>
          </div>
          <div className="bg-yellow-400 p-5 rounded-3xl shadow-lg border border-yellow-500">
            <p className="text-[8px] font-black text-slate-900 uppercase tracking-widest mb-1">Da Gestire</p>
            <p className="text-2xl font-black text-slate-900 leading-none italic">{stats.new}</p>
          </div>
          <div className="bg-slate-900 p-5 rounded-3xl text-white">
            <p className="text-[8px] font-black text-yellow-400 uppercase tracking-widest mb-1">Conversione</p>
            <p className="text-2xl font-black leading-none italic">{stats.conversion}%</p>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-slate-200">
            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Totale Lead</p>
            <p className="text-2xl font-black text-slate-900 leading-none italic">{stats.total}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {/* Filter Bar */}
          <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
            {['tutti', 'nuovo', 'contattato', 'trattativa', 'chiuso', 'perso'].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s as any)}
                className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                  filter === s ? 'bg-slate-900 text-white shadow-md' : 'bg-white text-slate-400 border border-slate-100'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Lead List */}
          <div className="space-y-3">
            {filteredLeads.map((lead) => (
              <div 
                key={lead.id} 
                onClick={() => { setSelectedLead(lead); setEditNote(lead.notes || ''); }}
                className={`bg-white p-5 rounded-[2rem] border transition-all active:scale-[0.98] ${
                  lead.status === 'nuovo' ? 'border-l-8 border-l-yellow-400 border-slate-200' : 'border-slate-100'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{new Date(lead.timestamp).toLocaleDateString()}</span>
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight truncate max-w-[150px]">{lead.customerName}</h3>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`text-[7px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest mb-1 ${
                      lead.source === 'Chat_AI' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {lead.source}
                    </span>
                    <span className="text-[8px] font-black px-2 py-1 rounded-full uppercase tracking-widest bg-slate-100 text-slate-600">
                      {lead.serviceType}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-[10px] font-bold text-slate-500">{lead.phoneNumber}</p>
                  <span className="text-[8px] font-black uppercase text-slate-400">{lead.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-[120] bg-slate-950/90 backdrop-blur-md flex items-end md:items-center justify-center p-0 md:p-4">
          <div className="bg-white w-full max-w-lg rounded-t-[3rem] md:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[95vh]">
            <div className="bg-slate-900 p-6 flex justify-between items-center text-white shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-slate-900 font-black">
                  {selectedLead.customerName[0]}
                </div>
                <div>
                  <p className="text-[8px] font-black uppercase text-yellow-400 tracking-widest">Dettaglio Pratica</p>
                  <h3 className="text-lg font-black uppercase tracking-tight italic leading-none">{selectedLead.customerName}</h3>
                </div>
              </div>
              <button onClick={() => setSelectedLead(null)} className="p-2 bg-white/10 rounded-full">✕</button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-6">
              {/* Marketing Guidato: Smart Follow-up Section */}
              <div className="bg-yellow-50 p-6 rounded-[2rem] border border-yellow-200">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Marketing Guidato</h4>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => generateWhatsAppFollowUp(selectedLead)}
                    className="w-full bg-green-500 text-white py-3 rounded-xl font-black uppercase text-[9px] tracking-widest flex items-center justify-center gap-2 shadow-lg hover:bg-green-600 transition-all"
                  >
                    🚀 Invia Follow-up WhatsApp
                  </button>
                  <p className="text-[8px] text-slate-400 font-bold uppercase text-center">Invia un messaggio pre-compilato per convertire il lead</p>
                </div>
              </div>

              <div className="flex gap-3">
                <a href={`tel:${selectedLead.phoneNumber}`} className="flex-grow flex items-center justify-center gap-3 bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest">
                  Chiama Cliente
                </a>
              </div>

              <div>
                 <p className="text-[9px] font-black uppercase text-slate-400 mb-2 tracking-widest">Richiesta Originale:</p>
                 <div className="bg-slate-50 p-5 rounded-3xl text-[12px] font-medium leading-relaxed italic border border-slate-100">
                    "{selectedLead.details}"
                 </div>
              </div>

              <div className="space-y-3">
                <p className="text-[9px] font-black uppercase text-slate-400 mb-1 tracking-widest">Pipeline Status:</p>
                <div className="flex flex-wrap gap-2">
                  {['nuovo', 'contattato', 'trattativa', 'chiuso', 'perso'].map(s => (
                    <button 
                      key={s}
                      onClick={() => updateLead(selectedLead.id, { status: s as LeadStatus })}
                      className={`px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-widest border transition-all ${
                        selectedLead.status === s ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-400 border-slate-100'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[9px] font-black uppercase text-slate-400 mb-2 tracking-widest">Note Interne CRM:</p>
                <textarea 
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-[11px] font-bold text-slate-800 h-24 outline-none focus:border-yellow-400 transition-all"
                  placeholder="Annota qui gli esiti delle chiamate..."
                />
              </div>

              <button 
                onClick={() => { updateLead(selectedLead.id, { notes: editNote }); setSelectedLead(null); }}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl"
              >
                Salva Modifiche Cloud
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
