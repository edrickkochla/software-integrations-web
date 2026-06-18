import { type ReactNode } from "react";
import { motion } from "framer-motion";
import ConnectionField from "./ConnectionField";
import { EASE_OUT } from "../lib/motion";

export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line/[0.06] pt-40 pb-16 md:pt-48 md:pb-24">
      <ConnectionField density={0.7} interactive={false} className="opacity-60" />
      <div className="pointer-events-none absolute -top-1/4 left-1/3 h-[50vh] w-[50vh] -translate-x-1/2 rounded-full bg-iris/10 blur-[120px]" />
      <div className="page-header-grid pointer-events-none absolute inset-0" />
      <div className="page-header-fade pointer-events-none absolute inset-0" />
      <div className="wrap relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="eyebrow mb-6"
        >
          <span className="h-px w-6 bg-iris" />
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.7, ease: EASE_OUT }}
          className="max-w-4xl font-display text-[clamp(2.4rem,6vw,4.6rem)] font-semibold leading-[1] tracking-tightest text-cloud"
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-cloud-muted"
          >
            {intro}
          </motion.p>
        )}
      </div>
    </header>
  );
}
