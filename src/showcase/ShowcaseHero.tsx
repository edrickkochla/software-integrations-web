import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";
import {
  designStyles,
  resolveDesignStyle,
  type DesignMode,
} from "./themes";
import HeroBackground from "./HeroBackground";
import { EASE_OUT } from "../lib/motion";
import {
  getInitialDesignLanguage,
  type DesignLanguageId,
} from "../lib/designLanguage";

function getMode(): DesignMode {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

export default function ShowcaseHero() {
  const [id, setId] = useState<DesignLanguageId>(() => getInitialDesignLanguage());
  const [mode, setMode] = useState<DesignMode>(() => getMode());
  const index = designStyles.findIndex((s) => s.id === id);
  const style = resolveDesignStyle(designStyles[index] ?? designStyles[0], mode);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      const nextDesign = root.dataset.design;
      if (nextDesign && designStyles.some((s) => s.id === nextDesign)) {
        setId(nextDesign as DesignLanguageId);
      }
      setMode(getMode());
    };

    sync();
    const syncWithSiteTheme = sync;
    const obs = new MutationObserver(syncWithSiteTheme);
    obs.observe(root, { attributes: true, attributeFilter: ["class", "data-design"] });
    return () => obs.disconnect();
  }, []);

  // Tell the global navbar whether it's sitting over a light hero so it can
  // keep itself legible.
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-hero-light", style.light ? "1" : "0");
    return () => root.removeAttribute("data-hero-light");
  }, [style.light]);

  useEffect(() => {
    if (id === "playful") {
      confetti({
        particleCount: 90,
        spread: 74,
        startVelocity: 38,
        origin: { y: 0.78 },
        colors: ["#FF4D2E", "#2D6BFF", "#12B886", "#FFD23F", "#A24DFF"],
      });
    }
  }, [id]);

  return (
    <section
      style={style.vars}
      className="relative min-h-[100svh] overflow-hidden bg-[var(--bg)] text-[var(--fg)] transition-colors duration-500"
    >
      <HeroBackground kind={style.background} />

      {/* left scrim for headline legibility on busy dark backgrounds */}
      {!style.light && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "linear-gradient(90deg, var(--bg) 2%, transparent 62%)",
            opacity: 0.72,
          }}
        />
      )}

      <div className="wrap relative z-10 flex min-h-[100svh] flex-col justify-center pb-56 pt-28 md:pb-44">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${style.id}-${mode}`}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="max-w-3xl"
          >
            <div
              className={`mb-6 inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.28em] ${style.fontLabel}`}
              style={{ color: "var(--muted)" }}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: "var(--accent)" }}
              />
              {String(index + 1).padStart(2, "0")} / {style.label} design language
            </div>

            <h1 className={`${style.fontHead} ${style.headlineClass}`}>
              Software that connects{" "}
              <span className={style.accentClass}>everything.</span>
            </h1>

            <p
              className={`mt-7 max-w-xl text-lg leading-relaxed ${style.fontBody}`}
              style={{ color: "var(--muted)" }}
            >
              One studio, many visual systems. Set a global language and watch
              every page, surface and interaction speak with the same intent.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className={`group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium transition-transform duration-200 ${style.btnClass}`}
                style={{
                  background: "var(--btn-bg)",
                  color: "var(--btn-fg)",
                  borderRadius: "var(--radius)",
                }}
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/process"
                className="inline-flex items-center gap-2 border px-7 py-3.5 text-sm font-medium transition-opacity duration-200 hover:opacity-70"
                style={{
                  borderColor: "var(--line)",
                  color: "var(--fg)",
                  borderRadius: "var(--radius)",
                }}
              >
                How we work
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-28 left-1/2 z-20 hidden -translate-x-1/2 text-center text-xs text-cloud-dim md:block">
        {style.blurb}
      </div>
    </section>
  );
}
