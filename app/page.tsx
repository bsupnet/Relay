import Link from "next/link";
import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { formatDate } from "@/lib/format";
import { getDashboardMetrics, getTasks, getTickets } from "@/lib/data";

export default async function DashboardPage() {
  const [metrics, tickets, tasks] = await Promise.all([getDashboardMetrics(), getTickets(), getTasks()]);
  const recentTickets = tickets.slice(0, 5);
  const upcomingTasks = tasks.filter((task) => !task.completed).slice(0, 5);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="A focused workspace for customer health, support follow-through, and operational commitments."
      />
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Total customers", metrics.totalCustomers],
          ["Open tickets", metrics.openTickets],
          ["Resolved tickets", metrics.resolvedTickets],
          ["Overdue tasks", metrics.overdueTasks]
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-line bg-white p-4">
            <p className="text-sm font-medium text-muted">{label}</p>
            <p className="mt-3 text-3xl font-bold text-ink">{value}</p>
          </div>
        ))}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line p-4">
            <h2 className="font-semibold text-ink">Recent tickets</h2>
            <Link href="/tickets" className="text-sm font-semibold text-blue-700">
              View all
            </Link>
          </div>
          <div className="divide-y divide-line">
            {recentTickets.map((ticket) => (
              <div key={ticket.id} className="grid gap-2 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-ink">{ticket.title}</p>
                  <Badge>{ticket.status}</Badge>
                </div>
                <p className="text-sm text-muted">{ticket.customerName}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line p-4">
            <h2 className="font-semibold text-ink">Upcoming tasks</h2>
            <Link href="/tasks" className="text-sm font-semibold text-blue-700">
              View all
            </Link>
          </div>
          <div className="divide-y divide-line">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="grid gap-1 p-4">
                <p className="font-semibold text-ink">{task.title}</p>
                <p className="text-sm text-muted">
                  {task.customerName ?? "Internal"} · Due {formatDate(task.dueDate)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
