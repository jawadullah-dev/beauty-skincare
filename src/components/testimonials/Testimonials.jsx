import { useRef, useEffect, useState } from 'react';

const testimonials = [
  {
    quote: "I've tried everything. LUMIÈRE Serum changed my skin in 10 days. Unreal.",
    name: 'Sarah K.',
    city: 'New York',
    initials: 'SK',
  },
  {
    quote: 'The VELVET moisturizer is the only thing that fixed my dry skin in winter.',
    name: 'Amna R.',
    city: 'Dubai',
    initials: 'AR',
  },
  {
    quote: "I gifted this to my mom and she won't stop raving about it.",
    name: 'Priya M.',
    city: 'London',
    initials: 'PM',
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#c9a96e">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function FloatingStars({ active }) {
  if (!active) return null;
  return (
    <div className="floating-stars">
      {[...Array(6)].map((_, i) => (
        <span key={i} className="floating-star" style={{ '--i': i }} />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, active }) {
  return (
    <div
      className={`carousel-card glass-card absolute flex h-[340px] w-[320px] flex-col justify-between p-8 transition-all duration-700 md:w-[360px] ${
        active ? 'z-20' : 'z-10'
      }`}
      data-cursor="hover"
      style={{
        transform: active
          ? 'translateZ(120px) scale(1.05)'
          : 'translateZ(0px) scale(0.8)',
        opacity: active ? 1 : 0.5,
        filter: active ? 'blur(0px)' : 'blur(2px)',
      }}
    >
      <FloatingStars active={active} />
      <div>
        <StarRating />
        <p className="mt-6 font-display text-xl leading-relaxed text-cream/90">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-rose-gold/30 bg-rose-gold/10 font-body text-sm font-medium text-rose-gold">
          {testimonial.initials}
        </div>
        <div>
          <p className="font-body text-sm font-medium text-cream">{testimonial.name}</p>
          <p className="font-body text-xs text-cream/40">{testimonial.city}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const angleStep = 360 / testimonials.length;

  return (
    <section
      className="section-padding overflow-hidden bg-[#080808]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mb-16 text-center">
        <p className="font-body text-xs uppercase tracking-[0.4em] text-rose-gold/70">Testimonials</p>
        <h2 className="mt-4 font-display text-4xl font-light text-cream md:text-5xl">Loved Worldwide</h2>
      </div>

      <div className="carousel-3d mx-auto h-[420px] max-w-4xl" style={{ perspective: '1200px' }}>
        <div
          className="carousel-3d__ring relative mx-auto h-full w-full transition-transform duration-700 ease-out"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${-active * angleStep}deg)`,
          }}
        >
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `rotateY(${i * angleStep}deg) translateZ(280px) translate(-50%, -50%)`,
                transformStyle: 'preserve-3d',
              }}
            >
              <TestimonialCard testimonial={t} active={i === active} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === active ? 'w-6 bg-rose-gold' : 'w-2 bg-cream/20'
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
