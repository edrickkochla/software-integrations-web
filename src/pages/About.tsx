import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";
import ScrollHighlightText from "../components/ScrollHighlightText";
import { Reveal, RevealGroup } from "../components/Reveal";
import { values, company } from "../data/site";

export default function About() {
  return (
    <>
      <Seo
        title="About Our Cape Town Software Team"
        description="Software Integrations is a senior team of engineers, designers and strategists in Cape Town building software that connects. Senior people, hands on keys, working for clients across the globe."
        path="/about"
        keywords={["software team Cape Town", "senior software engineers South Africa"]}
      />
      <PageHeader
        eyebrow="About"
        title={
          <>
            A studio built on <span className="accent">connection.</span>
          </>
        }
        intro="We're a tight-knit team of engineers, designers and strategists in Cape Town who love untangling hard problems and shipping software that lasts."
      />

      {/* Story */}
      <section className="wrap py-10">
        <Reveal className="max-w-3xl">
          <span className="eyebrow mb-5">
            <span className="h-px w-6 bg-iris" />
            Our story
          </span>
          <div className="space-y-5 text-lg leading-relaxed text-cloud-muted">
            <p>
              Software Integrations began with a simple frustration: brilliant
              tools that refused to talk to each other. Businesses were drowning
              in disconnected systems, manual workarounds and software that
              solved one problem while creating three more.
            </p>
            <p>
              So we set out to do the opposite — to build software that fits
              into the bigger picture. Products designed from day one to connect
              to your data, your stack and the people who rely on them.
            </p>
            <p>
              Behind the studio is two decades of experience building software
              for demanding businesses. We bring that same rigour to every
              engagement — whatever the industry, the belief is the same: the
              magic is in how it all connects.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Statement */}
      <section className="wrap py-28">
        <ScrollHighlightText
          text="We measure ourselves not by lines of code, but by the friction we remove and the outcomes we unlock for the people who use what we build."
          className="max-w-4xl font-display text-3xl font-medium leading-[1.25] tracking-tight text-cloud md:text-5xl md:leading-[1.18]"
        />
      </section>

      {/* Values */}
      <section className="wrap py-10">
        <SectionHeading
          eyebrow="What we value"
          title={
            <>
              Principles that <span className="accent">guide us.</span>
            </>
          }
          className="mb-14"
        />
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.title}
              data-reveal-child
              className="card flex flex-col gap-3 p-7"
            >
              <h3 className="font-display text-lg font-semibold text-cloud">
                {v.title}
              </h3>
              <p className="text-sm leading-relaxed text-cloud-muted">{v.desc}</p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* Location */}
      <section className="wrap py-10">
        <Reveal className="card relative overflow-hidden p-10 md:p-16">
          <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(60%_120%_at_80%_-20%,rgb(var(--style-accent-2)),transparent),radial-gradient(50%_120%_at_10%_120%,rgb(var(--style-accent)),transparent)]" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className="eyebrow mb-4">
                <span className="h-px w-6 bg-iris" />
                Find us
              </span>
              <h3 className="font-display text-3xl font-semibold text-cloud md:text-4xl">
                Made at the foot of <br />
                <span className="accent">Table Mountain.</span>
              </h3>
              <p className="mt-4 max-w-md text-cloud-muted">{company.address}</p>
            </div>
            <div className="text-sm text-cloud-muted">
              <p>Working with clients across</p>
              <p className="font-display text-lg text-cloud">
                South Africa · UK · UAE · USA
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <div className="py-20">
        <CTASection />
      </div>
    </>
  );
}
