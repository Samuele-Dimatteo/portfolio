const it = {
  photo: '[ la tua foto ]',
  intro:
    'Sono Samuele e costruisco siti e applicazioni web. Mi piacciono le interfacce chiare, veloci e curate nei dettagli.',
  story:
    'Ho iniziato da autodidatta, smontando i siti che mi incuriosivano. Con i clienti parto dall’ascolto, mostro presto qualcosa di concreto e spiego le scelte senza gergo. Fuori dal codice mi piace camminare in montagna e fotografare.',
  journey: 'Il mio percorso',
  hint: 'Scorri per avanzare',
  steps: [
    {
      year: '2021',
      title: 'Le prime righe di codice',
      role: 'Da autodidatta',
      text: 'Studio HTML, CSS e JavaScript e costruisco il mio primo sito.',
      items: ['Il sito di un’associazione del mio paese', 'Le basi del web, da zero', 'La prima pubblicazione online'],
      tags: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      year: '2023',
      title: 'I primi clienti',
      role: 'Da freelance',
      text: 'Comincio a lavorare per piccole attività e imparo ad ascoltare prima di disegnare.',
      items: ['Il sito di un ristorante, con il menu', 'Il catalogo online di un artigiano', 'Preventivi e consegne gestiti da me'],
      tags: ['TypeScript', 'React', 'Figma'],
    },
    {
      year: 'Oggi',
      title: 'Siti e app su misura',
      role: 'Dal disegno alla messa online',
      text: 'Progetto e sviluppo siti e applicazioni web, e seguo i clienti anche dopo la consegna.',
      items: ['Interfacce disegnate in Figma', 'Siti veloci e accessibili', 'Pubblicazione e manutenzione'],
      tags: ['Astro', 'Next.js', 'Node.js'],
    },
  ],
  workImage: '[ immagine di un lavoro ]',
  workImagePeriod: '[ immagine di un lavoro di quel periodo ]',
  skills: 'Competenze',
  columns: [
    {
      title: 'Design',
      text: 'Per decidere come sarà, prima di scrivere codice.',
      tools: ['Figma', 'FigJam', 'Inkscape'],
    },
    {
      title: 'Sviluppo',
      text: 'Per costruire siti e applicazioni web.',
      tools: ['TypeScript', 'Astro e React', 'PostgreSQL'],
    },
    {
      title: 'Pubblicazione',
      text: 'Per metterli online e tenerli in piedi.',
      tools: ['Server Linux', 'Docker', 'GitHub Actions'],
    },
  ],
};

const en: typeof it = {
  photo: '[ your photo ]',
  intro:
    'I’m Samuele and I build websites and web apps. I like interfaces that are clear, fast and careful about the details.',
  story:
    'I started out self-taught, taking apart the websites that made me curious. With clients I listen first, show something concrete early and explain my choices without jargon. Away from code I like hiking and photography.',
  journey: 'My journey',
  hint: 'Scroll to advance',
  steps: [
    {
      year: '2021',
      title: 'My first lines of code',
      role: 'Self-taught',
      text: 'I learn HTML, CSS and JavaScript and build my first website.',
      items: ['A website for a local association', 'Web basics, from scratch', 'My first time publishing online'],
      tags: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      year: '2023',
      title: 'My first clients',
      role: 'As a freelancer',
      text: 'I start working for small businesses and learn to listen before I design.',
      items: ['A restaurant website, menu included', 'An online catalogue for a craftsperson', 'Quotes and deliveries handled by me'],
      tags: ['TypeScript', 'React', 'Figma'],
    },
    {
      year: 'Today',
      title: 'Custom sites and apps',
      role: 'From design to launch',
      text: 'I design and build websites and web apps, and I stay with clients after delivery.',
      items: ['Interfaces designed in Figma', 'Fast, accessible websites', 'Publishing and maintenance'],
      tags: ['Astro', 'Next.js', 'Node.js'],
    },
  ],
  workImage: '[ image of a project ]',
  workImagePeriod: '[ image of a project from that time ]',
  skills: 'Skills',
  columns: [
    { title: 'Design', text: 'To decide how it will look, before writing code.', tools: ['Figma', 'FigJam', 'Inkscape'] },
    { title: 'Development', text: 'To build websites and web apps.', tools: ['TypeScript', 'Astro and React', 'PostgreSQL'] },
    { title: 'Publishing', text: 'To put them online and keep them running.', tools: ['Linux servers', 'Docker', 'GitHub Actions'] },
  ],
};

export default { it, en };
