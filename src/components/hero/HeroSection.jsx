import { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import HeroScene from './HeroScene';
import MouseGlow from './MouseGlow';
import MagneticButton from '../global/MagneticButton';
import ThreeErrorBoundary from '../three/ThreeErrorBoundary';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const textRef = useRef(null);
  const headlineRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const bottleGroupRef = useRef(null);
  const scrollProgressRef = useRef(0);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          pin: pinRef.current,
          scrub: 1.2,
          anticipatePin: 1,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        },
      });

      tl.fromTo(
        textRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      tl.fromTo(headlineRef.current, { letterSpacing: '0.5em' }, { letterSpacing: '0.3em', ease: 'none' }, 0);

      tl.fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out' }, 0.15);

      tl.fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out' }, 0.3);

      gsap.fromTo(
        headlineRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, delay: 2.8, ease: 'power3.out' }
      );
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    gsap.fromTo(
      subRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.9, delay: 3.1, ease: 'power2.out' }
    );
    gsap.fromTo(
      ctaRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.8, delay: 3.4, ease: 'power2.out' }
    );
  }, []);

  return (
    <section ref={sectionRef} className="hero-section relative">
      <div ref={pinRef} className="hero-pin relative h-screen w-full overflow-hidden">
        <MouseGlow />

        <div className="absolute inset-0 z-0">
          <ThreeErrorBoundary>
            <Canvas
              dpr={[1, 2]}
              camera={{ position: [0, 0.6, 5], fov: 42 }}
              frameloop="always"
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
              style={{ background: '#0a0a0a' }}
            >
              <HeroScene scrollProgressRef={scrollProgressRef} bottleGroupRef={bottleGroupRef} />
            </Canvas>
          </ThreeErrorBoundary>
        </div>

        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/50 via-transparent to-black/80" />

        <div
          ref={textRef}
          className="pointer-events-none absolute left-0 top-0 z-10 flex h-full w-full flex-col justify-center px-8 md:w-[55%] md:px-16 lg:px-24"
        >
          <h1
            ref={headlineRef}
            className="font-display text-6xl font-light text-rose-gold opacity-0 md:text-8xl lg:text-[7rem]"
            style={{ letterSpacing: '0.3em' }}
          >
            LUMIÈRE
          </h1>
          <p
            ref={subRef}
            className="mt-6 max-w-md font-body text-sm font-light uppercase tracking-[0.35em] text-cream/75 opacity-0 md:text-base"
          >
            Where Science Meets Skin
          </p>
          <div ref={ctaRef} className="pointer-events-auto mt-10 opacity-0">
            <MagneticButton className="btn-outline-gold">
              <span>Discover Your Glow</span>
            </MagneticButton>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="font-body text-[10px] uppercase tracking-[0.3em] text-cream/30">Scroll</span>
            <div className="hero-scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
