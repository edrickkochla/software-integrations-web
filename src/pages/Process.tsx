import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";
import { Reveal, RevealGroup } from "../components/Reveal";
import { process, values } from "../data/site";

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const [active, setActive] = useState(0);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stepsRef.current;
    if (!el) return;
    const steps = gsap.utils.toArray<HTMLElement>("[data-step]", el);
    const triggers = steps.map((step, i) =>
      ScrollTrigger.create({
        trigger: step,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => self.isActive && setActive(i),
      })
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <>
      <Seo
        title="How We Work — Our Software Delivery Process"
        description="A proven five-stage process — Discover, Design, Build, Integrate, Scale — that keeps risk low and momentum high. Working software every week, not slide decks."
        path="/process"
        keywords={["software development process", "agile delivery Cape Town"]}
      />
      <PageHeader
        eyebrow="Process"
        title={
          <>
            From ambiguity to{" "}
            <span className="accent">integrated software.</span>
          </>
        }
        intro="We've refined a five-stage process that keeps risk low and momentum high — so you always know what's happening and why."
      />

      <section className="wrap grid gap-12 py-10 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Sticky progress rail */}
        <div className="hidden lg:block">
          <div className="sticky top-32">
            <div className="font-display text-[10rem] font-semibold leading-none text-grad transition-all duration-500">
              {process[active].no}
            </div>
            <div className="mt-2 font-display text-3xl font-semibold text-cloud">
              {process[active].title}
            </div>
            <div className="mt-8 flex gap-2">
              {process.map((p, i) => (
                <span
                  key={p.no}
                  className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                    i <= active ? "bg-iris-grad" : "bg-line/10"
                  }`}
                />
              ))}
            </div>
            <p className="mt-6 text-sm text-cloud-dim">
              Stage {active + 1} of {process.length}
            </p>
          </div>
        </div>

        {/* Steps */}
        <div ref={stepsRef} className="flex flex-col">
          {process.map((p) => (
            <Reveal key={p.no}>
              <div
                data-step
                className="border-t border-line/8 py-12 first:border-t-0 md:py-16"
              >
                <div className="flex items-baseline gap-4 lg:hidden">
                  <span className="font-display text-4xl font-semibold text-grad">
                    {p.no}
                  </span>
                  <h3 className="font-display text-3xl font-semibold text-cloud">
                    {p.title}
                  </h3>
                </div>
                <h3 className="hidden font-display text-3xl font-semibold text-cloud lg:block">
                  {p.title}
                </h3>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-cloud-muted">
                  {p.desc}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  {p.points.map((pt) => (
                    <span
                      key={pt}
                      className="rounded-full border border-line/10 bg-line/[0.02] px-4 py-2 text-sm text-cloud"
                    >
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="wrap py-28">
        <SectionHeading
          eyebrow="Principles"
          title={
            <>
              The beliefs behind <span className="accent">the method.</span>
            </>
          }
          className="mb-14"
        />
        <RevealGroup className="grid gap-6 md:grid-cols-2">
          {values.map((v) => (
            <div
              key={v.title}
              data-reveal-child
              className="card flex flex-col gap-3 p-8"
            >
              <h3 className="font-display text-xl font-semibold text-cloud">
                {v.title}
              </h3>
              <p className="text-sm leading-relaxed text-cloud-muted">{v.desc}</p>
            </div>
          ))}
        </RevealGroup>
      </section>

      <CTASection />
      <div className="h-24" />
    </>
  );
}
