import { Suspense, useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, useProgress, Html, Center } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

// 3D Loading placeholder
function LoadingPlaceholder3D() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { progress } = useProgress();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#F5D5E0" transparent opacity={0.6} />
      </mesh>
      <Html center>
        <div className="text-xs font-mono text-lab-text/60 mt-8 whitespace-nowrap">
          {progress.toFixed(0)}% loaded
        </div>
      </Html>
    </group>
  );
}

function BunnyModel() {
  const { scene } = useGLTF('/assets/bunny.glb');

  // Clone to safely mutate
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  const meshRef = useRef<THREE.Group>(null);

  // Attempt to restore texture while using safe material
  useMemo(() => {
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;

        // 1. Get original texture if it exists
        let originalMap = null;
        if (Array.isArray(mesh.material)) {
          if (mesh.material[0] && 'map' in mesh.material[0]) {
            originalMap = (mesh.material[0] as THREE.MeshStandardMaterial).map;
          }
        } else if ('map' in mesh.material) {
          originalMap = (mesh.material as THREE.MeshStandardMaterial).map;
        }

        // 2. Create safe standard material
        const safeMaterial = new THREE.MeshStandardMaterial({
          roughness: 0.6,
          metalness: 0.1,
          flatShading: false,
        });

        // 3. If we have a texture, use it!
        if (originalMap) {
          safeMaterial.map = originalMap;
          safeMaterial.color.set('#FFFFFF');
          safeMaterial.map.colorSpace = THREE.SRGBColorSpace;
        } else {
          safeMaterial.color.set('#F5D5E0');
        }

        mesh.material = safeMaterial;
      }
    });
  }, [clonedScene]);

  // Soft breathing animation
  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.y = -Math.PI / 2 + Math.sin(t * 0.3) * 0.1;
      meshRef.current.scale.setScalar(2 + Math.sin(t * 0.8) * 0.05);
    }
  });

  return (
    <group ref={meshRef}>
      {/* Shift left by wrapping Center in a group */}
      <group position={[-0.5, 0, 0]}>
        <Center>
          <primitive object={clonedScene} />
        </Center>
      </group>
    </group>
  );
}

function BunnyInfoCard({ onDismiss }: { onDismiss: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="absolute -right-16 top-1/2 -translate-y-1/2 translate-x-full z-20"
    >
      <div className="bg-white/70 backdrop-blur-md border border-white/40 rounded-xl p-4 shadow-glass max-w-48">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-lab-accent mb-1">Lab assistant</p>
            <p className="text-xs text-lab-text/70 leading-relaxed">
              I'll help you navigate the experiments.
            </p>
          </div>
          <button
            onClick={onDismiss}
            className="text-lab-text/40 hover:text-lab-text/70 transition-colors text-sm cursor-pointer"
          >
            ×
          </button>
        </div>
      </div>
    </motion.div>
  );
}

interface BunnyAssistantProps {
  className?: string; // Allow custom sizing
}

export function BunnyAssistant({ className = "w-48 h-48" }: BunnyAssistantProps) {
  const [showInfo, setShowInfo] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [hasError, setHasError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if already dismissed this session
    const wasDismissed = sessionStorage.getItem('bunnyInfoDismissed');
    if (wasDismissed) {
      setDismissed(true);
      return;
    }

    // Show info card after 2.5 seconds
    const timer = setTimeout(() => {
      if (!dismissed) {
        setShowInfo(true);
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [dismissed]);

  const handleDismiss = () => {
    setShowInfo(false);
    setDismissed(true);
    sessionStorage.setItem('bunnyInfoDismissed', 'true');
  };

  const handleHover = () => {
    if (!dismissed && !showInfo) {
      setShowInfo(true);
    }
  };

  if (hasError) {
    return (
      <div className={`relative ${className}`}>
        <div className="w-full h-full rounded-2xl bg-gradient-to-br from-lab-pink/30 to-lab-lavender/30 flex items-center justify-center">
          <span className="text-lab-text/50 text-4xl">🐰</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      onMouseEnter={handleHover}
    >
      <div className="w-full h-full overflow-visible">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          style={{ background: 'transparent' }}
          onError={() => setHasError(true)}
        >
          <ambientLight intensity={1.2} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} color="#FFF5EE" />
          <directionalLight position={[-5, 3, -5]} intensity={0.3} color="#E8E0F0" />
          <Suspense fallback={<LoadingPlaceholder3D />}>
            <BunnyModel />
            <Environment preset="apartment" />
          </Suspense>
        </Canvas>
      </div>

      <AnimatePresence>
        {showInfo && !dismissed && (
          <BunnyInfoCard onDismiss={handleDismiss} />
        )}
      </AnimatePresence>
    </div>
  );
}

// Preload the model
useGLTF.preload('/assets/bunny.glb');
