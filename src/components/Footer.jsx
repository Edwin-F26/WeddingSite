import { couple, event } from '../data/wedding';
import portrait from '../../images/Tezza-7607.jpeg';

export default function Footer() {
  return (
    <footer className="editorial-close">
      <img src={portrait} alt="" />
      <div className="editorial-close__caption">
        <p>With love, {couple.first} &amp; {couple.second}</p>
        <span>
          {event.dateLong} · {event.city}
        </span>
      </div>
    </footer>
  );
}
