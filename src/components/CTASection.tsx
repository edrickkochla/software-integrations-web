import { Reveal } from "./Reveal";
import MagneticButton from "./MagneticButton";
import ConnectionField from "./ConnectionField";
import { company } from "../data/site";

export default function CTASection() {
  return (
    <section className="wrap">
      <Reveal className="premium-panel relative overflow-hidden rounded-[2rem] border border-line/10 bg-ink-800 px-6 py-20 text-center md:px-16 md:py-28">
        <ConnectionField density={0.8} interactive={false} className="opacity-70" />
        <div className="cta-fade pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-7">
          <span className="eyebrow">
            <span className="h-px w-6 bg-iris" />
            Let&apos;s build
          </span>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-cloud md:text-6xl">
            Have a product in mind?{" "}
            <span className="accent">Let&apos;s connect it to reality.</span>
          </h2>
          <p className="max-w-lg text-base text-cloud-muted md:text-lg">
            Tell us what you&apos;re building. We&apos;ll come back within one
            working day with a clear, honest take on how to make it real.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <MagneticButton to="/contact" className="btn-primary">
              Start a project
            </MagneticButton>
            <MagneticButton
              href={`mailto:${company.email}`}
              className="btn-ghost"
            >
              {company.email}
            </MagneticButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
