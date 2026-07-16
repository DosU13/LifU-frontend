import type { Collectable, Element, Rarity } from "../api/types";
import { COLLECTABLE_RARITY_LABELS, ELEMENT_EMOJI } from "../lib/rarity";

const ELEMENT_ORDER: Element[] = [
  "space",
  "air",
  "fire",
  "water",
  "earth",
  "harmony",
  "growth",
  "forge",
  "dust",
  "mountain",
  "steam",
  "mist",
  "ocean",
  "lightning",
  "sun",
  "wind",
];

const RARITY_ORDER: Rarity[] = ["fragment", "shard", "crystal", "essence", "soul", "core"];

export function CollectableGrid({ collectables }: { collectables: Collectable[] }) {
  const byKey = new Map(collectables.map((c) => [`${c.element}:${c.rarity}`, c.count]));

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse text-sm">
        <thead>
          <tr>
            <th className="p-2 text-left text-slate-400">Element</th>
            {RARITY_ORDER.map((rarity) => (
              <th key={rarity} className="p-2 text-center text-slate-400">
                {COLLECTABLE_RARITY_LABELS[rarity]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ELEMENT_ORDER.map((element) => (
            <tr key={element} className="border-t border-slate-800">
              <td className="p-2 font-medium text-slate-200">
                {ELEMENT_EMOJI[element]} {element}
              </td>
              {RARITY_ORDER.map((rarity) => {
                const count = byKey.get(`${element}:${rarity}`) ?? 0;
                return (
                  <td
                    key={rarity}
                    className={`p-2 text-center tabular-nums ${count > 0 ? "text-slate-100" : "text-slate-700"}`}
                  >
                    {count}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { ELEMENT_ORDER, RARITY_ORDER };
