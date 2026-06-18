import { useState, type FormEvent, type ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Check, ArrowRight, type LucideProps } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Seo from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { company } from "../data/site";

const budgets = ["< R150k", "R150k – R500k", "R500k – R1.5M", "R1.5M+"];
const interests = [
  "Custom Software",
  "Systems Integration",
  "Mobile App",
  "AI & Automation",
  "Cloud & DevOps",
  "Design",
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("");

  const toggle = (i: string) =>
    setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <Seo
        title="Contact — Start a Software Project in Cape Town"
        description="Tell us about your project and we'll reply within one working day. No pushy sales — just a clear, honest conversation with senior people. Cape Town based, working worldwide."
        path="/contact"
        keywords={["hire software developers Cape Town", "software quote South Africa", "get a software project quote"]}
      />
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build something{" "}
            <span className="accent">worth connecting.</span>
          </>
        }
        intro="Tell us about your project and we'll get back to you within one working day. No pushy sales — just a clear, honest conversation."
      />

      <section className="wrap grid gap-12 py-10 lg:grid-cols-[1.3fr_0.7fr]">
        {/* Form */}
        <Reveal>
          <div className="card relative overflow-hidden p-8 md:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[480px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-iris-grad text-ink">
                    <Check className="h-9 w-9" strokeWidth={2.5} />
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-semibold text-cloud">
                    Message received.
                  </h3>
                  <p className="mt-3 max-w-sm text-cloud-muted">
                    Thanks for reaching out. We&apos;ll review the details and get
                    back to you within one working day.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setSelected([]);
                      setBudget("");
                    }}
                    className="btn-ghost mt-8"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  className="flex flex-col gap-6"
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field label="Name" name="name" placeholder="Your name" required />
                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                  <Field
                    label="Company"
                    name="company"
                    placeholder="Company name"
                  />

                  <div>
                    <label className="mb-3 block text-sm text-cloud-muted">
                      What do you need help with?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {interests.map((i) => (
                        <button
                          type="button"
                          key={i}
                          onClick={() => toggle(i)}
                          className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                            selected.includes(i)
                              ? "border-transparent bg-cloud text-ink"
                              : "border-line/12 text-cloud-muted hover:border-line/40 hover:text-cloud"
                          }`}
                        >
                          {i}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-3 block text-sm text-cloud-muted">
                      Estimated budget
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          type="button"
                          key={b}
                          onClick={() => setBudget(b)}
                          className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                            budget === b
                              ? "border-transparent bg-cloud text-ink"
                              : "border-line/12 text-cloud-muted hover:border-line/40 hover:text-cloud"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm text-cloud-muted"
                    >
                      Tell us about your project
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="What are you building, and what does success look like?"
                      className="w-full resize-none rounded-2xl border border-line/10 bg-line/[0.02] px-4 py-3.5 text-cloud placeholder:text-cloud-dim focus:border-iris focus:outline-none focus:ring-2 focus:ring-iris/30"
                    />
                  </div>

                  <button type="submit" className="btn-primary group self-start">
                    Send message
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Details */}
        <Reveal className="flex flex-col gap-6">
          <ContactCard
            icon={Mail}
            label="Email us"
            value={company.email}
            href={`mailto:${company.email}`}
          />
          <ContactCard
            icon={Phone}
            label="Call us"
            value={company.phone}
            href={`tel:${company.phone.replace(/\s/g, "")}`}
          />
          <div className="card p-7">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-cloud-dim">
              <MapPin className="h-4 w-4 text-iris-400" />
              Visit
            </div>
            <p className="mt-3 text-cloud">{company.address}</p>
            <div className="mt-5 h-px w-full bg-line/8" />
            <p className="mt-5 text-sm text-cloud-muted">
              Mon–Fri, 09:00–17:00 SAST
            </p>
          </div>
          <div className="card flex items-center gap-3 p-7">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-sm text-cloud-muted">
              Currently taking on new projects
            </span>
          </div>
        </Reveal>
      </section>

      <div className="h-32" />
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm text-cloud-muted">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-line/10 bg-line/[0.02] px-4 py-3.5 text-cloud placeholder:text-cloud-dim focus:border-iris focus:outline-none focus:ring-2 focus:ring-iris/30"
      />
    </div>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: ComponentType<LucideProps>;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="card group flex flex-col gap-2 p-7 transition-colors duration-300 hover:border-line/25"
    >
      <span className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-cloud-dim">
        <Icon className="h-4 w-4 text-iris-400" />
        {label}
      </span>
      <span className="font-display text-lg text-cloud transition-colors group-hover:text-grad">
        {value}
      </span>
    </a>
  );
}
