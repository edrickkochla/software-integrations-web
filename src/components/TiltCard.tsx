import {
  useRef,
  type ReactNode,
  type MouseEvent,
  type HTMLAttributes,
} from "react";

/** Card with a subtle 3D tilt + glare that tracks the cursor. */
export default function TiltCard({
  children,
  className = "",
  max = 8,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  max?: number;
} & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (py - 0.5) * -2 * max;
    const ry = (px - 0.5) * 2 * max;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    if (glare.current) {
      glare.current.style.background = `radial-gradient(420px circle at ${
        px * 100
      }% ${py * 100}%, rgb(var(--c-line) / 0.10), transparent 45%)`;
    }
  };

  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
      {...rest}
    >
      <div
        ref={glare}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
      />
      {children}
    </div>
  );
}
