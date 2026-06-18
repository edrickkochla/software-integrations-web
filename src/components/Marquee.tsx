type Props = {
  items: string[];
  className?: string;
};

/** Seamless infinite marquee (duplicated track) used for client / tech logos. */
export default function Marquee({ items, className = "" }: Props) {
  const row = [...items, ...items];
  return (
    <div className={`group relative flex overflow-hidden ${className}`}>
      <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12 group-hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-display text-xl font-medium text-cloud-muted/70 transition-colors hover:text-cloud"
          >
            {item}
          </span>
        ))}
      </div>
      <div
        aria-hidden
        className="flex shrink-0 animate-marquee items-center gap-12 pr-12 group-hover:[animation-play-state:paused]"
      >
        {row.map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-display text-xl font-medium text-cloud-muted/70"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
