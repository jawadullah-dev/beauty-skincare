import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading, { SplitChars } from '../global/SplitHeading';
import LazyCanvas from '../three/LazyCanvas';
import RitualBottle from './RitualBottle';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: '01', title: 'Cleanse', desc: 'Begin with our gentle botanical cleanser to remove impurities without stripping natural oils.', icon: '💧' },
  { num: '02', title: 'Tone', desc: 'Balance your skin\'s pH with our rose water toner infused with witch hazel and chamomile.', icon: '🌸' },
  { num: '03', title: 'Serum', desc: 'Apply LUMIÈRE Serum — our hero formula with Vitamin C and triple-weight hyaluronic acid.', icon: '✨' },
  { num: '04', title: 'Moisturize', desc: 'Lock in hydration with VELVET Moisturizer for 72-hour deep moisture retention.', icon: '🌿' },
  { num: '05', title: 'Protect', desc: 'Shield with SPF 50+ mineral sunscreen — the final step to preserve your glow.', icon: '☀️' },
];

function RitualStep({ step, active }) {
  return (
    <div
      className={`ritual-step transition-all duration-700 ${active ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      style={{ transform: active ? 'translateY(0)' : 'translateY(40px)' }}
    >
      <span className="ritual-step__bg-num font-display">{step.num}</span>
      <span className="mb-4 block text-3xl">{step.icon}</span>
      <SplitChars text={step.title} active={active} className="font-display text-4xl text-rose-gold md:text-5xl" />
      <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-cream/60">{step.desc}</p>
    </div>
  );
}

export default function RitualSection() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const stepProgressRef = useRef(0);
  const [activeStep, setActiveStep] = useState(0);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=400%',
        pin: pinRef.current,
        scrub: 1,
        onUpdate: (self) => {
          stepProgressRef.current = self.progress;
          setActiveStep(Math.min(Math.floor(self.progress * 5), 4));
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative bg-black">
      <div ref={pinRef} className="relative flex h-screen flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <LazyCanvas className="h-full w-full" alwaysOn camera={{ position: [0, 0.5, 4], fov: 45 }}>
            <RitualBottle stepProgressRef={stepProgressRef} />
          </LazyCanvas>
        </div>

        <div className="relative z-10 w-full max-w-3xl px-8 text-center">
          <SplitHeading className="mb-16 font-display text-3xl font-light text-cream/80 md:text-4xl">
            Your Daily Ritual
          </SplitHeading>

          <div className="relative min-h-[280px]">
            {steps.map((step, i) => (
              <div key={step.num} className={`absolute inset-0 ${i === activeStep ? 'z-10' : 'z-0'}`}>
                <RitualStep step={step} active={i === activeStep} />
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center gap-3">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i === activeStep ? 'w-8 bg-rose-gold' : 'w-4 bg-cream/20'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
