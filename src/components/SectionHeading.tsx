import { type ReactNode } from "react";
import { Reveal } from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={`flex flex-col gap-5 ${
        align === "center" ? "items-center text-center" : ""
      } ${className}`}
    >
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-px w-6 bg-iris" />
          {eyebrow}
        </span>
      )}
      <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-cloud md:text-5xl">
        {title}
      </h2>
      {intro && (
        <p
          className={`max-w-xl text-base leading-relaxed text-cloud-muted md:text-lg ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
