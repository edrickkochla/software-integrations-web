/* Lightweight, dependency-free backgrounds for the design-style showcase. */

export function SynthwaveBg() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg,var(--bg) 0%,var(--bg2) 45%,color-mix(in srgb, var(--accent) 36%, var(--bg)) 68%,var(--bg) 100%)",
        }}
      />
      {/* sun */}
      <div className="absolute left-1/2 top-[24%] -translate-x-1/2">
        <div
          className="relative h-52 w-52 overflow-hidden rounded-full md:h-64 md:w-64"
          style={{
            background:
              "linear-gradient(180deg,#FFE66D 0%,var(--accent) 58%,color-mix(in srgb, var(--accent2) 44%, var(--bg)) 100%)",
            boxShadow: "0 0 90px 18px color-mix(in srgb, var(--accent) 45%, transparent)",
          }}
        >
          <div
            className="absolute inset-x-0 bottom-0 top-1/2"
            style={{
            backgroundImage:
                "repeating-linear-gradient(180deg, transparent 0 7px, var(--bg) 7px 12px)",
            }}
          />
        </div>
      </div>
      {/* perspective floor */}
      <div
        className="absolute inset-x-[-60%] bottom-0 h-[55%]"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--accent2) 55%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--accent) 45%, transparent) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          transform: "perspective(320px) rotateX(74deg)",
          transformOrigin: "bottom center",
          animation: "sw-scroll 1.1s linear infinite",
          WebkitMaskImage: "linear-gradient(180deg, transparent, black 42%)",
          maskImage: "linear-gradient(180deg, transparent, black 42%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 28%, transparent, color-mix(in srgb, var(--bg) 64%, transparent))",
        }}
      />
    </div>
  );
}

export function ClassicBg() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(120% 120% at 50% 0%, var(--bg2), var(--bg))",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="absolute inset-5 border md:inset-9" style={{ borderColor: "var(--line)" }} />
      <div
        className="absolute inset-7 border md:inset-11"
        style={{ borderColor: "color-mix(in srgb, var(--accent) 48%, transparent)" }}
      />
    </div>
  );
}

export function MinimalBg() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "var(--bg)" }}>
      <div
        className="absolute inset-0 opacity-60 [background-size:84px_84px] [mask-image:radial-gradient(120%_100%_at_50%_45%,black,transparent_82%)]"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--fg) 5%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--fg) 5%, transparent) 1px, transparent 1px)",
        }}
      />
    </div>
  );
}

export function BlobsBg() {
  const blobs = [
    { c: "var(--accent)", s: "h-72 w-72", p: "left-[6%] top-[16%]", d: "0s" },
    { c: "var(--accent2)", s: "h-64 w-64", p: "right-[8%] top-[10%]", d: "3s" },
    { c: "#12B886", s: "h-56 w-56", p: "left-[28%] bottom-[6%]", d: "6s" },
    { c: "#A24DFF", s: "h-60 w-60", p: "right-[22%] bottom-[12%]", d: "9s" },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.10] [background-size:26px_26px]"
        style={{
          backgroundImage:
            "radial-gradient(var(--fg) 1.4px, transparent 1.4px)",
        }}
      />
      {blobs.map((b, i) => (
        <div
          key={i}
          className={`anim-blob absolute ${b.s} ${b.p} rounded-[42%_58%_60%_40%/45%_45%_55%_55%] border-2`}
          style={{ background: b.c, animationDelay: b.d, borderColor: "var(--fg)" }}
        />
      ))}
    </div>
  );
}
