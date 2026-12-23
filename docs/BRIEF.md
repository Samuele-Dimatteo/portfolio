# Brief: portfolio

Livello: **L1** (vetrina). Repository pubblico: niente dati personali, budget o segreti.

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
- Statistiche: proposta Umami self-hosted (senza cookie, quindi senza banner); da confermare in architettura.
- Hosting su server proprio con dominio proprio.

## Contenuti
Per ora contenuti di esempio realistici; quelli veri arrivano più avanti e vanno sostituiti prima della consegna.

## Questioni aperte
- Testi, foto, esperienza e progetti veri.
- Logo, colori, font: da decidere insieme in fase di design.
- Dettagli di server e dominio: in fase di deploy.
- Conferma di Umami e risorse necessarie sul server.
- Scadenza: il prima possibile, senza data fissa.
