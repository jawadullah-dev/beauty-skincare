import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import MagneticButton from '../global/MagneticButton';
import ProductBottleCanvas, { useProductSpin } from './ProductBottleCanvas';

const products = [
  {
    id: 'serum',
    name: 'LUMIÈRE Serum',
    benefit: 'Vitamin C + Hyaluronic Acid',
    price: 89,
    color: '#c9a96e',
    description:
      'Our flagship serum combines 15% stabilized Vitamin C with triple-weight hyaluronic acid for instant luminosity and long-term collagen support.',
    ingredients: 'Ascorbic Acid, HA Complex, Niacinamide, Botanical Extracts',
  },
  {
    id: 'moisturizer',
    name: 'VELVET Moisturizer',
    benefit: '72hr Deep Hydration',
    price: 64,
    color: '#b8a0d4',
    description:
      'A rich yet weightless cream that locks in moisture for 72 hours with ceramide complex and squalane from olives.',
    ingredients: 'Ceramide NP, Squalane, Shea Butter, Peptide Complex',
  },
  {
    id: 'eye',
    name: 'NOIR Eye Cream',
    benefit: 'Anti-aging Retinol Formula',
    price: 74,
    color: '#7ec8a4',
    description:
      'Gentle encapsulated retinol targets fine lines and dark circles without irritation. Ophthalmologist tested.',
    ingredients: 'Encapsulated Retinol, Caffeine, Peptides, Vitamin K',
  },
];

function MorphBlob({ color }) {
  return (
    <div
      className="morph-blob absolute inset-0 opacity-60"
      style={{
        background: `radial-gradient(circle at 30% 40%, ${color}40, transparent 60%), radial-gradient(circle at 70% 60%, ${color}25, transparent 50%)`,
      }}
    />
  );
}

function ProductCard({ product, onQuickView }) {
  const cardRef = useRef(null);
  const revealRef = useRef(null);
  const { spinTrigger, triggerSpin } = useProductSpin();

  return (
    <div
      ref={cardRef}
      className="product-card relative h-[520px] w-[320px] flex-shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-black/40 md:w-[380px]"
      data-cursor="hover"
      onMouseEnter={() => {
        triggerSpin();
        if (revealRef.current) {
          gsap.to(revealRef.current, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
        }
        if (cardRef.current) {
          gsap.to(cardRef.current, { scale: 1.05, boxShadow: `0 0 60px ${product.color}40`, duration: 0.4 });
        }
      }}
      onMouseLeave={() => {
        if (revealRef.current) {
          gsap.to(revealRef.current, { y: 30, opacity: 0.6, duration: 0.4 });
        }
        if (cardRef.current) {
          gsap.to(cardRef.current, { scale: 1, boxShadow: '0 0 0px transparent', duration: 0.4 });
        }
      }}
    >
      <MorphBlob color={product.color} />

      <div className="relative z-10 flex h-full flex-col p-8">
        <ProductBottleCanvas color={product.color} spinTrigger={spinTrigger} />

        <div className="mt-auto">
          <h3 className="font-display text-2xl text-cream">{product.name}</h3>
          <p className="mt-1 font-body text-sm text-cream/50">{product.benefit}</p>

          <div ref={revealRef} className="mt-6 translate-y-8 opacity-60">
            <div className="flex items-center justify-between">
              <span className="font-display text-3xl" style={{ color: product.color }}>
                ${product.price}
              </span>
              <MagneticButton
                className="rounded-full border px-5 py-2 font-body text-xs uppercase tracking-wider transition-colors hover:bg-white/10"
                style={{ borderColor: `${product.color}60`, color: product.color }}
                onClick={() => onQuickView(product)}
              >
                Add to Cart
              </MagneticButton>
            </div>
            <button
              className="mt-4 font-body text-xs uppercase tracking-widest text-cream/40 transition-colors hover:text-rose-gold"
              onClick={() => onQuickView(product)}
            >
              Quick View →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase({ onQuickView }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 80);

    const tween = gsap.to(track, {
      x: getScrollAmount,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${track.scrollWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-black">
      <div className="section-padding pb-8">
        <p className="font-body text-xs uppercase tracking-[0.4em] text-rose-gold/70">Collection</p>
        <h2 className="mt-4 font-display text-4xl font-light text-cream md:text-5xl">Featured Rituals</h2>
      </div>

      <div className="flex h-[580px] items-center overflow-hidden pl-8 md:pl-16">
        <div ref={trackRef} className="flex gap-8 pr-16">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>
      </div>
    </section>
  );
}

export { products };
