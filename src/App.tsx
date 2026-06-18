import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useSmoothScroll } from "./lib/useSmoothScroll";
import { EASE_OUT, EASE_IN } from "./lib/motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import ThemeToggle from "./components/ThemeToggle";
import DesignLanguageToggle from "./components/DesignLanguageToggle";
import { getInitialDesignLanguage } from "./lib/designLanguage";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Work from "./pages/Work";
import Process from "./pages/Process";
import About from "./pages/About";
import Contact from "./pages/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (n: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.3, ease: EASE_IN } },
};

function Page({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      {children}
    </motion.main>
  );
}

export default function App() {
  useSmoothScroll();
  const location = useLocation();

  useEffect(() => {
    if (!document.documentElement.dataset.design) {
      document.documentElement.dataset.design = getInitialDesignLanguage();
    }
  }, []);

  return (
    <>
      <div className="grain" aria-hidden />
      <ScrollProgress />
      <Navbar />
      <ThemeToggle />
      <DesignLanguageToggle />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/services" element={<Page><Services /></Page>} />
          <Route path="/work" element={<Page><Work /></Page>} />
          <Route path="/process" element={<Page><Process /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="/contact" element={<Page><Contact /></Page>} />
          <Route path="*" element={<Page><Home /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <div className="h-28 md:h-24" aria-hidden />
    </>
  );
}
