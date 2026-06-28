import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import LazyCanvas from '../three/LazyCanvas';
import DetailedBottle from '../three/DetailedBottle';
import MagneticButton from '../global/MagneticButton';

export default function QuickViewModal({ product, onClose }) {
  const overlayRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    if (!product) return;

    const tl = gsap.timeline();
    tl.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 })
      .fromTo(
        modalRef.current,
        { scale: 0.85, opacity: 0, filter: 'blur(12px)' },
        { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' },
        '-=0.2'
      );

    return () => tl.kill();
  }, [product]);

  const handleClose = () => {
    gsap.to(modalRef.current, {
      scale: 0.9,
      opacity: 0,
      filter: 'blur(8px)',
      duration: 0.3,
      onComplete: onClose,
    });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.3 });
  };

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
      <div ref={overlayRef} className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={handleClose} />

      <div
        ref={modalRef}
        className="relative z-10 grid w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-black/90 md:grid-cols-2"
      >
        <div className="relative h-72 bg-gradient-to-br from-black to-black/50 md:h-auto">
          <LazyCanvas className="h-full w-full" alwaysOn camera={{ position: [0, 0.6, 3], fov: 40 }}>
            <DetailedBottle color={product.color} scale={0.9} spinSpeed={0.3} />
          </LazyCanvas>
        </div>

        <div className="flex flex-col justify-center p-8 md:p-12">
          <button
            onClick={handleClose}
            className="absolute right-6 top-6 font-body text-2xl text-cream/40 transition-colors hover:text-cream"
          >
            ×
          </button>
          <span className="font-body text-xs uppercase tracking-[0.3em] text-rose-gold/70">Quick View</span>
          <h3 className="mt-3 font-display text-3xl text-cream">{product.name}</h3>
          <p className="mt-2 font-body text-sm text-cream/50">{product.benefit}</p>
          <p className="mt-6 font-body text-sm leading-relaxed text-cream/70">{product.description}</p>
          <p className="mt-4 font-body text-xs text-cream/40">
            <span className="text-rose-gold/70">Key Actives:</span> {product.ingredients}
          </p>
          <div className="mt-8 flex items-center gap-6">
            <span className="font-display text-4xl" style={{ color: product.color }}>
              ${product.price}
            </span>
            <MagneticButton className="btn-outline-gold">
              <span>Add to Cart</span>
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
