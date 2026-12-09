# LayerCost — Task

**Stato:** v1.0.0 rilasciata (fasi 0–4); fase 5 chiusa; EVO-7, rifiniture post-EVO-7 (ADR-0032), catalogo stampanti (ADR-0033) e lista stampanti compatta distribuiti e verificati in produzione; **EVO-2 (ADR-0027) distribuito e attivo in produzione il 03/11/2026** (PR #62, squash `e50c719`; operazioni cloud chiuse, runbook §16.3); **EVO-8 console admin (ADR-0034) implementata, distribuita e attiva in produzione il 04/11/2026** (PR #63, squash `8cfe37c`, build `index-D6ixFw48.js` / `index-DMAw7o4c.css`; operazioni chiuse, runbook §17.2); **EVO-9 landing inglese `/en` chiusa il 05/11/2026** (ADR-0035: `/en/` pre-renderizzata con hreflang, boot inglese dal path, budget HTML EN, sitemap alternati); **EVO-10 seed localizzati chiusi il 05/11/2026** (ADR-0036: tariffe, stampanti, materiali ed extra nascono nella lingua della sessione, ID e valori identici); **EVO-11 recupero password self-service implementata, mergiata (PR #68, `25ff483`) e attiva in produzione il 06/11/2026** (ADR-0037: link PKCE via SMTP Supabase Free, pagina `/#/reset-password` lazy, minimo password 12); CI verde; deploy Vercel live
**Repo:** https://github.com/doublelayerprints/layercost (privata)
**Data:** 2 novembre 2026
**Uso:** il coding agent prende il primo task non bloccato, rispetta le dipendenze, aggiorna lo stato e chiude solo quando i criteri di accettazione sono soddisfatti.

Legenda: `[ ]` da fare · `[~]` parziale/da verificare · `[x]` fatto · `[!]` bloccato

**Stato al 02/11/2026:** Fase 0–4 completata e rilasciata come **v1.0.0**. Fase 5 chiusa per **T5.3** (import `.3mf`), **T5.6** (interfaccia inglese), **T5.12** (export `.xlsx`), **T5.13–T5.22** (preventivi, card, preferenze, colore filamento, utile, vista cliente, composizione, sconti, card comprimibili e rinomina dal titolo) e **T5.4.0–T5.4.6** (sync cloud, workspace condiviso, operazioni e deploy). Il cloud è **live in produzione** su Supabase Free EU con due account owner e signup disabilitato. **EVO-1 — Google login** (ADR-0025) è mergiato (PR #24) e distribuito il 29/10/2026; **entrambi gli account hanno Google** (2 identità su 2). **EVO-3a — Richiedi accesso** (ADR-0026) è implementato, configurato con Formspree e distribuito il 29/10/2026 (PR #26, squash `125f0d5`): route lazy, form di produzione e test, notifica email verificata, i18n IT/EN, axe e budget 210 KB; submission reale e smoke verdi. Il limite dell’import `.3mf` è stato portato a **250 MiB compressi / 1 GiB decompressi** e distribuito il 29/10/2026 (PR #28, squash `338d693`). **EVO-5 — Landing page pubblica** (ADR-0029) è implementata e distribuita in produzione il 30/10/2026 (PR #30, squash `29b954b`; copy gratuita PR #32, squash `294c6f1`; top bar PR #34, squash `8d7d2e2`): route `/#/`, `/#/calculator` e `/#/welcome`, pre-render SEO, contenuti IT/EN, 249 unitari, 68 E2E, 42 screenshot e budget JS 218,2/230 KB, HTML 6,0/10 KB; smoke verde. **EVO-6 — Documentazione in-app e Suggerimenti** (ADR-0030) è implementata, configurata e **distribuita in produzione il 30/10/2026** (PR #36, squash `ec321fb`, build `index-BE8ZeH6G.js` / `index-VqC-Ge2M.css`): guida a dieci sezioni con indice e link diretti, screenshot reali, form Formspree separato con env locale/Vercel, Restrict to Domain e submission di test verificata; budget iniziale 220,2/230 KB. Restano submission di produzione e pulizia di quella di test: **chiuse il 02/11/2026** (submission di produzione eseguita, submission di test cancellate). **T5.22 — Rinomina del preventivo dal titolo** è chiuso e distribuito in produzione il 30/10/2026 (PR #42, squash `f48097b`): titolo con sottolineatura viola e click-to-edit, input senza focus ring né selezione automatica, Invio/blur/Esc e campo duplicato rimosso dalla card Preventivo; smoke e verifica reale verdi. **EVO-7 — Nomi visibili e tag attività dei preventivi** (ADR-0031) è implementato, distribuito e verificato in produzione il 31/10/2026 (PR #50, squash `ce8c207`, build `index-C3vr3Bvd.js` / `index-bKgv1cL8.css`): tabella `profiles`, nome visibile in Impostazioni → Profilo, tag creatore/ultima modifica nella lista, nomi nel dettaglio, 17 pgTAP profili (91 totali), 297 unitari e 5 E2E sync verdi; migrazione applicata dopo backup verificato, smoke e verifica reale con due account, cleanup completo. Prossimo: **EVO-2 — tetti utenti e preventivi** (ADR-0027, spec in `docs/planning/evo-2-user-quote-caps.md`; signup aperto a tetto numerico 1000, ritiro di Richiedi accesso, EVO-3b assorbita); EVO-4 (multi-workspace, ADR-0028) è già distribuito. → **implementato il 03/11/2026**, vedi aggiornamento sotto. Le prove manuali Safari/VoiceOver sono state eseguite il 02/11/2026; restano facoltative stampa fisica e NVDA. Le 42 baseline visive (36 app + 6 landing) sono state verificate su Linux; le baseline app sono state rigenerate per EVO-6 e per la select ADR-0032.

**Aggiornamento 3/11/2026 — EVO-2 implementato:** signup aperto a tetto numerico 1000 con Auth Hook Postgres `before-user-created` (auto-confirm email + Google invariato), `workspace_limits` con 20 membri e 500 preventivi per workspace, trigger con advisory lock come fonte di verità, RPC `workspace_usage`, pre-check di `create_invite`/`redeem_invite` letto dai limiti, modalità Accedi/Registrati nella login, righe “Membri x/20” e “Preventivi x/500” in Impostazioni → Spazio e ritiro definitivo della pagina “Richiedi accesso” (ADR-0026 superseded; EVO-3b assorbita). Migrazione unica `20261102120000_signup_cap_and_workspace_limits.sql`; `supabase/config.toml` locale con signup e hook collegati. Verifiche: 114 pgTAP (+23 sui tetti), 296 unitari (−17 access, +3 mapping), 91 E2E (68 passati, 23 saltati) più 1 senza endpoint con signup E2E e tetto preventivi via SQL locale, parità i18n 1346, budget 235,1/236 KB iniziali e 302,5/350 KB totali senza aumenti. Nessuna modifica a formule, `engineVersion`, snapshot, schema locale v4 o seed. Restano le operazioni manuali post-merge: PR/preview/merge, backup di produzione, migrazione, config dashboard (hook + Email signup + Confirm email OFF), rimozione `VITE_ACCESS_REQUEST_ENDPOINT` da Vercel e verifica con account di prova (runbook §16.3).

**Aggiornamento 2/11/2026:** le rifiniture post-EVO-7 sono distribuite in produzione (select in stile applicazione ADR-0032, tag audit come colonne #54, nomi lunghi nelle card #55, fix del ripristino route; build `index-CQ3fLr-I.js` / `index-Cmj_upjM.css`). Verifiche: 298 unitari, 90 E2E (68 passati, 22 saltati) più 2 nello stato senza endpoint, budget 232,2/236 KB iniziali e 299,5/350 KB totali. Le verifiche manuali Safari/VoiceOver, la misura dell'import `.3mf` da 150–250 MB, il confronto di `prediction` con una stampa reale e il feedback sui valori di seed sono stati chiusi; `prediction` e i valori di seed sono stati confermati. Il catalogo stampanti (ADR-0033) è distribuito in produzione il 02/11/2026 (PR #57, squash `7eec156`, build `index-qC6ZIM_A.js` / `index-BJQMHja1.css`), con preview verificata a 375 e 1440 px e produzione pubblica verificata. La lista stampanti compatta è distribuita in produzione il 02/11/2026 (PR #59, squash `8b07085`, build `index-BjqdEKE_.js` / `index--nSacJA8.css`), con preview e produzione verificate a 375, 768 e 1440 px. Restano EVO-2 (tetti utenti/preventivi, ADR-0027), EVO-3b (allowlist/Auth Hook) e i follow-up visual/feedback. → **EVO-2 implementata il 03/11/2026; EVO-3b assorbita**, vedi aggiornamento sotto.

---

## Definition of Done (globale)

Un task è chiuso solo se:

- [ ] Il codice compila con TypeScript strict e non introduce `any`.
- [ ] I test nuovi/aggiornati passano; le formule nuove hanno casi di riferimento.
- [ ] `npm run check` è verde (typecheck + lint + test + build).
- [ ] La documentazione è aggiornata (`cost-model.md`, `data-model.md`, ADR, README) se il task cambia formule, schema o decisioni.
- [ ] `TASKS.md` è aggiornato con lo stato.
- [ ] Non ci sono regressioni nei test esistenti.
- [ ] Per task UI: verifica da tastiera, focus visibile, label, contrasto, layout a 375 px e 1440 px.
- [ ] Per task UI: preview Vercel verificata.
- [ ] Commit con messaggio Conventional Commits.
- [ ] Nessun dato utente viene cancellato o sovrascritto senza conferma.

**Regola speciale:** se cambia una formula, nello stesso commit cambiano `docs/domain/cost-model.md`, i golden test e `engineVersion`.

---

## Milestone

| Milestone           | Dopo   | Significato                                   |
| ------------------- | ------ | --------------------------------------------- |
| **M0 — Fondamenta** | Fase 0 | Repo, CI, docs, unità e arrotondamenti pronti |
| **M1 — Motore**     | Fase 1 | Costo e prezzo calcolabili e verificati       |
| **M2 — Dati**       | Fase 2 | Configurazione, persistenza, export/import    |
| **M3 — MVP**        | Fase 3 | App usabile e deployata                       |
| **M4 — v1.0**       | Fase 4 | UI rifinita con la skill di design            |

---

# Fase 0 — Fondamenta

## T0.1 — Scaffold del repository

**Dipende da:** —
**Stato:** `[x]`

- Inizializzare git, `.gitignore`, `.editorconfig`, `.nvmrc` (Node 22 LTS).
- Creare app Vite + React + TypeScript con nome pacchetto `layercost`.
- Configurare alias `@/` per `src/`.
- README stub con comandi base e nome LayerCost.

**Accettazione:** `npm run dev` e `npm run build` funzionano; nessun errore in console; struttura cartelle coerente con `PLAN.md`; il package si chiama `layercost`.

---

## T0.2 — Tooling qualità

**Dipende da:** T0.1
**Stato:** `[x]`

- oxlint + Prettier. Deviazione consapevole da ESLint, vedi ADR-0013.
- Vitest + `fast-check`.
- Playwright configurato e usato per 3 test E2E.
- Script: `dev`, `build`, `preview`, `typecheck`, `lint`, `format`, `test`, `test:e2e`, `check`.
- TypeScript strict + `noUncheckedIndexedAccess`.

**Accettazione:** `npm run check` esegue typecheck, lint, test e build; i test E2E passano su Chrome locale.

---

## T0.3 — CI GitHub Actions

**Dipende da:** T0.2
**Stato:** `[x]`

- Workflow su push e pull request.
- Node 22, cache npm, `npm ci`, `npm run check`.
- Job E2E con Playwright/Chromium.
- Upload degli artifact in caso di fallimento.

**Accettazione:** workflow verde su `doublelayerprints/layercost`; job `check` e `e2e` completati.

---

## T0.4 — Scheletro documentazione

**Dipende da:** T0.1
**Stato:** `[x]`

- Creare `README.md`, `AGENTS.md`, `PLAN.md`, `TASKS.md`, `CHANGELOG.md`.
- Creare l'albero `docs/` con i file elencati in `docs/README.md`.
- Ogni file ha titolo, scopo e sezioni minime; i contenuti normativi possono essere copiati dai file di piano.

**Accettazione:** tutti i link relativi funzionano; `AGENTS.md` è operativo; `cost-model.md` e `data-model.md` esistono.

---

## T0.5 — ADR iniziali

**Dipende da:** T0.4
**Stato:** `[x]`

- Trascrivere e accettare gli ADR 0001–0014 (12 dal piano + 2 deviazioni v0.1) in `docs/adr/`.
- Ogni ADR: contesto, decisione, alternative, conseguenze.

**Accettazione:** gli ADR sono in `docs/adr/`, numerati, linkati dall'indice; nessuna decisione importante resta solo nella chat.

---

## T0.6 — Unità e tipi di dominio

**Dipende da:** T0.2
**Stato:** `[x]`

- Branded types: `MicroEur`, `BasisPoints`, `Seconds`, `Centigrams`, `Watts`, `Wh`.
- Conversioni: euro ↔ µ€, percentuale ↔ bp, grammi ↔ cg, ore/minuti ↔ s, kWh ↔ Wh.
- Limiti di validazione da `docs/domain/cost-model.md`.

**Accettazione:** test di conversione, roundtrip e valori limite; nessun `any`; le conversioni non perdono precisione oltre l'unità dichiarata.

---

## T0.7 — Arrotondamenti e allocazione

**Dipende da:** T0.6
**Stato:** `[x]`

- `roundHalfUp`.
- `roundToStep` con modalità `up`, `nearest`, `down`.
- `allocateLargestRemainder(total, weights)` in µ€ e in centesimi.
- Helper per percentuali e basis point.

**Accettazione:** test per `.5`, passi, tie-break, somma esatta dell'allocazione, valori grandi senza overflow, guard esplicito che rifiuta i valori non sicuri.

---

# Fase 1 — Motore di calcolo

## T1.1 — Tipi del dominio

**Dipende da:** T0.6
**Stato:** `[x]`

- `Printer`, `Material`, `EnergyTariff`, `Extra`, `Settings`, `PrintLine`, `Quote`, `RateSnapshot`, `CostBreakdown`, `QuoteResult`.
- Nessun import da React, Zustand, Zod o browser.
- `now` e `id` iniettati.

**Accettazione:** i tipi compilano; `docs/domain/data-model.md` descrive ogni campo; un test importa il dominio in ambiente Node senza polyfill.

---

## T1.2 — Costo materiale

**Dipende da:** T1.1
**Stato:** `[x]`

- Multi-materiale per riga.
- Prezzo €/kg, grammi in cg.
- Materiale a 0 g ignorato.
- Somma grammi per validazione.

**Accettazione:** test con 1 e 2 materiali, 0 g, arrotondamento; G-06.

---

## T1.3 — Costo energia

**Dipende da:** T1.1
**Stato:** `[x]`

- Profilo potenza per famiglia con fallback al default.
- Regola multi-materiale: potenza massima, non somma.
- Tempo effettivo: maggiorazione + avvio.
- Override `energyOverrideWh` e `powerOverrideW`.
- Tariffa globale o override stampante, selezione per data.
- Nessun uso della potenza nominale.

**Accettazione:** test PLA/PETG/ABS, due materiali, entrambi gli override, tariffa storica, avvio; G-07, G-15; test esplicito che la nominale non è usata.

---

## T1.4 — Costo usura

**Dipende da:** T1.1
**Stato:** `[x]`

- Ammortamento con valore residuo e vita utile.
- Manutenzione €/h.
- Costo orario visualizzabile.
- Prezzo 0 → ammortamento 0 + warning.

**Accettazione:** test con residuo 0/20%, vita 1/3000 h, prezzo 0; nessun overflow ai limiti.

---

## T1.5 — Manodopera ed extra

**Dipende da:** T1.1
**Stato:** `[x]`

- Finitura per unità.
- Setup e design per lavoro.
- Extra per unità e per lavoro.
- Validazione: extra `perJob` non attaccabile a una riga.

**Accettazione:** test con tariffa 0 e >0; quantità >1; extra misti; G-08.

---

## T1.6 — Riserva guasti

**Dipende da:** T1.2–T1.5
**Stato:** `[x]`

- Formula `base × p / (1 − p)`.
- Gerarchia: override riga > massimo override materiale > globale.
- Base: materiale + energia + usura + manodopera di riga.
- p = 0 e p = 50%.

**Accettazione:** test G-04, G-05; la riserva non include extra e costi di lavoro; monotonia.

---

## T1.7 — Costo di riga

**Dipende da:** T1.2–T1.6
**Stato:** `[x]`

- Assemblaggio componenti.
- `directUnitCost`, `lineDirectCost`, breakdown con percentuali.
- Quantità.

**Accettazione:** G-01, G-08; la somma dei componenti coincide col totale al µ€; nessun `NaN`.

---

## T1.8 — Costo del preventivo e ripartizione

**Dipende da:** T1.7
**Stato:** `[x]`

- Totali diretti, costi fissi, costo totale.
- Ripartizione `proportional` e `equalPerUnit`.
- Resti più grandi, somma esatta.
- Costo pieno per riga e unitario.
- Fallback peso zero.

**Accettazione:** G-02, G-09, G-17; la somma delle quote è esattamente il totale; nessuna riga con costo negativo.

---

## T1.9 — Prezzo, sconto, IVA

**Dipende da:** T1.8
**Stato:** `[x]`

- Ricarico e margine.
- Sconto prima dell'arrotondamento.
- Arrotondamento al passo.
- IVA nessuna/esclusa/inclusa.
- Margine effettivo.
- Allocazione del prezzo alle righe in centesimi.

**Accettazione:** G-03, G-10–G-14; la somma dei prezzi di riga è esattamente il prezzo totale; margine 100% rifiutato.

---

## T1.10 — Golden case e property test

**Dipende da:** T1.9
**Stato:** `[x]`

- Fixture condivisi con `docs/domain/cost-model.md`.
- Tutti i casi G-01–G-18.
- Proprietà: monotonia, scala, prezzo ≥ costo, somme esatte, nessun valore non finito.

**Accettazione:** tutti i test verdi; i numeri negli esempi del doc coincidono al µ€; test massimi senza overflow; combinazioni estreme rifiutate con errore, non con numeri imprecisi.

---

## T1.11 — Snapshot e versione motore

**Dipende da:** T1.10
**Stato:** `[x]`

- `RateSnapshot` completo.
- `engineVersion` nel risultato.
- Funzione di ricalcolo: snapshot vs configurazione corrente.
- Policy: ricalcolo corrente solo su copia.

**Accettazione:** test che modifica tariffe e verifica l'invarianza del preventivo salvato; G-15, G-16.

---

# Fase 2 — Configurazione, persistenza, seed

## T2.1 — Seed iniziale

**Dipende da:** T1.1
**Stato:** `[x]`

- Kobra 3 e Kobra X con i dati di `PLAN.md`.
- Materiali, extra, impostazioni.
- Metadati `source`/`confidence` per le stime.
- Nessun valore economico hardcoded nel motore.

**Accettazione:** il seed carica; i valori sono modificabili; le stime sono marcate; `docs/domain/sources.md` cita le fonti.

---

## T2.2 — Schemi Zod

**Dipende da:** T1.1
**Stato:** `[x]`

- Schemi per ogni entità persistita e per l'export.
- Messaggi di errore chiari.
- Validazione ai confini: form, import, storage.

**Accettazione:** fixture validi/invalidi; un import con campo mancante è rifiutato con messaggio utile; il dominio non importa Zod.

---

## T2.3 — Repository locale

**Dipende da:** T2.2
**Stato:** `[x]`

- Interfaccia `DataRepository` astratta; in v1 è sincrona su localStorage, pronta per un adapter cloud.
- Adapter `localStorage`.
- Load/save/reset, gestione dati corrotti.
- Nessun accesso diretto a `localStorage` fuori da `data/`.

**Accettazione:** test di roundtrip; dati corrotti non bloccano l'app; reset richiede conferma.

---

## T2.4 — Migrazioni

**Dipende da:** T2.3
**Stato:** `[x]` — chiuso su indicazione del committente (26/10/2026)

**Nota:** la catena v1 → v2 → v3, il backup raw e i test di migrazione esistono; la vecchia nota “manca una catena versionata con fixture” non è più valida.

- `schemaVersion` e catena di migrazioni.
- Backup raw prima della migrazione.
- Migrazione fallita: dati originali intatti.
- Import di schema più nuovo: rifiutato.

**Accettazione:** fixture v1 migra; fixture rotta produce errore e backup; test di idempotenza. → coperta da `src/data/storage.test.ts` e chiusa su conferma del committente.

---

## T2.5 — Storico tariffe

**Dipende da:** T2.3
**Stato:** `[x]`

- `effectiveFrom`, selezione per data del preventivo.
- Override per stampante.
- Nuova tariffa non modifica i preventivi salvati.
- UI/state per aggiungere, modificare, archiviare una tariffa.

**Accettazione:** G-15; data backdated; tariffa mancante → errore chiaro.

---

## T2.6 — Impostazioni

**Dipende da:** T2.3
**Stato:** `[x]`

- Form per manodopera, guasti, maggiorazione tempo, prezzo, arrotondamento, IVA, ripartizione.
- Anteprima dell'effetto sui numeri.
- Persistenza e validazione.

**Accettazione:** ogni modifica persiste al reload; i valori invalidi sono bloccati; nessun campo economico hardcoded.

---

## T2.7 — CRUD stampanti

**Dipende da:** T2.3
**Stato:** `[x]`

- Creazione, modifica, archiviazione.
- Profili potenza per famiglia, default, avvio.
- Prezzo, residuo, vita, manutenzione, tariffa override.
- Anteprima costo orario.

**Accettazione:** non si cancella una stampante referenziata; le archiviate non compaiono nelle nuove righe; i preventivi storici funzionano.

---

## T2.8 — CRUD materiali

**Dipende da:** T2.3
**Stato:** `[x]`

- Creazione, modifica, archiviazione.
- Prezzo al kg + peso netto informativo; la UI mostra la formula per ricavare il prezzo dalla bobina.
- Famiglia, fornitore, colore, override guasti.
- Prezzo al grammo visualizzato.

**Accettazione:** conversione corretta; materiale archiviato non selezionabile; snapshot storici ok.

---

## T2.9 — CRUD extra

**Dipende da:** T2.3
**Stato:** `[x]`

- Creazione, modifica, archiviazione.
- Unità `perUnit`/`perJob`, categoria.
- Importo in €.

**Accettazione:** un extra per lavoro non è attaccabile a una riga; archiviazione sicura.

---

## T2.10 — Export/import JSON

**Dipende da:** T2.3, T2.4
**Stato:** `[x]`

- Download con nome `layercost-backup-YYYY-MM-DD.json`.
- Upload, validazione, migrazione, conferma.
- Backup automatico dei dati correnti prima della sostituzione.
- Nessuna scrittura parziale.

**Accettazione:** roundtrip esatto; file invalido rifiutato; dati correnti intatti in caso di errore.

---

## T2.11 — Reset e dati demo

**Dipende da:** T2.10
**Stato:** `[x]`

- Reset ai seed con doppia conferma.
- Eventuale preventivo demo per il primo avvio.
- Export obbligatorio consigliato prima del reset.

**Accettazione:** reset funziona; nessun dato residuo; test.

---

## T2.12 — Wizard iniziale

**Dipende da:** T2.1, T2.6, T2.7, T2.8
**Stato:** `[x]` — chiuso su indicazione del committente (26/10/2026)

**Nota:** Implementata come checklist di primo avvio nella dashboard, non come wizard multi-step; questa è la forma accettata.

- Passi: tariffa, stampanti (prezzo/vita), materiali (prezzo), preferenze prezzo.
- Valori stimati evidenziati.
- Può essere saltato; banner persistente finché i dati critici non sono confermati.

**Accettazione:** i valori salvati sono quelli del wizard; skip non corrompe nulla; il banner scompare dopo la conferma. → chiusa su conferma del committente.

---

# Fase 3 — UI funzionale

## T3.1 — Shell e routing

**Dipende da:** T2.3
**Stato:** `[x]`

- `HashRouter`, layout, navigazione.
- Route: calcolatore, preventivi, stampanti, materiali, tariffe, extra, impostazioni, confronto, share.
- Pagina 404.

**Accettazione:** i link funzionano su hosting statico; refresh e link diretto ok; nessun rewrite server.

---

## T3.2 — Calcolatore singola riga

**Dipende da:** T1.11, T2.7, T2.8
**Stato:** `[x]`

- Selezione stampante.
- Materiali multipli con grammi.
- Tempo, quantità, finitura.
- Override kWh, potenza, guasti.
- Validazione e messaggi.

**Accettazione:** risultato live; errori associati ai campi; inserimento da tastiera; nessun valore non finito.

---

## T3.3 — Lotto

**Dipende da:** T3.2
**Stato:** `[x]`

- Aggiungi, duplica, rimuovi, riordina righe.
- Totali per riga e complessivi.
- Nessuna perdita di stato al riordino.

**Accettazione:** 10 righe gestibili; totali coerenti; duplicazione non condivide mutazioni.

---

## T3.4 — Pannello risultati

**Dipende da:** T3.2, T3.3
**Stato:** `[x]`

- Breakdown per componente.
- Percentuali, costo diretto, costo pieno, prezzo, margine effettivo.
- Formattazione it-IT.
- Evidenza delle voci stimate.

**Accettazione:** coincide col motore; nessun `NaN`; leggibile a 375 px.

---

## T3.5 — Preventivi

**Dipende da:** T3.4
**Stato:** `[x]`

- Salva, apri, duplica, archivia.
- Banner snapshot.
- "Aggiorna ai prezzi correnti" crea una copia.
- Modifica di un preventivo salvato: solo su copia.

**Accettazione:** G-15/G-16 in UI; reload identico; nessun preventivo storico alterato.

---

## T3.6 — Storico e ricerca

**Dipende da:** T3.5
**Stato:** `[x]`

- Lista con data, nome, totale, stato.
- Ricerca per nome.
- Dettaglio, duplicazione, archiviazione.
- Empty state.

**Accettazione:** funziona con 100 preventivi; nessun link rotto; cancellazione solo se non referenziato.

---

## T3.7 — Link condivisibile

**Dipende da:** T3.5
**Stato:** `[x]`

- Compressione con `lz-string`.
- Route read-only.
- Import nel proprio archivio.
- Gestione link invalido/troncato.

**Accettazione:** roundtrip; il link contiene solo il preventivo, non tutta la configurazione; messaggio chiaro se invalido.

---

## T3.8 — Stampa/PDF

**Dipende da:** T3.4
**Stato:** `[x]`

**Nota:** Stylesheet di stampa rifatto in T4.4; PDF A4 verificato su Chromium (`@page` 14 mm, stack in grigi, totali, note) e stampa verificata sull'engine WebKit con `@media print`. La release 1.0 include un test che genera il PDF partendo dal tema scuro e controlla i token chiari. Resta consigliata una prova manuale su una stampante fisica e su Safari reale.

- Stylesheet di stampa A4.
- Intestazione, data, righe, breakdown, totali, note.
- Nessun elemento di navigazione.

**Accettazione:** stampa leggibile; i totali coincidono; funziona da Chrome e Safari.

---

## T3.9 — Confronto stampanti

**Dipende da:** T3.2
**Stato:** `[x]`

- Duplica una riga su un'altra stampante.
- Delta costo e prezzo.
- Evidenza della stampante più conveniente.
- Nessuna mutazione dell'originale.

**Accettazione:** numeri corretti; il delta usa lo stesso tempo e gli stessi grammi; UI chiara.

---

## T3.10 — E2E del flusso critico

**Dipende da:** T2.12, T3.5–T3.9
**Stato:** `[x]`

- Configura stampante e materiale.
- Crea 3 righe.
- Salva, ricarica, esporta, reimporta.
- Apri link condiviso.
- Genera PDF (smoke test).

**Accettazione:** Playwright verde in CI; test stabile; nessun dato di test residuo.

---

## T3.11 — Accessibilità baseline

**Dipende da:** T3.2–T3.9
**Stato:** `[x]`

**Nota:** Label, focus, contrasto e struttura presenti; T4.4 ha verificato skip link, Esc sul dialogo, focus restituito e nessun overflow a 390 px. La release 1.0 aggiunge `@axe-core/playwright`: 25 scansioni su tutte le route in tema chiaro e scuro, menu mobile e modali inclusi, con **0 violazioni** WCAG 2.0/2.1/2.2 AA. Corretto l'unico difetto trovato: le tabelle con scroll orizzontale ora hanno `role="region"`, nome accessibile e `tabIndex={0}`. VoiceOver è stato provato il 02/11/2026; resta consigliata una prova con NVDA.

- Label, `aria-describedby` per errori, focus visibile.
- Navigazione da tastiera.
- Contrasto.
- `axe` sulle schermate principali.

**Accettazione:** nessun errore critico axe; percorso completo da tastiera; ordine di focus sensato.

---

## T3.12 — Responsive baseline

**Dipende da:** T3.2–T3.9
**Stato:** `[x]`

**Nota:** Layout verificato a 375, 768 e 1440 px con screenshot e nessuno scroll orizzontale a 390 px su tutte le route. La release 1.0 aggiunge `tests/e2e/visual.spec.ts`: 15 screenshot di regressione a 1440/768/390 px su calcolatore, dettaglio, preventivi, materiali e impostazioni, con baseline generate su Linux in CI. I test visuali sono saltati su macOS perché il rendering dei font differisce; le baseline si rigenerano con il workflow `visual-baselines.yml`.

- Layout a 375, 768, 1440 px.
- Tabelle con scroll orizzontale controllato o card.
- Input numerici comodi su mobile.

**Accettazione:** nessuno scroll orizzontale indesiderato; azioni principali raggiungibili con il pollice; screenshot in PR.

---

# Fase 4 — UI design

## T4.1 — UI brief per la skill di design

**Dipende da:** M3
**Stato:** `[x]`

- Schermate, flussi, stati, dati, vincoli.
- Accessibility e responsive.
- Cosa non cambiare (dominio, formule, snapshot).
- Nessuna scelta di stile visivo.

**Accettazione:** brief approvato; la skill di design ha tutto il contesto senza leggere il codice.

---

## T4.2 — Direzioni di design

**Dipende da:** T4.1
**Stato:** `[x]`

- Due direzioni con la skill: **A — Strato** (`achromatic-ledger`) e **B — Commessa** (`framed-sheet`).
- Specifiche complete, palette, tipografia e wireframe in `docs/design/directions.md`.
- Scelta motivata: **A — Strato**; ADR-0015.
- Font self-hosted, base chiara, nessuna modifica a dominio, formule, snapshot o persistenza.

**Accettazione:** direzione scelta e registrata; niente redesign del dominio. Direzione A, ADR-0015, `docs/design/directions.md`.

---

## T4.3 — Design system

**Dipende da:** T4.2
**Stato:** `[x]`

- Token in `src/index.css`: colore, tipografia, raggi, ombre, focus, movimento e stampa.
- Font self-hosted **Archivo + Source Serif 4** (OFL 1.1, WOFF2, preload, `font-display: swap`).
- Componenti: Button, Card, Badge, Field, Input, Select, Textarea, Toggle, Alert, Modal, EmptyState, Stat, Price, PageHeader, InfoDot, Table, Tabs.
- Firma di prodotto: **CostStack** a quattro bande, con legenda accessibile e raggruppamento sotto il 3%.
- Shell e schermate migrate ai token senza cambiare la composizione; contrasto AA verificato; bordo campi a 3,45:1.
- Test: 21 unitari (5 sul raggruppamento delle bande) + 5 E2E (2 sul design system); `inspect.mjs --app` 0 FAIL, 1 WARN motivato (`tiny-text`). T4.4 porta i test a 29 e il gate a 0 FAIL, 1 WARN (`ragged-row`, rail sticky).

**Accettazione:** componenti documentati in `docs/design/design-system.md`; nessuna eccezione hardcoded nei componenti (restano solo le dimensioni `pt` della stampa e gli asset statici); test visuali di base verdi.

---

## T4.4 — Redesign schermate

**Dipende da:** T4.3
**Stato:** `[x]`

- Calcolatore, risultati, preventivi, anagrafiche, impostazioni, confronto, share.
- Dettagli in `docs/design/design-system.md` §8; wireframe in `docs/design/directions.md` §3.4 e §4.4.
- Calcolatore 7/12 + 5/12 con risultato sticky a ≥ 1024 px; stack e `Price` nel dettaglio e in stampa; tabelle mobile; una sola azione primaria per schermata.
- Responsive; dark mode aggiunta in T4.7 (ADR-0016).
- Eseguire il gate visivo `inspect.mjs --app` a 1440/768/390 e la critique.

**Nota:** applicata la direzione A a tutte le schermate; confronto rapido nel pannello risultato; stampa A4 rifinita. Corretto un difetto di visualizzazione dello stack con quantità > 1 (bande × quantità, importi in centesimi allocati) e l’arrotondamento dei centesimi in `formatCurrency`: nessun cambio a formule, `engineVersion`, snapshot o persistenza. Gate: `inspect.mjs --app` 0 FAIL, 1 WARN motivato (`ragged-row` sulla rail sticky); nessun overflow a 390 px; dialogo con Esc e focus restituito; PDF A4 verificato su Chrome. Critique in `docs/design/design-system.md` §8.2 (round 1 → 2, 8,2). Safari e axe restano in T3.8/T3.11. **Merge:** PR #1, squash `42e60b7`; deploy di produzione verificato il 24/10/2026 con lo stesso gate (0 FAIL, 1 WARN).

**Accettazione:** tutti i flussi funzionano; test E2E verdi; nessuna regressione nei calcoli. → 29 test unitari, 5 E2E, `npm run check` verde.

---

## T4.5 — Stati e rifiniture

**Dipende da:** T4.4
**Stato:** `[x]`

**Nota:** audit completo degli stati. **Bozza:** `draftHasContent` distingue una bozza vuota da una con lavoro; `NewDraftButton` chiede conferma con un `Modal` accessibile (Esc, focus restituito) prima di scartarla. La stessa conferma protegge “Duplica nel calcolatore” e “Aggiorna ai prezzi correnti”. **Eliminazioni:** preventivo e tariffa usano `Modal`, non `window.confirm`. **Successo:** alert “Preventivo salvato” al salvataggio e all’import di un link condiviso, dismissibile e non ripetuto al reload. **Vuoti:** azioni su ricerca preventivi senza risultati e confronto con meno di due stampanti attive. **Disabilitati:** l’ultima tariffa spiega perché non è eliminabile. **Microcopy:** la bozza si salva da sola ma entra nello storico solo con “Salva preventivo”; il preventivo non ricalcolabile indica “Duplica nel calcolatore”. Test: 42 unitari, 8 E2E; gate 0 FAIL, 1 WARN (`ragged-row`); nessun overflow a 390 px. **Merge:** PR #3, squash `759ed0f`; deploy di produzione verificato il 24/10/2026.

- Empty, loading, error, success, disabled, archived, unsaved changes.
- Movimento ridotto.
- Microcopy italiano.

**Accettazione:** nessun vicolo cieco; messaggi chiari; accessibilità mantenuta. → 42 test unitari, 8 E2E, `npm run check` verde.

---

## T4.6 — Review e release v1.0

**Dipende da:** T4.5
**Stato:** `[x]`

**Nota:** release **v1.0.0** del 24/10/2026. Verifiche: `npm run check` verde con budget del bundle (206 KB gzip su 350 KB); **18 E2E** (16 Chromium + 2 WebKit, 3 visual su CI); **25 scansioni axe** con 0 violazioni WCAG 2.2 AA; PDF A4 valido anche partendo dal tema scuro; nessuna richiesta esterna; gate visivo 0 FAIL/1 WARN motivato. Documentazione in `docs/engineering/release.md`, `CHANGELOG.md`, `STATUS.md`. Tag `v1.0.0` su `cc949b3` e deploy Vercel di produzione verificati il 24/10/2026. VoiceOver è stato provato il 02/11/2026; la prova su stampante fisica resta facoltativa.

- Review UX, accessibilità, performance, cross-browser.
- Checklist di release.
- Tag `v1.0.0` e deploy.

**Accettazione:** checklist completa; deploy Vercel; CHANGELOG aggiornato. → 42 unitari, 18 E2E, `npm run check` verde, produzione verificata.

---

## T4.7 — Dark mode

**Dipende da:** T4.4
**Stato:** `[x]`

**Nota:** anticipata rispetto alla v1 su richiesta del committente (ADR-0016, che supera il punto 6 di ADR-0015). Preferenza **Sistema / Chiaro / Scuro** in Impostazioni → Aspetto, salvata in `layercost:theme` fuori da `AppData`; palette grafite calda con token dedicati, scrim nero, stampa sempre chiara. Applicazione prima del primo render, sincronizzazione con `prefers-color-scheme` e `meta theme-color`. Nessun cambio a formule, `engineVersion`, snapshot o schema (resta v1). Test: 7 unitari, 1 E2E; gate visivo in tema scuro 0 FAIL, 1 WARN (`ragged-row`); contrasti AA verificati. **Merge:** PR #2, squash `a0960d3`; deploy di produzione verificato il 24/10/2026 con tema scuro persistito.

- Tema di sistema, chiaro e scuro.
- Persistenza della preferenza separata dai dati.
- Stampa sempre chiara.
- Contrasti e focus verificati in entrambi i temi.

**Accettazione:** la scelta persiste al reload; “Sistema” segue il dispositivo; nessun lampo di tema; stampa leggibile; nessuna regressione.

---

## T4.8 — Accento viola

**Dipende da:** T4.7
**Stato:** `[x]` — chiuso il 28/10/2026
**ADR:** 0021

**Nota:** l'accent unico di Strato passa dal blu al viola: `#5b21b6` nel tema chiaro e `#9d7bf5` nel tema scuro. Selezione e pill informativa seguono lo stesso tono; la favicon usa il viola chiaro. La barra dell'avviso “Completa i dati” nel riepilogo del calcolatore usa l'accent, mentre la pillola “Da completare” resta warning. Contrasti AA verificati; nessun cambio a formule, `engineVersion`, schema, snapshot o persistenza.

- Token aggiornati in `src/index.css`; favicon in `public/favicon.svg`.
- Avviso del riepilogo allineato all'accent in `SummaryPanel`.
- Test E2E dei token e dell'hover della barra “Aggiungi riga” aggiornati.
- Baseline visive Linux rigenerate in CI perché l'accent compare in tutte le schermate.

**Accettazione:** tema chiaro e scuro coerenti, focus e link leggibili, warning semantico invariato, `npm run check` verde, e2e aggiornati. → soddisfatta; baseline visive rigenerate, CI verde e deploy di produzione `index-C7Ct7znW.js` verificato.

---

# Fase 5 — Backlog

**Stato:** chiusa il 02/11/2026. T5.3, T5.6, T5.12, T5.13–T5.22 chiusi; **T5.4.0–T5.4.6 chiusi** (piano/ADR, refactor async, schema/RLS/mapper, auth email/password, sync/outbox/conflitti, workspace/runbook/audit, keep-alive, backup, CI database, budget e deploy). Il cloud è live in produzione; resta come follow-up opzionale la baseline visual delle schermate cloud. Piano completo in `docs/planning/t5.4-cloud-sync.md`, runbook in `docs/engineering/workspace-runbook.md`, backup in `docs/engineering/backup-restore.md`, riepilogo in `docs/planning/phase-5.md` §4. Ordine: **T5.3 → T5.6 → T5.12 → T5.13–T5.21 → T5.4**.

**Nota di scope (26/10/2026):** il committente ha indicato che T5.1, T5.2, T5.5 e T5.7–T5.11 sono fatte, non volute o svolte direttamente. Non sono più nel perimetro; restano **T5.4 sync** (richiesto) e **T5.12 export `.xlsx`** (chiuso).

## T5.0 — Piano fase 5

**Dipende da:** v1.0.0
**Stato:** `[x]`

**Nota:** creati `docs/planning/phase-5.md`, ADR-0017 (import `.3mf`), ADR-0018 (sync free, rimandato all’epoca) e ADR-0019 (inglese). Nessun codice. Le tre iniziative richieste dal committente sono documentate con scope, architettura, test, criteri di accettazione e stime. Il sync è stato richiesto il 26/10/2026 ed è stato implementato e distribuito con T5.4.

**Accettazione:** piano leggibile da una nuova sessione; ADR e fonti presenti; `TASKS.md`, `PLAN.md` e `STATUS.md` allineati.

## T5.1 — Magazzino bobine

**Stato:** chiuso/non in scope su indicazione del committente (26/10/2026).

Tracciare bobine acquistate, grammi residui, costo effettivo, avvisi di esaurimento.

## T5.2 — Actual vs estimated

**Stato:** chiuso/non in scope su indicazione del committente (26/10/2026).

Registrare tempo e filamento reali per stampa, confrontarli con le stime, suggerire calibrazioni.

## T5.3 — Import diretto da `.3mf`

**Dipende da:** ADR-0017, fixture reali
**Stato:** `[x]` — T5.3.1–T5.3.5 chiusi
**Piano:** `docs/planning/phase-5.md` §2

**Nota:** il `.3mf` è un archivio ZIP/OPC. Il percorso supportato è il file **già slicato** (`.gcode.3mf`) di Anycubic Slicer Next, OrcaSlicer o Bambu Studio: `Metadata/slice_info.config` contiene `prediction` in secondi e `used_g` per filamento. Un progetto non slicato non ha tempo/grammi affidabili e va rifiutato con un messaggio azionabile. Nessun upload, nessun cambio a formule o `engineVersion`, nessun supplemento AMS/ACE (ADR-0006). Le fixture verificate di T5.3.1 sono in `tests/fixtures/3mf/`.

Sottotask:

- **T5.3.1** — chiedere 2–3 file reali (Kobra 3 e Kobra X), verificare formato e campi, salvare fixture ridotte in `tests/fixtures/3mf/`. → **fatto** (vedi nota sotto).
- **T5.3.2** — parser ZIP/XML nel layer `data`, con limiti di sicurezza e Web Worker; normalizzazione a `ThreeMfSummary`. → **fatto** (vedi nota sotto).
- **T5.3.3** — mapping puro `ThreeMfSummary → PrintLine[]` nel dominio: tempo, grammi per tipo, stampante, piatti multipli. → **fatto** (vedi nota sotto).
- **T5.3.4** — UI “Importa .3mf”: drag & drop, anteprima piatti, mappatura stampante/materiale, conferma bozza, errori. → **fatto** (vedi nota sotto).
- **T5.3.5** — test unit/property/E2E/axe, documentazione e deploy. → **fatto** (vedi nota sotto).

**Accettazione:** da un `.gcode.3mf` valido si ottengono righe con tempo e grammi corretti, mappatura esplicita, preventivo salvabile; file non slicato/malformato gestito senza crash; nessuna richiesta di rete; `npm run check` verde. → soddisfatta il 26/10/2026.

### T5.3.1 — Fixture reali e verifica formato

**Stato:** `[x]`

**Nota:** chiuso il 26/10/2026. Non c'erano file Anycubic già slicati nei download; sono stati generati con **Anycubic Slicer Next 2.0.0.3** (build `20260904033713`) e i profili Kobra 3 / Kobra X, partendo dal modello `gancio_bacinella.3mf` e da un progetto multi-piatto. Fixture ridotte in `tests/fixtures/3mf/` con README e valori attesi: Kobra 3 (200 s, 1,46 g), Kobra X (513 s, 3,76 g), Kobra X a 2 piatti (6.069 s + 2.650 s), progetto non slicato da rifiutare.

**Esiti per il parser:** `prediction`, `weight` e `printer_model_id` sono `<metadata key=…>` annidati, non attributi; i filamenti usano attributi `used_g` / `used_m`; `printer_model` in `project_settings.config` è più affidabile di `printer_model_id`; un progetto non slicato può avere `slice_info.config` con il solo header. Un file Bambu Studio 01.10.02.73 è stato verificato localmente ma non committato per la licenza del modello. Dettagli in `docs/planning/phase-5.md` §2.2.1 e `tests/fixtures/3mf/README.md`.

**Accettazione:** fixture reali per Kobra 3 e Kobra X, verifica dei campi, fixture negativa non slicata, documentazione aggiornata. → soddisfatta; nessun codice di import.

### T5.3.2 — Parser ZIP/XML e `ThreeMfSummary`

**Stato:** `[x]`

**Nota:** chiuso il 26/10/2026. Implementati `src/data/three-mf/` (indice ZIP, estrazione sicura, XML, fallback G-code, worker) e `src/domain/three-mf.ts` (`ThreeMfSummary`, piatti, filamenti, avvisi). Dipendenze runtime: `fflate` 0.8.3 per ZIP/DEFLATE e `@xmldom/xmldom` nel Web Worker, dove `DOMParser` non è disponibile; nel thread principale resta il `DOMParser` nativo.

**Sicurezza:** 250 MiB compressi, 1 GiB decompresso totale, 10.000 entry, 100 piatti, 10 MB per metadato, 64 MB per fallback G-code; rifiutati cifratura, path traversal, ZIP64, duplicati e compressioni non supportate. DOCTYPE/ENTITY rifiutati. Nessun upload o chiamata di rete.

**Aggiornamento 29/10/2026:** limite compresso portato da 100 MiB a **250 MiB** e decompresso da 500 MiB a **1 GiB** per accettare un `.gcode.3mf` reale da 153 MB. Il messaggio `ARCHIVE_TOO_LARGE` mostra le soglie correnti. Test in `limits.test.ts` e `three-mf-messages.test.ts`; `npm run check` e gli 8 E2E di import verdi. Distribuito con la PR #28 (squash `338d693`); produzione `index-BR5hKjFi.js` / `index-G-eqO2lr.css`, smoke di produzione verde.

**Test:** 18 nuovi test in `src/data/three-mf/parse.test.ts` (60 unitari totali): fixture Kobra 3, Kobra X e multi-piatto, Bambu sintetico, progetto non slicato, XML/DOCTYPE, project_settings, pesi, materiali, fallback G-code, limiti, path traversal e cifratura. Il worker viene costruito da Vite in un chunk separato; il test browser arriva con l'E2E di T5.3.4.

**Accettazione:** parser locale con limiti, normalizzazione completa, errore azionabile per file non slicato/malformato, nessun cambio a formule/`engineVersion`/schema, `npm run check` verde. → soddisfatta.

### T5.3.3 — Mapping puro `ThreeMfSummary → PrintLine[]`

**Stato:** `[x]`

**Nota:** chiuso il 26/10/2026. Implementato `src/domain/three-mf-mapping.ts`:

- `proposeThreeMfMapping(summary, config)` propone stampante e materiali senza creare entità; match stampante `exact`/`contains`/`ambiguous`/`missing`, materiali per famiglia con `candidateIds` per le scelte ambigue;
- `mapThreeMfToLines(summary, mapping, config, idFactory)` produce una riga per piatto selezionato con quantità 1, tempo dello slicer, grammi in centigrammi e ID iniettati;
- i grammi si sommano solo quando più filamenti sono mappati sullo stesso materiale; filamenti a 0 g ignorati; stampanti/materiali archiviati rifiutati;
- nessun supplemento AMS/ACE, nessuna creazione automatica, nessun cambio a formule, `engineVersion`, schema o persistenza.

**Test:** 15 test in `src/domain/three-mf-mapping.test.ts` (unitari + property test su una riga per piatto, somma esatta e nessun supplemento); 75 unitari totali. La UI userà queste funzioni in T5.3.4.

**Accettazione:** mapping puro, proposte senza entità silenziose, righe valide per il motore, test unitari e property verdi. → soddisfatta.

### T5.3.4 — UI “Importa .3mf”

**Stato:** `[x]`

**Nota:** chiuso il 26/10/2026. Aggiunti:

- pulsante “Importa .3mf” nella testata del calcolatore e nella sezione Stampe;
- drag & drop sulla sezione Stampe, con overlay “Rilascia il file qui”;
- dialogo unico (niente modali annidati) con file/slicer, stampante, piatti selezionabili, tempo, grammi, filamenti, select materiali, avvisi e anteprima della mappatura;
- conferma “Aggiungi alla bozza / Sostituisci le righe / Indietro” quando `draftHasContent` è vero; l’import conserva nome, cliente, costi di lavoro e prezzo;
- azione store `importLines(lines, mode)` con append o replace;
- alert di caricamento, errore e successo; focus sulla prima riga importata;
- stato di import in corso con pulsanti disabilitati.

**Nota tecnica:** durante l’E2E è emerso che `DOMParser` non esiste nei Web Worker. Il worker usa `@xmldom/xmldom` (runtime), mentre il thread principale continua a usare `DOMParser` nativo. Il worker resta separato nel build Vite; budget aggiornato a 249 KB gzip totali su 350 KB.

**Test:** 8 E2E in `tests/e2e/import.spec.ts` (file input, drag & drop, multi-piatto, mappatura ambigua, conferma append/replace, errore non slicato, salvataggio/reload, overflow a 375 px) e una scansione axe aggiuntiva nel modale mobile scuro. Totale: 26 E2E, 26 scansioni axe, 75 unitari. `npm run check` e `npm run test:e2e` verdi; WebKit invariato.

**Accettazione:** import da UI senza richieste di rete, nessun modale annidato, focus e tastiera, 375/1440 px, tema chiaro/scuro, nessun cambio a formule/`engineVersion`/schema. → soddisfatta.

### T5.3.5 — Performance, visual, documentazione e deploy

**Stato:** `[x]`

**Nota:** chiuso il 26/10/2026.

- **Performance:** file reale esportato dallo slicer (`1026-1206-prova volpe_plate(01)_PLA_0.12_6h32m3s.gcode.3mf`, 22 MB compressi, 75 MB di G-code decompresso) con dialogo visibile in **915 ms** in produzione, 70,05 g, 6h 32m, PLA e Kobra 3. Archivio sintetico da 50 MB in **95–107 ms**; progetto non slicato `rayquaza+230.3mf` da 15 MB rifiutato in **100–102 ms**. Target < 3 s rispettato. Il file sintetico e il progetto non slicato non sono committati.
- **Visual:** aggiunti 3 screenshot del modale import (1440/768/390 px); totale 18 screenshot con baseline Linux rigenerate.
- **Test:** 75 unitari, 26 E2E, 26 scansioni axe, 0 violazioni. `npm run check` e `npm run test:e2e` verdi.
- **Deploy:** produzione https://layercost.vercel.app aggiornata con T5.3.4 e verificata a 1440/390 px con import reale (Kobra 3, 1,46 g, nessun errore console, nessun overflow). T5.3.5 non cambia il bundle applicativo.
- **Bambu:** il fixture reale resta opzionale; il percorso è coperto dal test sintetico con header `X-BBL-Client-Version` e `printer_model_id = C12`. Serve l’autorizzazione del modello o un modello neutro per committarlo.

**Accettazione:** performance sotto target, regressione visiva aggiornata, documentazione e deploy verificati; nessun cambio a formule/`engineVersion`/schema. → soddisfatta.

## T5.4 — Sincronizzazione cloud

**Dipende da:** ADR-0018, ADR-0024, T5.3, T5.6, T5.12
**Stato:** `[x]` — T5.4.0–T5.4.6 chiusi il 28/10/2026; cloud live in produzione
**Piano:** `docs/planning/t5.4-cloud-sync.md` (dettaglio task e operazioni), riepilogo in `docs/planning/phase-5.md` §4

**Nota:** il sync è opzionale, local-first e **solo su piano gratuito**. Decisioni del 28/10/2026 (ADR-0024): **Supabase Free** in regione EU, **email + password** con signup pubblico disabilitato e due utenti pre-creati, **workspace condiviso** con `workspace_members` e RLS, niente SMTP nella prima iterazione. Dati sincronizzati: configurazione e preventivi `saved`/`sent`/`completed`; bozza, tema, lingua e onboarding restano locali. Conflitti visibili, outbox offline, nessun realtime nella prima iterazione, backup prima del primo sync e `pg_dump` settimanale. Serve prima il refactor async di `DataRepository`/store.

Sottotask:

- **T5.4.0 — Decisioni e piano** `[x]` (28/10/2026): ADR-0024, piano operativo, allineamento di `TASKS.md`, `PLAN.md`, `STATUS.md`, `README.md`, `docs/README.md`, `docs/planning/phase-5.md`, `AGENTS.md` e indice ADR.
- **T5.4.1 — Refactor async del repository** `[x]` (28/10/2026): `DataRepository` asincrono, coda di scrittura serializzata, hydration asincrona con gate e stati `hydrating`/`hydrateError`, export/reset asincroni, test di contratto e di coda. 141 test unitari; `npm run check` verde con budget 225,1 KB JS / 226 KB.
- **T5.4.2 — Schema Supabase, RLS e trigger** `[x]` (28/10/2026): migrazione iniziale con 8 tabelle, RLS per membership, trigger di audit/immutabilità/ultimo owner, `keepalive`, tipi generati e mapper Zod; 21 test pgTAP RLS con due workspace e un utente esterno (22 dopo il cleanup admin di T5.4.4). `npm run db:test` verde.
- **T5.4.3 — Auth email/password** `[x]` (28/10/2026): client Supabase lazy, auth gateway/store, pagina `#/login`, logout con flush, banner sessione scaduta, sezione Sincronizzazione in Impostazioni, i18n, 11 test auth, 2 E2E auth con axe. `npm run test:e2e:auth` verde; 159 unitari totali (182 dopo T5.4.4).
- **T5.4.4 — Repository cloud, sync e conflitti** `[x]` (28/10/2026): gateway Supabase pull/push, cache cloud separata, import iniziale con backup, outbox persistita, scritture ottimistiche su `updated_at`, conflitti espliciti, indicatore e impostazioni sync. 182 unitari, 2 E2E sync, 22 pgTAP.
- **T5.4.5 — Workspace condiviso** `[x]` (28/10/2026): runbook in `docs/engineering/workspace-runbook.md`; entrambi gli owner vedono e modificano gli stessi preventivi; audit `created_by`/`updated_by` nel dettaglio (solo cloud, “te”/“un altro membro”); 33 pgTAP e 3 E2E sync, inclusi utente senza membership e workspace separato. EVO-7 ha poi sostituito “un altro membro” con il nome visibile.
- **T5.4.6 — Operazioni, test e deploy** `[x]` (28/10/2026): keep-alive, backup/restore, CI database, budget e **deploy di produzione chiusi**; baseline visual cloud come follow-up opzionale.

**Esito T5.4.5 (28/10/2026):**

- **Runbook:** `docs/engineering/workspace-runbook.md` copre progetto, utenti, membership, reset password, offboarding, audit, verifica RLS, troubleshooting e checklist. Nessuna password o chiave nel repository.
- **Accesso condiviso:** i due owner leggono e modificano gli stessi preventivi; pgTAP verifica la modifica incrociata e l’audit. Il dettaglio del preventivo mostra “Workspace condiviso” con creatore e ultima modifica, solo in modalità cloud.
- **Audit:** `Quote.createdBy`/`updatedBy` sono metadati opzionali mappati da `quotes.created_by`/`updated_by`; non entrano nello snapshot, non cambiano `engineVersion`, non vengono riscritti in update e sono rimossi dai link condivisi. Schema locale invariato v4.
- **Isolamento:** un utente senza membership non vede né inserisce preventivi; un owner di un altro workspace non vede né modifica quelli del workspace condiviso. 11 nuove asserzioni pgTAP (22 → 33) e 1 nuovo E2E sync (2 → 3), con axe sulle nuove schermate.
- **Test:** 185 unitari, 33 pgTAP, 3 E2E sync, 49 scansioni axe, 0 violazioni. `npm run check`, `npm run db:test`, `npm run test:e2e`, `npm run test:e2e:auth` e `npm run test:e2e:sync` verdi. Budget 202,3/205 KB iniziali con env, cloud lazy 53,5/80 KB, worker 37,6/40 KB, totale 267,1/350 KB.
- **Limite noto (superato da EVO-7):** l’audit UI non esponeva l’email; con due owner “un altro membro” identificava l’altra persona, con più membri serviva una directory o un nome visibile. EVO-7/ADR-0031 ha aggiunto `profiles`, il nome visibile e i tag nella lista.

**Esito T5.4.6 (28/10/2026):**

- **PR #20:** `check` 34s, `e2e` 2m06s, `database` 3m31s; mergiata con squash `1bf641e`. CI `main` verde in 3m25s.
- **CI database:** il job avvia Supabase locale, esegue `npm run db:test`, `npm run test:e2e:auth` e `npm run test:e2e:sync`; nessun segreto di produzione.
- **Backup/restore:** workflow settimanale `.github/workflows/backup.yml` con dump data-only `public` + `auth.users`/`auth.identities`, cifratura AES-256, checksum e artifact 30 giorni. Restore verificato su Supabase locale: 1 workspace, 1 utente, 1 membership, 1 settings, 1 preventivo. Procedura in `docs/engineering/backup-restore.md`; primo backup di produzione eseguito e verificato.
- **Keep-alive:** workflow giornaliero `.github/workflows/keepalive.yml` con secret `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY`, issue `[ops] Supabase keep-alive failed` e chiusura automatica al ripristino; prima esecuzione di produzione verde.
- **Budget:** 202,3/205 KB iniziali con env, 53,5/80 KB cloud lazy, 37,6/40 KB worker, 267,1/350 KB totali.
- **Deploy:** progetto Supabase `layercost-prod` (`jcxkfhjgstdgrjazlnpq`, `eu-central-1`), migrazioni applicate, signup disabilitato, workspace `ws-doublelayer`, due account `owner`. Produzione `index-D9pxS7o0.js` / `index-BPCFEMKa.css` all'epoca, cloud attivo, smoke test verde; EVO-1 ha poi portato la produzione a `index-BN8y8TA2.js` / `index-B2c8cUBY.css`.
- **Follow-up:** baseline visual cloud (login/sync/conflitto); E2E e axe già verdi.

**Accettazione:** due dispositivi vedono gli stessi dati; offline e conflitti gestiti senza perdita; RLS testata con due utenti; piano €0; export sempre disponibile; `npm run check`, E2E, axe e visual verdi; nessuna modifica a formule, `engineVersion` o snapshot.

## T5.5 — PWA/offline

**Stato:** chiuso/non in scope su indicazione del committente (26/10/2026).

Service worker, cache degli asset, promemoria backup.

## T5.6 — Interfaccia inglese

**Dipende da:** ADR-0019
**Stato:** `[x]` — T5.6.1–T5.6.5 chiusi
**Piano:** `docs/planning/phase-5.md` §3

**Nota:** italiano predefinito, inglese selezionabile. Dizionari tipizzati `src/i18n/{it,en}.ts`, `useI18n`, nessuna libreria runtime. Formattazione con `Intl`, inglese `en-GB` (EUR, metrico, `gg/mm/aaaa`). `Quote.locale` richiede la migrazione schema v1 → v2, con default `it` per i preventivi esistenti. Stampa e link condivisi usano la lingua del preventivo; l'interfaccia usa la preferenza del dispositivo. `layercost:locale` resta fuori da `AppData`.

Sottotask:

- **T5.6.1** — inventario delle stringhe e infrastruttura `i18n` con test di parità. → **fatto** (vedi nota sotto).
- **T5.6.2** — estrazione stringhe da schermate, errori, `aria-label`, stampa e guida. → **fatto** (vedi nota sotto).
- **T5.6.3** — formattazione locale e migrazione `Quote.locale` (schema v2). → **fatto** (vedi nota sotto).
- **T5.6.4** — selettore lingua, persistenza, `<html lang>`, stampa/link condivisi. → **fatto** (vedi nota sotto).
- **T5.6.5** — test E2E/axe/visual in inglese, documentazione e deploy. → **fatto** (vedi nota sotto).

**Accettazione:** tutte le schermate in inglese senza stringhe residue; italiano invariato; preferenza persistente; stampa/link nella lingua del preventivo; migrazione senza perdita dati; `npm run check` verde.

### T5.6.1 — Inventario e infrastruttura i18n

**Stato:** `[x]`

**Nota:** chiuso il 26/10/2026.

- `src/i18n/it.ts` — dizionario sorgente tipizzato; `src/i18n/en.ts` — stessa interfaccia `Messages`; una chiave mancante è un errore di typecheck.
- `src/i18n/index.ts` — `SUPPORTED_LOCALES`, `DEFAULT_LOCALE`, `INTL_LOCALES`, `translate`, `t`, `plural` con `Intl.PluralRules`, `isLocale`.
- `src/app/I18nProvider.tsx` + `src/app/i18n-context.ts` — provider, `useI18n`, `<html lang>` e `dir`; montato in `App.tsx`.
- Shell (`Layout`) già collegata: navigazione, skip link, footer, versione motore e titolo dell’alert usano `useI18n`; il testo italiano è invariato.
- Inventario in `docs/planning/i18n-inventory.md`: aree, file, regole, ordine di estrazione e note su errori dati/dominio.
- 5 test in `src/i18n/i18n.test.ts`: parità chiavi, valori non vuoti, locale supportata, interpolazione, plurali. Totale 80 unitari.

**Accettazione:** inventario completo, dizionari tipizzati, provider funzionante, nessuna regressione visibile, test di parità verdi. → soddisfatta.

### T5.6.2 — Estrazione stringhe

**Stato:** `[x]`

**Nota:** chiuso il 26/10/2026.

- Estratte le stringhe di tutte le schermate: calcolatore e import `.3mf`, preventivi/stampa/condivisione, stampanti, materiali, tariffe, extra, impostazioni, confronto e guida iniziale.
- Estratti anche i componenti condivisi: `ui.tsx` (chiusura modali/alert), `number-fields.tsx` (Durata/Ore/Minuti/Valore numerico), `cost-stack.tsx` e `cost-bands.ts` (bande e aria-label), `logo.tsx`, `NotFoundPage`.
- `lib/labels.ts` ora espone funzioni locale-aware per famiglie materiale, fonte potenza, modalità prezzo, arrotondamento, IVA, allocazione ed extra; i testi italiani restano invariati.
- Errori import `.3mf` mappati per codice (`ThreeMfImportError`), warning del parser mappati per codice, errori di mapping, errori di condivisione e errori di salvataggio della bozza tradotti. Restano come fallback tecnico i messaggi di storage/schema e alcuni errori di dominio non comuni (T5.6.3/T5.6.5).
- Dizionari divisi in `src/i18n/it/{calculator,quotes,catalogs,settings,misc}.ts` e `src/i18n/en/...` per evitare collisioni; 743 chiavi totali, parità verificata.
- 8 test i18n (parità, valori non vuoti, aree senza duplicati, plurali, placeholder, locale, interpolazione); totale **83 unitari**. `npm run check` verde; 26 E2E e 26 scansioni axe verdi.
- Budget JS alzato da 200 a 220 KB gzip per i due dizionari; totale 270 KB gzip su 350 KB. Il warning Vite sul chunk raw è stato portato a 650 KB con commento.

**Accettazione:** tutte le schermate usano i dizionari; nessuna stringa italiana hardcoded nei componenti; italiano predefinito invariato; test e accessibilità verdi. → soddisfatta.

### T5.6.3 — Formattazione locale e `Quote.locale`

**Stato:** `[x]`

**Nota:** chiuso il 26/10/2026.

- `src/lib/format.ts` espone `createFormatters(locale)` e ogni funzione riceve la locale; `src/app/use-format.ts` la lega al contesto con `useFormat(locale?)`. Valuta, grammi, percentuali, date e ore passano da `Intl` con `it-IT` o `en-GB`.
- `parseLocaleNumber` accetta virgola e punto come separatore decimale, tratta i separatori ripetuti come raggruppamento e non usa più la rimozione cieca dei punti. `formatInputNumber` mostra il separatore della locale attiva.
- `Quote.locale: 'it' | 'en'` in `src/domain/types.ts`; `Locale` i18n è lo stesso tipo. La lingua non entra in snapshot, formule o `engineVersion`.
- Schema v2: `appDataSchema` richiede `locale`; `migrateAppData` migra v1 → v2 aggiungendo `locale: 'it'` a preventivi e bozza, anche dentro un envelope di export. Prima della migrazione lo storage conserva il dato grezzo in `layercost:backup:schema-1`.
- `createEmptyDraft(config, locale)` e `createEmptyLine(config, locale)` usano nomi predefiniti localizzati; copia, aggiornamento prezzi e import usano suffissi nella lingua del preventivo (`src/lib/quote-defaults.ts`).
- `QuoteOverview`, `QuotePrint`, `CostDetails` e `CostStack` accettano una locale: dettaglio, stampa e link usano `quote.locale`; calcolatore e interfaccia usano la preferenza del dispositivo.
- 7 nuovi test: formattazione inglese, parsing con virgola/punto, migrazione v1 → v2, envelope, backup raw, nomi predefiniti inglesi. Totale **90 unitari**; 26 E2E verdi; build e budget 270 KB gzip su 350 KB.
- L’E2E di release verifica ora un export `schemaVersion: 2`.

**Accettazione:** importi, date e numeri formattati con `Intl`; preventivi esistenti migrati senza perdita di dati; stampa e link nella lingua del preventivo; formule e `engineVersion` invariati. → soddisfatta.

### T5.6.4 — Selettore lingua e persistenza

**Stato:** `[x]`

**Nota:** chiuso il 26/10/2026.

- `src/data/locale.ts` legge e scrive `layercost:locale`, separata da `AppData`; `src/state/locale-store.ts` espone `locale` e `setLocale`. Default italiano, valori accettati `it`/`en`; un valore corrotto torna a `it`.
- `I18nProvider` legge la preferenza dallo store e aggiorna `<html lang>`, `dir`, `document.title` e la meta description a ogni cambio.
- Impostazioni → Lingua: Italiano / English con descrizione, applicazione immediata e persistenza al reload.
- La bozza vuota adotta la lingua dell’interfaccia (nomi predefiniti compresi); una bozza con contenuto e un preventivo salvato mantengono la propria lingua.
- Stampa, dettaglio e link condivisi usano `quote.locale`; l’interfaccia usa la preferenza del dispositivo.
- 4 test di persistenza (default, valore valido, valore non supportato/storage bloccato, salvataggio); totale **94 unitari**. Nuovo E2E: cambio lingua, `<html lang>`, titolo, reload, salvataggio in inglese e stampa inglese dopo il ritorno all’italiano. **27 E2E** totali (24 eseguiti + 3 visual).
- `layercost:locale` non entra in `AppData`, backup o migrazioni.

**Accettazione:** cambio lingua immediato, preferenza persistente, `<html lang>` corretto, stampa/link nella lingua del preventivo, italiano invariato. → soddisfatta.

### T5.6.5 — Verifiche e deploy in inglese

**Stato:** `[x]`

**Nota:** chiuso il 26/10/2026.

- Aggiunte 14 scansioni axe in inglese: 11 route, menu mobile, modale bozza, modale reset e import `.3mf`; 0 violazioni. Totale **40 scansioni** (26 italiane + 14 inglesi).
- Aggiunti 18 screenshot di regressione in inglese (6 schermate × 1440/768/390) accanto ai 18 italiani; baseline Linux generate dalla workflow dedicata.
- 31 E2E totali (29 Chromium, 2 WebKit; 6 visual) e 97 test unitari.
- Mappati per codice gli errori di dominio (`DomainError`) in calcolatore e confronto; introdotto `StorageError` per backup, schema e salvataggio, con messaggi tradotti in Impostazioni. I warning di storage/corruzione dati usano codici e vengono tradotti nella shell.
- I link condivisi creati prima dello schema v2 ricevono `locale: 'it'` in lettura e continuano a funzionare.
- Scansione statica: nessuna stringa italiana hardcoded nei componenti oltre al nome del prodotto. Restano come fallback tecnico i messaggi interni del parser `.3mf` e del dominio, non mostrati direttamente se non mappati.
- Documentazione aggiornata (TASKS, STATUS, phase-5, architecture, persistence, testing, data-model, inventario i18n, ADR-0019, README, CHANGELOG).
- Deploy di produzione verificato il 26/10/2026: build `index-CiitaCgo.js`, titolo italiano predefinito, cambio a inglese persistente, `<html lang>` corretto, preventivo salvato con schema 2 e `locale: en`, stampa inglese con UI italiana.

**Accettazione:** axe e visual verdi in entrambe le lingue, nessuna stringa residua nelle schermate, documentazione e deploy aggiornati. → soddisfatta.

## T5.7 — Registro manutenzioni e guasti

**Stato:** chiuso/non in scope su indicazione del committente (26/10/2026).

Log di interventi, guasti, sostituzioni; calibrazione del tasso guasti.

## T5.8 — Import da presa intelligente

**Stato:** chiuso/non in scope su indicazione del committente (26/10/2026).

CSV di consumo per stampa, calcolo dei W medi, confronto con il profilo.

## T5.9 — Clienti e listini

**Stato:** chiuso/non in scope su indicazione del committente (26/10/2026).

Anagrafica clienti, listini, preventivi con scadenza, stati inviato/accettato.

## T5.10 — Grafici e trend

**Stato:** chiuso/non in scope su indicazione del committente (26/10/2026).

Breakdown visuale, costo per mese, trend €/kg e €/h, confronto stampanti.

## T5.11 — Extra pass-through

**Stato:** chiuso/non in scope su indicazione del committente (26/10/2026).

Permettere a un extra (es. spedizione) di essere passato al cliente senza ricarico, con IVA e sconto coerenti.

## T5.12 — Export `.xlsx`

**Stato:** `[x]` — chiuso il 26/10/2026

**Nota:** export locale per analisi esterne, senza nuove dipendenze. `src/lib/xlsx.ts` è un writer XLSX minimale (OPC/ZIP + XML) che usa `fflate`, già presente per l’import `.3mf`; `src/features/quotes/export-xlsx.ts` mappa i preventivi e `src/features/quotes/ExportXlsxButton.tsx` espone l’azione.

- Workbook con tre fogli: **Preventivi**, **Righe** e **Materiali**. Include anche gli archiviati, con la colonna “Archiviato”; il preventivo senza risultato resta esportabile con le colonne economiche vuote.
- Importi, grammi, ore, percentuali, kWh, watt e date sono **celle numeriche** con formati Excel (`#,##0.00 €`, `0.0%`, `0.00 g`, `0.00 h`, `dd/mm/yyyy`, ecc.), non testo formattato: i valori restano utilizzabili per filtri e pivot.
- Intestazioni e nomi dei fogli sono localizzati in italiano e inglese; i nomi dei materiali e delle stampanti vengono dallo snapshot del preventivo.
- Pulsante “Esporta .xlsx” in **Preventivi** e in **Impostazioni → Dati**. È disabilitato senza preventivi, ha una descrizione accessibile e scarica `layercost-quotes-YYYY-MM-DD.xlsx`.
- Il file Excel è per analisi e **non sostituisce il backup JSON**, che resta l’unica copia esterna completa.

**Test:** 5 test sul writer (pacchetto OPC, XML, formati, date, nomi dei fogli) e 3 sul mapping (tre fogli, italiano/inglese, preventivo senza risultato); 2 E2E (download reale con preventivo archiviato e contenuto del workbook, pulsante disabilitato senza preventivi). Totale **112 unitari** e **36 E2E** (30 eseguiti + 6 visual) con `npm run check` verde. Workbook verificato anche con `openpyxl` e LibreOffice; budget **220,2 KB JS / 225 KB** e **284,8 KB totali / 350 KB**.

**Accettazione:** righe e preventivi esportabili in `.xlsx` con valori numerici e formati coerenti; archiviati inclusi; italiano e inglese; nessuna richiesta di rete; nessun cambio a formule, `engineVersion`, schema o snapshot. → soddisfatta.

## T5.13 — Ciclo di vita del preventivo

**Stato:** `[x]` — chiuso il 26/10/2026
**ADR:** 0020

**Nota:** `Quote.status` è `draft | saved | sent | completed`. Un preventivo `saved` è modificabile in place con lo stesso `id`; la modifica usa la configurazione dello snapshot e non cambia `capturedAt`, quindi i prezzi restano congelati. `sent` e `completed` sono bloccati: per correggerli si duplica. `archived` resta separato. Transizioni: `saved → sent`, `saved → completed`, `sent → completed`; nessun ritorno indietro.

- Azione “Modifica preventivo” nel dettaglio, banner nel calcolatore e “Annulla modifiche”.
- Conferme prima di segnare inviato/completato; badge di stato in lista, dettaglio e stampa.
- I link condivisi conservano lo stato; l’import crea una copia `saved`.
- Schema **v3**: la catena v1 → v2 → v3 non cambia i dati esistenti; backup raw prima della migrazione.
- Test: 3 nuovi test su editabilità/transizioni e 1 E2E sul ciclo completo; totale **101 unitari** e **32 E2E**.

## T5.14 — Card del calcolatore

**Stato:** `[x]` — chiuso il 26/10/2026

**Nota:** il calcolatore è diviso in card separate per intestazione, stampe, costi di lavoro e prezzo. Ogni stampa è un pannello distinto con etichetta “Stampa N”, bordo e fondo dedicato; i comandi Duplica/Rimuovi sono nell’intestazione del pannello. Il riepilogo resta sticky a destra. L’aggiunta di una riga è una barra trasparente a tutta larghezza sotto l’ultima card, con `+` centrale e stato accent su hover/focus/click; l’azione non è più nella testata della sezione. Baseline visive italiane e inglesi da rigenerare.

## T5.15 — Preferenze rapide nella sidebar

**Stato:** `[x]` — chiuso il 26/10/2026

**Nota:** aggiunti due gruppi compatti in fondo alla sidebar desktop e nel menu mobile:

- **Tema**: Sistema / Chiaro / Scuro, con le stesse radio native e la stessa persistenza di Impostazioni → Aspetto (`layercost:theme`).
- **Lingua**: IT / EN, con nome accessibile esteso (“Italiano” / “English”), la stessa persistenza di Impostazioni → Lingua (`layercost:locale`) e l’adozione della lingua da parte della bozza vuota.

I controlli sono radio nativi coperti dall’etichetta: il click sull’intero pulsantino funziona, il focus è visibile e la selezione resta sincronizzata con Impostazioni. Su mobile i target sono da 44 px. Nessun cambio a dati, formule, `engineVersion` o schema.

**Accettazione:** tema e lingua cambiano subito da sidebar e menu mobile; la scelta persiste al reload; Impostazioni riflette la stessa scelta; la bozza vuota adotta la lingua; tastiera e focus verificati a 375/1440 px. → soddisfatta; baseline visive da rigenerare in CI.

## T5.16 — Azioni del preventivo in alto

**Stato:** `[x]` — chiuso il 26/10/2026

**Nota:** la card “Gestione del preventivo” (Modifica, invio, completamento, duplica, archivia, elimina) è stata spostata subito sotto la testata e gli avvisi, prima del riepilogo del prezzo e delle righe. “Stampa / PDF” resta nella testata come azione secondaria per lasciare una sola azione primaria alla schermata. Il blocco dopo invio/completamento resta visibile nello stesso punto. Nessuna azione o conferma è stata rimossa.

**Accettazione:** le azioni sono visibili prima del preventivo; il flusso di modifica, invio, completamento, duplicazione, archiviazione ed eliminazione funziona invariato; un E2E verifica l’ordine verticale. → soddisfatta.

## T5.17 — Colore del filamento per riga

**Stato:** `[x]` — chiuso il 26/10/2026

**Nota:** `PrintLine.color` è un campo opzionale `#rrggbb`, solo di presentazione: non entra in formule, snapshot economico o `engineVersion`. Lo schema resta **v3** e accetta i dati esistenti senza migrazione.

- Nel calcolatore ogni stampa ha un quadratino stondato con color picker nativo, stato vuoto tratteggiato e azione “Rimuovi colore”.
- Il colore compare accanto al nome della riga nel dettaglio del preventivo, nella tabella dei costi e nella stampa/PDF; in stampa usa `print-color-adjust: exact`.
- Le chiavi i18n sono in italiano e inglese; il colore non è mai l’unica informazione, perché il nome della stampa resta leggibile.
- Validazione condivisa `isHexColor`; test unitari su schema e bozza, E2E su impostazione, persistenza, stampa e rimozione.

**Accettazione:** colore impostabile e rimovibile, persistente al reload e nel preventivo salvato; visibile in dettaglio e stampa; dati vecchi invariati; nessun cambio a formule o `engineVersion`. → soddisfatta; baseline visive da rigenerare in CI.

## T5.18 — Utile in euro e separazione tra vista interna e cliente

**Stato:** `[x]` — chiuso il 28/10/2026
**ADR:** 0022

**Nota:** il riepilogo mostrava solo il margine effettivo in percentuale; l'utile in euro non era visibile, mentre link condiviso e stampa/PDF mostravano già costo pieno, margine e composizione del costo.

- Il pannello del calcolatore e il dettaglio mostrano **Guadagno** in euro (`netPrice − totalCost`) con il margine effettivo come nota; sotto costo l'importo usa il warning.
- `QuoteOverview` e `QuotePrint` accettano `audience: 'internal' | 'customer'`. Il link condiviso e la stampa standard mostrano solo prezzi, IVA e note; la vista interna resta su calcolatore e dettaglio.
- Il dettaglio ha due azioni: “Stampa / PDF” per il cliente e “Stampa interna” con costi, utile, margine e composizione, marcata “Uso interno”.
- L'utile è un valore derivato di visualizzazione in `src/lib/quote-profit.ts`, con test; non entra in `QuoteResult`, schema, snapshot o `engineVersion`.
- Nessuna modifica a formule, persistenza o dati salvati. Il link condiviso continua a contenere i dati del preventivo, ma la pagina e la stampa non renderizzano quelli interni.

**Accettazione:** utile visibile in euro in calcolatore e dettaglio; cliente e PDF standard senza costo, utile o margine; stampa interna esplicita e marcata; `npm run check` verde; E2E aggiornato. → soddisfatta.

## T5.19 — Composizione del prezzo, righe cliccabili e stampa in tema scuro

**Stato:** `[x]` — chiuso il 28/10/2026

**Nota:**

- Nuovo `PriceComposition`: sopra la composizione del costo, una barra del **prezzo netto** divisa in **costo pieno** e **guadagno**, con legenda e importi. Appare nel calcolatore, nel dettaglio e nella stampa interna; è nascosta nella vista cliente e quando l'utile è negativo.
- **Preventivi:** rimossa l'azione “Apri”. Tutta la riga della tabella è cliccabile, con hover sull'intera riga; il nome passa al colore accent senza sottolineatura. Su mobile tutta la card è un link. Il link sul nome resta per tastiera e screen reader.
- **Stampa:** i token chiari sono applicati solo a `.quote-print`, non all'intera pagina. L'interfaccia resta scura durante l'anteprima, il foglio è bianco e il PDF mantiene i margini bianchi (`color-scheme: light` in stampa). Le pagine senza foglio preventivo mantengono il fallback chiaro.
- i18n: 4 chiavi `priceComposition.*`, rimosse `quotes.open` e `quote.label.actions` non più usate. Parità it/en a **872** chiavi.
- Nessun cambio a formule, schema, snapshot o `engineVersion`.

**Accettazione:** due barre visibili in calcolatore e dettaglio; riga preventivo cliccabile senza “Apri”; stampa/PDF bianca con UI scura; `npm run check` e `npm run test:e2e` verdi. → soddisfatta.

## T5.20 — Sconti di riga e di preventivo

**Stato:** `[x]` — chiuso il 28/10/2026
**ADR:** 0023

**Nota:** il preventivo supporta ora due sconti indipendenti e cumulabili, ciascuno percentuale o a importo fisso:

- **sconto di riga** (`PrintLine.discount?`) sul totale della singola stampa, non per pezzo;
- **sconto del preventivo** (`QuotePricing.discount?`) sul totale già scontato dalle righe.

`DiscountRule` è `{ mode: 'percent', valueBp }` oppure `{ mode: 'amount', amount }` in µ€. Il percentuale è limitato al 90%; l'importo fisso viene limitato al prezzo disponibile e la UI mostra un avviso quando il valore richiesto viene ridotto. L'ordine è costo pieno → ricarico/margine → sconto riga → sconto preventivo → arrotondamento → IVA → allocazione prezzi di riga. Senza sconti di riga il risultato resta identico a prima.

- `QuoteResult` espone `lineDiscountTotal`, `quoteDiscount` e `discount` (somma); `LineResult.discount` contiene lo sconto applicato alla riga. `engineVersion` passa a **1.0.0**.
- Schema **v4**: `discountBp` viene migrato a regola percentuale, con backup raw `layercost:backup:schema-3`; i link condivisi pre-v4 restano compatibili.
- UI: controllo “Nessuno / Percentuale / Importo fisso” in ogni card stampa e nella card Prezzo; sconti visibili in riepilogo, dettaglio, stampa/PDF, link condiviso ed export `.xlsx` (nuove colonne).
- Test: 5 nuovi test del motore (percentuale di riga, cumulo, limite a zero, ripartizione, proprietà), 1 test di migrazione v3 → v4, 2 test sui link condivisi e 2 E2E. Totale **124 unitari**, **38 E2E** (32 eseguiti + 6 visual), 40 scansioni axe con 0 violazioni. `npm run check` verde; budget **223,7 KB JS / 225 KB** e **288,4 KB totali / 350 KB**.

**Accettazione:** sconto percentuale e a importo fisso su riga e preventivo; cumulo corretto; limite a zero senza valori negativi; prezzi di riga che sommano al netto; UI accessibile e persistenza dopo reload; documentazione, migrazione e test aggiornati. → soddisfatta; baseline visive rigenerate in CI.

## T5.21 — Card comprimibili nel calcolatore

**Stato:** `[x]` — chiuso il 28/10/2026

**Nota:** le card configurabili del calcolatore e ogni riga di stampa hanno un header comprimibile con freccia, `aria-expanded` e `aria-controls`.

- `CollapsibleCard` in `src/components/ui.tsx`: titolo come heading reale, riepilogo compatto da compressa, descrizione da espansa, azioni sempre cliccabili sopra l'overlay di toggle.
- Preventivo, Stampe, Costi di lavoro e Prezzo partono espansi e si comprimono in una riga con sintesi: data/cliente, righe/grammi/costo diretto, manodopera/extra, ricarico/IVA. Ogni riga di stampa mostra da compressa nome, colore, stampante, grammi, tempo effettivo, pezzi e costo diretto; Duplica e Rimuovi restano disponibili.
- `Importa .3mf` e `Ripristina default` restano cliccabili anche a card compressa. Lo stato di apertura è locale alla schermata e non viene persistito.
- Nuove chiavi i18n `common.expand`, `common.collapse`, `line.expand`, `line.collapse` (parità it/en a 899).
- Test E2E dedicato su comprimi/espandi, sintesi visibile, azione dentro una card compressa e focus da tastiera. Nessun cambio a formule, schema, snapshot o `engineVersion`. `npm run check` verde: 124 unitari, 39 E2E (33 eseguiti + 6 visual), budget 224,6 KB JS / 225 KB e 289,4 KB totali / 350 KB.

**Accettazione:** tutte le card configurabili del calcolatore e le singole stampe si comprimono e si espandono da tastiera e mouse; da compresse mostrano una sintesi utile; le azioni restano raggiungibili; layout verificato a 375 e 1440 px; `npm run check` verde. → soddisfatta; baseline visive del calcolatore rigenerate in CI.

## T5.22 — Rinomina del preventivo dal titolo

**Stato:** `[x]` — chiuso il 30/10/2026

**Nota:** il nome della bozza si modifica dal titolo della pagina, non più dalla card Preventivo.

- `PageHeader` accetta `title: ReactNode`, un `titleEdit` opzionale e `titleClassName`; il titolo è coperto da un pulsante trasparente con nome accessibile “Rinomina preventivo”, quindi l'heading resta testo pulito.
- Nel calcolatore il titolo ha una sottolineatura di 1 px in `--color-data`; al click diventa un input 24/600 con sola sottolineatura di 2 px, senza focus ring né selezione automatica. Invio o blur confermano, Esc ripristina il nome precedente; il focus torna al titolo. Un nome vuoto non viene confermato. La bozza continua a salvarsi a ogni modifica.
- Il campo “Nome preventivo” è stato rimosso dalla card Preventivo, che ora contiene solo data e cliente; la descrizione rimanda al titolo. Nessun campo duplicato.
- Nuove chiavi i18n `calculator.renameQuote` e `calculator.renameHint` (parità it/en a 1235). Nessun cambio a formule, schema, snapshot o `engineVersion`.
- Aggiornati `scripts/smoke-production.mjs` e `scripts/capture-landing.mjs` per attivare il titolo prima di compilare il nome.
- Test: 1 E2E dedicato su rinomina, persistenza, Esc e nome vuoto; aggiornati gli E2E esistenti che usavano il campo nella card. `npm run check` verde: 267 unitari; 63 E2E eseguiti su Chromium/WebKit (12 visual, 3 auth e 3 sync saltati); budget 220,9 KB JS / 230 KB e 287,7 KB totali / 350 KB. Baseline visive del calcolatore e del modale import rigenerate su Linux e committate.
- Deploy: PR #39 (prima iterazione a pulsante) e PR #42 (titolo inline definitivo), squash `f48097b`, produzione con build `index-CSbdD5ZH.js` / `index-BLecjq64.css`; CI `main` verde (check, e2e, database), smoke di produzione e verifica reale della rinomina verdi il 30/10/2026.

**Accettazione:** il nome del preventivo si modifica cliccando sul titolo, con mouse e tastiera; Invio/blur confermano, Esc annulla; il valore persiste; nessun campo duplicato nella card; layout verificato a 375 e 1440 px; `npm run check` verde. → soddisfatta; distribuita in produzione e verificata il 30/10/2026.

---

## Ordine consigliato

1. T0.1 → T0.7
2. T1.1 → T1.11
3. T2.1 → T2.12
4. T3.1 → T3.12
5. T4.1 → T4.7
6. T5.0 → T5.3 → T5.6 → T5.12 → T5.13 → T5.14 → T5.15 → T5.16 → T5.17 → T5.18 → T5.19 → T5.20 → T5.21 → T5.22 → T5.4 (sync richiesto il 26/10/2026)
7. Nessun altro task di fase 5: T5.1, T5.2, T5.5 e T5.7–T5.11 sono chiusi/non in scope su indicazione del committente.

Non iniziare la UI prima che il motore e la persistenza siano stabili. Non iniziare il design prima del MVP funzionale. Non iniziare il sync prima di 3MF e inglese.

---

# Evolutive (dopo T5.4)

**Piano:** `docs/planning/evolutive.md`
**Stato:** EVO-1 implementato e distribuito il 29/10/2026; EVO-3a implementato il 29/10/2026 (configurazione Formspree e deploy manuali); EVO-5 implementato e distribuito il 30/10/2026; EVO-6 implementato, configurato e distribuito il 30/10/2026; EVO-4 implementato, distribuito e verificato in produzione il 30/10/2026; EVO-7 implementato, distribuito e verificato in produzione il 31/10/2026; rifiniture post-EVO-7 distribuite il 1–2/11/2026 (ADR-0032); EVO-2–EVO-3b proposte
**Regola:** ogni evolutiva richiede un ADR e un branch/PR; nessuna modifica a formule, `engineVersion`, snapshot o schema locale.

## EVO-1 — Google login

**Stato:** `[x]` — implementato, distribuito e verificato per entrambi gli account il 29/10/2026 (PR #24); 2 identità Google su 2
**Dipende da:** OAuth client Google e configurazione Supabase (Client ID/Secret non ancora disponibili in questa sessione)
**ADR:** 0025

- Provider Google affiancato a email/password; signup pubblico invariato e utenti pre-creati.
- Login Google verificato in locale contro il backend di produzione e in produzione il 29/10/2026 per entrambi gli account (2 identità Google su 2); il secondo owner ha completato il collegamento dopo la correzione dell’email.
- PKCE (`flowType: 'pkce'`, `detectSessionInUrl: false`), redirect alla root, scambio manuale del `code`, pulizia del query string; `HashRouter` intatto.
- Auto-link di Supabase per email verificata; fallback “Collega Google” con `linkIdentity` in Impostazioni → Sincronizzazione; “Google collegato” quando l'identità è presente.
- Errori mappati (`oauthCancelled`, `oauthProviderDisabled`, `oauthSignupDisabled`, `oauthIdentityExists`, `oauthConfig`, `oauthCallback`, `manualLinkingDisabled`) con microcopy IT/EN e avviso `role="alert"`.
- Flag pubblico `VITE_AUTH_GOOGLE_ENABLED=true` per mostrare il pulsante e per il rollback; nessun secret nel repository, nel bundle o su Vercel.
- Test: `oauth.test.ts`, `auth.test.ts`, `client.test.ts`, `auth-store.test.ts` (216 unitari al momento di EVO-1); E2E auth con provider mockato e annullamento; axe su login a 375/1440. Verdi in locale il 29/10/2026: `npm run check`, `db:test` (33 pgTAP), `test:e2e` (33 + 12 saltati), `test:e2e:auth` (3) e `test:e2e:sync` (3); `smoke:production` verde con il nuovo harness. CI della PR #24 verde (`check`, `e2e`, `database`).
- Runbook: `docs/engineering/workspace-runbook.md` §15 (Google Cloud, Supabase, locale, verifica, troubleshooting, rollback).
- Nessun cambio a formule, `engineVersion`, snapshot, schema locale v4, RLS o sync.

## EVO-3a — Pagina “Richiedi accesso”

**Stato:** `[x]` — implementato, configurato e distribuito il 29/10/2026 (PR #26, squash `125f0d5`); submission reale e smoke verdi; submission di prova cancellate il 02/11/2026. La pagina viene ritirata da EVO-2 (ADR-0027, ADR-0026 superseded)
**Dipende da:** account Formspree Free e env pubblica
**ADR:** 0026
**Piano e runbook:** `docs/planning/evo-3a-access-request.md`, `docs/engineering/access-requests.md`

- Route lazy `/#/request-access`, raggiungibile senza login; link da login e da SyncSettings non connesso.
- Form con email obbligatoria (max 254), nome opzionale (max 80), messaggio opzionale (max 500), consenso obbligatorio e honeypot `_gotcha`.
- Invio `fetch` nativo a Formspree con `Accept: application/json`, `_subject` e `_replyto`; nessuna nuova dipendenza.
- Stati idle/submitting/success/error/endpoint mancante; conferma `role="status"` con focus sul titolo, errore `role="alert"` con campi conservati e riprova.
- Nessuna autoresponse su Free: il richiedente non riceve email, la conferma è in pagina; l’amministratore risponde manualmente.
- Nessun utente/account/membership creato; nessuna modifica a formule, `engineVersion`, snapshot, schema locale, auth, RLS o sync.
- Privacy: Formspree processore USA, archivio 30 giorni, email admin cancellata dopo la decisione o entro 12 mesi; nessun analytics/cookie first-party/newsletter.
- i18n IT/EN (36 chiavi `access.*`), axe a 375/1440, budget JS iniziale 206,6/210 KB (limite alzato con motivazione in ADR-0026).
- Test: 17 unitari, 5 E2E con Formspree mockato, 1 E2E senza endpoint, parità i18n; `npm run test:e2e` costruisce con e senza endpoint.
- Resta: cancellare le submission di prova dal dashboard Formspree.

## EVO-2 — Tetti utenti e preventivi

**Stato:** `[x]` — implementato il 03/11/2026 su `feat/evo-2-caps` secondo la spec `docs/planning/evo-2-user-quote-caps.md`; PR da aprire, poi deploy con backup e checklist §16.3 del runbook
**Dipende da:** decisione sul modello di apertura (chiusa il 02/11/2026)
**ADR:** 0027

- [x] **Migrazione unica** `20261102120000_signup_cap_and_workspace_limits.sql`: `max_users()` a 1000, hook `handle_before_user_created` con advisory lock globale e grant a `supabase_auth_admin`, `workspace_limits` (default 20/500, RLS sola lettura, backfill), trigger `workspace_members_cap`/`quotes_cap` con advisory lock per workspace e codici `member_limit_reached`/`quote_limit_reached`, RPC `workspace_usage`; pre-check di `create_invite`/`redeem_invite` letto dai limiti (fallback 20). `supabase/config.toml` locale con signup abilitato e hook collegato.
- [x] **Data layer**: `getUsage` sul gateway, mapping `member_limit_reached`/`workspace_not_found`/`quote_limit_reached`, `AuthGateway.signUp` con mapping `signup_limit_reached` → “Posti esauriti”; tipi DB rigenerati.
- [x] **Signup UI**: modalità Accedi/Registrati (radio accessibili, deep link `?mode=signup`), validazione IT/EN con `aria-describedby`, submit su `auth.signUp`, sessione immediata con auto-confirm; Google invariato.
- [x] **UI quota**: righe “Membri x/20” e “Preventivi x/500” in Impostazioni → Spazio via `workspace_usage`, aggiornate dopo ogni sync; errore tetto preventivi senza perdita della bozza.
- [x] **Ritiro “Richiedi accesso”**: feature, route, link (login, SyncSettings, landing, guida), chiavi `access.*` (36×2), test dedicati, `ACCESS_TEST_ENDPOINT` e `VITE_ACCESS_REQUEST_ENDPOINT` rimossi; copy landing/guida aggiornata al signup aperto; il form Suggerimenti (ADR-0030) resta. ADR-0026 superseded.
- [x] **Test**: 23 pgTAP sui tetti (114 totali), 3 unitari sui mapping (296 totali, −17 access), E2E signup con quota in Spazio (4 auth) e E2E tetto preventivi con limite abbassato via SQL (6 sync); parità i18n 1346; budget 235,1/236 KB senza aumenti.
- [x] **Docs**: runbook §16 (config manuale, limiti via SQL, rollback), ADR-0027 implementato, ADR-0026 superseded, `access-requests.md` storico, sources §6.2, testing, i18n inventory, STATUS, PLAN, CHANGELOG, README.

## EVO-3b — Apertura controllata (allowlist)

**Stato:** chiusa/assorbita — la decisione del 02/11/2026 (ADR-0027) sceglie il signup aperto a tetto numerico applicato proprio con un Auth Hook `before-user-created`; l'allowlist non serve più. Nessun task residuo.

## EVO-4 — Spazi separati (multi-workspace)

**Stato:** `[x]` — implementato, verificato e distribuito in produzione il 30/10/2026 (build `index-CsV-eKUi.js`, smoke verde)
**Dipende da:** —
**ADR:** 0028
**Piano:** `docs/planning/evo-4-multi-workspace.md`

- **Risultato:** PK `(workspace_id, id)` su tariffe, stampanti, materiali, extra e preventivi; `workspaces.kind` (`personal`/`shared`), `workspace_invites`, RPC `create_workspace`, `ensure_personal_workspace`, `create_invite`, `revoke_invite`, `redeem_invite`, `list_my_workspaces`, `list_workspace_members`, `list_workspace_invites`, `leave_workspace`; tetti 10 spazi condivisi e 20 membri.
- **Client:** gateway con filtri `workspace_id`, cache/outbox per spazio (`layercost:cloud-cache:<id>`, `layercost:sync-state:<id>`), spazio attivo in `layercost:active-workspace`, `pending-seed` per i nuovi spazi, switch con flush e guardia di generazione, nessun dialogo di primo accesso quando si cambia spazio.
- **UI:** selettore in sidebar e menu mobile, sezione **Spazio** in Impostazioni con nome, membri, inviti e uscita, dialogo codice invito, i18n IT/EN.
- **Verifiche:** `npm run check` verde; 289 unitari; 74 asserzioni `db:test` (33 + 41); 61 E2E default; 3 E2E auth; 5 E2E sync (spazi, inviti, offline, conflitto, isolamento); budget JS iniziale 226,6/230 KB.
- **Deploy (30/10/2026):** backup cifrato verificato (`layercost-full-2026-10-30-pre-evo4.dump.gpg`), migrazione `20261030120000_multi_workspace.sql` applicata prima del client, primo deploy `index-eT8g6H47.js`; topbar rifinita con la PR #46 (build `index-CsV-eKUi.js`); smoke di produzione verde. Al primo login i due account ricevono lo spazio personale accanto a `ws-doublelayer`.

## EVO-5 — Landing page pubblica

**Stato:** `[x]` — implementata il 29/10/2026 e distribuita in produzione il 30/10/2026 (PR #30, squash `29b954b`; copy gratuita PR #32, squash `294c6f1`; top bar PR #34, squash `8d7d2e2`, rifinita come segmented control il 30/10/2026); smoke verde
**Dipende da:** —
**ADR:** 0029
**Piano:** `docs/planning/evo-5-landing-page.md`

- **EVO-5.1 Routing:** `/#/` landing, `/#/calculator` app, `/#/welcome` forzata; `PublicLayout` fuori da `HydrationGate`, `SyncController` e dialoghi cloud; marker `layercost:hasVisited`; **Panoramica** in sidebar.
- **EVO-5.2 Contenuti:** header pubblico, hero, 6 funzionalità, 3 passi con demo dal vivo del motore reale, privacy/local-first, cloud, 5 FAQ, CTA e footer IT/EN; screenshot reali dell’app.
- **EVO-5.3 SEO:** pre-render italiano in `index.html` via plugin Vite, canonical, Open Graph, Twitter, JSON-LD, `robots.txt` con `Allow: /`, sitemap, rimozione `X-Robots-Tag: noindex`.
- **EVO-5.4 Design e a11y:** Strato, `PublicLayout`, 375/768/1440, chiaro/scuro, `prefers-reduced-motion`, axe WCAG 2.2 AA.
- **EVO-5.5 Test e budget:** 249 unitari (+12), 68 E2E (50 default incl. 11 landing + 12 visual + 3 auth + 3 sync), 42 screenshot (+6), 68 scansioni axe (+8); JS 218,2/230 KB, HTML 6,0/10 KB, totale 284,5/350 KB.
- **EVO-5.6 Docs e deploy:** ADR-0029, piano, README, STATUS, deployment, testing, i18n inventory e design system; deploy Vercel del 30/10/2026 (`index-CciHjhFo.js` / `index-DicimwUj.css`), switch in top bar (PR #34) e smoke verde.
- **EVO-5.7 Top bar:** `PublicTopBarControls` è un segmented control unico con due gruppi di radio native (lingua IT/EN, tema chiaro/scuro), thumb `surface` con outline `line`, focus sull'opzione e frecce; il cambio tema non anima i colori. Test E2E aggiornati, axe 0 violazioni; 6 baseline landing rigenerate con il container Playwright Linux.
- Nessun cambio a formule, `engineVersion`, snapshot, schema locale v4, auth, RLS o sync.

## EVO-6 — Documentazione in-app e Suggerimenti

**Stato:** `[x]` — implementato, configurato e distribuito il 30/10/2026 (PR #36, squash `ec321fb`, build `index-BE8ZeH6G.js` / `index-VqC-Ge2M.css`); form Formspree di produzione/test, env Vercel, Restrict to Domain e submission di test verificata; submission di produzione eseguita e submission di test cancellate il 02/11/2026
**Dipende da:** —
**ADR:** 0030
**Piano:** `docs/planning/evo-6-docs-feedback.md`

- **EVO-6.1 Routing:** gruppo sidebar **Aiuto** con **Documentazione** (`/#/docs`, `/#/docs/:section`) e **Suggerimenti** (`/#/feedback`); route lazy, redirect alla prima sezione, focus sul titolo e scroll in alto.
- **EVO-6.2 Guida:** dieci sezioni (Primi passi, Stampanti, Materiali, Tariffe ed extra, Calcolare, Import `.3mf`, Prezzo e IVA, Preventivi, Cloud e backup, Suggerimenti), indice sticky su desktop e orizzontale su mobile, blocchi tipizzati, link utili, precedente/successiva e CTA feedback. Contenuti IT/EN in un dizionario locale caricato solo dal chunk della guida.
- **EVO-6.3 Screenshot:** riuso degli screenshot reali della landing e nuovi `public/docs/{printers,materials,tariffs,settings}.jpg` generati con `npm run capture:docs`; `alt` e caption localizzati.
- **EVO-6.4 Suggerimenti:** form con tipo, area, titolo, descrizione, email opzionale, consenso privacy e honeypot; invio Formspree con `VITE_FEEDBACK_ENDPOINT`, `_subject` e `_replyto` solo con email; stati success/error/endpoint mancante; nessun account o dato dell’app.
- **EVO-6.5 Test e budget:** 15 unit feedback, 3 unit docs, 5 E2E docs, 6 E2E feedback, 1 E2E senza endpoint, route docs/feedback in axe; `scripts/test-e2e.mjs` costruisce con e senza i due endpoint. Budget iniziale 220,2/230 KB, lazy 73,0/80 KB, totale 286,9/350 KB.
- **EVO-6.6 Docs e privacy:** ADR-0030, piano, README, STATUS, deployment, testing, i18n inventory, `.env.example` e CHANGELOG. Formspree processore USA, archivio 30 giorni, soli campi del modulo. Rollback: rimuovere la env.
- Resta: applicare **Restrict to Domain = `layercost.vercel.app`** al form di produzione, verificare una submission reale sul form di produzione dopo il deploy, cancellare la submission di test e aggiungere una baseline visual dedicata (follow-up).
- Nessun cambio a formule, `engineVersion`, snapshot, schema locale v4, auth, RLS o sync.

**Prompt di ripresa:** §8 di `docs/planning/evolutive.md`.

## EVO-7 — Nomi visibili e tag attività dei preventivi

**Stato:** `[x]` — implementato, distribuito e verificato in produzione il 31/10/2026 (PR #50, squash `ce8c207`; follow-up docs/test PR #51, `b62c0f1`; build `index-C3vr3Bvd.js` / `index-bKgv1cL8.css`)
**Dipende da:** EVO-4 (spazi separati) e T5.4.5 (audit cloud)
**ADR:** 0031
**Piano:** `docs/planning/evo-7-quote-audit-tags.md`

- **EVO-7.1 Profili:** tabella `profiles` con nome unico per utente (1–40), backfill da nome Google o parte locale dell'email e creazione lazy alla prima lettura; RPC `get_my_profile`, `set_my_profile`; nessun grant diretto.
- **EVO-7.2 Directory:** `list_workspace_members` espone `display_name` a tutti i membri, email solo agli owner; `list_my_workspaces` espone `kind` per distinguere spazi personali e condivisi.
- **EVO-7.3 UI:** sezione **Profilo** in Impostazioni; tag “Creato da …” e “Ultima modifica di …” con data nella lista Preventivi (desktop e mobile); dettaglio con nome visibile al posto di “un altro membro”.
- **EVO-7.4 Comportamento:** tag solo cloud e spazi condivisi; “te” per l'utente corrente; fallback “un altro membro”; refresh della directory dopo il sync; nessun nome duplicato nei preventivi.
- **EVO-7.5 Test:** 17 pgTAP profili (91 totali), unit store/helper, E2E sync con nomi, modifica profilo e axe; `npm run check`, `npm run db:test`, `npm run test:e2e:sync`.
- **EVO-7.6 Docs:** ADR-0031, data-model §7, workspace runbook, i18n inventory, STATUS, CHANGELOG e questo task. Budget iniziale 229,9/232 KB, totale 297,2/350 KB.
- **EVO-7.7 Deploy:** backup di produzione del 31/10/2026 scaricato, checksum e `pg_restore --list` verificati; migrazione `20261031120000_profiles.sql` applicata a `layercost-prod`; PR #50 mergiata con squash `ce8c207` e follow-up docs/test PR #51 (`b62c0f1`, `waitForSynced` sul nome accessibile); Vercel produzione `index-C3vr3Bvd.js` / `index-bKgv1cL8.css`; due profili backfillati da Google; smoke di produzione e verifica reale con due account temporanei (tag, Profilo, propagazione del nome) verdi, cleanup completo.
- Nessun cambio a formule, `engineVersion`, snapshot, schema locale v4 o RLS delle tabelle dati.

## Rifiniture post-EVO-7 — 1–2 novembre 2026

**Stato:** `[x]` — distribuite in produzione con build `index-CQ3fLr-I.js` / `index-Cmj_upjM.css`
**ADR:** 0032

- [x] **Select in stile applicazione (ADR-0032):** combobox con listbox portale, tastiera, type-ahead, Escape/Tab/click esterno, opzioni 36/44 px e nessuna dipendenza esterna. Aggiornati `SelectField`, import `.3mf`, righe di stampa e Suggerimenti.
- [x] **Tag audit in colonna (#54):** la lista Preventivi mostra creatore e ultima modifica come colonne su desktop e in forma compatta su mobile; il dettaglio continua a usare il nome visibile.
- [x] **Nomi lunghi nelle card (#55):** il nome della stampa resta dentro la card compressa senza overflow.
- [x] **Ripristino route:** corretto il ripristino della route del preventivo dopo una navigazione rapida.
- [x] **Verifiche:** 298 unitari, 90 E2E (68 passati, 22 saltati) più 2 nello stato senza endpoint, axe sul menu select, budget 232,2/236 KB iniziali e 299,5/350 KB totali.
- [x] **Verifiche manuali e dati:** Safari/VoiceOver eseguiti il 02/11/2026; import `.3mf` da 150–250 MB verificato; `prediction` confrontata con una stampa reale e accettata; feedback sui valori di seed raccolto e confermato.

## Catalogo stampanti — 2 novembre 2026

**Stato:** `[x]` — implementato, documentato, distribuito e verificato in produzione il 2 novembre 2026 (build `index-qC6ZIM_A.js` / `index-BJQMHja1.css`)
**ADR:** 0033

- [x] **Dati:** 29 preset statici in `src/data/printer-catalog.ts` per Bambu Lab (11), Creality (7), Anycubic (3), Prusa (3), Elegoo (2), FLSUN, Sovol e QIDI. Prezzi indicativi IVA inclusa, `multicolor` solo se incluso nella SKU base, potenza nominale informativa, profili stimati PLA/PETG/ABS/ASA più default, note IT/EN, fonte e confidenza.
- [x] **Modello:** `catalogEntryToPrinter` copia i valori in `Omit<Printer, 'id'>`; l’aggiunta usa `addPrinter`. Nessuna nuova entità, schema, migrazione, snapshot o modifica a `engineVersion`; Kobra 3 e Kobra X restano fuori dal catalogo.
- [x] **UI:** route lazy `/#/printers/catalog`, link dalla testata e dallo stato vuoto di Stampanti, ricerca su marca/nome/modello, filtro marca, conteggio con plurali, card con prezzo/volume, dettagli potenze/fonte, “Già presente”, seconda unità e alert di conferma.
- [x] **Test:** 11 unitari sul catalogo (schema, unicità, unità intere, note, profili stimati, ricerca, duplicati e match `.3mf`) e 3 E2E (ricerca/filtro/aggiunta/persistenza, 375 px e dettagli, inglese). Route aggiunta ad axe (48 scansioni) e al controllo delle richieste esterne.
- [x] **Budget:** iniziale **233,6/236 KB** gzip; lazy **77,7/80 KB** (la pagina catalogo pesa 4,5 KB gzip); totale **300,9/350 KB**. Nessun aumento dei limiti.
- [x] **Documentazione:** ADR-0033, fonti §7, data-model §2.3.1, architettura, testing, glossario, i18n inventory, CHANGELOG, STATUS, PLAN e questo task.
- [x] **Preview e deploy:** preview Vercel verificata a 375 e 1440 px (29 modelli, due colonne su desktop, nessun overflow, dettagli A1 mini, nessun errore in console); mergiata con la PR #57 (squash `7eec156`) e distribuita in produzione il 02/11/2026 con build `index-qC6ZIM_A.js` / `index-BJQMHja1.css`; verifica pubblica a 375 e 1440 px verde.

## Lista stampanti compatta — 2 novembre 2026

**Stato:** `[x]` — implementata, distribuita e verificata in produzione il 2 novembre 2026 (PR #59, squash `8b07085`, build `index-BjqdEKE_.js` / `index--nSacJA8.css`)
**Riferimenti:** `docs/design/printers-compact-list.md`, `docs/design/design-system.md` §8.17

- [x] **Desktop:** tabella con colonne Stampante, Prezzo, Usura/h, Volume, Azioni e Dettagli; righe `py-3`, `border-t border-rule`, nessuna card esterna. `Table`/`TableScroll` con caption accessibile.
- [x] **Dettagli:** pulsante Dettagli con `aria-expanded` e `aria-controls`, pannello con residuo, vita utile, manutenzione, avvio, tariffa, potenze e note; nessun click globale sulla riga.
- [x] **Mobile:** card separate con bordo e raggio propri, `gap-3`, modello e volume sulla stessa riga, usura/h e prezzo, Dettagli; Modifica/Archivia nel pannello aperto.
- [x] **Catalogo:** banda “29 modelli pronti all’uso” con CTA “Sfoglia il catalogo” sopra l’avviso sulle stime; link in testata mantenuto; il catalogo resta lazy.
- [x] **Accessibilità:** Label in Name rispettata con “Dettagli” visibile + nome stampante `sr-only`; axe verde con pannello aperto a 375 px; nessun overflow a 375/768/1440.
- [x] **Test:** 310 unitari (+1 sul numero di preset nel promo), 95 E2E (73 passati, 22 saltati) più 2 senza endpoint, 49 scansioni axe.
- [x] **Budget:** **234,7/236 KB** iniziali, **77,7/80 KB** lazy e **302,0/350 KB** totali; nessun aumento dei limiti.
- [x] **Documentazione:** design `docs/design/printers-compact-list.md`, design system §8.17, testing, i18n inventory, CHANGELOG, STATUS e PLAN.
- [x] **Preview e deploy:** preview Vercel verificata a 375, 768 e 1440 px (tabella/card corrette, dettagli aperti con `aria-expanded`, pannello e azioni visibili, nessun overflow o errore in console); mergiata con la PR #59 (squash `8b07085`) e distribuita in produzione il 02/11/2026 con build `index-BjqdEKE_.js` / `index--nSacJA8.css`; verifica pubblica a 375, 768 e 1440 px verde.

## EVO-8 — Console admin: utenti, spazi e tetti

**Stato:** `[x]` — implementata, distribuita e attiva in produzione il 04/11/2026 (PR #63, squash `8cfe37c`, build `index-D6ixFw48.js` / `index-DMAw7o4c.css`; backup verificato, migrazione applicata, flag `is_admin` impostato, smoke e verifica reale della console con account temporaneo verdi, runbook §17.2)
**Dipende da:** EVO-2 (tetti e `workspace_limits`), EVO-4 (multi-workspace), EVO-7 (profili)
**ADR:** 0034

- [x] **Migrazione unica** `20261104000000_admin_console.sql`: `profiles.is_admin boolean not null default false`, helper `is_app_admin()`, RPC `admin_overview`, `admin_list_users`, `admin_list_workspaces`, `admin_workspace_members`, `admin_update_workspace_limits` con guardia `not_admin` (42501), `invalid_limit` (22023) e `workspace_not_found` (P0001); grant a `authenticated` con revoke da `public, anon`. Nessuna policy RLS nuova o modificata.
- [x] **pgTAP** `supabase/tests/admin.test.sql`: 34 asserzioni — default false, rifiuto del non-admin su ogni RPC, conteggi overview, fallback 20/500, email visibile a admin non membro, update con `updated_by`, validazioni (148 totali).
- [x] **Data layer**: `AdminGateway` separata (sei metodi) restituita dalla stessa factory `createSupabaseCloudGateway`, tipi `AdminOverview`/`AdminUser`/`AdminWorkspace`/`AdminWorkspaceMember`, mapping `not_admin`/`invalid_limit`; `npm run db:types` rigenerato (+57 righe).
- [x] **Stato**: `src/state/admin-store.ts` con factory iniettata (`checkAdmin` fail-closed, `load`, `selectWorkspace`, `updateLimits` con refresh silenzioso, `reset`), aggancio a `SyncController` al bootstrap della sessione e al logout; gruppo sidebar **Amministrazione** visibile solo se `isAdmin`.
- [x] **UI**: route lazy `/#/admin` con stato riservato per i non-admin; Panoramica (utenti vs tetto con evidenza a tetto, spazi per tipo, preventivi); Utenti (tabella ≥1280/card, filtro email+nome, pill provider); Spazi (uso vs tetti con badge “A tetto”, pannello Dettagli con membri ed editor tetti con validazione e avviso sotto l'uso); i18n area `admin.*` IT/EN (+57 chiavi, parità 1403).
- [x] **Test**: 10 unitari store + 1 mapping gateway (307 totali); E2E `admin.spec.ts` nella runner sync (2 test: console completa con modifica tetti riflessa in Impostazioni → Spazio, stato riservato non-admin); suite predefinita 68 passati/25 saltati; axe su `/#/admin` (53 scansioni); budget iniziale 239,0/240 KB (aumento motivato in ADR-0034), lazy 79,1/80 KB con chunk admin da 3,8 KB gzip.
- [x] **Docs**: runbook (§1, §11, §16.2 via UI, §13 checklist, nuova §17 EVO-8 con SQL admin e troubleshooting `not_admin`, riferimenti §18), ADR-0034 implementato, data-model §7 (invariante 12), testing.md, i18n inventory, TASKS.md. STATUS, README e CHANGELOG aggiornati alla chiusura.
- Nessun cambio a formule, `engineVersion`, snapshot, schema locale v4, seed o RLS esistente.

## EVO-9 — Indicizzazione inglese della landing (`/en`)

**Data:** 05/11/2026 · **ADR:** 0035 · **Piano:** `docs/planning/evo-9-landing-en.md`

- [x] **T9.1 statico EN**: `renderStaticLanding(locale, assetBase)` puro; golden `landing-static-en.html` (immagini `../landing/en/`), golden italiano byte-identico, test anti-ibrido IT/EN.
- [x] **T9.2 testa EN**: `src/features/landing/en-page.ts` (`buildEnglishIndexHtml`, nessun import, stringhe EN tenute allineate ai dizionari da test); lang, canonical `/en/`, OG/Twitter/JSON-LD inglesi, `og-image-en.jpg`, failure esplicito su template drift.
- [x] **T9.3 build**: plugin `landingPages` con `closeBundle` → `dist/en/index.html` dentro `npm run build`; `hreflang` a tre vie nel template per entrambe le pagine.
- [x] **T9.4 boot**: `initialLocale(pathname, stored)` in `src/data/locale.ts` — su `/en/` l'URL vince sulla preferenza, altrove resta la preferenza; test dei falsi prefissi.
- [x] **T9.5 capture bilingue**: `npm run capture:landing` genera IT ed EN (filtro per lingua da CLI, pref salvato via `addInitScript`, nome preventivo dati per locale); `public/landing/en/*.jpg` + `public/og-image-en.jpg`; artifact italiani non ritoccati.
- [x] **T9.6 budget**: voce `HTML EN` a 10 KB gzip con segnalazione dedicata se la pagina manca.
- [x] **T9.7 SEO**: `sitemap.xml` con `xhtml:link` e URL `/en/` (priority 0.8); `robots.txt` invariato.
- [x] **T9.8 verifiche**: +10 unitari (golden EN + separazione IT/EN, mapping testa e sync copia, `initialLocale`), 307→317 unitari totali e +2 E2E `/en/` (meta, hreflang, boot inglese, CTA, storage intatto); 70 e2e locali verdi, `npm run check` verde.
- [x] **T9.9 docs**: ADR-0035, piano, README, deployment, testing, i18n inventory, architecture, TASKS, STATUS.

## EVO-10 — Seed localizzati

**Data:** 05/11/2026 · **ADR:** 0036 · **Piano:** `docs/planning/evo-10-localized-seeds.md`

- [x] **T10.1 copy IT/EN in `seed.ts`**: `SEED_COPY` (tariffa, note stampanti e profili potenza, note materiali, fornitore, nomi e categorie extra); `createSeedConfig(locale = 'it')`; ID e valori economici identici; `seedIds` letterale; export `seedSettings` rimosso (nessun utilizzatore).
- [x] **T10.2 lingua di sessione**: `createInitialData(locale = loadLocalePreference())` in `storage.ts`; `app-store` costruisce `initialData` con `loadLocalePreference()` (path `/en/` o preferenza salvata); il sync dei nuovi spazi personali eredita il default.
- [x] **T10.3 test**: `src/data/seed.test.ts` (6 test: IT invariato, valori identici tra lingue, EN localizzato, ID stabili, `createInitialData` onora la lingua); 317→323 unitari.
- [x] **T10.4 E2E**: sessione `en` → pagina Extra mostra «Zip bag»/«Shipping» e non «Sacchetto zip»; 95→96 E2E (71 passati in locale).
- [x] **T10.5 docs**: ADR-0036, piano, testing, data-model, i18n inventory, architecture, TASKS, STATUS, CHANGELOG.
- [x] **T10.6 merge e CI**: PR #67 (squash `0be2ff9`, build `index-BUyuaNKz.js`); primo run `e2e` rosso per le baseline `en-materiali` cambiate legittimamente dal seed inglese («Generic» al posto di «Generico») → workflow Visual baselines sul branch, 3 PNG committati, secondo run tutto verde; altre 60 baseline byte-identiche.

## EVO-11 — Recupero password self-service

**Data:** 06/11/2026 · **ADR:** 0037 · **Piano:** `docs/planning/evo-11-password-reset.md`

- [x] **T11.1 gateway**: `requestPasswordReset(email, redirectTo)`, `updatePassword(password)`; `exchangeCodeForSession` restituisce `{ session, recovery }` leggendo `data.redirectType` (il redirect PKCE non contiene `type=recovery`, verificato sul campo); errori `weak_password` → `weakPassword` e token scaduto → `recoveryLinkInvalid`.
- [x] **T11.2 store**: stato `recovery` (`idle|requested|pending|saved`), azioni `requestPasswordReset`/`completePasswordReset`/`cancelPasswordReset`; un link di recupero non porta al calcolatore, chiede prima la nuova password.
- [x] **T11.3 UI**: `PasswordResetPage` su `/#/reset-password`, **lazy** (1,4 KB gzip): form email con validazione, conferma neutra che non rivela se l'account esiste, form nuova password con ripetizione, conferma finale; link «Password dimenticata?» nella login con nota su Google; axe a 375/1440.
- [x] **T11.4 password**: minimo portato da 6 a **12** nella UI, allineato al backend (`config.toml` e Admin API).
- [x] **T11.5 E2E**: `auth.spec.ts` legge l'email reale da **Mailpit locale**, segue il link PKCE nello stesso contesto, verifica validazione e mismatch, salva la nuova password, esce e rientra con quella nuova; **5/5 E2E auth verdi** (+1). Nota: l'Admin API `generate_link` produce un link *implicit* inutilizzabile con PKCE, per questo si usa l'inbox reale.
- [x] **T11.6 verifiche e docs**: `npm run check` verde (**328 unitari**, parità i18n **1426**, +23 chiavi), budget JS iniziale **241,1/243 KB** e lazy **80,5/82 KB** (aumenti motivati in `scripts/check-budget.mjs`); ADR-0037, piano, runbook §6.4 riscritto (self-service come via normale, admin come fallback), testing, i18n inventory, architecture, TASKS, STATUS, CHANGELOG. Nessun cambio a formule, `engineVersion`, snapshot, schema v4, RLS, RPC, sync o seed.
- [x] **T11.7 deploy**: PR #68 mergiata (squash `25ff483`, build `index-DttdebUs.js`), CI verde (check, database, e2e). Verifica in produzione: `/auth/v1/recover` risponde **200 neutro** anche per un indirizzo inesistente (nessuna enumerazione), la pagina `/#/reset-password` è servita dal bundle nuovo. Il flusso end-to-end con email reale è coperto dall'E2E su Mailpit locale; la casella di produzione consegna via SMTP Supabase Free (3/ora). Account di prova rimossi, 0 residui.

## Prossimi task

**Storia recente:** EVO-8 console admin (ADR-0034, PR #63, `8cfe37c`, live in produzione), follow-up baseline visual cloud/login/docs/feedback (PR #64, `596456c`) e CLI Supabase v3.0.0 (PR #65, `caea2c3`) sono chiusi; il registro completo resta in `STATUS.md`.

**EVO-9 — Indicizzazione inglese della landing** è chiusa il 05/11/2026 (ADR-0035, PR #66 squash `4db1acd`, build `index-DQLqfdfo.js`): pagina `en/index.html` pre-renderizzata con testa inglese (canonical `/en/`, hreflang a tre vie, OG/Twitter/JSON-LD EN, `og-image-en.jpg`), boot inglese dal path (l'URL vince sulla preferenza salvata), capture bilingue con `public/landing/en/`, sitemap con alternate `xhtml:link`, budget `HTML EN` a 10 KB. **Produzione verificata dopo il merge**: `/en/` 200 con lang/canonical/hreflang/JSON-LD corretti, asset EN 200, sitemap live, root italiana invariata. Nessun cambio a formule, `engineVersion`, snapshot, schema locale v4, auth, RLS, sync o seed. **Nota del follow-up:** i seed localizzati erano la nota conservata da EVO-9 e sono chiusi con EVO-10 (ADR-0036, stesso giorno, PR #67 `0be2ff9`).

**Residuo della roadmap:**
- Verifiche manuali: NVDA su Windows (Safari/VoiceOver provati il 02/11/2026; **prova su stampante fisica superata il 06/11/2026**).
- Evolutive candidate: cambio password dall'interno dell'app per chi è già autenticato, 2FA/passkey, dominio personalizzato (solo se l'apertura lo richiede), fixture Bambu committabile con autorizzazione del modello.

## EVO-12 — SMTP custom per il recupero password

**Data:** 06/11/2026 · **ADR:** 0037 §3.1 · **Piano:** `docs/engineering/workspace-runbook.md` §6.4.1

**Perché:** il recupero password self-service (EVO-11) non consegna email. L'SMTP
integrato di Supabase invia solo ai membri dell'organizzazione, ha 2 email/ora e dal
06/11/2026 è bloccato per bounce rate. `/auth/v1/recover` risponde `200` neutro comunque,
quindi la UI mostra «Controlla la posta» senza che parta nulla.

**Esito:** SMTP custom configurato su Gmail (`smtp.gmail.com:587`, mittente
`doublelayerprints@gmail.com`), rate limit 20/ora. Verificato con invio reale a un account
utente: `recovery_sent_at` valorizzato, token emesso ed **email ricevuta in casella** il
06/11/2026.

- [x] **T12.1 messaggio password**: la UI diceva «Almeno 6 caratteri» con minimo reale 12; allineato in IT/EN e nell'E2E auth.
- [x] **T12.2 docs**: runbook §6.4.1 (opzione dominio proprio e opzione Gmail SMTP, rollback, verifica in sola lettura), ADR-0037 §3.1 con la premessa corretta, nota nel fallback amministrativo.
- [x] **T12.3 scelta provider**: **Gmail SMTP** (06/11/2026). Brevo scartato: non fornisce caselle e riscrive il mittente `@gmail.com` in `...@<id>.t-sender-sib.com`. Acquisito il vincolo 2FA sull'account Google e generata la password per le app.
- [x] **T12.4 configurazione Supabase**: applicata via Management API con `smtp_host=smtp.gmail.com`, porta `587`, mittente e utente `doublelayerprints@gmail.com`, sender name `LayerCost`, `smtp_pass` impostata, `rate_limit_email_sent` da 2 a **20** (max 480/giorno, sotto il tetto Gmail di 500). `mailer_autoconfirm` invariato. Password mai passata dalla chat: file temporaneo `600` letto dal processo e cancellato.
- [x] **T12.5 verifica reale**: `POST /auth/v1/recover` su `tancredi.bosi@gmail.com` → HTTP 200 e `recovery_sent_at` valorizzato con token presente, quindi l'invio è passato da Gmail SMTP. **Nota:** `doublelayerprints@gmail.com` è il mittente, non un account dell'app; una prima richiesta verso quell'indirizzo ha correttamente prodotto `200` neutro senza inviare nulla (nessun account).
- [x] **T12.6 conferma di ricezione**: **email ricevuta** dall'owner il 06/11/2026 sull'indirizzo di un account reale. EVO-11 è da considerarsi realmente chiuso sul percorso di invio; resta consigliato provare il link su un secondo dispositivo.
- [x] **T12.7 avviso in UI**: non serve più. L'SMTP è configurato e verificato, quindi la conferma neutra corrisponde alla realtà.

## EVO-13 — Rimedi dell'audit di sicurezza

**Data:** 06/11/2026 · **ADR:** 0038 · **Report:** `docs/engineering/security-audit-2026-11-06.md`

**Punti chiusi in questa sessione (2, 3 e 6 del report).**

- [x] **T13.1 proiezione cliente nei link** (finding 2): nuovo `src/lib/share-projection.ts` con `SharedQuote`/`SharedQuoteResult`; il payload non contiene più `snapshot`, `result` interno, `createdBy`/`updatedBy` né `status`. Per riga restano prezzo, sconto, durata, quantità e nomi dei materiali con i grammi; niente costi, margine, watt o tariffe. `QuoteOverview` e `QuotePrint` accettano `Quote | SharedQuote`: i campi interni passano solo da `internalResult`, che esiste solo in audience `internal`. Il preventivo importato viene ricalcolato con la configurazione locale. I link preesistenti vengono riproiettati in lettura.
- [x] **T13.2 test dei link**: 6 unitari nuovi, incluso il controllo sul **payload compresso grezzo** (non solo sull'oggetto decodificato) e la compatibilità con i vecchi link completi.
- [x] **T13.3 CSP e anti-framing** (finding 3): `vercel.json` con `Content-Security-Policy` (script solo self + hash del JSON-LD, `frame-ancestors 'none'`, `object-src 'none'`, `connect-src` limitato a Supabase e Formspree) e `X-Frame-Options: DENY`. `tests/config/csp.test.ts` ricalcola l'hash da `index.html` e verifica la policy; `vitest.config.ts` include `tests/config/**`.
- [x] **T13.4 `created_by` non falsificabile** (finding 6): trigger `set_created_fields` su quotes, tariffe, stampanti, materiali ed extra. `created_at` resta scrivibile per non riscrivere le date all'import.
- [x] **T13.5 integrità dell'inviato** (finding 5, parziale): `protect_locked_quote` blocca anche `workspace_id` e `schema_version` su `sent`/`completed`. Archiviazione e soft-delete restano permessi perché la UI li offre e AGENTS.md impone "archivia, non cancellare".
- [x] **T13.6 tetto sugli spostamenti** (finding 7): `enforce_workspace_quote_cap` tratta lo spostamento come un inserimento nella destinazione.
- [x] **T13.7 migrazione e test pgTAP**: `supabase/migrations/20261106120000_security_hardening.sql` e `supabase/tests/hardening.test.sql` (11 asserzioni). `npm run db:test`: **159 pgTAP** verdi su sei file.
- [x] **T13.8 docs**: ADR-0038, report completo `security-audit-2026-11-06.md`, `data-model.md` §6 e invarianti 6/8/10, TASKS, STATUS, CHANGELOG.
- [x] **T13.9 finding 1 confermato e corretto** (auto-confirm + auto-link): letto il codice di GoTrue v2.197.0 (stessa versione in produzione) e riprodotto l'attacco sul backend locale — con auto-confirm l'utente nasce confermato, quindi `if hasEmails && !user.IsConfirmed()` non esegue `RemoveUnconfirmedIdentities` e la password dell'attaccante sopravvive al link Google. **Rimedio:** `mailer_autoconfirm = false` in produzione e in `config.toml`, gateway `{ session, needsConfirmation }`, `SignUpOutcome` nello store, stato «Controlla la posta» con chiavi i18n IT/EN (4 nuove), E2E auth che segue il link reale da Mailpit. Verificato: utente `NON CONFERMATA`, login `email_not_confirmed`, link che conferma e apre la sessione. +2 unitari (338).
- [x] **T13.10 poteri dell'owner** (finding 10): revocati `INSERT`/`UPDATE`/`DELETE` generici su `workspace_members` (restano `SELECT`, `UPDATE (role)`, `DELETE`); trigger `protect_workspace_identity` su `workspaces`. Migrazione `20261106140000_close_audit_findings.sql`, +6 pgTAP.
- [x] **T13.11 dipendenze** (finding 11): `.github/dependabot.yml` (npm settimanale raggruppato, Actions mensile) e `npm audit --omit=dev --audit-level=moderate` nel job `check`.
- [x] **T13.12 verifica limiti di piano** (finding 8 e 9): `password_hibp_enabled` risponde **402** («available on Pro Plans and up») e `audit_log_disable_postgres` non è scrivibile via Management API. Documentati nel runbook §19 come limiti di piano, non debito tecnico.
- [x] **T13.13 finding 4 gestito senza CAPTCHA**: decisione dell'owner. Con la conferma email l'account nasce solo se la mail parte (invio nella stessa transazione); contro gli indirizzi reali mai confermati c'è la migrazione `20261106160000_cleanup_unconfirmed_users.sql`: `delete_unconfirmed_users(grace, limit, dry_run)` + job `pg_cron` `layercost-cleanup-unconfirmed` alle 03:41 UTC, 48 ore di grazia, mai chi ha fatto accesso o ha lasciato tracce. +12 pgTAP (176). **Non adottati:** rate limit più stretto e blocco domini usa-e-getta.
- [x] **T13.14 audit log**: decisione dell'owner di procedere senza. `audit_log_disable_postgres` resta `true` e non è scrivibile via API; documentato come limite.
- [ ] **T13.11 monitoraggio post-deploy**: controllare che le registrazioni reali ricevano la conferma e che nessun account esistente sia rimasto bloccato. **Nota importante:** gli account creati *prima* di questo cambio hanno già `email_confirmed_at` valorizzato e continuano ad accedere; solo le nuove registrazioni richiedono il link.

## EVO-14 — Quantità degli extra fisici per riga

**Data:** 09/12/2026 · **ADR:** 0039 · **Piano:** `docs/planning/evo-14-extra-quantities.md`

**Perché:** un piatto può contenere più oggetti uguali (per esempio cinque portachiavi) ma essere una sola copia della riga; gli extra fisici devono poter avere una quantità propria. Solo extra di riga; gli extra di lavoro restano invariati.

- [x] **T14.1 Dominio**: `PrintLine.extraQuantities` opzionale; `lineExtras = Σ amount × quantity` per copia, poi × `line.quantity`; `ExtraCostDetail` con `quantity`/`unitAmount`/`amount`; errore `INVALID_EXTRA_QUANTITY`; `ENGINE_VERSION` **1.1.0**.
- [x] **T14.2 Schema**: `extraQuantities` record opzionale di interi positivi; schema locale **v4** invariato, nessuna migrazione.
- [x] **T14.3 Stato**: `updateLineExtraQuantity` normalizza a intero ≥ 1 e persiste.
- [x] **T14.4 UI**: sezione “Extra di riga” con casella, prezzo unitario, campo quantità 1–10000 e subtotale; campo disabilitato se non selezionato; chiavi i18n `line.perUnitExtras`/`line.perUnitExtrasHint`/`line.perCopy`/`line.extraQuantityAria` IT/EN.
- [x] **T14.5 Test**: dominio (default 1, quantità 5, copie, errore), proprietà di monotonia, schema (retrocompatibilità e quantità non valida), store, E2E `tests/e2e/extras.spec.ts`.
- [x] **T14.6 Docs**: ADR-0039, piano, `cost-model.md` §5.5 e golden G-22, `data-model.md`, `conventions.md`, `CHANGELOG.md`, `TASKS.md`, `STATUS.md`.

