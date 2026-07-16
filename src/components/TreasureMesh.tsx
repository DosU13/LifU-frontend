import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import type { Mesh, MeshStandardMaterial } from "three";
import { Color } from "three";
import type { Treasure, TreasureBuyResult } from "../api/types";
import { RECEPTACLE_RARITY_COLORS, RECEPTACLE_RARITY_LABELS } from "../lib/rarity";

const BASE_COLOR = new Color("#6366f1");

interface TreasureMeshProps {
  treasure: Treasure;
  position: [number, number, number];
  onBuy: (treasureId: number) => void;
  isBuying: boolean;
  lastResult: TreasureBuyResult | null;
}

export function TreasureMesh({ treasure, position, onBuy, isBuying, lastResult }: TreasureMeshProps) {
  const meshRef = useRef<Mesh>(null);
  const materialRef = useRef<MeshStandardMaterial>(null);
  const pulseRef = useRef(0); // 1 right after a buy, decays to 0
  const [hovered, setHovered] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    if (!lastResult) return;
    pulseRef.current = 1;
    setShowLabel(true);
    const timeout = setTimeout(() => setShowLabel(false), 1800);
    return () => clearTimeout(timeout);
  }, [lastResult]);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    const material = materialRef.current;
    if (!mesh || !material) return;

    mesh.rotation.y += delta * (hovered ? 1.2 : 0.4);
    mesh.rotation.x += delta * 0.15;

    pulseRef.current = Math.max(0, pulseRef.current - delta * 0.8);
    const scale = 1 + Math.sin(pulseRef.current * Math.PI) * 0.4 + (hovered ? 0.1 : 0);
    mesh.scale.setScalar(scale);

    const targetColor = lastResult && pulseRef.current > 0 ? RECEPTACLE_RARITY_COLORS[lastResult.awarded.rarity] : "#6366f1";
    material.color.lerp(new Color(targetColor), Math.min(1, delta * 6));
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={() => !isBuying && onBuy(treasure.id)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial ref={materialRef} color={BASE_COLOR} roughness={0.3} metalness={0.4} />
      </mesh>

      <Html center position={[0, -1.7, 0]} distanceFactor={8}>
        <div className="pointer-events-none w-40 text-center text-xs text-slate-200">
          <p className="font-semibold">Treasure #{treasure.id}</p>
          <p className="text-slate-400">
            {treasure.items.length} items · {treasure.price} coins
          </p>
          {isBuying && <p className="text-indigo-400">Opening...</p>}
        </div>
      </Html>

      {lastResult && showLabel && (
        <Html center position={[0, 1.8, 0]} distanceFactor={8}>
          <div
            className="pointer-events-none rounded px-2 py-1 text-xs font-semibold text-white shadow-lg"
            style={{ backgroundColor: RECEPTACLE_RARITY_COLORS[lastResult.awarded.rarity] }}
          >
            {RECEPTACLE_RARITY_LABELS[lastResult.awarded.rarity]}!
          </div>
        </Html>
      )}
    </group>
  );
}
