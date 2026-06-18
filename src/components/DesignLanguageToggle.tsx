import { useEffect, useState } from "react";
import { Palette } from "lucide-react";
import {
  applyDesignLanguage,
  getInitialDesignLanguage,
  type DesignLanguageId,
} from "../lib/designLanguage";
import { designStyles } from "../showcase/themes";

export default function DesignLanguageToggle() {
  const [active, setActive] = useState<DesignLanguageId>(() =>
    getInitialDesignLanguage()
  );
  const activeStyle = designStyles.find((style) => style.id === active) ?? designStyles[0];

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      const next = root.dataset.design;
      if (next && designStyles.some((style) => style.id === next)) {
        setActive(next as DesignLanguageId);
      }
    };

    sync();
    const obs = new MutationObserver(sync);
    obs.observe(root, { attributes: true, attributeFilter: ["data-design"] });
    return () => obs.disconnect();
  }, []);

  return (
    <div
      className="fixed bottom-4 left-1/2 z-[70] w-[min(calc(100vw-2rem),48rem)] -translate-x-1/2 rounded-[var(--style-radius)] border border-line/12 bg-ink-900/82 p-2 shadow-[var(--style-shadow)] backdrop-blur-xl transition-colors duration-300 md:bottom-6"
      aria-label="Design language"
    >
      <div className="flex items-center gap-2">
        <div className="hidden min-w-0 items-center gap-2 px-2 sm:flex">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-iris-grad text-ink">
            <Palette className="h-4 w-4" />
          </span>
          <div className="min-w-[7rem]">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cloud-dim">
              Language
            </p>
            <p className="truncate font-display text-sm font-semibold text-cloud">
              {activeStyle.label}
            </p>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-3 gap-1 sm:grid-cols-6">
          {designStyles.map((style) => {
            const selected = style.id === active;
            return (
              <button
                key={style.id}
                type="button"
                aria-pressed={selected}
                onClick={() => applyDesignLanguage(style.id)}
                className={`relative min-h-10 overflow-hidden rounded-[var(--style-card-radius)] border px-2 text-xs font-medium transition-all duration-300 ${
                  selected
                    ? "border-transparent bg-cloud text-ink"
                    : "border-line/10 text-cloud-muted hover:border-line/30 hover:text-cloud"
                }`}
                data-cursor="hover"
              >
                <span className="relative z-10">{style.label}</span>
                {selected && (
                  <span className="absolute inset-x-2 bottom-1 h-0.5 rounded-full bg-iris-grad" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
