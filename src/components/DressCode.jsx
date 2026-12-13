import { useLayoutEffect, useRef } from 'react';
import { gsap, MOTION_OK } from '../lib/gsap';
import useReveal from '../hooks/useReveal';
import { useLang } from '../i18n';

export default function DressCode() {
  const ref = useReveal();
  const swatchesRef = useRef(null);
  const { t } = useLang();
  const dress = t.dress;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.swatch', {
          scale: 0,
          opacity: 0,
          y: 16,
          stagger: 0.08,
          duration: 0.8,
          ease: 'back.out(2)',
          scrollTrigger: { trigger: swatchesRef.current, start: 'top 85%', once: true },
        });
      });
    }, swatchesRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="dress-code" ref={ref} className="section section--dress editorial-dress">
      <div className="editorial-dress__copy">
      <h2 className="script-heading" data-reveal>
        {dress.heading}
      </h2>
      <div className="dress__copy">
        <p className="dress__intro" data-reveal>
          <span>{dress.formal}</span>
          {dress.intro}
        </p>

        <div className="dress__guides">
          {[
            ['women', dress.womenTitle, dress.women],
            ['men', dress.menTitle, dress.men],
            ['avoid', dress.avoidTitle, dress.avoid],
          ].map(([id, title, items]) => (
            <article key={id} className="dress__guide" data-reveal>
              <h3>{title}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="dress__note" data-reveal>
          {dress.note}
        </p>
      </div>

      </div>
      <ul ref={swatchesRef} className="swatches" aria-label={dress.paletteLabel}>
        {dress.palette.map((c) => (
          <li key={c.hex} className="swatch" style={{ '--swatch': c.hex }}>
            <span className="swatch__dot" />
            <span className="swatch__name">{c.name}</span>
          </li>
        ))}
      </ul>
      <p className="dress__only" data-reveal>
        {dress.onlyBlack}
      </p>
    </section>
  );
}
