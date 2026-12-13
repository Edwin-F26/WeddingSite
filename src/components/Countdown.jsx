import useCountdown from '../hooks/useCountdown';
import { event } from '../data/wedding';
import { useLang } from '../i18n';

const pad = (n) => String(n).padStart(2, '0');

export default function Countdown() {
  const { done, days, hours, minutes, seconds } = useCountdown(event.dateISO);
  const { t } = useLang();

  if (done) {
    return (
      <p className="countdown countdown--done" data-reveal>
        {t.countdown.today}
      </p>
    );
  }

  const parts = [
    ['days', t.countdown.days, days],
    ['hours', t.countdown.hours, pad(hours)],
    ['minutes', t.countdown.minutes, pad(minutes)],
    ['seconds', t.countdown.seconds, pad(seconds)],
  ];

  return (
    <div className="countdown" data-reveal aria-label={t.countdown.aria}>
      {parts.map(([key, label, value]) => (
        <div key={key} className="countdown__cell">
          <span className="countdown__value">{value}</span>
          <span className="countdown__label">{label}</span>
        </div>
      ))}
    </div>
  );
}
