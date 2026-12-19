import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { MeshStats, Shading } from './state';

interface Scene3DProps {
  url: string;
  accent: string;
  shading: Shading;
  interactive: boolean;
  spin: boolean;
  onStats: (stats: MeshStats) => void;
}

const TARGET_SIZE = 2.3;
const CLAY = '#c4c5cb';

function Model({ url, accent, shading, spin, onStats }: Omit<Scene3DProps, 'interactive'>) {
  const { scene } = useGLTF(url);
  const spinner = useRef<THREE.Group>(null);

  const materials = useMemo(
    () => ({
      wire: new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.85 }),
      solid: new THREE.MeshStandardMaterial({ color: CLAY, roughness: 0.6, metalness: 0.05 }),
    }),
    [],
  );

  // Clone, centre and normalise the model so every file fits the same frame.
  const { root, stats } = useMemo(() => {
    const model = scene.clone(true);
    const root = new THREE.Group();
    root.add(model);
    root.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    model.position.sub(center);
    root.scale.setScalar(TARGET_SIZE / Math.max(size.x, size.y, size.z));

    let vertices = 0;
    let triangles = 0;
    root.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const geo = child.geometry as THREE.BufferGeometry;
        const count = geo.attributes.position?.count ?? 0;
        vertices += count;
        triangles += geo.index ? geo.index.count / 3 : count / 3;
      }
    });
    return { root, stats: { url, vertices, triangles: Math.round(triangles) } };
  }, [scene, url]);

  useEffect(() => {
    const material = shading === 'wire' ? materials.wire : materials.solid;
    root.traverse((child) => {
      if (child instanceof THREE.Mesh) child.material = material;
    });
  }, [root, shading, materials]);

  useEffect(() => {
    materials.wire.color.set(accent);
  }, [accent, materials]);

  useEffect(() => () => {
    materials.wire.dispose();
    materials.solid.dispose();
  }, [materials]);

  useEffect(() => onStats(stats), [stats, onStats]);

  useFrame((_, delta) => {
    if (spin && spinner.current) spinner.current.rotation.y += delta * 0.18;
  });

  return (
    <group ref={spinner}>
      <primitive object={root} />
    </group>
  );
}

export default function Scene3D({ url, accent, shading, interactive, spin, onStats }: Scene3DProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.35, 3.6], fov: 42, near: 0.05, far: 100 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ touchAction: interactive ? 'none' : 'pan-y' }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.8} />
      <pointLight position={[-3, 1.2, 2]} intensity={14} color={accent} />
      <Suspense fallback={null}>
        <Model url={url} accent={accent} shading={shading} spin={spin} onStats={onStats} />
      </Suspense>
      {interactive && (
        <OrbitControls enablePan={false} minDistance={1.8} maxDistance={7} enableDamping makeDefault />
      )}
    </Canvas>
  );
}
