const it = {
  lead: 'Cosa posso costruire per te, dall’idea alla pubblicazione.',
  services: [
    {
      title: 'Siti web',
      description: 'Siti vetrina, portfolio e pagine per presentare un’attività, disegnati e costruiti su misura.',
      includes: ['Grafica in Figma, che approvi prima del codice', 'Si adatta a smartphone e computer', 'Pubblicazione online'],
    },
    {
      title: 'Applicazioni web',
      description: 'Strumenti che fanno un lavoro: cataloghi con ordini, turni di un locale, gestionali su misura.',
      includes: ['Interfaccia pensata per chi la usa', 'Accessi diversi secondo il ruolo', 'Installabile sullo smartphone, se serve'],
    },
    {
      title: 'Pubblicazione e assistenza',
      description: 'Metto online il sito o l’applicazione e li tengo in piedi nel tempo.',
      includes: ['Messa online sul tuo dominio', 'Aggiornamenti e correzioni', 'Ti insegno a usarlo'],
    },
  ],
  howTitle: 'Come lavoro',
  steps: [
    { name: 'analisi', text: 'Ascolto le tue esigenze, scelgo le tecnologie e pianifico.' },
    { name: 'disegno', text: 'Preparo la grafica in Figma, e tu la approvi.' },
    { name: 'sviluppo', text: 'Scrivo il sito o l’applicazione web ed effettuo il debug.' },
    { name: 'collaudo', text: 'Lo provi insieme a me e ti insegno a usarlo.' },
    { name: 'online', text: 'Pubblico il sito, visibile a tutti.' },
  ],
};

const en: typeof it = {
  lead: 'What I can build for you, from the idea to going live.',
  services: [
    {
      title: 'Websites',
      description: 'Showcase sites, portfolios and pages that present a business, designed and built to measure.',
      includes: ['Design in Figma, which you approve before any code', 'Works on phones and computers', 'Published online'],
    },
    {
      title: 'Web applications',
      description: 'Tools that do a job: catalogs with orders, shift planning, custom management apps.',
      includes: ['An interface designed for the people who use it', 'Different access for each role', 'Installable on your phone, if needed'],
    },
    {
      title: 'Publishing and support',
      description: 'I put the website or app online and keep it running over time.',
      includes: ['Launch on your own domain', 'Updates and fixes', 'I teach you how to use it'],
    },
  ],
  howTitle: 'How I work',
  steps: [
    { name: 'analysis', text: 'I listen to your needs, choose the technologies and plan.' },
    { name: 'design', text: 'I prepare the design in Figma, and you approve it.' },
    { name: 'development', text: 'I write the website or web app and debug it.' },
    { name: 'testing', text: 'You try it with me and I teach you how to use it.' },
    { name: 'online', text: 'I publish the site, visible to everyone.' },
  ],
};

export default { it, en };
