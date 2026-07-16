import { useState } from "react";
import { useCreateReward } from "../api/queries";
import { RECEPTACLE_RARITY_COLORS, RECEPTACLE_RARITY_LABELS } from "../lib/rarity";

export function RewardForm() {
  const [text, setText] = useState("");
  const mutation = useCreateReward();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    mutation.mutate(text, { onSuccess: () => setText("") });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Describe a reward you want to hide in a chest, or paste a secret message..."
        rows={3}
        className="rounded border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
      />
      <button
        type="submit"
        disabled={mutation.isPending || !text.trim()}
        className="self-start rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
      >
        {mutation.isPending ? "Classifying..." : "Submit reward"}
      </button>

      {mutation.isError && <p className="text-sm text-red-400">{(mutation.error as Error).message}</p>}

      {mutation.isSuccess && (
        <div className="rounded border border-slate-700 bg-slate-900 p-3 text-sm">
          <span
            className="mr-2 inline-block rounded px-2 py-0.5 text-xs font-semibold text-white"
            style={{ backgroundColor: RECEPTACLE_RARITY_COLORS[mutation.data.rarity] }}
          >
            {RECEPTACLE_RARITY_LABELS[mutation.data.rarity]}
          </span>
          <span className="text-slate-300">
            {mutation.data.virtue} · value {mutation.data.ai_value} · {mutation.data.coins} coins
          </span>
          <p className="mt-2 text-xs text-slate-500">
            This receptacle now sits in the shared pool and will surface in a future Treasure.
          </p>
        </div>
      )}
    </form>
  );
}
