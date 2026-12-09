# ADR-0039 — Quantità degli extra fisici per riga

**Stato:** Accettato
**Data:** 9 dicembre 2026

## Contesto

Gli extra di riga (`perUnit`) vengono applicati una volta per copia della riga. Una riga può rappresentare un piatto con più oggetti uguali: per esempio cinque portachiavi stampati insieme, con `quantity: 1` e i grammi totali del piatto. In questo caso il vecchio modello permetteva di selezionare il sacchetto una sola volta, quindi il preventivo contava un sacchetto invece di cinque.

La richiesta riguarda solo gli **extra fisici di riga**. Gli extra di lavoro (`perJob`, come la spedizione) restano applicati una volta al preventivo.

## Decisione

1. **Quantità per extra.** `PrintLine.extraQuantities?: Record<string, number>` associa l'ID di un extra di riga alla sua quantità per ogni copia della riga. Un ID assente vale `1`, quindi i dati esistenti non cambiano.
2. **Formula.** Per ogni extra selezionato:
   - `lineExtraUnit = amount × extraQuantity`;
   - `lineExtras = Σ lineExtraUnit` (per copia);
   - il costo di riga continua a essere `directUnitCost × line.quantity`.
3. **Nessuna quantità sugli extra di lavoro.** Gli extra `perJob` restano senza quantità. Se servirà, sarà un'evoluzione separata.
4. **Validazione.** La quantità è un intero almeno pari a `1`. Un valore non valido produce `INVALID_EXTRA_QUANTITY`; lo schema rifiuta mappe con valori non positivi. La UI limita il campo a 1–10000.
5. **Dettaglio.** `ExtraCostDetail` espone `quantity`, `unitAmount` e `amount` (contributo per copia). Gli extra di lavoro usano `quantity: 1`.
6. **UI.** La sezione “Extra di riga” mostra per ogni extra una casella, il prezzo unitario, un campo quantità e il subtotale. Il campo è attivo solo quando l'extra è selezionato.
7. **Versione del motore.** `engineVersion` passa a **1.1.0** perché il costo può cambiare quando la quantità di un extra è maggiore di 1. Senza quantità esplicite i risultati restano identici.
8. **Schema locale.** Il campo è opzionale: lo schema resta **v4** e non serve una migrazione distruttiva. I preventivi salvati continuano a essere ricalcolati dallo snapshot; le righe senza quantità valgono 1.

## Alternative considerate

- **Sostituire `extraIds` con `{ extraId, quantity }[]`.** Più pulito a lungo termine, ma richiede una migrazione dello schema e tocca più punti (import, condivisione, mapper, test). Il campo parallelo è retrocompatibile e sufficiente.
- **Moltiplicatore per pezzo invece di quantità per copia.** Matematicamente simile, ma non permette di distinguere “5 sacchetti su un piatto” da “1 sacchetto per 5 pezzi”. La quantità per copia descrive meglio il caso reale.
- **Quantità anche sugli extra di lavoro.** Utile per più spedizioni, ma non richiesto e fuori dallo scope degli extra fisici.
- **Nessun bump di `engineVersion`.** I risultati esistenti non cambiano, ma la formula acquisisce un input nuovo; il bump rende esplicito il cambio e mantiene la regola “formula = docs + test + versione”.

## Conseguenze

- Un piatto con cinque portachiavi può avere cinque sacchetti: `5 × €0,08 × 1 copia = €0,40`.
- Con tre copie della riga lo stesso extra vale `€1,20`.
- I preventivi e le bozze esistenti, senza `extraQuantities`, mantengono gli stessi costi.
- `cost-model.md`, `data-model.md`, i golden test e la UI documentano il nuovo input.
- Il budget del JS iniziale passa da 243 KB a **245 KB** gzip: la misura dopo EVO-14 è **243,6 KB** (campi quantità, subtotale e chiavi i18n nel chunk iniziale). Motivazione registrata in ADR-0039 e in `scripts/check-budget.mjs`.
- Nessun dato utente viene cancellato e nessuna migrazione è necessaria.
