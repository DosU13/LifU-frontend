import { useReceptacles } from "../api/queries";
import { ReceptacleCard } from "../components/ReceptacleCard";

export function Receptacles() {
  const receptacles = useReceptacles();

  return (
    <div>
      <h2 className="mb-3 text-lg font-semibold text-slate-100">Your receptacles</h2>
      {receptacles.isLoading && <p className="text-sm text-slate-500">Loading...</p>}
      {receptacles.data?.length === 0 && (
        <p className="text-sm text-slate-500">
          Nothing claimed yet — buy a treasure to win one, or wait for a Pouch/Sack drop.
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {receptacles.data?.map((r) => (
          <ReceptacleCard key={r.id} receptacle={r} />
        ))}
      </div>
    </div>
  );
}
