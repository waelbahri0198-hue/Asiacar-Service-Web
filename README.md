# Asiacar Service srls — Portale Automotive & CRM Lead Engine

Piattaforma web orientata alla conversione per **Asiacar Service srls** (Comiso, RG), progettata per trasformare il traffico locale in richieste commerciali tracciabili tramite **WhatsApp**, **Assistente AI conversazionale**, form rapidi e una **Dashboard CRM** integrata con sincronizzazione cloud (**Supabase**) e fallback locale (`localStorage`).

---

## Indice

- [Funzionalità Principali](#funzionalità-principali)
- [Architettura delle Pagine (`views/`)](#architettura-delle-pagine-views)
- [Componenti Chiave (`components/`)](#componenti-chiave-components)
- [Automazioni, Lead Pipeline & Notifiche](#automazioni-lead-pipeline--notifiche)
- [Sicurezza & Conformità GDPR](#sicurezza--conformità-gdpr)
- [Stack Tecnologico](#stack-tecnologico)
- [Struttura del Progetto](#struttura-del-progetto)
- [Configurazione Ambiente (`.env`)](#configurazione-ambiente-env)
- [Schema Database Supabase](#schema-database-supabase)
- [Avvio Locale & Deploy](#avvio-locale--deploy)

---

## Funzionalità Principali

- **Catalogo Ricambi con Ricerca Guidata (`SearchWizard`)**: filtro progressivo a 3 step (Anno di immatricolazione → Marca → Modello), filtro per categoria, ricerca testuale per denominazione e apertura contestuale dell'assistente AI per verificare compatibilità e disponibilità.
- **Protocollo Rottamazione & Demolizione Certificata**: flusso dedicato con riepilogo vantaggi legali (interruzione bollo, certificato di rottamazione, ritiro H24), workflow in 4 fasi, acquisizione rapida del numero di telefono e reindirizzamento diretto a WhatsApp.
- **Vetrina Auto Usate**: schede veicolo con carosello immagini, dati tecnici (anno, chilometraggio, alimentazione, dotazioni) e link WhatsApp precompilato per fissare appuntamenti in sede.
- **Flotta Noleggio Auto**: selezione veicoli con tariffa giornaliera, evidenziazione modello selezionato, form di prenotazione con pre-compilazione automatica e invio richiesta all'assistente AI.
- **Assistente AI Appuntamenti (`AIAppointmentAgent`)**: widget chat basato su `@google/genai` (`gemini-3-flash-preview`) con *Function Calling* (`saveAppointment`) per raccogliere Nome, Telefono, Servizio, Data e Ora, mostrare il riepilogo e registrare il lead nel CRM.
- **Editor Visuale AI per Ricambi (`AIImageEditor`)**: modulo basato su `gemini-2.5-flash-image` per ottimizzare o ricontestualizzare immagini di ricambi tramite prompt testuale.
- **CRM Operativo (`Dashboard`)**: area riservata protetta da PIN con KPI in tempo reale, filtri per stato della pipeline, note interne, chiamata diretta e follow-up WhatsApp precompilato con un click.
- **Conversione Multicanale**: pulsante WhatsApp flottante sempre visibile (`WhatsAppFloat`), link telefonico diretto *Emergenza H24* nella barra di navigazione e mappa Google Maps integrata nel footer.

---

## Architettura delle Pagine (`views/`)

| Vista | Chiave `Page` | Scopo |
| :--- | :--- | :--- |
| `views/Home.tsx` | `home` | Hero section ad alta conversione, brand europei supportati, griglia settori operativi e sezione recensioni clienti (`ReviewSection`). |
| `views/Ricambi.tsx` | `ricambi` | Magazzino ricambi filtrabile per anno/marca/modello (`SearchWizard`), categoria e parola chiave, con richiesta info via AI + salvataggio lead. |
| `views/Demolizione.tsx` | `demolizione` | Pagina servizio rottamazione certificata con acquisizione rapida contatto e avvio conversazione WhatsApp. |
| `views/AutoVendita.tsx` | `auto` | Catalogo vetture usate in vendita con scheda tecnica, accessori e CTA WhatsApp / telefonica dedicata. |
| `views/Noleggio.tsx` | `noleggio` | Vetrina flotta noleggio, servizi inclusi e modulo prenotazione integrato con registrazione lead e assistente AI. |
| `views/ChiSiamo.tsx` | `chisiamo` | Storia aziendale, focus su soccorso H24 e riciclo certificato, dati societari (P.IVA e sede a Comiso). |
| `views/Contatti.tsx` | `contatti` | Canali diretti (Telefono H24, WhatsApp Business) e form di richiesta rapida con registrazione lead e notifiche. |
| `views/PrivacyPolicy.tsx` | `privacy` | Informativa sul trattamento dei dati personali ai sensi dell'Art. 13 GDPR (Reg. UE 2016/679) e D.Lgs. 209/03. |
| `views/Dashboard.tsx` | `dashboard` | Pannello CRM riservato agli operatori per gestire i lead acquisiti da form, catalogo e chat AI. |

---

## Componenti Chiave (`components/`)

- `Navbar.tsx`: barra di navigazione fissa responsive con mega-menu per la sezione **Ricambi**, menu mobile e pulsante rosso diretto **Emergenza H24**.
- `Footer.tsx`: dati aziendali, mappa Google Maps incorporata (Comiso, RG), orari operativi, link rapidi, accesso alla **Privacy Policy** e collegamento discreto all'**Area Riservata** (`dashboard`).
- `SearchWizard.tsx`: wizard interattivo a 3 fasi (Anno → Marca → Modello) con barra di avanzamento.
- `AIAppointmentAgent.tsx`: agente conversazionale modale con suggerimenti rapidi (*chip*), estrazione strutturata dei dati appuntamento via tool `saveAppointment` e conferma finale verso il CRM.
- `AIImageEditor.tsx`: strumento di elaborazione immagini AI per preview ad alta definizione dei componenti.
- `ImageCarousel.tsx`: carosello immagini per schede ricambi, auto usate e veicoli a noleggio.
- `ReviewSection.tsx`: blocco *social proof* con valutazione media, contatori e testimonianze per servizio.
- `WhatsAppFloat.tsx`: pulsante flottante globale per apertura immediata di una chat WhatsApp precompilata.
- `SectionHeading.tsx` & `Logo.tsx`: intestazioni di sezione standardizzate e logo aziendale (variante chiara/scura).

---

## Automazioni, Lead Pipeline & Notifiche

Ogni richiesta generata dai form (`Contatti`, `Noleggio`, `Demolizione`), dal catalogo (`Ricambi`) o dalla chat (`AIAppointmentAgent`) viene gestita centralmente da `saveLead` in `App.tsx`:

1. **Sanitizzazione & Rate Limiting**: i campi vengono puliti con `sanitizeInput` e protetti contro invii ripetuti tramite `checkRateLimit` (massimo 15 lead/ora per client).
2. **Assegnazione Priorità Automatica**: i lead con servizio `Soccorso` o testo contenente `"urgente"` ricevono automaticamente priorità `Alta`.
3. **Salvataggio Dual-Layer (Offline-First)**:
   - Scrittura immediata su `localStorage` (`asiacar_leads`) per resilienza e velocità.
   - Sincronizzazione cloud asincrona su tabella `leads` di **Supabase** (`utils/supabase.ts`), con notifica visiva in UI.
4. **Notifiche Istantanee (`utils/notifications.ts`)**:
   - **EmailJS** (`sendEmailAutoResponder`): invia un'email di conferma automatica al cliente (se `email` è presente e le credenziali EmailJS sono configurate).
   - **Telegram Bot** (`sendOwnerNotification`): invia un avviso formattato in tempo reale al titolare con nome, telefono, email, servizio e dettagli della richiesta.
5. **Gestione Pipeline nel CRM (`views/Dashboard.tsx`)**:
   - Stati supportati: `nuovo` → `contattato` → `trattativa` → `chiuso` / `perso`.
   - Aggiornamento stato e note operative sincronizzato su Supabase (o `localStorage` in assenza di backend configurato).
   - Pulsante **Invia Follow-up WhatsApp** con messaggio personalizzato su nome cliente e servizio richiesto.

---

## Sicurezza & Conformità GDPR

Le utility in `utils/security.ts` implementano controlli client-side essenziali:
- `sanitizeInput`: rimozione di eventuali tag HTML per mitigare injection XSS nei campi testuali.
- `validateEmail` & `validatePhone`: validazione sintattica per email e numeri telefonici nazionali/internazionali.
- `checkRateLimit`: rate limiter basato su finestra temporale in `localStorage` per prevenire spam su form e chiamate AI.

> **Nota di sicurezza per la produzione**: l'autenticazione della `Dashboard` utilizza attualmente un PIN statico lato client (`SECRET_PIN` in `views/Dashboard.tsx`) e le variabili di integrazione vengono iniettate in fase di build da `vite.config.ts`. Prima del deploy pubblico in produzione si raccomanda di sostituire il PIN con **Supabase Auth** (con policy **RLS** sulla tabella `leads`) e spostare eventuali chiamate sensibili (Telegram Bot Token, Gemini API Key) dietro endpoint server-side o Edge Functions.

---

## Stack Tecnologico

- **Frontend**: React 19, TypeScript 5.7, Vite 6
- **Styling**: Tailwind CSS (via CDN in `index.html` + utility responsive mobile-first)
- **AI & Vision**: `@google/genai` (`gemini-3-flash-preview` per l'agente appuntamenti, `gemini-2.5-flash-image` per l'editor immagini)
- **Database & Cloud Sync**: `@supabase/supabase-js` con fallback automatico su `localStorage`
- **Notifiche**: EmailJS REST API + Telegram Bot API
- **Hosting / Routing SPA**: Vercel (`vercel.json` con rewrite su `/index.html`)

---

## Struttura del Progetto

```text
.
├── App.tsx                       # Router di stato, pipeline saveLead e trigger AI/notifiche
├── index.tsx                     # Entry point React
├── index.html                    # Configurazione SEO, OpenGraph, Tailwind e font Inter
├── metadata.json                 # Metadati applicazione e permessi (geolocation, camera, microphone)
├── types.ts                      # Interfacce TypeScript (Lead, SparePart, Car, RentalCar, Review, Page)
├── vite.config.ts                # Configurazione Vite e mapping variabili d'ambiente
├── vercel.json                   # Rewrite rules per Single Page Application su Vercel
├── data/
│   └── mockData.ts               # Catalogo iniziale ricambi (SPARE_PARTS), auto usate (CARS) e noleggio (RENTALS)
├── components/
│   ├── AIAppointmentAgent.tsx    # Chat AI con Function Calling per prenotazioni e cattura lead
│   ├── AIImageEditor.tsx         # Editor immagini AI per schede ricambi
│   ├── Footer.tsx                # Footer con mappa Google Maps, orari e link rapidi
│   ├── ImageCarousel.tsx         # Slider immagini per prodotti e veicoli
│   ├── Logo.tsx                  # Brand mark Asiacar Service
│   ├── Navbar.tsx                # Header fisso con Mega Menu Ricambi e CTA Emergenza H24
│   ├── ReviewSection.tsx         # Sezione recensioni clienti e KPI di fiducia
│   ├── SearchWizard.tsx          # Wizard a 3 step per filtraggio veicolo (Anno/Marca/Modello)
│   ├── SectionHeading.tsx        # Intestazioni modulari
│   └── WhatsAppFloat.tsx         # CTA flottante WhatsApp Business
├── views/
│   ├── Home.tsx
│   ├── Ricambi.tsx
│   ├── Demolizione.tsx
│   ├── AutoVendita.tsx
│   ├── Noleggio.tsx
│   ├── ChiSiamo.tsx
│   ├── Contatti.tsx
│   ├── PrivacyPolicy.tsx
│   └── Dashboard.tsx             # CRM Lead Manager
└── utils/
    ├── notifications.ts          # Auto-responder EmailJS e alert Telegram
    ├── security.ts               # Sanitizzazione input, validazioni e rate limiter
    └── supabase.ts               # Client Supabase e helper syncLeadToCloud
```

---

## Configurazione Ambiente (`.env`)

Crea un file `.env` nella root del progetto (non committarlo su Git) valorizzando le variabili gestite in `vite.config.ts`:

```env
# Google Gemini API (richiesta da AIAppointmentAgent e AIImageEditor)
API_KEY=your_gemini_api_key

# Supabase (opzionale: se assente, il CRM utilizza localStorage)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_supabase_anon_key

# EmailJS (opzionale: conferma automatica via email al cliente)
EMAILJS_SERVICE_ID=your_service_id
EMAILJS_TEMPLATE_ID=your_template_id
EMAILJS_PUBLIC_KEY=your_public_key

# Telegram Bot (opzionale: notifica istantanea al titolare per ogni nuovo lead)
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id
```

---

## Schema Database Supabase

Se utilizzi **Supabase** per la persistenza cloud, crea la tabella `leads` coerente con `utils/supabase.ts` e `views/Dashboard.tsx`:

```sql
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null,
  phone_number text not null,
  email text,
  service_type text not null,
  source text default 'Sito',
  details text,
  status text not null default 'nuovo',
  priority text not null default 'Media',
  notes text
);
```

---

## Avvio Locale & Deploy

### Requisiti
- Node.js 20+
- npm (oppure Bun)

### Installazione e Sviluppo

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo Vite
npm run dev
```

### Build di Produzione

```bash
# Verifica TypeScript e build bundle in /dist
npm run build

# Anteprima locale della build
npm run preview
```

### Deploy su Vercel
Il file `vercel.json` include già la configurazione di rewrite `/(.*) -> /index.html`. È sufficiente collegare il repository su Vercel, impostare le variabili d'ambiente sopra indicate nelle impostazioni del progetto ed eseguire il deploy con comando di build `npm run build` e output directory `dist`.
