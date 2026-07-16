import type { Receptacle } from "../api/types";
import { useOpenReceptacle } from "../api/queries";
import { RECEPTACLE_RARITY_COLORS, RECEPTACLE_RARITY_LABELS } from "../lib/rarity";

export function ReceptacleCard({ receptacle }: { receptacle: Receptacle }) {
  const openMutation = useOpenReceptacle();

  return (
    <div className="flex flex-col gap-2 rounded border border-slate-700 bg-slate-900 p-3">
      <div className="flex items-center justify-between">
        <span
          className="rounded px-2 py-0.5 text-xs font-semibold text-white"
          style={{ backgroundColor: RECEPTACLE_RARITY_COLORS[receptacle.rarity] }}
        >
          {RECEPTACLE_RARITY_LABELS[receptacle.rarity]}
        </span>
        <span className="text-xs text-slate-500">#{receptacle.id}</span>
      </div>
      <p className="text-sm text-slate-300">{receptacle.virtue}</p>
      <p className="text-xs text-slate-500">{receptacle.coins} coins</p>

      {receptacle.is_opened ? (
        <p className="rounded bg-slate-800 p-2 text-xs text-slate-300">
          {receptacle.content ?? "(opened, no extra content)"}
        </p>
      ) : (
        <button
          onClick={() => openMutation.mutate(receptacle.id)}
          disabled={openMutation.isPending}
          className="rounded bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
        >
          {openMutation.isPending ? "Opening..." : "Open"}
        </button>
      )}
    </div>
  );
}
