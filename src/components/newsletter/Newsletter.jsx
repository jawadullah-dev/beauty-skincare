import { useState } from 'react';
import MagneticButton from '../global/MagneticButton';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setEmail('');
  };

  return (
    <section className="relative overflow-hidden">
      <div className="mesh-gradient-bg section-padding relative">
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="mesh-overlay absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-light text-black md:text-5xl">
            Get 15% Off Your First Order
          </h2>
          <p className="mt-4 font-body text-sm text-black/60">
            Join 50,000+ glow-getters. No spam, just skin tips.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="w-full rounded-full border border-black/20 bg-white/30 px-6 py-3.5 font-body text-sm text-black placeholder:text-black/40 backdrop-blur-sm outline-none transition-all focus:border-black/40 focus:bg-white/50 sm:max-w-xs"
            />
            <MagneticButton
              as="button"
              type="submit"
              className="rounded-full bg-black px-8 py-3.5 font-body text-sm font-medium uppercase tracking-wider text-cream transition-all duration-300 hover:bg-black/80 hover:shadow-lg"
            >
              Claim Offer
            </MagneticButton>
          </form>
        </div>
      </div>
    </section>
  );
}
