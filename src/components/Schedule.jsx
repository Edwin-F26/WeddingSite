import { useLayoutEffect, useRef } from 'react';
import { gsap, MOTION_OK } from '../lib/gsap';
import { ScheduleIcon } from './Ornaments';
import { schedule } from '../data/wedding';

export default function Schedule() {
  const ref = useRef(null);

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
      <h2 className="itinerary__heading">Itinerary</h2>
      <ol className="itinerary__row" aria-label="Wedding day program">
        {schedule.map((item) => (
          <li key={item.title} className="itinerary__item">
            <ScheduleIcon name={item.icon} className="itinerary__icon" />
            <time dateTime={item.time}>{item.time}</time>
            <span>{item.label}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
