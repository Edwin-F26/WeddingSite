import { useLayoutEffect, useRef } from 'react';
import { gsap, MOTION_OK } from '../lib/gsap';
import { ScheduleIcon } from './Ornaments';
import { schedule } from '../data/wedding';
import { useLang } from '../i18n';

export default function Schedule() {
  const ref = useRef(null);
  const { t } = useLang();

  useLayoutEffect(() => {
    const root = ref.current;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: root, start: 'top 75%', once: true },
          })
          .from('.itinerary__heading', { y: 16, opacity: 0, duration: 0.7 })
          .from(
            '.itinerary__item',
            { y: 18, opacity: 0, duration: 0.65, stagger: 0.08 },
            '-=0.35',
          );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="schedule" ref={ref} className="section section--schedule itinerary">
      <h2 className="itinerary__heading">{t.schedule.heading}</h2>
      <ol className="itinerary__row" aria-label={t.schedule.aria}>
        {schedule.map((item, index) => {
          const text = t.schedule.items[index];
          return (
            <li key={item.icon} className="itinerary__item">
              <ScheduleIcon name={item.icon} className="itinerary__icon" />
              <time>{text.time}</time>
              <span>{text.label}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
