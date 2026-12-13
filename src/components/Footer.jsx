import { couple, event } from '../data/wedding';
import { useLang } from '../i18n';
import portrait from '../../images/Tezza-7607.jpeg';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="editorial-close">
      <img src={portrait} alt="" />
      <div className="editorial-close__caption">
        <p>
          {t.footer.love} {couple.first} &amp; {couple.second}
        </p>
        <span>
          {t.event.dateLong} · {event.city}
        </span>
      </div>
    </footer>
  );
}
