import { Badge } from "@/components/badge";
import { TicketForm } from "@/components/forms";
import { PageHeader } from "@/components/page-header";
import { formatDate } from "@/lib/format";
import { getCustomers, getTickets, updateTicket } from "@/lib/data";

export default async function TicketsPage() {
  const [tickets, customers] = await Promise.all([getTickets(), getCustomers()]);

  return (
    <>
      <PageHeader title="Tickets" description="Track customer support requests by status, owner attention, and priority." />
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="rounded-lg border border-line bg-white">
          <div className="divide-y divide-line">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="grid gap-3 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{ticket.title}</p>
                    <p className="text-sm text-muted">
                      {ticket.customerName} · Updated {formatDate(ticket.updatedAt)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge>{ticket.priority}</Badge>
                    <Badge>{ticket.status}</Badge>
                  </div>
                </div>
                <p className="text-sm leading-6 text-muted">{ticket.description}</p>
                <form action={updateTicket.bind(null, ticket.id)} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                  <select name="status" defaultValue={ticket.status}>
                    <option>New</option>
                    <option>In Progress</option>
                    <option>Waiting</option>
                    <option>Resolved</option>
                  </select>
                  <select name="priority" defaultValue={ticket.priority}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                  <button className="rounded-md border border-line px-4 py-2 text-sm font-semibold text-ink">Update</button>
                </form>
              </div>
            ))}
          </div>
        </section>
        <aside>
          <TicketForm customers={customers} />
        </aside>
      </div>
    </>
  );
}
