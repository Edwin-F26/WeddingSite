import { useLayoutEffect, useRef } from 'react';
import { gsap, MOTION_OK } from '../lib/gsap';
import { Rings } from './Ornaments';
import { couple, event, scripture } from '../data/wedding';
import portrait from '../../images/Tezza-7607.jpeg';

/**
 * Split editorial invitation. `active` becomes true once the curtains open.
 */
export default function Invitation({ active }) {
  const ref = useRef(null);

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
          <p className="editorial-hero__script">You are invited to witness</p>
          <figure className="editorial-hero__frame">
            <img src={portrait} alt="" />
          </figure>
          <p className="editorial-hero__caption">
            {event.dateLong}
            <span>{event.city}</span>
          </p>
        </div>

        <div className="editorial-hero__photo">
          <img src={portrait} alt={`${couple.first} and ${couple.second}`} />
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

      <section className="editorial-band" aria-label="A note for our guests">
        <p className="editorial-band__script" aria-hidden="true">
          {couple.first} <span>&amp;</span> {couple.second}
        </p>
        <blockquote className="editorial-band__card">
          <Rings className="editorial-band__rings" />
          <p>{scripture.text}</p>
          <cite>{scripture.reference}</cite>
        </blockquote>
      </section>
    </div>
  );
}
