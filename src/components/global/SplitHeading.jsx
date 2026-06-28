import { useRef, useEffect } from 'react';
import SplitType from 'split-type';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SplitHeading({
  children,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  wordStagger = 0.06,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const split = new SplitType(el, { types: 'words' });
    gsap.set(split.words, { y: 60, opacity: 0, rotateX: -40 });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(split.words, {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          stagger: wordStagger,
          delay,
          ease: 'power3.out',
        });
      },
    });

    return () => {
      trigger.kill();
      split.revert();
    };
  }, [delay, wordStagger]);

  return (
    <Tag ref={ref} className={`split-heading ${className}`}>
      {children}
    </Tag>
  );
}

export function SplitChars({ text, className = '', triggerRef, active = false }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!active || !ref.current) return;

    const split = new SplitType(ref.current, { types: 'chars' });
    gsap.fromTo(
      split.chars,
      { y: 80, opacity: 0, rotateZ: () => gsap.utils.random(-15, 15) },
      {
        y: 0,
        opacity: 1,
        rotateZ: 0,
        duration: 0.7,
        stagger: 0.025,
        ease: 'back.out(1.4)',
      }
    );

    return () => split.revert();
  }, [active, text]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
