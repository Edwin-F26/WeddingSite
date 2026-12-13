import useReveal from '../hooks/useReveal';
import Countdown from './Countdown';
import { couple, venue, event } from '../data/wedding';
import { useLang } from '../i18n';
import steps from '../../images/WalkingDownSteps.jpeg';

export default function Location() {
  const ref = useReveal();
  const { t } = useLang();

  return (
    <section id="location" ref={ref} className="section section--location editorial-story">
      <div className="editorial-story__side editorial-story__side--left">
        <img
          src={steps}
          alt={`${couple.first} and ${couple.second} on the staircase`}
          className="editorial-story__shot"
        />
      </div>

      <div className="editorial-story__center">
        <h2 data-reveal>
          {venue.name}
          <span>{t.venue.subtitle}</span>
        </h2>
        <p className="editorial-story__lead" data-reveal>
          {t.venue.description}
        </p>
        <p className="editorial-story__script" data-reveal>
          {t.venue.garden}
        </p>
        <address data-reveal>{venue.address}</address>
        <div className="location__actions" data-reveal>
          <a className="btn btn--olive" href={venue.websiteUrl} target="_blank" rel="noreferrer">
            {t.venue.view}
          </a>
          <a className="btn btn--olive" href={venue.mapUrl} target="_blank" rel="noreferrer">
            {t.venue.map}
          </a>
        </div>
        <Countdown />
        <p className="editorial-story__kicker" data-reveal>
          {event.dateStamp} · {event.city}
        </p>
      </div>

    </section>
  );
}
