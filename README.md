# Taskflow

Taskflow è una web app di gestione attività personali costruita con Next.js 16,
React 19, Tailwind CSS v4, Prisma 7 e Better Auth.

Demo: <https://ytaskflow.netlify.app/>

## Funzionalità

- Registrazione, login e sessioni protette con Better Auth
- Dashboard personale
- Gestione attività con priorità, filtri, modifica inline e statistiche di progresso
- Calendario interattivo con viste mese, settimana, giorno e agenda
- Tema chiaro/scuro con preferenza salvata
- Attività ed eventi salvati nel `localStorage` del browser, isolati per utente

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components, Partial Prefetching)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Prisma 7** + `@prisma/adapter-pg` su PostgreSQL (Neon)
- **Better Auth 1.7**
- **FullCalendar 6**

## Avvio locale

```bash
cd my-app
npm install
npm run dev
```

L'app è disponibile su <http://localhost:3000>. Le variabili d'ambiente
richieste e i dettagli tecnici sono descritti in [`my-app/README.md`](my-app/README.md).

## Script

Eseguire dalla cartella `my-app`:

```bash
npm run dev        # Sviluppo
npm run build      # Build di produzione
npm run start      # Server di produzione
npm run typecheck  # Controllo tipi TypeScript
npm run lint       # ESLint
npm test           # Test unitari
```

## Deploy

Il deploy è configurato su Netlify tramite [`netlify.toml`](netlify.toml).
