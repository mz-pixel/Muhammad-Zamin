import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Footer, Header, Skills, Work, About } from "./container";
import { Navbar } from "./components";
import { PageTransitionProvider } from "./components/PageTransition/PageTransitionContext";
import PageTransition from "./components/PageTransition/PageTransition";
import CustomCursor from "./components/CustomCursor/CustomCursor";
import { ThemeProvider } from "./context/ThemeContext";
import Lenis from "lenis";
import "./App.scss";

const Resume = lazy(() => import("./container/Resume/Resume"));

// Inner app
const AppInner = () => {
  const [view, setView] = useState(window.location.hash === "#resume" ? "resume" : "home");
  const lenisRef = useRef(null);

  useEffect(() => {
    const handleHashChange = () => {
      setView(window.location.hash === "#resume" ? "resume" : "home");
      // Scroll container to top when view swaps
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
      const scrollContainer = document.querySelector(".app__scroll-container");
      if (scrollContainer) scrollContainer.scrollTop = 0;
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scrollContainer = document.querySelector(".app__scroll-container");
    if (!scrollContainer) return;

    const lenis = new Lenis({
      wrapper: scrollContainer,
      content: scrollContainer,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 2.0,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      lenisRef.current = null;
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="viewport-frame" />
      <CustomCursor />
      <PageTransition />
      <Navbar view={view} />
      <div className="app">
        <div className="app__scroll-container">
          {view === "resume" ? (
            <Suspense fallback={null}>
              <Resume />
            </Suspense>
          ) : (
            <>
              <Header />
              <About />
              <Skills />
              <Work />
              <Footer />
            </>
          )}
        </div>
      </div>
    </>
  );
};

const App = () => (
  <MotionConfig reducedMotion="user">
    <ThemeProvider>
      <PageTransitionProvider>
        <AppInner />
      </PageTransitionProvider>
    </ThemeProvider>
  </MotionConfig>
);

export default App;
