import { IconArrowUpRight, IconChevronDown, IconChevronUp, IconCompass, IconSettings, IconX } from '@tabler/icons-react';
import { useEffect, useRef, useState, type MouseEvent, type RefObject } from 'react';
import type { Dictionary } from '../../i18n/it.ts';
import type { Lang, Route } from '../../i18n/routes.ts';
import { drop, useDots, wordmark } from './dots.ts';
import { LanguageSwitch, ThemeSwitch } from './Switches.tsx';

interface Props {
  text: Dictionary['nav'];
  lang: Lang;
  current: Route;
  hrefs: Record<'home' | 'about' | 'projects' | 'services' | 'contact', string>;
  alternates: Record<Lang, string>;
}

function Wordmark({ href, label, size, intro = false }: { href: string; label: string; size: number; intro?: boolean }) {
  const ref = useDots<HTMLSpanElement>((el, canvas) => wordmark(el, canvas, size, intro));
  return (
    <a className="wordmark" href={href} aria-label={label}>
      <span ref={ref} style={{ fontSize: size }}>
        Samuele Dimatteo
      </span>
    </a>
  );
}

const backdrop = (event: MouseEvent<HTMLDialogElement>) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
};

function Menu({ text, lang, current, hrefs, alternates }: Props) {
  return (
    <>
      <p className="menu-label menu-label-navigate">
        <IconCompass size={16} aria-hidden="true" />
        {text.navigate}
      </p>
      <nav aria-label={text.main}>
        {(['about', 'projects', 'services', 'contact'] as const).map((key) => (
          <a key={key} className="menu-row" href={hrefs[key]} aria-current={key === current ? 'page' : undefined}>
            <span>{text[key]}</span>
            <IconArrowUpRight size={24} aria-hidden="true" />
          </a>
        ))}
      </nav>
      <div className="menu-gap" />
      <p className="menu-label menu-label-settings">
        <IconSettings size={16} aria-hidden="true" />
        {text.settings}
      </p>
      <div className="menu-preferences">
        <LanguageSwitch label={text.language} lang={lang} hrefs={alternates} />
        <ThemeSwitch label={text.theme} light={text.light} dark={text.dark} />
      </div>
    </>
  );
}

export default function SiteNav(props: Props) {
  const { text, lang, current, hrefs, alternates } = props;
  const bar = useRef<HTMLDivElement>(null);
  const [floating, setFloating] = useState(false);
  const [open, setOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const button = useDots<HTMLButtonElement>(drop);

  useEffect(() => {
    const scroll = () => setFloating(scrollY > 80 && !bar.current?.querySelector(':focus-visible'));
    scroll();
    addEventListener('scroll', scroll, { passive: true });
    const wide = matchMedia('(min-width: 56.25rem)');
    const resize = () => (wide.matches ? sheet : drawer).current?.close();
    wide.addEventListener('change', resize);
    return () => {
      removeEventListener('scroll', scroll);
      wide.removeEventListener('change', resize);
    };
  }, []);

  const show = (dialog: RefObject<HTMLDialogElement | null>) => {
    dialog.current?.showModal();
    setOpen(true);
  };
  const closed = () => setOpen(false);

  return (
    <header className="site-nav" data-floating={floating || undefined}>
      <div ref={bar} className="bar" inert={floating}>
        <Wordmark href={hrefs.home} label={text.home} size={24} intro />
        <nav className="bar-links" aria-label={text.main}>
          <a href={hrefs.about} aria-current={current === 'about' ? 'page' : undefined}>
            {text.about}
          </a>
          <a href={hrefs.projects} aria-current={current === 'projects' ? 'page' : undefined}>
            {text.projects}
          </a>
          <a href={hrefs.services} aria-current={current === 'services' ? 'page' : undefined}>
            {text.services}
          </a>
        </nav>
        <div className="bar-tools">
          <a className="tinted-button cta" href={hrefs.contact} aria-current={current === 'contact' ? 'page' : undefined}>
            <span>{text.contactMe}</span>
          </a>
          <span className="bar-divider" aria-hidden="true" />
          <LanguageSwitch label={text.language} lang={lang} hrefs={alternates} />
          <ThemeSwitch label={text.theme} light={text.light} dark={text.dark} />
        </div>
      </div>

      <div className="fab-anchor" inert={!floating}>
        <button
          ref={button}
          type="button"
          className="fab"
          aria-label={text.openMenu}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => show(drawer)}
        />
      </div>

      <dialog ref={drawer} className="drawer" aria-label={text.main} onClick={backdrop} onClose={closed}>
        <div className="drawer-body">
          <div className="drawer-head">
            <Wordmark href={hrefs.home} label={text.home} size={28} />
            <form method="dialog">
              <button className="tinted-button icon" aria-label={text.closeMenu}>
                <span>
                  <IconX size={24} stroke={2.5} aria-hidden="true" />
                </span>
              </button>
            </form>
          </div>
          <Menu {...props} />
        </div>
      </dialog>

      <div className="capsule">
        <Wordmark href={hrefs.home} label={text.home} size={20} intro />
        <button
          type="button"
          className="tinted-button icon"
          aria-label={text.openMenu}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => show(sheet)}
        >
          <span>
            <IconChevronUp size={24} stroke={2.5} aria-hidden="true" />
          </span>
        </button>
      </div>

      <dialog ref={sheet} className="sheet" aria-label={text.main} onClick={backdrop} onClose={closed}>
        <div className="sheet-body">
          <Menu {...props} />
          <div className="sheet-bar">
            <Wordmark href={hrefs.home} label={text.home} size={20} />
            <form method="dialog">
              <button className="tinted-button icon" aria-label={text.closeMenu}>
                <span>
                  <IconChevronDown size={24} stroke={2.5} aria-hidden="true" />
                </span>
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </header>
  );
}
