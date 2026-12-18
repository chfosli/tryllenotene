# Tryllenotene 🦉🎵

Et magisk, Harry Potter-inspirert klarinett-notespill bygget for nettbrett!

## Funksjoner
- **10 verdener (45 nivåer):** Starter helt enkelt med `E, D, C` og vokser opp gjennom `C–G`, `A–B`, over kneika (`C2–G2`), fortegn og faste fortegn (1–3 kryss/b-er og oppløsningstegn `♮`), dype klarinett-toner (`Lav B–E`), høye hjelpelinjer (`A2–C3`) og altissimo (`C#3–E3`) + enharmoniske tvillingtoner.
- **Uglepost-pergament:** Hver nye note eller musikkregel forklares først med barnevennlige norske huskeregler, klarinett-greptabell, lyd og trygg prøverunde.
- **Klarinett-tilpasset:** Støtte for både **B/B♭** (standard) og **H/B**, samt **Bb-klarinett**-transponering (klinger én hel tone dypere enn skrevet) eller konsertstemt C.
- **Gamification:** Stjerner, stjernemynter, ugle-garderobe, klistremerkebok, øvingsflamme med magisk skjold, adaptiv øving (*Trylle-nøtter*), *Eget øvingsrom («Tryllebrygg»)*, valgfri 60-sekunders *Lynrunde* og *Foreldrehjørne*.
- **Sky-lagring i Supabase:** Enkel 4-symbolkode uten e-post, automatisk husking på nettbrettet og synkronisering på tvers av enheter.

## Utvikling lokalt
```bash
npm install
npm run dev
```

Miljøvariabler (`.env.local`):
```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
```
