import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from '../global/SplitHeading';
import FeatureIcon3D from './FeatureIcon3D';
import LazyCanvas from '../three/LazyCanvas';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: 'sphere',
    title: 'Natural Ingredients',
    description: 'Sourced from 14 botanicals across 6 continents',
    detail:
      'Our ethnobotanical research team travels the globe to source rare actives — from Amazonian camu camu to Alpine edelweiss — each cold-pressed within 48 hours of harvest.',
    from: { x: -120, y: 0 },
  },
  {
    icon: 'torus',
    title: 'Clinically Proven',
    description: 'Dermatologist tested. 94% saw visible glow in 7 days',
    detail:
      'Double-blind clinical trials conducted at independent labs confirm measurable improvements in hydration, luminosity, and fine line reduction within one week of consistent use.',
    from: { x: 0, y: 120 },
  },
  {
    icon: 'diamond',
    title: 'Cruelty Free',
    description: '100% vegan. Certified by PETA and Leaping Bunny',
    detail:
      'Every formula is 100% vegan and never tested on animals. We hold dual certification from PETA and Leaping Bunny — because luxury should never come at a cost to living beings.',
    from: { x: 120, y: 0 },
  },
];

function FlipCard({ feature, index }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  return (
    <div
      ref={cardRef}
      className="flip-card group h-[420px] w-full"
      style={{ perspective: '1200px' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="hover"
    >
      <div className="flip-card__inner relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="flip-card__face glass-card absolute inset-0 flex flex-col items-center p-8 [backface-visibility:hidden]">
          <div className="h-32 w-full">
            <LazyCanvas className="h-full w-full">
              <FeatureIcon3D type={feature.icon} hovered={hovered} />
            </LazyCanvas>
          </div>
          <h3 className="mt-4 font-display text-2xl text-rose-gold">{feature.title}</h3>
          <p className="mt-3 text-center font-body text-sm leading-relaxed text-cream/60">
            {feature.description}
          </p>
        </div>

        {/* Back */}
        <div className="flip-card__face glass-card absolute inset-0 flex flex-col justify-center p-8 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-body text-xs uppercase tracking-[0.3em] text-rose-gold/60">Details</span>
          <h3 className="mt-3 font-display text-2xl text-cream">{feature.title}</h3>
          <p className="mt-4 font-body text-sm leading-relaxed text-cream/70">{feature.detail}</p>
        </div>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useGSAP(
    () => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const from = features[i].from;
        gsap.fromTo(
          card,
          { x: from.x, y: from.y, opacity: 0, rotateZ: from.x !== 0 ? (from.x > 0 ? 8 : -8) : 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.18,
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="section-padding bg-black">
      <div className="mb-16 text-center">
        <p className="font-body text-xs uppercase tracking-[0.4em] text-rose-gold/70">Why LUMIÈRE</p>
        <SplitHeading className="mt-4 font-display text-4xl font-light text-cream md:text-5xl">
          The Science of Radiance
        </SplitHeading>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        {features.map((feature, i) => (
          <div key={feature.title} ref={(el) => (cardsRef.current[i] = el)}>
            <FlipCard feature={feature} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
