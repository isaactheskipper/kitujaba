import { Route, Routes, useLocation } from 'react-router-dom';
import { motion, MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Loader from './components/Loader';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import OurStory from './pages/OurStory';
import Flavours from './pages/Flavours';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const LOADER_SEEN_KEY = 'kitujaba:loader:seen';
const MIN_LOADER_MS = 700;
const LOADER_HARD_TIMEOUT_MS = 8000;

function hasSeenLoader() {
  try {
    return Boolean(sessionStorage.getItem(LOADER_SEEN_KEY));
  } catch {
    return false;
  }
}

function markLoaderSeen() {
  try {
    sessionStorage.setItem(LOADER_SEEN_KEY, '1');
  } catch {
    // Storage can be unavailable (private mode); the loader simply shows next time.
  }
}

function nextFrame() {
  return new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(resolve));
  });
}

/** Resolve when an image is usable, or immediately if it failed. Never reject. */
function waitForImage(image) {
  const decodeIfPossible = () =>
    image.naturalWidth > 0 && typeof image.decode === 'function'
      ? image.decode().catch(() => undefined)
      : Promise.resolve();

  if (image.complete) return decodeIfPossible();

  return new Promise((resolve) => {
    image.addEventListener('load', () => decodeIfPossible().then(resolve), { once: true });
    image.addEventListener('error', () => resolve(), { once: true });
  });
}

/**
 * The first homepage frame is ready when the fonts have settled and every
 * image actually inside the viewport has loaded and decoded. The app renders
 * underneath the loader, so this waits on the real nodes rather than a
 * separately fetched copy. A failed asset resolves rather than trapping the
 * reader; the caller's timeout is the final backstop.
 */
async function waitForFirstFrame() {
  await nextFrame();

  const fontLoads = [];
  if (document.fonts) {
    fontLoads.push(document.fonts.load('800 1em "Bricolage Grotesque Variable"'));
    fontLoads.push(document.fonts.load('400 1em "Instrument Sans Variable"'));
    fontLoads.push(document.fonts.ready);
  }

  const visibleImages = Array.from(document.images).filter((image) => {
    const rect = image.getBoundingClientRect();
    return (
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom > 0 &&
      rect.top < window.innerHeight
    );
  });

  await Promise.allSettled([
    ...fontLoads,
    ...visibleImages.map((image) => waitForImage(image)),
  ]);

  await nextFrame();
}

export default function App() {
  const location = useLocation();
  const [showLoader, setShowLoader] = useState(() => {
    if (hasSeenLoader()) return false;
    // The loading screen belongs to the first homepage entry, not to a
    // deep link and not to internal route changes.
    return location.pathname === '/';
  });
  const [loaderLeaving, setLoaderLeaving] = useState(false);

  useEffect(() => {
    if (!showLoader) return undefined;

    let cancelled = false;
    let hideTimer;

    const minimum = new Promise((resolve) => setTimeout(resolve, MIN_LOADER_MS));
    const hardStop = new Promise((resolve) => setTimeout(resolve, LOADER_HARD_TIMEOUT_MS));

    Promise.race([
      Promise.all([waitForFirstFrame().catch(() => undefined), minimum]),
      hardStop,
    ]).then(() => {
      if (cancelled) return;
      markLoaderSeen();
      setLoaderLeaving(true);
      hideTimer = setTimeout(() => {
        if (!cancelled) setShowLoader(false);
      }, 460);
    });

    return () => {
      cancelled = true;
      clearTimeout(hideTimer);
    };
  }, [showLoader]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <BottomNav />
      <ScrollToTop />

      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/flavours" element={<Flavours />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>

      <Footer />
      <CartDrawer />
      {showLoader ? <Loader leaving={loaderLeaving} /> : null}
    </MotionConfig>
  );
}
