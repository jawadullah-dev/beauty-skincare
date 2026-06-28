import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

function AnimatedCounter({ target, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const startTime = performance.now();
    const isDecimal = target % 1 !== 0;

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  const display = target % 1 !== 0 ? count.toFixed(0) : count.toLocaleString();

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

const stats = [
  { target: 50000, suffix: '+', label: 'Happy Customers' },
  { target: 94, suffix: '%', label: 'Satisfaction Rate' },
  { target: 30, suffix: '-Day', label: 'Money Back' },
];

export default function StatCounters() {
  return (
    <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-8 text-center">
      {stats.map((stat) => (
        <div key={stat.label}>
          <p className="font-display text-3xl text-rose-gold md:text-4xl">
            <AnimatedCounter target={stat.target} suffix={stat.suffix} />
          </p>
          <p className="mt-2 font-body text-xs uppercase tracking-widest text-cream/50">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
