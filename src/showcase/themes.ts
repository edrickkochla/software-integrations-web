import type { CSSProperties } from "react";

export type BackgroundKind =
  | "three"
  | "particles"
  | "synthwave"
  | "blobs"
  | "minimal"
  | "classic";

export type DesignMode = "dark" | "light";

export type DesignStyleMode = {
  blurb: string;
  vars: CSSProperties;
  background: BackgroundKind;
  light?: boolean;
};

export type DesignStyle = {
  id: string;
  label: string;
  modes: Record<DesignMode, DesignStyleMode>;
  /** Tailwind font class for the headline */
  fontHead: string;
  /** Tailwind font class for body copy */
  fontBody: string;
  /** Tailwind class for the small mono/label eyebrow */
  fontLabel: string;
  /** extra classes for the headline element */
  headlineClass: string;
  /** how the emphasis word ("everything.") is styled */
  accentClass: string;
  /** extra classes for the primary button */
  btnClass: string;
};

export type ResolvedDesignStyle = Omit<DesignStyle, "modes"> & DesignStyleMode;

// Shared CSS-variable shape (typed loosely so we can use custom props)
const v = (o: Record<string, string>) => o as CSSProperties;

export const designStyles: DesignStyle[] = [
  {
    id: "modern",
    label: "Modern",
    modes: {
      dark: {
        blurb: "Cinematic dark UI, 3D depth, restrained motion.",
        background: "three",
        vars: v({
          "--bg": "#06070A",
          "--bg2": "#0E1018",
          "--fg": "#EDEEF2",
          "--muted": "#9AA0B2",
          "--accent": "#8B80FF",
          "--accent2": "#4FA8FF",
          "--line": "rgba(255,255,255,0.10)",
          "--btn-bg": "#EDEEF2",
          "--btn-fg": "#06070A",
          "--radius": "999px",
        }),
      },
      light: {
        blurb: "Polished light UI, glassy depth, crisp product energy.",
        background: "three",
        light: true,
        vars: v({
          "--bg": "#F6F8FC",
          "--bg2": "#FFFFFF",
          "--fg": "#121826",
          "--muted": "#5B6680",
          "--accent": "#6D5EF8",
          "--accent2": "#2F8EF7",
          "--line": "rgba(36,48,74,0.12)",
          "--btn-bg": "#121826",
          "--btn-fg": "#FFFFFF",
          "--radius": "999px",
        }),
      },
    },
    fontHead: "font-display",
    fontBody: "font-sans",
    fontLabel: "font-mono",
    headlineClass:
      "text-[clamp(2.6rem,7vw,5.6rem)] font-semibold tracking-tightest leading-[0.94]",
    accentClass: "font-serif italic text-[var(--accent)]",
    btnClass: "",
  },
  {
    id: "minimal",
    label: "Minimal",
    modes: {
      dark: {
        blurb: "Severe dark minimalism, spare contrast, no ornament.",
        background: "minimal",
        vars: v({
          "--bg": "#050505",
          "--bg2": "#101010",
          "--fg": "#F4F4F0",
          "--muted": "#A6A6A0",
          "--accent": "#F4F4F0",
          "--accent2": "#B7B7B0",
          "--line": "rgba(255,255,255,0.14)",
          "--btn-bg": "#F4F4F0",
          "--btn-fg": "#050505",
          "--radius": "0px",
        }),
      },
      light: {
        blurb: "Stark, monochrome, generous whitespace. Let the work breathe.",
        background: "minimal",
        light: true,
        vars: v({
          "--bg": "#FAFAF8",
          "--bg2": "#FFFFFF",
          "--fg": "#0A0A0A",
          "--muted": "#737373",
          "--accent": "#0A0A0A",
          "--accent2": "#737373",
          "--line": "rgba(0,0,0,0.14)",
          "--btn-bg": "#0A0A0A",
          "--btn-fg": "#FFFFFF",
          "--radius": "0px",
        }),
      },
    },
    fontHead: "font-display",
    fontBody: "font-sans",
    fontLabel: "font-mono",
    headlineClass:
      "text-[clamp(2.6rem,7vw,5.6rem)] font-medium tracking-tight leading-[1.0]",
    accentClass: "italic font-light text-[var(--muted)]",
    btnClass: "",
  },
  {
    id: "retro",
    label: "Retro",
    modes: {
      dark: {
        blurb: "80s synthwave — neon grid, chrome type, glowing horizon.",
        background: "synthwave",
        vars: v({
          "--bg": "#190B2E",
          "--bg2": "#241147",
          "--fg": "#FCEFFF",
          "--muted": "#C6A6FF",
          "--accent": "#FF2D95",
          "--accent2": "#00E5FF",
          "--line": "rgba(255,45,149,0.45)",
          "--btn-bg": "#FF2D95",
          "--btn-fg": "#190B2E",
          "--radius": "4px",
        }),
      },
      light: {
        blurb: "Daytime arcade energy — saturated, glossy, still electric.",
        background: "synthwave",
        light: true,
        vars: v({
          "--bg": "#FFF5FB",
          "--bg2": "#FFFFFF",
          "--fg": "#2B1038",
          "--muted": "#7B4D8B",
          "--accent": "#E71D83",
          "--accent2": "#008CD6",
          "--line": "rgba(231,29,131,0.24)",
          "--btn-bg": "#E71D83",
          "--btn-fg": "#FFFFFF",
          "--radius": "6px",
        }),
      },
    },
    fontHead: "font-retro",
    fontBody: "font-mono",
    fontLabel: "font-mono",
    headlineClass:
      "text-[clamp(1.7rem,4.4vw,3.5rem)] font-normal leading-[1.25] [text-shadow:0_0_18px_rgb(255_45_149/0.45)]",
    accentClass:
      "text-[var(--accent2)] [text-shadow:0_0_18px_rgb(0_229_255/0.45)]",
    btnClass: "shadow-[0_0_24px_rgb(255_45_149/0.35)]",
  },
  {
    id: "classic",
    label: "Classic",
    modes: {
      dark: {
        blurb: "Night editorial — gilt rules, serif confidence, deep contrast.",
        background: "classic",
        vars: v({
          "--bg": "#16110D",
          "--bg2": "#231B14",
          "--fg": "#F6EFE2",
          "--muted": "#BBAE99",
          "--accent": "#D6AA66",
          "--accent2": "#87A9D8",
          "--line": "rgba(214,170,102,0.24)",
          "--btn-bg": "#F6EFE2",
          "--btn-fg": "#16110D",
          "--radius": "2px",
        }),
      },
      light: {
        blurb: "Editorial luxury — high-contrast serifs, ivory, hand-set rules.",
        background: "classic",
        light: true,
        vars: v({
          "--bg": "#F4EEE2",
          "--bg2": "#FBF7EE",
          "--fg": "#1C1A17",
          "--muted": "#6B6155",
          "--accent": "#B08D57",
          "--accent2": "#14213D",
          "--line": "rgba(28,26,23,0.18)",
          "--btn-bg": "#1C1A17",
          "--btn-fg": "#F4EEE2",
          "--radius": "2px",
        }),
      },
    },
    fontHead: "font-playfair",
    fontBody: "font-sans",
    fontLabel: "font-mono",
    headlineClass:
      "text-[clamp(2.8rem,7vw,5.8rem)] font-semibold tracking-tight leading-[1.02]",
    accentClass: "font-playfair italic text-[var(--accent)]",
    btnClass: "",
  },
  {
    id: "playful",
    label: "Playful",
    modes: {
      dark: {
        blurb: "Midnight brutalism — loud color, chunky type, hard edges.",
        background: "blobs",
        vars: v({
          "--bg": "#151118",
          "--bg2": "#211A25",
          "--fg": "#FFF7D6",
          "--muted": "#E1CFA1",
          "--accent": "#FF6B35",
          "--accent2": "#55A7FF",
          "--line": "rgba(255,247,214,0.2)",
          "--btn-bg": "#FFE14D",
          "--btn-fg": "#151118",
          "--radius": "14px",
        }),
      },
      light: {
        blurb: "Neo-brutalist — chunky type, hard shadows, joyful colour.",
        background: "blobs",
        light: true,
        vars: v({
          "--bg": "#FFE14D",
          "--bg2": "#FFF7D6",
          "--fg": "#14110A",
          "--muted": "#5A523B",
          "--accent": "#FF4D2E",
          "--accent2": "#2D6BFF",
          "--line": "#14110A",
          "--btn-bg": "#14110A",
          "--btn-fg": "#FFFFFF",
          "--radius": "14px",
        }),
      },
    },
    fontHead: "font-poppins",
    fontBody: "font-poppins",
    fontLabel: "font-poppins",
    headlineClass:
      "text-[clamp(2.6rem,7vw,5.4rem)] font-extrabold tracking-tight leading-[0.98]",
    accentClass: "text-[var(--accent)]",
    btnClass:
      "border-2 border-[var(--fg)] shadow-[5px_5px_0_0_var(--fg)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_var(--fg)]",
  },
  {
    id: "cyber",
    label: "Cyber",
    modes: {
      dark: {
        blurb: "Terminal-green particles, monospace HUD, electric edges.",
        background: "particles",
        vars: v({
          "--bg": "#03110A",
          "--bg2": "#06180F",
          "--fg": "#D6FFE9",
          "--muted": "#4FD18A",
          "--accent": "#00FF9C",
          "--accent2": "#00E5FF",
          "--line": "rgba(0,255,156,0.30)",
          "--btn-bg": "#00FF9C",
          "--btn-fg": "#03110A",
          "--radius": "2px",
        }),
      },
      light: {
        blurb: "Clean-room cybernetics — bright glass, green signal, blue edge.",
        background: "particles",
        light: true,
        vars: v({
          "--bg": "#F1FFF8",
          "--bg2": "#FFFFFF",
          "--fg": "#072016",
          "--muted": "#31745A",
          "--accent": "#00A66A",
          "--accent2": "#008BE8",
          "--line": "rgba(0,166,106,0.24)",
          "--btn-bg": "#072016",
          "--btn-fg": "#DFFFF0",
          "--radius": "2px",
        }),
      },
    },
    fontHead: "font-orbitron",
    fontBody: "font-mono",
    fontLabel: "font-mono",
    headlineClass:
      "text-[clamp(2rem,5vw,4.2rem)] font-bold uppercase tracking-tight leading-[1.05] [text-shadow:0_0_16px_rgb(0_255_156/0.4)]",
    accentClass:
      "text-[var(--accent2)] [text-shadow:0_0_16px_rgb(0_229_255/0.35)]",
    btnClass: "shadow-[0_0_22px_rgb(0_255_156/0.32)]",
  },
];

export const defaultStyleId = "modern";

export function resolveDesignStyle(
  style: DesignStyle,
  mode: DesignMode
): ResolvedDesignStyle {
  const { modes, ...rest } = style;
  return { ...rest, ...modes[mode] };
}
