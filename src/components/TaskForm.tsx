import { useState } from "react";
import { useCreateTask } from "../api/queries";

export function TaskForm() {
  const [text, setText] = useState("");
  const mutation = useCreateTask();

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
        placeholder="Describe what you just did..."
        rows={3}
        className="rounded border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
      />
      <button
        type="submit"
        disabled={mutation.isPending || !text.trim()}
        className="self-start rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
      >
        {mutation.isPending ? "Evaluating..." : "Submit task"}
      </button>

      {mutation.isError && <p className="text-sm text-red-400">{(mutation.error as Error).message}</p>}

      {mutation.isSuccess && (
        <div className="rounded border border-slate-700 bg-slate-900 p-3 text-sm">
          <p className="mb-2 font-medium text-slate-200">
            Value {mutation.data.value} · avg virtue {mutation.data.average_virtue.toFixed(1)}
          </p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-slate-400 sm:grid-cols-3">
            <span>Awareness: {mutation.data.awareness}</span>
            <span>Curiosity: {mutation.data.curiosity}</span>
            <span>Willpower: {mutation.data.willpower}</span>
            <span>Compassion: {mutation.data.compassion}</span>
            <span>Discipline: {mutation.data.discipline}</span>
          </div>
          <p className="mt-2 text-slate-400">
            Fragments awarded:{" "}
            {Object.entries(mutation.data.awarded_fragments)
              .filter(([, amount]) => amount > 0)
              .map(([element, amount]) => `${element} +${amount}`)
              .join(", ") || "none"}
          </p>
        </div>
      )}
    </form>
  );
}
