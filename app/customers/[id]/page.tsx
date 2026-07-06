import { notFound } from "next/navigation";
import { ActivityNoteForm, CustomerForm } from "@/components/forms";
import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { formatDateTime } from "@/lib/format";
import { getActivityNotes, getCustomer, getTickets } from "@/lib/data";

export default async function CustomerDetailPage({ params }: { params: { id: string } }) {
  const [customer, notes, tickets] = await Promise.all([
    getCustomer(params.id),
    getActivityNotes(params.id),
    getTickets()
  ]);

  if (!customer) {
    notFound();
  }

  const customerTickets = tickets.filter((ticket) => ticket.customerId === customer.id);

  return (
    <>
      <PageHeader title={customer.company} description={`${customer.name} · ${customer.email} · ${customer.phone}`} />
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="grid gap-6">
          <div className="rounded-lg border border-line bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-semibold text-ink">Customer profile</h2>
              <Badge>{customer.status}</Badge>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-muted">{customer.notes || "No profile notes yet."}</p>
          </div>

          <div className="rounded-lg border border-line bg-white">
            <div className="border-b border-line p-4">
              <h2 className="font-semibold text-ink">Tickets</h2>
            </div>
            <div className="divide-y divide-line">
              {customerTickets.map((ticket) => (
                <div key={ticket.id} className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-semibold text-ink">{ticket.title}</p>
                    <div className="flex gap-2">
                      <Badge>{ticket.priority}</Badge>
                      <Badge>{ticket.status}</Badge>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-muted">{ticket.description}</p>
                </div>
              ))}
              {customerTickets.length === 0 ? <p className="p-4 text-sm text-muted">No tickets yet.</p> : null}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-white p-4">
            <ActivityNoteForm customerId={customer.id} />
            <div className="mt-5 divide-y divide-line">
              {notes.map((note) => (
                <div key={note.id} className="py-4">
                  <p className="text-sm text-ink">{note.body}</p>
                  <p className="mt-1 text-xs font-medium text-muted">{formatDateTime(note.createdAt)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <aside>
          <CustomerForm customer={customer} />
        </aside>
      </div>
    </>
  );
}
