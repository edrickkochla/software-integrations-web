import { Link } from "react-router-dom";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" aria-label="Software Integrations — home" className="group flex items-center gap-3">
      <span className="relative inline-flex h-9 w-9 items-center justify-center">
        <svg viewBox="0 0 64 64" className="h-9 w-9">
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" style={{ stopColor: "rgb(var(--style-accent))" }} />
              <stop offset="0.55" style={{ stopColor: "rgb(var(--style-accent))" }} />
              <stop offset="1" style={{ stopColor: "rgb(var(--style-accent-2))" }} />
            </linearGradient>
          </defs>
          <path
            d="M20 22 h12 a10 10 0 0 1 0 20 h-12"
            fill="none"
            stroke="url(#logoGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            className="transition-all duration-500 group-hover:[stroke-dasharray:4_3]"
          />
          <path
            d="M44 22 h-12 a10 10 0 0 0 0 20 h12"
            fill="none"
            stroke="url(#logoGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-semibold tracking-tight text-cloud">
            Software
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-cloud-muted">
            Integrations
          </span>
        </span>
      )}
    </Link>
  );
}
