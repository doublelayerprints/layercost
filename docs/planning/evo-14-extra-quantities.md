# EVO-14 — Quantità degli extra fisici per riga

**Data:** 9 dicembre 2026 · **ADR:** 0039

**Perché:** un piatto può contenere più oggetti uguali (per esempio cinque portachiavi) ma essere una sola copia della riga. Gli extra fisici devono poter avere una quantità propria, senza dipendere dal numero di pezzi stampati insieme.

## Scope

- Solo extra di riga (`perUnit`).
- Gli extra di lavoro (`perJob`, spedizione) restano invariati.
- Quantità per ogni copia della riga, moltiplicata per la `quantity` della riga.

## Task

- [x] **T14.1 Dominio**: `PrintLine.extraQuantities` opzionale; `lineExtras = Σ amount × quantity`; `ExtraCostDetail` con `quantity`/`unitAmount`/`amount`; errore `INVALID_EXTRA_QUANTITY`; `ENGINE_VERSION` a **1.1.0**.
- [x] **T14.2 Schema**: `extraQuantities` come record opzionale di interi positivi; nessuna migrazione e schema locale v4.
- [x] **T14.3 Stato**: azione `updateLineExtraQuantity` con normalizzazione a intero ≥ 1 e persistenza.
- [x] **T14.4 UI**: sezione “Extra di riga” con casella, prezzo, campo quantità e subtotale; campo disabilitato se l'extra non è selezionato; i18n IT/EN.
- [x] **T14.5 Test**: dominio (default 1, quantità extra, copie, errore), proprietà (monotonia), schema (retrocompatibilità e valori non validi), store, E2E del calcolatore.
- [x] **T14.6 Docs**: ADR-0039, `cost-model.md` §5.5 e golden G-22, `data-model.md`, `CHANGELOG.md`, `TASKS.md`, `STATUS.md`, `conventions.md`.

## Acceptance

- Con un piatto da cinque portachiavi (`quantity: 1`) e cinque sacchetti, il costo extra è `5 × prezzo`.
- Con tre copie della riga, il costo extra è `5 × prezzo × 3`.
- Le righe senza `extraQuantities` calcolano come prima.
- `npm run check` verde.
