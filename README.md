NEXUS — Agenzia Digitale

Un sito web moderno e responsive per un'agenzia digitale, sviluppato con React, Vite e Supabase. NEXUS è un progetto portfolio pensato per dimostrare competenze nello sviluppo frontend e full-stack, nella progettazione di interfacce interattive e nell'integrazione di servizi backend.

🌐 **Demo online:** [nexus-nine-mauve-53.vercel.app](https://nexus-nine-mauve-53.vercel.app/)

## Panoramica

NEXUS è il sito di un'agenzia digitale fittizia, progettato per combinare un'identità visiva moderna, animazioni e funzionalità web concrete.

Il progetto integra un'interfaccia responsive, autenticazione degli utenti, dashboard privata e gestione dei profili, connessi a un backend Supabase.

## Funzionalità

- Interfaccia moderna e responsive.
- Elementi visivi animati e componenti interattivi.
- Supporto multilingua italiano e inglese.
- Registrazione utenti e conferma tramite email.
- Accesso e disconnessione degli utenti.
- Dashboard privata protetta.
- Creazione e gestione dei profili utente.
- Salvataggio persistente dei dati tramite Supabase.
- Modulo di contatto.
- Layout ottimizzato per desktop e dispositivi mobili.

## Tecnologie utilizzate

| Tecnologia | Utilizzo |
|---|---|
| React | Sviluppo frontend |
| Vite | Ambiente di sviluppo e build |
| JavaScript | Logica applicativa |
| CSS / Tailwind CSS | Stile e responsive design |
| Framer Motion | Animazioni e transizioni |
| Supabase | Backend e autenticazione |
| PostgreSQL | Database relazionale |
| Vercel | Hosting e deployment |
| GitHub | Versionamento del codice |

## Struttura del progetto

```text
nexus/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── contexts/
│   └── ...
├── supabase/
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## Installazione e avvio

### 1. Clonare il repository

```bash
git clone https://github.com/jjoestar00/nexus.git
cd nexus
```

### 2. Installare le dipendenze

```bash
npm install
```

### 3. Configurare le variabili d'ambiente

Creare un file `.env.local` nella cartella principale:

```env
VITE_SUPABASE_URL=URL_DEL_PROGETTO_SUPABASE
VITE_SUPABASE_ANON_KEY=CHIAVE_PUBLISHABLE_SUPABASE
```

Sostituire i valori di esempio con le credenziali del proprio progetto Supabase.

**Sicurezza:** non caricare mai su GitHub file contenenti credenziali private, chiavi Service Role o il file `.env.local`.

### 4. Avviare il server di sviluppo

```bash
npm run dev
```

### 5. Creare la build di produzione

```bash
npm run build
```

## Backend e database

NEXUS utilizza Supabase per la gestione delle funzionalità backend:

- Autenticazione e gestione degli account.
- Conferma degli indirizzi email.
- Gestione dei profili utente.
- Database PostgreSQL.
- Protezione dei dati tramite Row Level Security (RLS).

## Deployment

Il progetto è pubblicato tramite **Vercel**, collegato al repository GitHub per la gestione del codice e la distribuzione degli aggiornamenti.

## Obiettivi del progetto

NEXUS nasce con l'obiettivo di mettere in pratica e dimostrare competenze in:

- Sviluppo frontend moderno con React.
- Architettura basata su componenti.
- Progettazione di interfacce responsive.
- Integrazione tra frontend e backend.
- Implementazione di sistemi di autenticazione.
- Gestione di database relazionali.
- Pubblicazione e deployment di applicazioni web.

## Autore

**Joshua Negri**

Frontend & Full-Stack Web Development

---

*Progettato e sviluppato con React, Supabase e passione per il digitale.*
