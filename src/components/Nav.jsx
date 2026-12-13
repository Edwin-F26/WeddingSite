import { useEffect, useState } from 'react';
import { couple } from '../data/wedding';
import { LangToggle, useLang } from '../i18n';

const TONES = [
  ['.editorial-hero', 'hero'],
  ['.editorial-band', 'verse'],
  ['#location', 'paper'],
  ['#schedule', 'paper'],
  ['#dress-code', 'paper'],
  ['#rsvp', 'night'],
  ['.editorial-close', 'night'],
];

export default function Nav() {
  const [tone, setTone] = useState('hero');
  const { t } = useLang();

  useEffect(() => {
    const update = () => {
      const stack = document.elementsFromPoint(48, 28);
      const hit = stack.find((el) => TONES.some(([selector]) => el.closest(selector)));
      const next = TONES.find(([selector]) => hit?.closest(selector))?.[1] ?? 'paper';
      setTone(next);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className="nav" data-tone={tone}>
      <a
        href="#invitation"
        className="nav__brand"
        aria-label={`${couple.first} and ${couple.second}`}
      >
        <span className="nav__monogram" aria-hidden="true" />
      </a>
      <nav aria-label={t.nav.sections}>
        <ul className="nav__links">
          {t.nav.links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <LangToggle />
      </nav>
    </header>
  );
}
