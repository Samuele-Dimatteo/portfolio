export const languages = ['it', 'en'] as const;
export type Lang = (typeof languages)[number];

export const routes = {
  home: { it: '/', en: '/en/' },
  about: { it: '/chi-sono', en: '/en/about' },
  projects: { it: '/progetti', en: '/en/projects' },
  services: { it: '/servizi', en: '/en/services' },
  contact: { it: '/contatti', en: '/en/contact' },
  privacy: { it: '/privacy', en: '/en/privacy' },
} as const;
export type Route = keyof typeof routes;

export const pathFor = (route: Route, lang: Lang): string => routes[route][lang];
