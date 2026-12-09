# Modello dati

**Stato:** implementazione v1.0.0
**Codice:** `src/domain/types.ts`, `src/data/schemas.ts`, `src/data/storage.ts`

> Fase 5: il modello cloud è implementato in T5.4.2 (`supabase/migrations/20261028120000_init.sql`). Il dominio locale resta invariato; vedi §7 per le tabelle cloud.

---

## 1. Principi

- Le entità persistite hanno ID stabili.
- Il dominio usa unità intere: µ€, bp, secondi, centigrammi, watt, Wh.
- I preventivi salvati sono **snapshot economici**: le modifiche usano le tariffe congelate e non cambiano i prezzi. Dopo invio/completamento sono bloccati.
- Le entità referenziate si archiviano, non si cancellano.
- Lo schema è versionato; l'import valida prima di sostituire.
- Il repository è astratto: in v1 è locale, in futuro potrà essere cloud.

---

## 2. Entità

### 2.1 `Settings`

| Campo                | Tipo                                 | Note                                 |
| -------------------- | ------------------------------------ | ------------------------------------ |
| `currency`           | `'EUR'`                              | Fisso in v1                          |
| `locale`             | `'it-IT'`                            | Formattazione                        |
| `tariffs`            | `EnergyTariff[]`                     | Storico tariffe                      |
| `laborRatePerHour`   | `MicroEur`                           | Default 0                            |
| `failureRateBp`      | `BasisPoints`                        | Default 5%                           |
| `timeOverheadBp`     | `BasisPoints`                        | Default 0%                           |
| `pricingMode`        | `'markup' \| 'margin'`               | Default markup                       |
| `markupBp`           | `BasisPoints`                        | Default 30%                          |
| `marginBp`           | `BasisPoints`                        | Default 25% (usato se mode = margin) |
| `roundingStep`       | `MicroEur`                           | Default €0,10                        |
| `roundingMode`       | `'up' \| 'nearest' \| 'down'`        | Default up                           |
| `vatMode`            | `'none' \| 'excluded' \| 'included'` | Default none                         |
| `vatRateBp`          | `BasisPoints`                        | Default 22%                          |
| `allocationMode`     | `'proportional' \| 'equalPerUnit'`   | Default proportional                 |
| `onboardingComplete` | `boolean`                            | Guida iniziale                       |

### 2.2 `EnergyTariff`

| Campo           | Tipo         | Note            |
| --------------- | ------------ | --------------- |
| `id`            | string       | UUID o seed     |
| `label`         | string       | Etichetta       |
| `pricePerKWh`   | `MicroEur`   | Costo marginale |
| `effectiveFrom` | `YYYY-MM-DD` | Decorrenza      |
| `notes`         | string?      |                 |

La tariffa corrente è quella con `effectiveFrom` più recente e ≤ data del preventivo. La stampante può avere `energyTariffId` per un contratto diverso.

### 2.3 `Printer`

| Campo                | Tipo                                            | Note                             |
| -------------------- | ----------------------------------------------- | -------------------------------- |
| `id`                 | string                                          |                                  |
| `name`, `model`      | string                                          |                                  |
| `purchasePrice`      | `MicroEur`                                      |                                  |
| `residualValueBp`    | `BasisPoints`                                   | 0–100%                           |
| `expectedLifeHours`  | number                                          | > 0                              |
| `maintenancePerHour` | `MicroEur`                                      |                                  |
| `startupMinutes`     | number                                          |                                  |
| `multicolor`         | boolean                                         | ACE/AMS                          |
| `buildVolumeMm`      | `[number, number, number]`                      |                                  |
| `ratedPowerW`        | number                                          | Informativa, non usata nel costo |
| `powerProfiles`      | `Partial<Record<MaterialFamily, PowerProfile>>` | W medi                           |
| `defaultAvgWatts`    | `Watts`                                         | Fallback                         |
| `energyTariffId`     | string?                                         | Override tariffa                 |
| `notes`              | string?                                         |                                  |
| `archived`           | boolean                                         |                                  |

`PowerProfile`: `{ avgWatts: Watts; source: 'measured' | 'estimated' | 'vendor'; note?: string }`.

#### 2.3.1 Catalogo stampanti

`src/data/printer-catalog.ts` contiene 29 preset statici per le stampanti FDM più diffuse. Il catalogo **non è un'entità persistita**: non fa parte di `AppData`, non ha `schemaVersion`, non viene salvato in `layercost:data`, nei backup, negli snapshot o nel cloud e non è letto dal motore di costo.

- `PrinterCatalogEntry` descrive marca, nome, `model` compatibile con lo slicer, prezzo, valore residuo, vita utile, manutenzione, avvio, multicolor, volume, potenza nominale, quattro profili medi stimati (PLA, PETG, ABS, ASA) più il default, note IT/EN, fonte e confidenza.
- `catalogEntryToPrinter(entry, locale)` restituisce `Omit<Printer, 'id'>` con `archived: false`, nessun `energyTariffId`, note nella lingua attiva e profili `source: 'estimated'`.
- L'aggiunta usa il normale `addPrinter`, che genera l'ID e salva una copia modificabile. Lo stesso modello può essere aggiunto più volte.
- Le due stampanti del seed (Kobra 3 e Kobra X) sono escluse dal catalogo perché già presenti nella configurazione iniziale.
- I nomi, le note e le categorie del seed sono localizzati IT/EN (EVO-10, ADR-0036): gli ID e i valori economici sono identici nelle due lingue; il seed applica la lingua della sessione solo alla prima creazione e i dati esistenti non vengono mai rinominati.
- Il campo `model` segue il nome dello slicer per essere proposto dall'import `.3mf` con match esatto.

### 2.4 `Material`

| Campo               | Tipo             | Note                        |
| ------------------- | ---------------- | --------------------------- |
| `id`                | string           |                             |
| `name`              | string           |                             |
| `family`            | `MaterialFamily` | PLA, PETG, ABS…             |
| `pricePerKg`        | `MicroEur`       |                             |
| `spoolNetWeightG`   | number           | Solo filamento; informativo |
| `supplier`, `color` | string?          |                             |
| `failureRateBp`     | `BasisPoints?`   | Override                    |
| `notes`             | string?          |                             |
| `archived`          | boolean          |                             |

### 2.5 `Extra`

| Campo      | Tipo                    | Note |
| ---------- | ----------------------- | ---- |
| `id`       | string                  |      |
| `name`     | string                  |      |
| `amount`   | `MicroEur`              |      |
| `unit`     | `'perUnit' \| 'perJob'` |      |
| `category` | string?                 |      |
| `archived` | boolean                 |      |

Un extra `perJob` non può essere attaccato a una riga; un extra `perUnit` non può essere attaccato al lavoro.

### 2.6 `PrintLine`

| Campo                     | Tipo                                                     | Note                                    |
| ------------------------- | -------------------------------------------------------- | --------------------------------------- |
| `id`                      | string                                                   |                                         |
| `name`                    | string                                                   |                                         |
| `printerId`               | string                                                   |                                         |
| `timeSeconds`             | `Seconds`                                                | Tempo slicer                            |
| `materials`               | `{ materialId, grams: Centigrams }[]`                    | Multi-materiale                         |
| `quantity`                | number                                                   | ≥ 1                                     |
| `finishingSecondsPerUnit` | `Seconds`                                                |                                         |
| `extraIds`                | string[]                                                 | Extra `perUnit`                         |
| `extraQuantities`         | `Record<string, number>?`                                | Quantità per copia, default 1           |
| `overrides`               | `{ powerOverrideW?, energyOverrideWh?, failureRateBp? }` |                                         |
| `discount`                | `DiscountRule?`                                          | Sconto sulla riga, dopo il ricarico     |
| `color`                   | string?                                                  | Filamento `#rrggbb`, solo presentazione |
| `notes`                   | string?                                                  |                                         |

`DiscountRule` è un'unione discriminata:

```ts
type DiscountRule =
  | { mode: 'percent'; valueBp: BasisPoints } // 0–90%
  | { mode: 'amount'; amount: MicroEur } // importo fisso, limitato al prezzo
```

Un importo fisso di riga si applica al totale della riga, non a ogni pezzo. Lo sconto è commerciale: non entra nel costo, nello snapshot economico o nella riserva guasti.

> **Quantità degli extra (EVO-14, ADR-0039):** `extraQuantities` è opzionale e associa l'ID di un extra `perUnit` alla quantità per ogni copia della riga. Un ID assente vale 1, quindi le righe esistenti non cambiano. Il costo dell'extra è `amount × extraQuantity` per copia, poi moltiplicato per `quantity`. Gli extra `perJob` non hanno quantità. Lo schema resta **v4**.

> **Import `.3mf` (T5.3.3):** il mapping produce solo `PrintLine` esistenti. Ogni piatto selezionato diventa una riga con `quantity: 1`, `finishingSecondsPerUnit: 0`, `extraIds: []` e `overrides: {}`. `timeSeconds` è il `prediction` dello slicer; i grammi sono la somma dei filamenti mappati sullo stesso materiale, in centigrammi. Nessun campo `source` e nessun supplemento AMS/ACE.
>
> **Colore filamento (T5.17):** `color` è un campo opzionale `#rrggbb` aggiunto in modo retrocompatibile; lo schema resta **v3** e i dati esistenti non richiedono migrazione. Non entra in formule, snapshot economico o `engineVersion`: serve solo a riconoscere la stampa in UI e in stampa.

### 2.7 `Quote`

| Campo                    | Tipo                                                | Note                         |
| ------------------------ | --------------------------------------------------- | ---------------------------- |
| `id`                     | string                                              |                              |
| `name`                   | string                                              |                              |
| `quoteDate`              | `YYYY-MM-DD`                                        | Usata per le tariffe         |
| `customer`               | string?                                             |                              |
| `locale`                 | `'it' \| 'en'`                                      | Lingua del documento         |
| `status`                 | `'draft' \| 'saved' \| 'sent' \| 'completed'`       | Modificabile solo `saved`    |
| `lines`                  | `PrintLine[]`                                       |                              |
| `job`                    | `{ setupSeconds, designSeconds, extraIds, notes? }` |                              |
| `pricing`                | `QuotePricing`                                      | Snapshot delle scelte prezzo |
| `snapshot`               | `QuoteSnapshot?`                                    | Solo salvati                 |
| `result`                 | `QuoteResult?`                                      | Solo salvati                 |
| `engineVersion`          | string?                                             |                              |
| `createdAt`, `updatedAt` | ISO string                                          |                              |
| `archived`               | boolean?                                            |                              |
| `createdBy`, `updatedBy` | UUID string?                                        | Solo cloud; audit            |

`QuotePricing`: `{ mode, markupBp, marginBp, roundingStep, roundingMode, discount?: DiscountRule, vatMode, vatRateBp }`.

> **Sconti (ADR-0023):** `PrintLine.discount` e `QuotePricing.discount` sono opzionali; l'assenza equivale a nessuno sconto. Lo sconto del preventivo si applica dopo quelli di riga. Lo schema passa a **v4**: la migrazione v3 → v4 converte `discountBp` positivi in `{ mode: 'percent', valueBp }`, tratta `0` come nessuno sconto e conserva il raw in `layercost:backup:schema-3`. I link condivisi pre-v4 vengono normalizzati in lettura.

> **Fase 5 — implementato (T5.6.3):** ADR-0019 aggiunge `locale: 'it' | 'en'` a `Quote` e porta lo schema a **v2**. La migrazione v1 → v2 assegna `locale: 'it'` ai preventivi esistenti e alla bozza, anche dentro un envelope di export. La lingua non entra nello snapshot economico: è un metadato del documento.
>
> **Modifica (ADR-0020):** `saved` è modificabile in place. La modifica usa la configurazione dello snapshot e non cambia `capturedAt`; il risultato viene ricalcolato con le stesse tariffe. `sent` e `completed` sono bloccati e si correggono solo duplicando. Lo schema passa a **v3** senza cambiare i dati esistenti: `draft` e `saved` restano validi.

> **Audit cloud (T5.4.5, EVO-7):** in modalità connessa `createdBy` e `updatedBy` sono gli UUID dei membri che hanno creato e modificato il preventivo, mappati da `quotes.created_by`/`updated_by`. Sono metadati opzionali, non entrano nello snapshot economico, non cambiano `engineVersion` e non vengono riscritti dal client in update. Restano fuori dai link condivisi. Negli spazi condivisi la UI mostra creatore e ultima modifica con il nome visibile del profilo (`profiles.display_name`), oppure “te” per l'utente corrente; l'email completa resta visibile solo agli owner. Lo schema locale resta **v4**.

### 2.8 `QuoteSnapshot`

```ts
interface QuoteSnapshot {
  config: CostConfig // copia completa di settings, printers, materials, extras
  capturedAt: string
  engineVersion: string
}
```

La copia completa rende il preventivo indipendente dalle modifiche future. Il risultato è memorizzato in `Quote.result`; il ricalcolo usa lo snapshot.

### 2.9 `QuoteResult` e `LineResult`

`QuoteResult` contiene:

- `lines: LineResult[]`;
- `directTotal`, `jobLabor`, `jobExtras`, `jobFixedTotal`, `totalCost`;
- `rawPrice`, `lineDiscountTotal`, `quoteDiscount`, `discount` (somma dei due);
- `netPriceCents`, `vatCents`, `grossPriceCents`;
- `effectiveMarginBp`;
- dettagli di setup/design ed extra;
- `engineVersion`, `quoteDate`.

`LineResult` contiene i componenti (`material`, `energy`, `depreciation`, `maintenance`, `labor`, `extras`, `failure`), i costi diretti, la quota fissa, il costo pieno, lo sconto di riga applicato (`discount`), il prezzo allocato e i dettagli materiali/extra. I dettagli degli extra espongono `quantity`, `unitAmount` e `amount` (contributo per copia); gli extra di lavoro usano `quantity: 1`.

---

## 3. `AppData`

```ts
interface AppData {
  schemaVersion: 4
  config: CostConfig
  quotes: Quote[]
  draft: Quote
}
```

- `config` contiene `settings`, `printers`, `materials`, `extras`.
- `draft` è il preventivo in corso; viene salvato automaticamente.
- `quotes` contiene i preventivi salvati.

### 3.1 Chiavi `localStorage`

| Chiave                          | Contenuto                         |
| ------------------------------- | --------------------------------- |
| `layercost:data`                | `AppData` serializzato            |
| `layercost:corrupt:<timestamp>` | Backup raw di dati non leggibili  |
| `layercost:backup:schema-<n>`   | Backup raw prima della migrazione |

Il backup di migrazione usa una chiave stabile per versione di partenza (`layercost:backup:schema-1`), così non cresce a ogni avvio.

### 3.2 Export

```json
{
  "app": "LayerCost",
  "schemaVersion": 4,
  "exportedAt": "2026-10-23T12:00:00.000Z",
  "data": {
    "schemaVersion": 4,
    "config": {},
    "quotes": [],
    "draft": { "locale": "it" }
  }
}
```

L'import accetta anche un `AppData` diretto. Dopo la validazione, i preventivi vengono ricalcolati dallo snapshot; se il ricalcolo fallisce, il preventivo resta senza risultato e la UI lo segnala.

---

## 4. Invarianti

1. `schemaVersion` è `4`: la catena v1 → v2 → v3 → v4 aggiunge `locale: 'it'`, gli stati del preventivo e converte `discountBp` in regola percentuale; salva un backup raw prima di applicarla.
2. Ogni import viene validato con Zod prima di sostituire i dati.
3. Un preventivo `saved` è modificabile in place usando lo snapshot; `sent` e `completed` sono bloccati. “Aggiorna prezzi” e la duplicazione creano una copia.
4. Un'entità con `archived = true` non è selezionabile per nuove righe, ma resta nello snapshot storico.
5. Le entità referenziate non si cancellano definitivamente.
6. Le tariffe sono selezionate per data; la data del preventivo è la chiave.
7. I prezzi di riga sono un'allocazione del prezzo netto totale, non prezzi indipendenti.
8. Il risultato non contiene `NaN`, `Infinity` o valori negativi (tranne il margine effettivo, che può essere negativo).

---

## 5. Migrazioni

- La versione corrente è `4`.
- `migrateAppData` rifiuta versioni future e versioni non numeriche.
- v1 → v2: `locale: 'it'` a preventivi e bozza.
- v2 → v3: abilita gli stati `draft | saved | sent | completed`.
- v3 → v4: `QuotePricing.discountBp` positivo diventa `discount: { mode: 'percent', valueBp }`; `0` diventa nessuno sconto e `PrintLine.discount` resta assente. Backup raw in `layercost:backup:schema-3`.
- In futuro: aggiungere una funzione per ogni versione e un fixture di test.
- Prima di una migrazione distruttiva, l'app deve conservare un backup raw.

---

## 6. Privacy e sicurezza

- In modalità ospite i dati restano nel browser; nessun backend.
- Con account, configurazione e preventivi sono su Supabase in regione EU; bozza, tema e lingua restano locali.
- I link condivisi contengono una **proiezione cliente** del preventivo nell'URL: prezzi, quantità, durata e nomi dei materiali. Non contengono lo snapshot economico, i costi, il margine, i watt, le tariffe, i prezzi d'acquisto né i metadati di audit (ADR-0038 §2.1). I link creati prima di questa modifica vengono riproiettati in lettura.
- L'import non esegue codice: JSON + validazione Zod.
- Nessun `eval`, nessun `dangerouslySetInnerHTML`.
- Svuotare i dati del browser cancella i dati: il backup JSON è l'unica copia esterna.
- L'export `.xlsx` è locale e di sola lettura: serve per analisi e non sostituisce il backup JSON.
- `vercel.json` impone CSP con `script-src` basato sull'hash del JSON-LD, `frame-ancestors 'none'` e `connect-src` limitato a Supabase e Formspree (ADR-0038 §2.2). Un test ricalcola l'hash da `index.html`.
- La registrazione richiede la **conferma email** (`mailer_autoconfirm = false`, ADR-0038 §2.6): senza il link l'account resta non confermato e il login risponde `email_not_confirmed`. È la protezione contro il pre-account takeover via auto-link Google.

---

## 7. Schema cloud (T5.4.2)

Il modello cloud è in `supabase/migrations/20261028120000_init.sql`, `supabase/migrations/20261030120000_multi_workspace.sql`, `supabase/migrations/20261031120000_profiles.sql`, `supabase/migrations/20261102120000_signup_cap_and_workspace_limits.sql` e `supabase/migrations/20261104000000_admin_console.sql`; i tipi sono generati in `src/data/cloud/database.types.ts` e i mapper in `src/data/cloud/mappers.ts`. La produzione usa il progetto Supabase `layercost-prod` (`jcxkfhjgstdgrjazlnpq`, `eu-central-1`) con due account `owner` nello spazio condiviso `ws-doublelayer` e uno spazio personale per ciascuno (ADR-0028).

Gli account (email, password, sessione) sono gestiti da **Supabase Auth** in `auth.users`; i nomi visibili vivono nella tabella applicativa `profiles`, le membership collegano `auth.users` ai workspace. La sessione è un token tecnico nel browser, non un dato economico e non entra nei backup.

| Tabella             | Contenuto                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------- |
| `workspaces`        | Spazio; ID `text` stabile; `kind` `personal` o `shared`                                     |
| `profiles`          | Nome visibile unico per utente e flag `is_admin` (EVO-8); leggibili solo via RPC             |
| `workspace_members` | Membership `owner`/`editor`; PK `(workspace_id, user_id)`, FK a `auth.users`                |
| `workspace_invites` | Codici invito monouso; solo hash SHA-256, scadenza, ruolo e revoca                          |
| `workspace_limits`  | Tetti per spazio `max_members` (default 20) e `max_quotes` (default 500); client in sola lettura (EVO-2) |
| `settings`          | Una riga per workspace, campi scalari di `Settings`                                         |
| `energy_tariffs`    | Tariffe energia con `effective_from`                                                        |
| `printers`          | Stampanti, profili potenza JSONB, `archived_at`                                             |
| `materials`         | Materiali, famiglia, prezzo al kg, `archived_at`                                            |
| `extras`            | Extra `perUnit`/`perJob`, `archived_at`                                                     |
| `quotes`            | Preventivi `saved`/`sent`/`completed`; righe, lavoro, prezzo, snapshot e risultato in JSONB |

Le tabelle dati (`energy_tariffs`, `printers`, `materials`, `extras`, `quotes`) hanno **PK `(workspace_id, id)`**: ogni spazio può riusare gli stessi ID di seed (`printer-kobra-3`, `material-pla`, …). Le FK restano confinate allo spazio, per esempio `printers (workspace_id, energy_tariff_id) → energy_tariffs (workspace_id, id)`.

Invarianti cloud:

1. Le bozze restano locali: `quotes.status` ammette solo `saved`, `sent` e `completed`.
2. RLS su ogni tabella; l'accesso è consentito solo ai membri del workspace tramite `is_workspace_member`.
3. `workspace_members` si modifica solo tramite le RPC degli inviti per l'ingresso: `authenticated` non ha `INSERT` diretto e conserva `SELECT`, `UPDATE (role)` e `DELETE` (ADR-0038 §2.7). L'ultimo owner non può essere rimosso. Le colonne `id`, `kind`, `created_by` e `created_at` di `workspaces` sono immutabili per i ruoli applicativi; la rinomina tocca solo `name`.
4. Un utente può appartenere a più workspace e ha uno spazio personale automatico (`kind = 'personal'`), creato dalla RPC `ensure_personal_workspace` se manca. Gli spazi condivisi si creano con `create_workspace`; il tetto è 10 spazi condivisi posseduti per utente, più il personale.
5. Gli inviti sono codici da 16 byte mostrati una sola volta; il database conserva solo l'hash, la scadenza (1–30 giorni) e il ruolo. Il riscatto crea la membership con la RPC `redeem_invite`; il tetto membri è configurabile in `workspace_limits` (default 20) e i pre-check delle RPC usano lo stesso valore.
6. I preventivi `sent`/`completed` non cambiano i campi economici, `workspace_id` o `schema_version`; un trigger blocca anche le transizioni all'indietro. Archiviazione e soft-deletion restano permesse per ogni stato (ADR-0038 §2.4).
7. La cancellazione fisica non è concessa: si usano `archived_at` e `deleted_at`.
8. `updated_at`/`updated_by` sono impostati dal database; il client non li usa per i calcoli. `created_by` è imposto dal trigger `set_created_fields` a `auth.uid()` all'inserimento per i ruoli applicativi, così un membro non può attribuire un preventivo a un altro; `created_at` resta scrivibile perché il primo accesso importa i preventivi con le date originali (ADR-0038 §2.3).
9. I soldi restano interi in micro-euro, le percentuali in basis point, il tempo in secondi e la massa in centigrammi.
10. Il signup è aperto con un tetto globale di 1000 utenti applicato dall'Auth Hook `before-user-created` (`handle_before_user_created`, errore `signup_limit_reached`); i tetti per workspace sono applicati dai trigger `workspace_members_cap`/`quotes_cap` con advisory lock (`member_limit_reached`/`quote_limit_reached`), sono modificabili solo via SQL/runbook e la RPC `workspace_usage` alimenta la UI. I preventivi archiviati contano per il tetto, i soft-deleted no; il ripristino di un tombstone e lo spostamento in un altro workspace riverificano il tetto (EVO-2, ADR-0027; ADR-0038 §2.5).
11. `profiles` contiene un solo nome visibile per utente (1–40 caratteri), creato alla prima chiamata `get_my_profile` con backfill iniziale da nome Google o parte locale dell'email. Non ha grant diretti: lettura e scrittura passano da `get_my_profile`/`set_my_profile`; `list_workspace_members` espone `display_name` a tutti i membri, mentre l'email resta solo agli owner. Nessun trigger applicativo su `auth.users`: il restore data-only di auth seguito da public non duplica i profili.
12. La console admin (EVO-8, ADR-0034) è identificata da `profiles.is_admin` (default `false`, impostato via SQL una-tantum al deploy): nessun ruolo nuovo in `workspace_members`. Le sei RPC `is_app_admin`/`admin_overview`/`admin_list_users`/`admin_list_workspaces`/`admin_workspace_members`/`admin_update_workspace_limits` sono `security definer` con guardia `not_admin` (42501), zero grant diretti alle tabelle e nessuna modifica alla RLS esistente. Espongono solo dati operativi (email, nome visibile, provider, timestamp, conteggi), mai contenuti dei preventivi; la modifica dei tetti via `admin_update_workspace_limits` registra `updated_by` e lascia i trigger come fonte di verità. Le azioni distruttive (cancellazione account, membri, spazi, preventivi) restano fuori dal browser.

Test: `supabase/tests/rls.test.sql` (33 asserzioni), `supabase/tests/multi_workspace.test.sql` (41 asserzioni: ID uguali in due spazi, spazio personale, tetti, inviti, ultimo owner, email dei membri), `supabase/tests/profiles.test.sql` (17 asserzioni: creazione lazy, backfill, nome visibile, validazione, directory e isolamento), `supabase/tests/caps.test.sql` (23 asserzioni su tetto signup, `workspace_limits`, trigger e `workspace_usage`) `supabase/tests/admin.test.sql` (34 asserzioni su guardia `not_admin`, conteggi overview, fallback dei tetti, email all'admin non membro, update con `updated_by` e validazioni) e `supabase/tests/hardening.test.sql` (11 asserzioni sull'audit: `created_by` non falsificabile, `created_at` preservato all'import, inviato non spostabile, archiviazione e soft-delete permessi, tetto applicato agli spostamenti), più `src/data/cloud/mappers.test.ts`.

**Dati tecnici del sync (fuori da `AppData`):**

- `layercost:cloud-cache:<workspaceId>` — copia di lavoro della modalità connessa, una per spazio; non sovrascrive `layercost:data`. La chiave legacy `layercost:cloud-cache` migra verso lo spazio attivo al primo accesso.
- `layercost:sync-state:<workspaceId>` — outbox, metadati `updated_at`, `workspaceId` e ultimo sync, uno per spazio. La chiave legacy `layercost:sync-state` migra solo se appartiene allo spazio attivo.
- `layercost:active-workspace` — ID dello spazio attivo; `layercost:pending-seed` elenca gli spazi nuovi da popolare con il seed.
- La sessione Supabase è nella chiave `sb-<project-ref>-auth-token` gestita da `supabase-js`; non entra nei backup.

**Amministrazione:** `service_role` ha grant completi sulle tabelle solo per script admin (bootstrap, E2E, backup) e non viene usato dal client. `protect_last_owner` protegge gli utenti autenticati ma consente alle richieste senza subject JWT (service role/SQL) di rimuovere l'ultimo owner, così la cancellazione di un workspace può fare cascade. Il cleanup di test usa `delete from workspaces` con le FK attive. La procedura operativa è in `docs/engineering/workspace-runbook.md`.

**Spazi separati (ADR-0028):** ogni utente ha uno spazio personale e può appartenere a più spazi condivisi. `list_my_workspaces`, `list_workspace_members` e `list_workspace_invites` sono RPC `security definer`; `workspace_invites` non ha grant diretti per `authenticated`, quindi il token hash non è leggibile dal client. La creazione degli spazi e il riscatto degli inviti passano da RPC con advisory lock e tetti espliciti.
