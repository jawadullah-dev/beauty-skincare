import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function PageTransition({ onComplete }) {
  const overlayRef = useRef(null);
  const logoRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  const [done, setDone] = useState(false);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    const overlay = overlayRef.current;
    const logo = logoRef.current;
    const left = leftRef.current;
    const right = rightRef.current;

    if (!overlay || !logo || !left || !right) return;

    const ctx = gsap.context(() => {
      gsap.set([logo, left, right, overlay], { clearProps: 'all' });

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onCompleteRef.current?.();
        },
      });

      tl.fromTo(logo, { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out' })
        .to(logo, { scale: 1.15, duration: 0.5, ease: 'power2.inOut' })
        .to(logo, { opacity: 0, scale: 1.4, duration: 0.4, ease: 'power2.in' })
        .to([left, right], { scaleY: 0, duration: 1.1, ease: 'power4.inOut', stagger: 0.08, transformOrigin: 'top center' }, '-=0.1')
        .to(overlay, { opacity: 0, duration: 0.3, pointerEvents: 'none' }, '-=0.2');
    }, overlay);

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div ref={overlayRef} className="page-transition">
      <div className="page-transition__logo" ref={logoRef}>
        <span className="font-display text-5xl tracking-[0.35em] text-rose-gold md:text-7xl">LUMIÈRE</span>
      </div>
      <div ref={leftRef} className="page-transition__curtain page-transition__curtain--left" />
      <div ref={rightRef} className="page-transition__curtain page-transition__curtain--right" />
    </div>
  );
}
