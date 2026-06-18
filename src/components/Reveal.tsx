import { type ReactNode, type ElementType } from "react";
import { useReveal } from "../hooks/useReveal";

/** Reveals a single block on scroll-in. */
export function Reveal({
  children,
  className = "",
  as: Tag = "div",
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  y?: number;
}) {
  const ref = useReveal<HTMLDivElement>({ y });
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Reveals children with a stagger. Mark each child with `data-reveal-child`. */
export function RevealGroup({
  children,
  className = "",
  stagger = 0.09,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: ElementType;
}) {
  const ref = useReveal<HTMLDivElement>({ stagger });
  return (
    <Tag ref={ref} data-reveal-group className={className}>
      {children}
    </Tag>
  );
}
