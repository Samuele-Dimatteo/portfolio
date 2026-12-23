# Design: portfolio

Requisiti di partenza: [docs/BRIEF.md](../../BRIEF.md). Qui c'è solo il "come".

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
Progetti e testi inventati ma realistici, con nota "esempio". Nessun dato reale nel repository.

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
