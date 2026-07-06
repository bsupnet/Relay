import { TaskForm } from "@/components/forms";
import { PageHeader } from "@/components/page-header";
import { formatDate } from "@/lib/format";
import { getCustomers, getTasks, updateTask } from "@/lib/data";

export default async function TasksPage() {
  const [tasks, customers] = await Promise.all([getTasks(), getCustomers()]);

  return (
    <>
      <PageHeader title="Tasks" description="Manage customer follow-ups and operational commitments." />
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="rounded-lg border border-line bg-white">
          <div className="divide-y divide-line">
            {tasks.map((task) => (
              <div key={task.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className={`font-semibold ${task.completed ? "text-muted line-through" : "text-ink"}`}>{task.title}</p>
                  <p className="text-sm text-muted">
                    {task.customerName ?? "Internal"} · Due {formatDate(task.dueDate)}
                  </p>
                </div>
                <form action={updateTask.bind(null, task.id)} className="flex gap-2">
                  <input type="hidden" name="completed" value={task.completed ? "false" : "true"} />
                  <button className="rounded-md border border-line px-4 py-2 text-sm font-semibold text-ink">
                    {task.completed ? "Reopen" : "Complete"}
                  </button>
                </form>
              </div>
            ))}
          </div>
        </section>
        <aside>
          <TaskForm customers={customers} />
        </aside>
      </div>
    </>
  );
}
