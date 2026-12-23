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
`@tailwindcss/vite`, `@tabler/icons-react`, `nodemailer`, `typescript`, `@astrojs/check`.

## Rimandato
- Aspetto grafico e animazioni della hero: fase di design.
- Statistiche (proposta Umami), server, dominio, proxy e HTTPS: fase di deploy.
  L'informativa privacy va aggiornata quando si sceglie lo strumento di statistiche.

## Fuori ambito
CMS, blog, login, pagine di dettaglio dei progetti, database del sito.

## Questioni aperte
- Testi, foto, esperienza e progetti veri.
- Logo, colori, font: da decidere insieme in fase di design.
- Dettagli di server e dominio: in fase di deploy.
- Conferma di Umami e risorse necessarie sul server (al deploy).
- Scadenza: il prima possibile, senza data fissa.
