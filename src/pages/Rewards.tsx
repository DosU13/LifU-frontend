import { RewardForm } from "../components/RewardForm";

export function Rewards() {
  return (
    <div className="flex flex-col gap-6">
      <section>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">Submit a reward</h2>
        <p className="mb-3 text-sm text-slate-500">
          Describe a reward you want to hide inside a chest, or paste a secret message from a friend.
        </p>
        <RewardForm />
      </section>
    </div>
  );
}
