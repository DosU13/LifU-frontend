import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { Treasure, TreasureBuyResult } from "../api/types";
import { TreasureMesh } from "./TreasureMesh";

interface TreasureSceneProps {
  treasures: Treasure[];
  onBuy: (treasureId: number) => void;
  buyingId: number | null;
  results: Record<number, TreasureBuyResult>;
}

export function TreasureScene({ treasures, onBuy, buyingId, results }: TreasureSceneProps) {
  const spacing = 3.5;
  const startX = -((treasures.length - 1) * spacing) / 2;

  return (
    <div className="h-[420px] w-full overflow-hidden rounded border border-slate-800 bg-slate-950">
      <Canvas camera={{ position: [0, 1.5, 7], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={80} />
        <pointLight position={[-5, -2, -5]} intensity={30} color="#818cf8" />

        {treasures.map((treasure, index) => (
          <TreasureMesh
            key={treasure.id}
            treasure={treasure}
            position={[startX + index * spacing, 0, 0]}
            onBuy={onBuy}
            isBuying={buyingId === treasure.id}
            lastResult={results[treasure.id] ?? null}
          />
        ))}

        <OrbitControls enablePan={false} minDistance={4} maxDistance={12} />
      </Canvas>
    </div>
  );
}
