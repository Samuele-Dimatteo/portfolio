# Brief: portfolio

Documento unico di requisiti, design e piano. Ogni modifica di progettazione si fa qui.

Livello: **L1** (vetrina). Repository pubblico: i contenuti pubblicati sul sito possono stare qui; mai password, chiavi API, file .env, budget o altri dati non destinati al sito.

## Obiettivo
Da qualsiasi dispositivo, un visitatore capisce chi sono e cosa faccio, vede i miei progetti e riesce a inviarmi un messaggio.

## Pubblico
Chiunque, inclusi i clienti, da desktop, laptop, tablet e telefono.

## Pagine
- **Landing:** hero dinamica (chi sono, cosa faccio), About (informazioni ed esperienza), Projects (3 progetti principali e pulsante "tutti i progetti").
- **Progetti:** elenco di tutti i progetti.
- **Contatti:** form di contatto con antispam.
- **Privacy** (`/privacy`): informativa, collegata da footer e form.

## Componenti comuni
- **Header:** logo, navbar con pulsante contatto, piccolo pulsante impostazioni (tema chiaro/scuro e lingua).
- **Footer:** link legali.

## Scelte
- Italiano principale, inglese selezionabile.
- Progetti aggiunti modificando file nel codice, senza CMS.
- Stack: Astro, React, Tailwind CSS, Tabler Icons, con TypeScript. Altro solo se serve e approvato.
  (Deroga al Next previsto dalle regole di pianificazione, decisa dal proprietario.)
- Email del form: all'inizio SMTP Gmail con password per le app; il provider deve essere sostituibile
  (futura casella sul dominio) cambiando solo la configurazione. Credenziali in variabili d'ambiente.
- Statistiche: proposta Umami self-hosted (senza cookie, quindi senza banner); da confermare al deploy.
- Hosting su server proprio con dominio proprio.

## Contenuti
Per ora contenuti di esempio realistici; quelli veri arrivano più avanti e vanno sostituiti prima della consegna.

## Approcci valutati
- **A. Pagine statiche + un endpoint server (scelto):** veloce e semplice, richiede un processo Node.
- **B. Tutto generato dal server:** più carico, nessun vantaggio per un portfolio.
- **C. Tutto statico + servizio esterno per il form:** niente Node, ma dati a terzi e limiti del piano gratuito.

## Architettura
- Astro con adapter `@astrojs/node` (standalone). Tutte le pagine prerenderizzate, solo `/api/contact` gira sul server.
- React solo nelle parti interattive: hero, menu impostazioni, form. Il resto in componenti `.astro`.
- Tailwind CSS tramite `@tailwindcss/vite`. TypeScript strict.

## Sitemap

| Italiano (predefinito) | Inglese |
|---|---|
| `/` | `/en/` |
| `/progetti` | `/en/projects` |
| `/contatti` | `/en/contact` |
| `/privacy` | `/en/privacy` |

Più una pagina 404.

## Lingue e tema
- Routing i18n di Astro. Testi dell'interfaccia in `src/i18n/it.ts` ed `en.ts`, con lo stesso tipo: una chiave mancante blocca il controllo dei tipi.
- Il cambio lingua è un link alla pagina equivalente. Nessun reindirizzamento automatico.
- Tema: segue il sistema, la scelta manuale è salvata in `localStorage` e applicata prima del primo disegno (niente lampeggio).

## Dati dei progetti
Content collection di Astro, un file per progetto:
- titolo e descrizione in `it` ed `en`
- tag tecnologie, immagine con testo alternativo, link al sito e al codice (facoltativi)
- `order` (numero) e `featured` (sì/no)

La landing mostra i primi 3 `featured` in ordine di `order`. La pagina progetti li mostra tutti.
Il clic su un progetto apre il suo link esterno, se c'è. Non ci sono pagine di dettaglio.

## Form di contatto
Campi: nome, email, messaggio, presa visione dell'informativa. Invio in JSON a `POST /api/contact`.
- Validazione sul server (Zod di Astro) con limiti di lunghezza.
- Antispam: campo trappola nascosto e limite di invii per IP in memoria.
- Invio con `nodemailer`. Variabili: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO`.
  Cambiare provider significa cambiare solo queste variabili.
- Il mittente è la casella SMTP, l'email del visitatore va in `Reply-To`.
- Stati visibili: invio in corso, riuscito, errore. In caso di errore il testo scritto resta nel form.
- Il server non salva i messaggi. Il form richiede JavaScript.

## Contenuti di esempio
Progetti e testi inventati ma realistici, con nota "esempio". I contenuti veri destinati al sito possono stare nel repository; i segreti mai.

## SEO
Titolo e descrizione per pagina, `hreflang`, `@astrojs/sitemap`, `robots.txt`.

## Verifica (L1)
- `astro check` e build senza errori.
- Un test automatico su validazione e antispam del form.
- Controllo manuale su mobile e desktop, tastiera, Lighthouse 90+.
- Invio reale di un'email prima della consegna.

## Dipendenze
`astro`, `@astrojs/node`, `@astrojs/react`, `@astrojs/sitemap`, `react`, `react-dom`, `tailwindcss`,
`@tailwindcss/vite`, `@tabler/icons-react`, `nodemailer`, `typescript@^6`, `@astrojs/check`,
`@types/node`, `@types/react`, `@types/react-dom`, `@types/nodemailer`.

## Rimandato
- Aspetto grafico e animazioni della hero: fase di design.
- Statistiche (proposta Umami), server, dominio, proxy e HTTPS: fase di deploy.
  L'informativa privacy va aggiornata quando si sceglie lo strumento di statistiche.

## Fuori ambito
CMS, blog, login, pagine di dettaglio dei progetti, database del sito.

## Piano di implementazione

**Obiettivo:** portfolio Astro bilingue con form di contatto, come descritto sopra.
**Stack:** TypeScript strict, Astro 7 (Node >= 22.23.4), React, Tailwind CSS, Tabler Icons, nodemailer, `node:test`.

### Vincoli globali
- Valgono tutte le sezioni sopra: URL, variabili d'ambiente, dipendenze, contenuti di esempio.
- Variabili SMTP lette a runtime da `process.env`, mai da `import.meta.env` (finirebbero nella build).
- Nessuna dipendenza fuori elenco senza approvazione.
- `.env` non viene caricato da solo in `process.env`: in sviluppo `astro.config.mjs` chiama `process.loadEnvFile()`
  (ignorando il file mancante); il server costruito parte con `node --env-file=.env` o variabili del servizio.
- I file importati dai test usano da `astro:*` solo `import type`; gli import relativi hanno l'estensione `.ts`.
- Per ogni subtask: implementa, verifica, commit e push, mini report.

### Stato
Stati: da fare, in corso, bloccato, fatto. Avanzamento: 0 di 11.

| ID | Subtask | Stato |
|---|---|---|
| D1 | User flow e design system | da fare |
| D2 | Mockup, stati e breakpoint | da fare |
| T1 | Setup progetto | da fare |
| T2 | Layout, lingue, tema | da fare |
| T3 | Dati e pagina progetti | da fare |
| T4 | Landing | da fare |
| T5 | API di contatto | da fare |
| T6 | Pagina contatti | da fare |
| T7 | Privacy, 404, SEO | da fare |
| Q1 | QA | da fare |
| R1 | Deploy e consegna | da fare |

### M1. Design (fase 2)

#### D1. User flow e design system
- **Obiettivo e requisiti:** decidere insieme logo, colori e font; token per tema chiaro e scuro; componenti con stati.
- **Dipendenze:** piano approvato. **Tecnologie:** Figma.
- **Accettazione:** flussi "vede i progetti" e "invia un messaggio" disegnati; token e componenti approvati.
- **Verifica:** contrasto AA in entrambi i temi. **Rischi:** font o immagini senza licenza.

#### D2. Mockup, stati e breakpoint
- **Obiettivo e requisiti:** le 4 pagine e la 404 a 360, 768 e 1440 px; hero animata; stati del form (vuoto, errore, invio, riuscito, fallito); menu mobile e impostazioni.
- **Dipendenze:** D1. **Tecnologie:** Figma.
- **Accettazione:** approvazione di tutte le schermate. **Verifica:** revisione insieme, anche con i testi inglesi.
- **Rischi:** animazione troppo pesante per i telefoni.

### M2. Sviluppo (fase 3)

#### T1. Setup progetto
- **Obiettivo e requisiti:** progetto Astro con adapter Node, React, Tailwind, sitemap; token di D1; `.gitignore` con `.env`; `.env.example` senza valori.
- **File:** `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/styles/global.css`.
- **Produce:** script `dev`, `build`, `check` (`astro check`), `test` (`node --test "tests/**/*.test.ts"`).
- **Dipendenze:** D2. **Tecnologie:** Astro, Tailwind, React.
- **Accettazione:** `npm run check && npm run build` senza errori; in sviluppo una variabile di `.env` è leggibile da `process.env` in un endpoint.
- **Verifica:** stessi comandi e prova temporanea della variabile.
- **Rischi:** versioni recenti con API cambiate: controllare la documentazione ufficiale.

#### T2. Layout, lingue, tema
- **Obiettivo e requisiti:** header (logo, navbar, pulsante contatto, impostazioni), footer, menu mobile, routing IT/EN, tema.
- **File:** `src/i18n/{index,it,en}.ts`, `src/layouts/Base.astro`, `src/components/{Header,Footer}.astro`, `src/components/SettingsMenu.tsx`.
- **Produce:** `type Lang = 'it' | 'en'`; `type RouteKey = 'home' | 'projects' | 'contact' | 'privacy'`; `routes: Record<RouteKey, Record<Lang, string>>`; `t(lang: Lang): Dict` (`en.ts` tipizzato come `it.ts`); `<Base lang route? title description>` (senza `route`, come nella 404, il cambio lingua porta alla home e non c'è `hreflang`).
- **Tema:** chiave `localStorage` `theme` (`light` | `dark`), classe `dark` su `<html>`, script inline nell'head. Se `localStorage` è bloccato segue il sistema senza errori.
- **Dipendenze:** T1. **Tecnologie:** Astro i18n, React.
- **Accettazione:** cambio lingua porta alla pagina equivalente; tema persiste senza lampeggio; tutto usabile da tastiera.
- **Verifica:** `npm run check`; prova manuale, anche con lo storage bloccato. **Rischi:** lampeggio del tema.

#### T3. Dati e pagina progetti
- **Obiettivo e requisiti:** collection con 4-5 progetti di esempio e pagina elenco in due lingue.
- **File:** `src/content.config.ts`, `src/content/projects/*.json`, `src/lib/projects.ts`, `src/components/ProjectCard.astro`, `src/components/pages/ProjectsPage.astro`, `src/pages/progetti.astro`, `src/pages/en/projects.astro`, `tests/projects.test.ts`.
- **Schema:** `title`, `description`, `imageAlt`: `{ it, en }`; `tags: string[]`; `image`; `url?`, `repo?`; `order: number`; `featured: boolean`.
- **Produce:** `sortByOrder(list)`, `pickFeatured(list)` (primi 3 `featured` per `order`); `<ProjectCard project lang>`.
  `src/lib/projects.ts` contiene solo funzioni pure; `getCollection` sta nelle pagine.
- **Dipendenze:** T2. **Tecnologie:** content collections.
- **Accettazione:** tutti i progetti in ordine; link assenti non mostrati.
- **Verifica:** test `pickFeatured returns first three featured by order`: con 4 featured in ordine sparso e 1 no, restituisce gli `order` 1, 2, 3.
- **Rischi:** immagini pesanti: usare `astro:assets`.

#### T4. Landing
- **Obiettivo e requisiti:** hero animata, About con esperienza, 3 progetti e pulsante verso l'elenco.
- **File:** `src/components/Hero.tsx`, `src/components/pages/HomePage.astro`, `src/pages/index.astro`, `src/pages/en/index.astro`.
- **Dipendenze:** T3. **Tecnologie:** React (solo hero).
- **Accettazione:** fedele a D2; testo della hero leggibile senza JavaScript; animazione ferma con `prefers-reduced-motion`.
- **Verifica:** confronto con Figma ai 3 breakpoint; prova senza JavaScript e con movimento ridotto.
- **Rischi:** hero che abbassa Lighthouse.

#### T5. API di contatto
- **Obiettivo e requisiti:** `POST /api/contact` con validazione, antispam e invio email.
- **File:** `src/lib/contact.ts`, `src/lib/mail.ts`, `src/pages/api/contact.ts` (`prerender = false`), `tests/contact.test.ts`.
- **Produce:**
  - `createRateLimiter(max: number, windowMs: number, now?: () => number): (key: string) => boolean`
  - `handleContact(body: unknown, ip: string, deps: { allow(ip: string): boolean; send(m: Message): Promise<void> }): Promise<{ status: 200 | 400 | 429 | 502 }>`
  - `type Message = { name: string; email: string; message: string }`; `sendMail(m: Message): Promise<void>`
- **Endpoint:** se il JSON non si legge, passa `null` a `handleContact`.
- **Regole:** campi `name` 1-100 senza a capo, `email` valida fino a 254, `message` 10-5000, `privacy: true`, trappola `website`. Trappola compilata: 200 senza invio. Limite: 5 invii ogni 10 minuti per IP. `SMTP_PORT` 465 usa TLS implicito.
- **Dipendenze:** T1. **Tecnologie:** Zod (`astro/zod`), nodemailer.
- **Accettazione e verifica** (`npm test`):
  - dati validi: 200 e `send` chiamato una volta
  - corpo `null` o non valido, nome con a capo, messaggio di 9 caratteri, `privacy` falso: 400, nessun invio
  - `website` compilato: 200, nessun invio
  - sesto invio in 10 minuti: 429; dopo la finestra torna 200
  - `send` che fallisce, anche per variabili mancanti: 502
- **Rischi:** dietro un proxy l'IP può risultare uguale per tutti (da configurare in R1).

#### T6. Pagina contatti
- **Obiettivo e requisiti:** form con etichette, errori per campo, link all'informativa, stati di D2.
- **File:** `src/components/ContactForm.tsx`, `src/components/pages/ContactPage.astro`, `src/pages/contatti.astro`, `src/pages/en/contact.astro`.
- **Dipendenze:** T2, T5. **Tecnologie:** React, `fetch`.
- **Accettazione:** pulsante disattivato durante l'invio; su errore o rete assente il testo resta; messaggi nella lingua della pagina e annunciati ai lettori di schermo; avviso se JavaScript è disattivato.
- **Verifica:** prova manuale di ogni stato, doppio clic e rete spenta. **Rischi:** senza SMTP si vede solo l'errore: per provare il successo serve un account di test.

#### T7. Privacy, 404, SEO
- **Obiettivo e requisiti:** informativa IT/EN (bozza, non è consulenza legale), 404, titoli, descrizioni, `hreflang`, sitemap, `robots.txt`.
- **File:** `src/components/pages/PrivacyPage.astro`, `src/pages/privacy.astro`, `src/pages/en/privacy.astro`, `src/pages/404.astro`, `public/robots.txt`.
- **Dipendenze:** T3, T4, T6. **Tecnologie:** `@astrojs/sitemap`.
- **Accettazione:** 404 bilingue; ogni pagina ha titolo e descrizione, e `hreflang` (esclusa la 404); sitemap generata.
- **Verifica:** build e controllo dell'HTML. **Rischi:** dominio non ancora noto: `site` provvisorio, da cambiare in R1.

### M3. QA (fase 4)

#### Q1. QA
- **Obiettivo e requisiti:** tutta la checklist "Definition of Done" di PLANNER.md, con report.
- **Dipendenze:** T1-T7. **Tecnologie:** Lighthouse, `npm audit`, browser.
- **Accettazione:** almeno 90% dei criteri superati, nessun problema critico, Lighthouse 90+.
- **Verifica:** Chrome, Firefox, Safari (dove disponibile), mobile; invio reale di un'email.
- **Rischi:** password per le app non ancora creata.

### M4. Deploy e consegna (fase 5)

#### R1. Deploy e consegna
- **Obiettivo e requisiti:** anteprima, poi produzione sul server: Node, processo persistente, proxy, HTTPS, variabili, statistiche, contenuti veri, istruzioni e manutenzione.
- **Dipendenze:** Q1, dati di server e dominio, contenuti veri. **Tecnologie:** da decidere con il server.
- **Accettazione:** sito online in HTTPS, email ricevuta, limite invii basato sull'IP reale, nessun contenuto di esempio.
- **Verifica:** prova dal dominio pubblico. **Rischi:** server senza Node adatto o senza risorse per Umami.

### Decisioni
Scelte e motivi sono nelle sezioni "Scelte" e "Approcci valutati".

- Piano approvato; fase in corso: 2 (design).
- Esecuzione: per ogni subtask sotto-agenti in parallelo, quanti ne servono (massimo 5), ciascuno su file
  o parti distinte; un subtask alla volta. Revisore sempre alla fine.

## Questioni aperte
- Testi, foto, esperienza e progetti veri.
- Logo, colori, font: da decidere insieme in fase di design.
- Dettagli di server e dominio: in fase di deploy.
- Conferma di Umami e risorse necessarie sul server (al deploy).
- Scadenza: il prima possibile, senza data fissa.
