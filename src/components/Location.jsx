import useReveal from '../hooks/useReveal';
import Countdown from './Countdown';
import { venue, event } from '../data/wedding';
import portrait from '../../images/Tezza-7607.jpeg';

export default function Location() {
  const ref = useReveal();

  return (
    <section id="location" ref={ref} className="section section--location editorial-story">
      <div className="editorial-story__side editorial-story__side--left" aria-hidden="true">
        <img src={portrait} alt="" className="editorial-story__shot editorial-story__shot--tall" />
        <img src={portrait} alt="" className="editorial-story__shot editorial-story__shot--short" />
      </div>

      <div className="editorial-story__center">
        <img
          className="editorial-story__mark"
          src="/images/logo-monogram.png"
          alt=""
          data-reveal
        />
        <p className="editorial-story__kicker" data-reveal>
          {event.dateStamp} · {event.city}
        </p>
        <h2 data-reveal>
          {venue.name}
          <span>{venue.subtitle}</span>
        </h2>
        <p className="editorial-story__lead" data-reveal>
          {venue.description}
        </p>
        <p className="editorial-story__script" data-reveal>
          Every moment of the evening, in one garden.
        </p>
        <address data-reveal>{venue.address}</address>
        <div className="location__actions" data-reveal>
          <a className="btn btn--olive" href={venue.websiteUrl} target="_blank" rel="noreferrer">
            View Venue
          </a>
          <a className="btn btn--olive" href={venue.mapUrl} target="_blank" rel="noreferrer">
            Open Map
          </a>
        </div>
        <Countdown />
      </div>

      <div className="editorial-story__side editorial-story__side--right" aria-hidden="true">
        <img src={portrait} alt="" className="editorial-story__shot editorial-story__shot--wide" />
      </div>
    </section>
  );
}
