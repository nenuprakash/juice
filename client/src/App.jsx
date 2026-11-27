import { useCallback, useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import PromoBar from './components/PromoBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import JuiceMenu from './components/JuiceMenu';
import BoxBuilder from './components/BoxBuilder';
import ProcessBento from './components/ProcessBento';
import MoodFinder from './components/MoodFinder';
import ReviewsSection from './components/ReviewsSection';
import NewsletterBanner from './components/NewsletterBanner';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import CheckoutSuccessModal from './components/CheckoutSuccessModal';
import ToastNotification from './components/ToastNotification';

export default function App() {
  const [catalog, setCatalog] = useState([]);

  const handleCatalogLoaded = useCallback((juices) => {
    setCatalog(juices);
  }, []);

  return (
    <StoreProvider>
      <PromoBar />
      <Navbar />
      <main>
        <Hero />
        <MarqueeStrip />
        <JuiceMenu onCatalogLoaded={handleCatalogLoaded} />
        <BoxBuilder catalog={catalog} />
        <ProcessBento />
        <MoodFinder />
        <ReviewsSection />
        <NewsletterBanner />
      </main>
      <Footer />
      <QuickViewModal />
      <CartDrawer />
      <CheckoutSuccessModal />
      <ToastNotification />
    </StoreProvider>
  );
}
