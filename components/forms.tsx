import { createActivityNote, createCustomer, createTask, createTicket, updateCustomer } from "@/lib/data";
import type { Customer } from "@/lib/types";

export function CustomerForm({ customer }: { customer?: Customer }) {
  const action = customer ? updateCustomer.bind(null, customer.id) : createCustomer;

  return (
    <form action={action} className="grid gap-4 rounded-lg border border-line bg-white p-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label>
          Name
          <input name="name" defaultValue={customer?.name} required />
        </label>
        <label>
          Company
          <input name="company" defaultValue={customer?.company} required />
        </label>
        <label>
          Email
          <input type="email" name="email" defaultValue={customer?.email} required />
        </label>
        <label>
          Phone
          <input name="phone" defaultValue={customer?.phone} />
        </label>
        <label>
          Status
          <select name="status" defaultValue={customer?.status ?? "Prospect"}>
            <option>Active</option>
            <option>Prospect</option>
            <option>Inactive</option>
          </select>
        </label>
      </div>
      <label>
        Notes
        <textarea name="notes" rows={4} defaultValue={customer?.notes} />
      </label>
      <button className="w-fit rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">
        {customer ? "Save customer" : "Create customer"}
      </button>
    </form>
  );
}

export function TicketForm({ customers }: { customers: Customer[] }) {
  return (
    <form action={createTicket} className="grid gap-4 rounded-lg border border-line bg-white p-4">
      <label>
        Title
        <input name="title" required />
      </label>
      <label>
        Description
        <textarea name="description" rows={3} />
      </label>
      <div className="grid gap-4 md:grid-cols-3">
        <label>
          Customer
          <select name="customerId" required>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.company}
              </option>
            ))}
          </select>
        </label>
        <label>
          Priority
          <select name="priority" defaultValue="Medium">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
        <label>
          Status
          <select name="status" defaultValue="New">
            <option>New</option>
            <option>In Progress</option>
            <option>Waiting</option>
            <option>Resolved</option>
          </select>
        </label>
      </div>
      <button className="w-fit rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">Create ticket</button>
    </form>
  );
}

export function TaskForm({ customers }: { customers: Customer[] }) {
  return (
    <form action={createTask} className="grid gap-4 rounded-lg border border-line bg-white p-4">
      <label>
        Task
        <input name="title" required />
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <label>
          Customer
          <select name="customerId" defaultValue="">
            <option value="">No customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.company}
              </option>
            ))}
          </select>
        </label>
        <label>
          Due date
          <input name="dueDate" type="date" required />
        </label>
      </div>
      <button className="w-fit rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">Create task</button>
    </form>
  );
}

export function ActivityNoteForm({ customerId }: { customerId: string }) {
  return (
    <form action={createActivityNote.bind(null, customerId)} className="grid gap-3">
      <label>
        Add activity note
        <textarea name="body" rows={3} required />
      </label>
      <button className="w-fit rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">Add note</button>
    </form>
  );
}
