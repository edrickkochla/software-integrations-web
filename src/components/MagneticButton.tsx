import { useRef, type ReactNode, type MouseEvent } from "react";
import { Link } from "react-router-dom";

type Props = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
};

/**
 * Button / link that subtly leans toward the cursor for a tactile, magnetic feel.
 */
export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  className = "btn-primary",
  strength = 0.4,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0,0)";
  };

  const inner = (
    <span
      ref={ref}
      className="inline-flex transition-transform duration-300 ease-out will-change-transform"
    >
      {children}
    </span>
  );

  const shared = {
    className,
    onMouseMove: handleMove,
    onMouseLeave: reset,
  };

  if (to)
    return (
      <Link to={to} {...shared}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} {...shared}>
        {inner}
      </a>
    );
  return (
    <button type="button" onClick={onClick} {...shared}>
      {inner}
    </button>
  );
}
