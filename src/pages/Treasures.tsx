import { useState } from "react";
import { useBuyTreasure, useForfeitTreasure, useTreasures } from "../api/queries";
import { TreasureScene } from "../components/TreasureScene";
import type { TreasureBuyResult } from "../api/types";
import { RECEPTACLE_RARITY_COLORS, RECEPTACLE_RARITY_LABELS } from "../lib/rarity";

export function Treasures() {
  const treasures = useTreasures();
  const buyMutation = useBuyTreasure();
  const forfeitMutation = useForfeitTreasure();
  const [results, setResults] = useState<Record<number, TreasureBuyResult>>({});

  function handleBuy(treasureId: number) {
    buyMutation.mutate(treasureId, {
      onSuccess: (result) => setResults((prev) => ({ ...prev, [treasureId]: result })),
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-slate-100">Treasures</h2>
      <p className="text-sm text-slate-500">Click a treasure to buy it. Drag to orbit the scene.</p>

      {treasures.isLoading && <p className="text-sm text-slate-500">Loading...</p>}

      {treasures.data && treasures.data.length > 0 && (
        <TreasureScene
          treasures={treasures.data}
          onBuy={handleBuy}
          buyingId={buyMutation.isPending ? (buyMutation.variables ?? null) : null}
          results={results}
        />
      )}

      {buyMutation.isError && (
        <p className="text-sm text-red-400">{(buyMutation.error as Error).message}</p>
      )}

      {buyMutation.data && (
        <div
          className="rounded border border-slate-700 bg-slate-900 p-3 text-sm"
          style={{ borderColor: RECEPTACLE_RARITY_COLORS[buyMutation.data.awarded.rarity] }}
        >
          Won a {RECEPTACLE_RARITY_LABELS[buyMutation.data.awarded.rarity]} ({buyMutation.data.awarded.virtue}
          {buyMutation.data.awarded.content ? ` — "${buyMutation.data.awarded.content}"` : ""}).{" "}
          {buyMutation.data.treasure_replaced && "That treasure was depleted and replaced."}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        {treasures.data?.map((treasure) => (
          <div key={treasure.id} className="rounded border border-slate-800 bg-slate-900 p-3 text-sm">
            <p className="font-medium text-slate-200">
              Treasure #{treasure.id} · {treasure.price} coins
            </p>
            <p className="text-xs text-slate-500">{treasure.items.length} items inside</p>
            <button
              onClick={() => forfeitMutation.mutate(treasure.id)}
              disabled={forfeitMutation.isPending}
              className="mt-2 rounded border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:bg-slate-800 disabled:opacity-50"
            >
              Forfeit (once/day)
            </button>
          </div>
        ))}
      </div>

      {forfeitMutation.isError && (
        <p className="text-sm text-red-400">{(forfeitMutation.error as Error).message}</p>
      )}
    </div>
  );
}
