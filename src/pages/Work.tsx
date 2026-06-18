import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import TiltCard from "../components/TiltCard";
import Seo from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { EASE_OUT } from "../lib/motion";
import { work } from "../data/site";

const filters = [
  "All",
  "Mobile",
  "Payments",
  "Analytics",
  "Performance",
  "Security",
  "Integration",
];

export default function Work() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? work : work.filter((w) => w.tags.includes(active));

  return (
    <>
      <Seo
        title="Experience — Mobile Apps, Payments, Analytics & Systems"
        description="Explore Software Integrations experience across education, telecommunications, engineering, e-commerce, fitness and medical software, including mobile apps, payments, analytics, performance and security work."
        path="/work"
        keywords={[
          "mobile app development experience",
          "software integrations experience",
          "payments analytics performance security",
        ]}
      />
      <PageHeader
        eyebrow="Experience"
        title={
          <>
            Real experience, <span className="accent">across real industries.</span>
          </>
        }
        intro="A grounded view of the industries and product areas we've worked in — from mobile apps and end-to-end systems to payments, analytics, performance and security."
      />

      <section className="wrap">
        <Reveal className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              data-cursor="hover"
              className={`rounded-full border px-5 py-2 text-sm transition-colors duration-300 ${
                active === f
                  ? "border-transparent bg-cloud text-ink"
                  : "border-line/12 text-cloud-muted hover:border-line/40 hover:text-cloud"
              }`}
            >
              {f}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((c) => (
              <motion.div
                key={c.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
              >
                <TiltCard max={6} className="h-full">
                  <Link
                    to="/work"
                    className="card group relative flex h-full flex-col overflow-hidden p-8 transition-colors duration-500 hover:border-line/20"
                  >
                    <div
                      className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full opacity-25 blur-3xl transition-all duration-700 group-hover:opacity-50"
                      style={{ background: c.accent }}
                    />
                    <div className="relative z-10 flex h-full flex-col">
                      <div className="flex items-center justify-between text-xs text-cloud-dim">
                        <span className="rounded-full border border-line/10 px-3 py-1">
                          {c.category}
                        </span>
                        <span>{c.year}</span>
                      </div>

                      <div className="mt-8">
                        <span className="font-display text-sm text-cloud-muted">
                          {c.client}
                        </span>
                        <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-cloud md:text-3xl">
                          {c.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-cloud-muted">
                          {c.blurb}
                        </p>
                      </div>

                      <div className="mt-auto flex flex-wrap gap-8 border-t border-line/8 pt-6">
                        {c.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="font-display text-2xl font-semibold text-cloud">
                              {m.value}
                            </div>
                            <div className="text-xs text-cloud-dim">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {c.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-line/5 px-3 py-1 text-[11px] text-cloud-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <div className="py-28">
        <CTASection />
      </div>
    </>
  );
}
