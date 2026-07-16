import { useTasks } from "../api/queries";
import { TaskForm } from "../components/TaskForm";

export function Tasks() {
  const tasks = useTasks();

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">Submit a task</h2>
        <TaskForm />
      </section>

      <section>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">History</h2>
        {tasks.isLoading && <p className="text-sm text-slate-500">Loading...</p>}
        <div className="flex flex-col gap-2">
          {tasks.data?.map((task) => (
            <div key={task.id} className="rounded border border-slate-800 bg-slate-900 p-3 text-sm">
              <div className="flex items-center justify-between">
                <p className="text-slate-200">{task.raw_text}</p>
                <span className="shrink-0 text-xs text-slate-500">
                  {new Date(task.created_at).toLocaleString()}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                value {task.value} · avg virtue {task.average_virtue.toFixed(1)}
              </p>
            </div>
          ))}
          {tasks.data?.length === 0 && <p className="text-sm text-slate-500">No tasks yet.</p>}
        </div>
      </section>
    </div>
  );
}
