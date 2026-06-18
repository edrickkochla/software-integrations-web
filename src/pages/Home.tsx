import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import ShowcaseHero from "../showcase/ShowcaseHero";
import MagneticButton from "../components/MagneticButton";
import Marquee from "../components/Marquee";
import TiltCard from "../components/TiltCard";
import SectionHeading from "../components/SectionHeading";
import ScrollHighlightText from "../components/ScrollHighlightText";
import CTASection from "../components/CTASection";
import Seo from "../components/Seo";
import { Reveal, RevealGroup } from "../components/Reveal";
import { services, techStack, process } from "../data/site";

function ServiceCard({ s }: { s: (typeof services)[number] }) {
  return (
    <TiltCard className="h-full" data-reveal-child>
      <Link
        to="/services"
        className="card group flex h-full flex-col gap-5 p-7 transition-colors duration-500 hover:border-line/20"
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-sm text-cloud-dim">{s.index}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line/10 text-cloud-muted transition-all duration-300 group-hover:border-iris group-hover:text-cloud">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <h3 className="font-display text-2xl font-semibold text-cloud">{s.title}</h3>
        <p className="text-sm leading-relaxed text-cloud-muted">{s.summary}</p>
        <div className="mt-auto h-px w-full bg-gradient-to-r from-iris/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </Link>
    </TiltCard>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        title="Cape Town Software Studio — Custom Software, Integration & AI"
        description="Software Integrations is a Cape Town software studio building custom software, systems integration, mobile apps and AI. From prototype to production scale — we reply within one working day."
        path="/"
        keywords={["software studio Cape Town", "AI development South Africa", "mobile app developers Cape Town"]}
      />
      <ShowcaseHero />

      {/* Statement */}
      <section className="wrap py-28 md:py-40">
        <ScrollHighlightText
          text="We believe software shouldn't live on an island. The best products are woven into everything around them — your data, your tools, your customers. That's the integration we build."
          className="max-w-4xl font-display text-3xl font-medium leading-[1.25] tracking-tight text-cloud md:text-5xl md:leading-[1.18]"
        />
      </section>

      {/* Services */}
      <section className="wrap py-10">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Capabilities, <span className="accent">end to end.</span>
              </>
            }
            intro="One partner across the full lifecycle — strategy, design, engineering and the integrations that tie it all together."
          />
          <Reveal>
            <MagneticButton to="/services" className="btn-ghost shrink-0">
              All services
            </MagneticButton>
          </Reveal>
        </div>

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.id} s={s} />
          ))}
        </RevealGroup>
      </section>

      {/* Process teaser */}
      <section className="wrap py-28">
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              A process built to <span className="accent">de-risk.</span>
            </>
          }
          intro="Five deliberate stages that turn ambiguity into shipped, integrated software."
          className="mb-14"
        />
        <RevealGroup className="grid gap-4 md:grid-cols-5">
          {process.map((p) => (
            <div
              key={p.no}
              data-reveal-child
              className="group rounded-2xl border border-line/8 bg-line/[0.02] p-6 transition-colors duration-500 hover:border-iris/40"
            >
              <span className="font-display text-3xl font-semibold text-grad">{p.no}</span>
              <h4 className="mt-4 font-display text-lg font-medium text-cloud">{p.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-cloud-dim">{p.desc.slice(0, 78)}…</p>
            </div>
          ))}
        </RevealGroup>
        <Reveal className="mt-10">
          <MagneticButton to="/process" className="btn-ghost">
            See the full process
          </MagneticButton>
        </Reveal>
      </section>

      {/* Tech marquee */}
      <section className="py-28">
        <div className="wrap mb-8">
          <p className="text-center text-xs uppercase tracking-[0.24em] text-cloud-dim">
            Our toolkit
          </p>
        </div>
        <Marquee items={techStack} />
      </section>

      <CTASection />
      <div className="h-24" />
    </>
  );
}
