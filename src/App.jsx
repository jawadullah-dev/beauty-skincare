import { useState } from 'react';
import { MouseProvider } from './context/MouseContext';
import { ScrollProvider } from './context/ScrollContext';
import SmoothScrollProvider from './providers/SmoothScrollProvider';
import PageTransition from './components/global/PageTransition';
import CustomCursor from './components/global/CustomCursor';
import NoiseOverlay from './components/global/NoiseOverlay';
import HeroSection from './components/hero/HeroSection';
import FeaturesSection from './components/features/FeaturesSection';
import ProductShowcase from './components/products/ProductShowcase';
import QuickViewModal from './components/products/QuickViewModal';
import RitualSection from './components/ritual/RitualSection';
import BeforeAfter from './components/beforeAfter/BeforeAfter';
import Testimonials from './components/testimonials/Testimonials';
import Newsletter from './components/newsletter/Newsletter';
import Footer from './components/footer/Footer';

export default function App() {
  const [transitionDone, setTransitionDone] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <MouseProvider>
      <ScrollProvider>
        <SmoothScrollProvider>
          <PageTransition onComplete={() => setTransitionDone(true)} />
          <CustomCursor />
          <NoiseOverlay />

          <div className={`min-h-screen bg-black ${transitionDone ? '' : 'overflow-hidden'}`}>
            <HeroSection />
            <FeaturesSection />
            <ProductShowcase onQuickView={setQuickViewProduct} />
            <RitualSection />
            <BeforeAfter />
            <Testimonials />
            <Newsletter />
            <Footer />
          </div>

          <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
        </SmoothScrollProvider>
      </ScrollProvider>
    </MouseProvider>
  );
}
