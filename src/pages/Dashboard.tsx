import { useCollectables, useReceptacles, useTaskStats, useTreasures } from "../api/queries";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded border border-slate-800 bg-slate-900 p-4">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">{title}</h2>
      {children}
    </div>
  );
}

export function Dashboard() {
  const stats = useTaskStats();
  const collectables = useCollectables();
  const receptacles = useReceptacles();
  const treasures = useTreasures();

  const totalCollectables = collectables.data?.reduce((sum, c) => sum + c.count, 0) ?? 0;
  const unopenedReceptacles = receptacles.data?.filter((r) => !r.is_opened).length ?? 0;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card title="Tasks completed">
        <p className="text-3xl font-bold text-slate-100">{stats.data?.count ?? "-"}</p>
        <p className="text-xs text-slate-500">total value {stats.data?.total_value ?? 0}</p>
      </Card>
      <Card title="Collectables held">
        <p className="text-3xl font-bold text-slate-100">{totalCollectables}</p>
        <p className="text-xs text-slate-500">across 96 element/rarity slots</p>
      </Card>
      <Card title="Receptacles claimed">
        <p className="text-3xl font-bold text-slate-100">{receptacles.data?.length ?? "-"}</p>
        <p className="text-xs text-slate-500">{unopenedReceptacles} unopened</p>
      </Card>
      <Card title="Active treasures">
        <p className="text-3xl font-bold text-slate-100">{treasures.data?.length ?? "-"}</p>
        <p className="text-xs text-slate-500">
          {treasures.data?.map((t) => `#${t.id} (${t.price}c)`).join(", ") ?? ""}
        </p>
      </Card>
    </div>
  );
}
