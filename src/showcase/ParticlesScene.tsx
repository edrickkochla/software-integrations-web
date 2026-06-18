import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

/** Terminal-green particle network for the "Cyber" style. */
export default function ParticlesScene() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => mounted && setReady(true));
    return () => {
      mounted = false;
    };
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: "transparent" },
      fpsLimit: 60,
      particles: {
        number: { value: 64, density: { enable: true } },
        color: { value: ["#00FF9C", "#00E5FF"] },
        links: {
          enable: true,
          color: "#00FF9C",
          distance: 130,
          opacity: 0.32,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1.1,
          outModes: { default: "bounce" as const },
        },
        opacity: { value: 0.7 },
        size: { value: { min: 1, max: 2.6 } },
      },
      detectRetina: true,
    }),
    []
  );

  if (!ready) return null;
  return (
    <Particles id="cyber-particles" className="absolute inset-0" options={options} />
  );
}
