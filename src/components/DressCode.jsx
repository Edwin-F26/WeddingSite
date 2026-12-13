import { useLayoutEffect, useRef } from 'react';
import { gsap, MOTION_OK } from '../lib/gsap';
import useReveal from '../hooks/useReveal';
import { useLang } from '../i18n';

export default function DressCode() {
  const ref = useReveal();
  const sealRef = useRef(null);
  const { t } = useLang();
  const dress = t.dress;
  const color = dress.palette[0];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.editorial-dress__dot', {
          scale: 0.72,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: sealRef.current, start: 'top 85%', once: true },
        });
      });
    }, sealRef);
    return () => ctx.revert();
  }, []);

  const guides = [
    ['women', dress.womenTitle, dress.women],
    ['men', dress.menTitle, dress.men],
    ['avoid', dress.avoidTitle, dress.avoid],
  ];

  return (
    <section id="dress-code" ref={ref} className="section section--dress editorial-dress">
      <div className="editorial-dress__inner">
        <header className="editorial-dress__head" data-reveal>
          <p className="editorial-dress__kicker">{dress.formal}</p>
          <h2 className="editorial-dress__title">{dress.heading}</h2>
          <p className="editorial-dress__lede">{dress.intro}</p>
        </header>

        <div className="editorial-dress__guides">
          {guides.map(([id, title, items]) => (
            <article key={id} className="editorial-dress__guide" data-reveal>
              <h3>{title}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div ref={sealRef} className="editorial-dress__seal" data-reveal>
          <span
            className="editorial-dress__dot"
            style={{ '--swatch': color.hex }}
            role="img"
            aria-label={`${dress.paletteLabel}: ${color.name}`}
          />
          <span className="editorial-dress__seal-name">{color.name}</span>
        </div>

        <p className="editorial-dress__note" data-reveal>
          {dress.note}
        </p>
      </div>

      <p className="editorial-dress__rule">{dress.onlyBlack}</p>
    </section>
  );
}
