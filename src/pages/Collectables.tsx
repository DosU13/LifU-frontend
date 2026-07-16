import { useState } from "react";
import { useCollectables, useCraftCombo, useCraftHarmony, useMergeSame } from "../api/queries";
import { BASE_ELEMENTS, type Element, type Rarity } from "../api/types";
import { CollectableGrid, ELEMENT_ORDER, RARITY_ORDER } from "../components/CollectableGrid";
import { COLLECTABLE_RARITY_LABELS, ELEMENT_EMOJI } from "../lib/rarity";

function ActionResult({ result, error }: { result?: string; error?: string }) {
  if (error) return <p className="text-sm text-red-400">{error}</p>;
  if (result) return <p className="text-sm text-emerald-400">{result}</p>;
  return null;
}

export function Collectables() {
  const collectables = useCollectables();
  const mergeMutation = useMergeSame();
  const harmonyMutation = useCraftHarmony();
  const comboMutation = useCraftCombo();

  const [mergeElement, setMergeElement] = useState<Element>("space");
  const [mergeRarity, setMergeRarity] = useState<Rarity>("fragment");

  const [harmonyRarity, setHarmonyRarity] = useState<Rarity>("fragment");

  const [comboA, setComboA] = useState<Element>("earth");
  const [comboB, setComboB] = useState<Element>("water");
  const [comboRarity, setComboRarity] = useState<Rarity>("fragment");

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">Collection</h2>
        {collectables.isLoading && <p className="text-sm text-slate-500">Loading...</p>}
        {collectables.data && <CollectableGrid collectables={collectables.data} />}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded border border-slate-800 bg-slate-900 p-4">
          <h3 className="mb-2 text-sm font-semibold text-slate-200">Merge (x3 → next rarity)</h3>
          <div className="flex flex-col gap-2">
            <select
              value={mergeElement}
              onChange={(e) => setMergeElement(e.target.value as Element)}
              className="rounded border border-slate-700 bg-slate-950 p-2 text-sm text-slate-100"
            >
              {ELEMENT_ORDER.map((el) => (
                <option key={el} value={el}>
                  {ELEMENT_EMOJI[el]} {el}
                </option>
              ))}
            </select>
            <select
              value={mergeRarity}
              onChange={(e) => setMergeRarity(e.target.value as Rarity)}
              className="rounded border border-slate-700 bg-slate-950 p-2 text-sm text-slate-100"
            >
              {RARITY_ORDER.map((r) => (
                <option key={r} value={r}>
                  {COLLECTABLE_RARITY_LABELS[r]}
                </option>
              ))}
            </select>
            <button
              onClick={() => mergeMutation.mutate({ element: mergeElement, rarity: mergeRarity })}
              disabled={mergeMutation.isPending}
              className="rounded bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
            >
              Merge
            </button>
            <ActionResult
              result={
                mergeMutation.isSuccess
                  ? `+${mergeMutation.data.produced_count} ${mergeMutation.data.produced_element} ${mergeMutation.data.produced_rarity}`
                  : undefined
              }
              error={mergeMutation.isError ? (mergeMutation.error as Error).message : undefined}
            />
          </div>
        </div>

        <div className="rounded border border-slate-800 bg-slate-900 p-4">
          <h3 className="mb-2 text-sm font-semibold text-slate-200">Craft Harmony (5 base → Harmony)</h3>
          <div className="flex flex-col gap-2">
            <select
              value={harmonyRarity}
              onChange={(e) => setHarmonyRarity(e.target.value as Rarity)}
              className="rounded border border-slate-700 bg-slate-950 p-2 text-sm text-slate-100"
            >
              {RARITY_ORDER.map((r) => (
                <option key={r} value={r}>
                  {COLLECTABLE_RARITY_LABELS[r]}
                </option>
              ))}
            </select>
            <button
              onClick={() => harmonyMutation.mutate({ rarity: harmonyRarity })}
              disabled={harmonyMutation.isPending}
              className="rounded bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
            >
              Craft
            </button>
            <ActionResult
              result={
                harmonyMutation.isSuccess ? `+${harmonyMutation.data.produced_count} harmony` : undefined
              }
              error={harmonyMutation.isError ? (harmonyMutation.error as Error).message : undefined}
            />
          </div>
        </div>

        <div className="rounded border border-slate-800 bg-slate-900 p-4">
          <h3 className="mb-2 text-sm font-semibold text-slate-200">Craft Combo (Harmony + 2 base)</h3>
          <div className="flex flex-col gap-2">
            <select
              value={comboA}
              onChange={(e) => setComboA(e.target.value as Element)}
              className="rounded border border-slate-700 bg-slate-950 p-2 text-sm text-slate-100"
            >
              {BASE_ELEMENTS.map((el) => (
                <option key={el} value={el}>
                  {ELEMENT_EMOJI[el]} {el}
                </option>
              ))}
            </select>
            <select
              value={comboB}
              onChange={(e) => setComboB(e.target.value as Element)}
              className="rounded border border-slate-700 bg-slate-950 p-2 text-sm text-slate-100"
            >
              {BASE_ELEMENTS.map((el) => (
                <option key={el} value={el}>
                  {ELEMENT_EMOJI[el]} {el}
                </option>
              ))}
            </select>
            <select
              value={comboRarity}
              onChange={(e) => setComboRarity(e.target.value as Rarity)}
              className="rounded border border-slate-700 bg-slate-950 p-2 text-sm text-slate-100"
            >
              {RARITY_ORDER.map((r) => (
                <option key={r} value={r}>
                  {COLLECTABLE_RARITY_LABELS[r]}
                </option>
              ))}
            </select>
            <button
              onClick={() =>
                comboMutation.mutate({ element_a: comboA, element_b: comboB, rarity: comboRarity })
              }
              disabled={comboMutation.isPending}
              className="rounded bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
            >
              Craft
            </button>
            <ActionResult
              result={
                comboMutation.isSuccess
                  ? `+${comboMutation.data.produced_count} ${comboMutation.data.produced_element} ${comboMutation.data.produced_rarity}`
                  : undefined
              }
              error={comboMutation.isError ? (comboMutation.error as Error).message : undefined}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
