import Link from "next/link";
import { Badge } from "@/components/badge";
import { CustomerForm } from "@/components/forms";
import { PageHeader } from "@/components/page-header";
import { getCustomers } from "@/lib/data";

export default async function CustomersPage({ searchParams }: { searchParams: { q?: string } }) {
  const customers = await getCustomers(searchParams.q);

  return (
    <>
      <PageHeader title="Customers" description="Search, review, and maintain customer records." />
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <section className="rounded-lg border border-line bg-white">
          <form className="border-b border-line p-4">
            <input name="q" placeholder="Search customers" defaultValue={searchParams.q} />
          </form>
          <div className="divide-y divide-line">
            {customers.map((customer) => (
              <Link key={customer.id} href={`/customers/${customer.id}`} className="block p-4 hover:bg-surface">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{customer.company}</p>
                    <p className="text-sm text-muted">
                      {customer.name} · {customer.email}
                    </p>
                  </div>
                  <Badge>{customer.status}</Badge>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <aside>
          <CustomerForm />
        </aside>
      </div>
    </>
  );
}
