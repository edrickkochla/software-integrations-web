import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import Seo from "../components/Seo";
import { Reveal, RevealGroup } from "../components/Reveal";
import Marquee from "../components/Marquee";
import { services, techStack } from "../data/site";

export default function Services() {
  return (
    <>
      <Seo
        title="Software Development Services in Cape Town"
        description="Custom software, systems integration, mobile apps, AI, cloud and product design — delivered by senior engineers in Cape Town. Flexible engagement models from sprint to dedicated pod."
        path="/services"
        keywords={["custom software development Cape Town", "API integration services", "cloud DevOps South Africa", "UX design Cape Town"]}
      />
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Everything you need to{" "}
            <span className="accent">build, ship and connect.</span>
          </>
        }
        intro="Six core capabilities, delivered by senior specialists. Pick one or let us own the whole journey — strategy through to a running, integrated product."
      />

      <section className="wrap">
        <div className="flex flex-col">
          {services.map((s) => (
            <Reveal key={s.id}>
              <div className="group grid gap-8 border-t border-line/8 py-12 md:grid-cols-[auto_1fr_1.1fr] md:gap-12 md:py-16">
                <span className="font-display text-5xl font-semibold text-line/10 transition-colors duration-500 group-hover:text-grad md:text-6xl">
                  {s.index}
                </span>

                <div>
                  <h2 className="font-display text-3xl font-semibold text-cloud md:text-4xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-cloud-muted">
                    {s.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-3 rounded-xl border border-line/8 bg-line/[0.02] px-4 py-3.5 text-sm text-cloud transition-colors duration-300 hover:border-iris/40"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-iris-grad" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Engagement models */}
      <section className="wrap py-28">
        <Reveal className="mb-12">
          <span className="eyebrow mb-5">
            <span className="h-px w-6 bg-iris" />
            How to work with us
          </span>
          <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-tightest text-cloud md:text-5xl">
            Engagement models that flex to your stage.
          </h2>
        </Reveal>

        <RevealGroup className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Product Sprint",
              price: "2–6 weeks",
              desc: "De-risk an idea fast. Discovery, prototype and a clear build plan you can take anywhere.",
              points: ["Discovery & strategy", "Clickable prototype", "Architecture & estimate"],
            },
            {
              title: "Build Pod",
              price: "Ongoing",
              desc: "A dedicated, senior squad that designs, builds and integrates your product end to end.",
              points: ["Senior cross-functional team", "Weekly shipping cadence", "Full ownership"],
              featured: true,
            },
            {
              title: "Integration & Support",
              price: "Retainer",
              desc: "Keep everything connected and healthy — integrations, monitoring and roadmap.",
              points: ["API & systems integration", "Monitoring & SLAs", "Continuous improvement"],
            },
          ].map((m) => (
            <div
              key={m.title}
              data-reveal-child
              className={`relative flex flex-col gap-5 rounded-3xl border p-8 ${
                m.featured
                  ? "border-iris/40 bg-iris/[0.06]"
                  : "border-line/8 bg-line/[0.02]"
              }`}
            >
              {m.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-iris-grad px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink">
                  Most popular
                </span>
              )}
              <div>
                <h3 className="font-display text-2xl font-semibold text-cloud">
                  {m.title}
                </h3>
                <p className="mt-1 text-sm text-cloud-dim">{m.price}</p>
              </div>
              <p className="text-sm leading-relaxed text-cloud-muted">{m.desc}</p>
              <ul className="space-y-2.5 pt-2">
                {m.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-cloud">
                    <Check className="h-4 w-4 shrink-0 text-iris-400" strokeWidth={2.5} />
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`group mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium ${
                  m.featured ? "text-grad" : "text-cloud"
                }`}
              >
                Book a discovery call
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </RevealGroup>
      </section>

      <section className="py-10">
        <div className="wrap mb-8">
          <p className="text-center text-xs uppercase tracking-[0.24em] text-cloud-dim">
            Technologies we work with
          </p>
        </div>
        <Marquee items={techStack} />
      </section>

      <div className="py-20">
        <CTASection />
      </div>
    </>
  );
}
