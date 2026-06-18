import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

function readAccentColors() {
  const styles = getComputedStyle(document.documentElement);
  const accent = styles.getPropertyValue("--style-accent").trim() || "109 94 248";
  const accent2 = styles.getPropertyValue("--style-accent-2").trim() || "79 168 255";
  return {
    accent: `rgb(${accent})`,
    accent2: `rgb(${accent2})`,
  };
}

function Orb({ color }: { color: string }) {
  return (
    <Float speed={1.4} rotationIntensity={1.1} floatIntensity={1.3}>
      <mesh scale={2.15} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1, 8]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.12}
          metalness={0.65}
          distort={0.4}
          speed={1.7}
        />
      </mesh>
    </Float>
  );
}

/** Flagship 3D background for the "Modern" style — a slowly morphing orb. */
export default function ThreeScene() {
  const [colors, setColors] = useState(() => readAccentColors());

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setColors(readAccentColors());
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(root, { attributes: true, attributeFilter: ["class", "data-design"] });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="absolute inset-0 md:left-[28%]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 4, 5]} intensity={2.4} color={colors.accent} />
        <directionalLight position={[-5, -2, -3]} intensity={1.6} color={colors.accent2} />
        <pointLight position={[0, 0, 3]} intensity={1.2} color={colors.accent} />
        <Orb color={colors.accent} />
      </Canvas>
    </div>
  );
}
