import { useLayoutEffect, useRef } from 'react';
import { gsap, MOTION_OK } from '../lib/gsap';
import { Rings } from './Ornaments';
import { couple, event } from '../data/wedding';
import { useLang } from '../i18n';
import portrait from '../../images/Tezza-7607.jpeg';
import blurryPic from '../../images/blurrypic.JPG';

/**
 * Split editorial invitation. `active` becomes true once the curtains open.
 */
export default function Invitation({ active }) {
  const ref = useRef(null);
  const { t } = useLang();

  useLayoutEffect(() => {
    if (!active) return undefined;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('.editorial-hero__copy > *', {
            y: 28,
            opacity: 0,
            stagger: 0.12,
            duration: 0.9,
          })
          .from(
            '.editorial-hero__photo',
            { opacity: 0, duration: 1.1 },
            0,
          )
          .from(
            '.editorial-hero__mark',
            { scale: 0.92, opacity: 0, duration: 1.2 },
            '-=0.7',
          );
      });
    }, ref);
    return () => ctx.revert();
  }, [active]);

  return (
    <div ref={ref}>
      <section id="invitation" className="editorial-hero" aria-labelledby="couple-names">
        <div className="editorial-hero__copy">
          <p className="editorial-hero__script">{t.invitation.lead}</p>
          <figure className="editorial-hero__frame">
            <img src={portrait} alt="" />
          </figure>
          <p className="editorial-hero__caption">
            {t.event.dateLong}
            <span>{event.city}</span>
          </p>
        </div>

        <div className="editorial-hero__photo">
          <img src={blurryPic} alt={`${couple.first} and ${couple.second}`} />
          <p className="editorial-hero__mark" aria-hidden="true">
            <span>E</span>
            <span>&amp;</span>
            <span>M</span>
          </p>
          <h1 id="couple-names" className="editorial-hero__names">
            {couple.first} &amp; {couple.second}
          </h1>
        </div>
      </section>

      <section className="editorial-band" aria-label={t.invitation.band}>
        <p className="editorial-band__script" aria-hidden="true">
          {couple.first} <span>&amp;</span> {couple.second}
        </p>
        <blockquote className="editorial-band__card">
          <Rings className="editorial-band__rings" />
          <p>
            We love each other because
            <br />
            he loved us first.
          </p>
          <cite>{t.scripture.reference}</cite>
        </blockquote>
      </section>
    </div>
  );
}
