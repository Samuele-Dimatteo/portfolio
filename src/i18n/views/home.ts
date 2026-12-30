const it = {
  prompt: 'user@portfolio:',
  motto: ['Costruisco', 'web.'],
  steps: [
    { name: 'analisi', text: 'Ascolto le tue esigenze, scelgo le tecnologie e pianifico.' },
    { name: 'disegno', text: 'Preparo la grafica in Figma, e tu la approvi.' },
    { name: 'sviluppo', text: 'Scrivo il sito o l’applicazione web ed effettuo il debug.' },
    { name: 'collaudo', text: 'Lo provi insieme a me e ti insegno a usarlo.' },
    { name: 'online', text: 'Pubblico il sito, visibile a tutti.' },
  ],
  about: {
    title: 'Chi sono',
    photo: '[ la tua foto ]',
    intro: 'Sono Samuele e costruisco siti e applicazioni web. Mi piacciono le interfacce chiare, veloci e curate nei dettagli.',
    tabs: 'Il mio percorso',
    milestones: [
      { year: '2021', title: 'Le prime righe di codice', text: 'Studio da autodidatta e pubblico il mio primo sito.' },
      { year: '2023', title: 'I primi clienti', text: 'Realizzo siti per piccole attività e imparo ad ascoltare prima di scrivere codice.' },
      { year: 'Oggi', title: 'Siti e app su misura', text: 'Disegno e sviluppo siti e applicazioni web, dall’idea alla messa online.' },
    ],
    more: 'Leggi la mia storia',
  },
  projects: {
    title: 'Progetti',
    lead: 'Tre applicazioni di esempio, dal disegno al codice.',
    all: 'Tutti i miei progetti',
    view: 'Guarda',
    screenshot: 'schermata di',
  },
  services: {
    title: 'Servizi',
    lead: 'Cosa posso costruire per te.',
    all: 'Tutti i servizi',
    items: [
      { name: 'Siti web', text: 'Vetrine, portfolio e pagine per la tua attività, su misura.' },
      { name: 'Applicazioni web', text: 'Cataloghi con ordini, turni di un locale, gestionali.' },
      { name: 'Pubblicazione e assistenza', text: 'Metto tutto online e lo tengo in piedi nel tempo.' },
    ],
  },
  idea: {
    title: ['Hai un’idea?', 'Parliamone.'],
    text: 'Raccontami cosa ti serve, anche in due righe.',
  },
};

const en: typeof it = {
  prompt: 'user@portfolio:',
  motto: ['I build for', 'the web.'],
  steps: [
    { name: 'analysis', text: 'I listen to your needs, choose the technologies and plan.' },
    { name: 'design', text: 'I prepare the design in Figma, and you approve it.' },
    { name: 'development', text: 'I write the website or web app and debug it.' },
    { name: 'testing', text: 'You try it with me and I teach you how to use it.' },
    { name: 'online', text: 'I publish the site, visible to everyone.' },
  ],
  about: {
    title: 'About me',
    photo: '[ your photo ]',
    intro: 'I’m Samuele and I build websites and web apps. I like interfaces that are clear, fast and careful about the details.',
    tabs: 'My path',
    milestones: [
      { year: '2021', title: 'My first lines of code', text: 'I teach myself and publish my first website.' },
      { year: '2023', title: 'My first clients', text: 'I make websites for small businesses and learn to listen before writing code.' },
      { year: 'Today', title: 'Tailor-made sites and apps', text: 'I design and develop websites and web apps, from the idea to launch.' },
    ],
    more: 'Read my story',
  },
  projects: {
    title: 'Projects',
    lead: 'Three sample applications, from design to code.',
    all: 'All my projects',
    view: 'View',
    screenshot: 'screenshot of',
  },
  services: {
    title: 'Services',
    lead: 'What I can build for you.',
    all: 'All services',
    items: [
      { name: 'Websites', text: 'Showcase sites, portfolios and pages for your business.' },
      { name: 'Web applications', text: 'Catalogs with orders, shift planning, management tools.' },
      { name: 'Publishing and support', text: 'I put it online and keep it running over time.' },
    ],
  },
  idea: {
    title: ['Got an idea?', 'Let’s talk.'],
    text: 'Tell me what you need, even in two lines.',
  },
};

export default { it, en };
