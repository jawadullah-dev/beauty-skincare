import { motion } from 'framer-motion';
import SplitHeading from '../global/SplitHeading';
import ComparisonSlider from './ComparisonSlider';
import StatCounters from './StatCounters';

export default function BeforeAfter() {
  return (
    <section className="section-padding bg-black">
      <div className="mb-12 text-center">
        <p className="font-body text-xs uppercase tracking-[0.4em] text-rose-gold/70">Transformations</p>
        <SplitHeading className="mt-4 font-display text-4xl font-light text-cream md:text-5xl">
          See the LUMIÈRE Difference
        </SplitHeading>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <ComparisonSlider />
      </motion.div>

      <StatCounters />
    </section>
  );
}
