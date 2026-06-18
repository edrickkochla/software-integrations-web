import { useEffect, useRef } from "react";

/**
 * Lightweight IntersectionObserver reveal. Adds a one-shot transition when the
 * element scrolls into view. Works for single elements or staggered children
 * via the `[data-reveal-child]` attribute.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(options?: {
  stagger?: number;
  y?: number;
  once?: boolean;
}) {
  const ref = useRef<T>(null);
  const { stagger = 0.08, y = 28, once = true } = options ?? {};

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const children = el.hasAttribute("data-reveal-group")
      ? Array.from(el.querySelectorAll<HTMLElement>("[data-reveal-child]"))
      : [el];

    if (reduced) {
      children.forEach((c) => {
        c.style.opacity = "1";
        c.style.transform = "none";
      });
      return;
    }

    children.forEach((c) => {
      c.style.opacity = "0";
      c.style.transform = `translateY(${y}px)`;
      c.style.willChange = "opacity, transform";
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          children.forEach((c, i) => {
            c.style.transition = `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${
              i * stagger
            }s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${i * stagger}s`;
            c.style.opacity = "1";
            c.style.transform = "translateY(0)";
          });
          if (once) io.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [stagger, y, once]);

  return ref;
}
