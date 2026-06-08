import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import usePremiumMotion from './hooks/usePremiumMotion';
import CursorFollower from './components/CursorFollower';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import PageTransition from './components/PageTransition';
import SiteAtmosphere from './components/SiteAtmosphere';
import Toaster from './components/Toaster';
import Home from './pages/Home';
import Cookies from './pages/Cookies';
import About from './pages/About';
import Flavors from './pages/Flavors';
import GiftBoxes from './pages/GiftBoxes';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import MarqueeStrip from './components/MarqueeStrip';

function Shell() {
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();

  usePremiumMotion('#app-shell', true, location.pathname);

  useEffect(() => {
    window.dispatchEvent(new Event('app:scroll-top'));
  }, [location.pathname]);

  return (
    <ShopProvider>
      <SiteAtmosphere />
      <CursorFollower />
      <Toaster />
      <div id="app-shell" className="min-h-screen bg-cream text-chocolate">
        <MarqueeStrip />
        <Navbar onCartOpen={() => setCartOpen(true)} />
        <main className="relative">
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/cookies" element={<Cookies onCartOpen={() => setCartOpen(true)} />} />
              <Route path="/about" element={<About />} />
              <Route path="/flavors" element={<Flavors />} />
              <Route path="/gift-boxes" element={<GiftBoxes />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </PageTransition>
        </main>
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </ShopProvider>
  );
}

export default function App() {
  return <Shell />;
}
