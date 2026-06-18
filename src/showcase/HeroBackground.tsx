import { Suspense, lazy } from "react";
import type { BackgroundKind } from "./themes";
import { SynthwaveBg, ClassicBg, MinimalBg, BlobsBg } from "./CssBackgrounds";

const ThreeScene = lazy(() => import("./ThreeScene"));
const ParticlesScene = lazy(() => import("./ParticlesScene"));

/**
 * Renders the right background for a given style. Heavy scenes (3D, particles)
 * are code-split and lazy-loaded so they never block first paint, and the
 * whole layer ignores pointer events so it can't intercept clicks.
 */
export default function HeroBackground({ kind }: { kind: BackgroundKind }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      {kind === "three" && (
        <Suspense fallback={null}>
          <ThreeScene />
        </Suspense>
      )}
      {kind === "particles" && (
        <Suspense fallback={null}>
          <ParticlesScene />
        </Suspense>
      )}
      {kind === "synthwave" && <SynthwaveBg />}
      {kind === "classic" && <ClassicBg />}
      {kind === "minimal" && <MinimalBg />}
      {kind === "blobs" && <BlobsBg />}
    </div>
  );
}
