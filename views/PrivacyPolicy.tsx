
import React from 'react';
import SectionHeading from '../components/SectionHeading';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="py-12 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Privacy Policy" subtitle="Informativa sul trattamento dei dati personali (Art. 13 GDPR 2016/679)" align="left" />
        
        <div className="prose prose-slate max-w-none space-y-8 text-slate-600 font-medium leading-relaxed">
          <section>
            <h3 className="text-xl font-black uppercase tracking-tight text-slate-900 mb-4 italic">1. Titolare del Trattamento</h3>
            <p>
              Il Titolare del trattamento è <strong>Asiacar Service srls</strong>, con sede legale in Via delle Americhe snc, Comiso (RG), P.IVA 01859300889. Email di contatto: <span className="text-slate-900 font-bold">giudices33@gmail.com</span>.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-black uppercase tracking-tight text-slate-900 mb-4 italic">2. Tipologia di Dati Raccolti</h3>
            <p>Raccogliamo i seguenti dati necessari all'erogazione dei nostri servizi automotive:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>Dati Identificativi:</strong> Nome, cognome, codice fiscale (per demolizioni e vendite).</li>
              <li><strong>Dati di Contatto:</strong> Numero di telefono (anche via WhatsApp), indirizzo email.</li>
              <li><strong>Dati del Veicolo:</strong> Targa, numero di telaio (VIN), foto dello stato d'uso del veicolo.</li>
              <li><strong>Dati di Navigazione:</strong> Indirizzo IP, cookie tecnici e di analisi.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-black uppercase tracking-tight text-slate-900 mb-4 italic">3. Finalità del Trattamento</h3>
            <p>I tuoi dati sono trattati esclusivamente per:</p>
            <ol className="list-decimal pl-6 space-y-2 mt-4">
              <li><strong>Esecuzione di Obblighi Contrattuali:</strong> Gestione appuntamenti, vendita ricambi, contratti di noleggio e vendita auto.</li>
              <li><strong>Obblighi Legali (D.Lgs 209/03):</strong> Gestione delle pratiche di demolizione e rottamazione con aggiornamento al PRA.</li>
              <li><strong>Assistenza Stradale H24:</strong> Geolocalizzazione e contatto rapido per il recupero del veicolo.</li>
              <li><strong>Comunicazioni di Servizio:</strong> Invio di conferme appuntamento via SMS o WhatsApp.</li>
            </ol>
          </section>

          <section>
            <h3 className="text-xl font-black uppercase tracking-tight text-slate-900 mb-4 italic">4. Base Giuridica</h3>
            <p>
              Il trattamento si fonda sulla necessità di eseguire il contratto di cui l'interessato è parte, sull'adempimento di obblighi legali previsti dalla normativa automotive e, ove necessario, sul consenso esplicito per finalità di marketing.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-black uppercase tracking-tight text-slate-900 mb-4 italic">5. Conservazione dei Dati</h3>
            <p>
              I dati fiscali e relativi alle demolizioni sono conservati per un periodo di <strong>10 anni</strong> come previsto dalla legge. I dati di contatto per finalità di marketing sono conservati per un massimo di 24 mesi dall'ultimo contatto.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-black uppercase tracking-tight text-slate-900 mb-4 italic">6. Diritti dell'Interessato</h3>
            <p>Hai il diritto di richiedere in qualsiasi momento:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>L'accesso ai tuoi dati personali.</li>
              <li>La rettifica o la cancellazione dei dati (ove non in contrasto con obblighi legali).</li>
              <li>La limitazione del trattamento.</li>
              <li>La portabilità dei dati.</li>
            </ul>
            <p className="mt-6">
              Per esercitare tali diritti, inviare una comunicazione scritta a <span className="text-slate-900 font-bold">giudices33@gmail.com</span>.
            </p>
          </section>

          <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 mt-12">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest text-center">
              Ultimo aggiornamento: {new Date().toLocaleDateString('it-IT')} • Asiacar Service srls
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
