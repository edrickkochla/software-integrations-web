import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { company, nav, services } from "../data/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-line/8 bg-ink-900">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[120%] -translate-x-1/2 rounded-full bg-iris/10 blur-[120px]" />
      <div className="wrap relative grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-cloud-muted">
            {company.blurb}
          </p>
          <p className="text-sm text-cloud-dim">{company.address}</p>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-cloud-dim">
            Navigate
          </h4>
          <ul className="space-y-2.5">
            {nav.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="text-sm text-cloud-muted transition-colors hover:text-cloud"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-cloud-dim">
            Services
          </h4>
          <ul className="space-y-2.5">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  to="/services"
                  className="text-sm text-cloud-muted transition-colors hover:text-cloud"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-cloud-dim">
            Get in touch
          </h4>
          <ul className="space-y-2.5">
            <li>
              <a
                href={`mailto:${company.email}`}
                className="text-sm text-cloud-muted transition-colors hover:text-cloud"
              >
                {company.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${company.phone.replace(/\s/g, "")}`}
                className="text-sm text-cloud-muted transition-colors hover:text-cloud"
              >
                {company.phone}
              </a>
            </li>
            <li className="pt-2">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 text-sm font-medium text-grad"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap relative flex flex-col items-center justify-between gap-3 border-t border-line/8 py-6 text-xs text-cloud-dim md:flex-row">
        <p>
          © {new Date().getFullYear()} {company.name}. Crafted in {company.city}.
        </p>
        <p className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Available for new projects
        </p>
      </div>
    </footer>
  );
}
