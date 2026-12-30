import { IconMoon, IconSun } from '@tabler/icons-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { languages, type Lang } from '../../i18n/routes.ts';

export type Theme = 'light' | 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>();
  useEffect(() => {
    const root = document.documentElement;
    const system = matchMedia('(prefers-color-scheme: dark)');
    const read = () => setTheme((root.dataset.theme as Theme | undefined) ?? (system.matches ? 'dark' : 'light'));
    read();
    system.addEventListener('change', read);
    const observer = new MutationObserver(read);
    observer.observe(root, { attributeFilter: ['data-theme'] });
    return () => {
      system.removeEventListener('change', read);
      observer.disconnect();
    };
  }, []);
  return theme;
}

let themingTimer = 0;

function choose(theme: Theme) {
  const root = document.documentElement;
  root.classList.add('theming');
  clearTimeout(themingTimer);
  themingTimer = window.setTimeout(() => root.classList.remove('theming'), 450);
  root.dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {}
}

export function ThemeSwitch({ label, light, dark }: { label: string; light: string; dark: string }) {
  const theme = useTheme();
  return (
    <div className="switch theme-switch" role="group" aria-label={label}>
      <span className="switch-thumb" aria-hidden="true" />
      <button type="button" aria-label={light} aria-pressed={theme === 'light'} onClick={() => choose('light')}>
        <IconSun size={18} aria-hidden="true" />
      </button>
      <button type="button" aria-label={dark} aria-pressed={theme === 'dark'} onClick={() => choose('dark')}>
        <IconMoon size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

export function LanguageSwitch({ label, lang, hrefs }: { label: string; lang: Lang; hrefs: Record<Lang, string> }) {
  const [next, setNext] = useState<Lang>();
  useEffect(() => {
    const restore = () => setNext(undefined);
    addEventListener('pageshow', restore);
    return () => removeEventListener('pageshow', restore);
  }, []);

  const go = (event: MouseEvent, to: Lang) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (to === lang) return;
    setNext(to);
    const wait = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 350;
    setTimeout(() => location.assign(hrefs[to]), wait);
  };

  return (
    <div className="switch lang-switch" role="group" aria-label={label} data-active={next ?? lang}>
      <span className="switch-thumb" aria-hidden="true" />
      {languages.map((l) => (
        <a key={l} href={hrefs[l]} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined} onClick={(e) => go(e, l)}>
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
