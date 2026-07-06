import { revalidatePath } from "next/cache";
import { getPool } from "@/lib/db";
import { demoActivityNotes, demoCustomers, demoTasks, demoTickets } from "@/lib/demo-data";
import type { ActivityNote, Customer, CustomerStatus, Priority, Task, Ticket, TicketStatus } from "@/lib/types";

function mapCustomer(row: Record<string, unknown>): Customer {
  return {
    id: String(row.id),
    name: String(row.name),
    company: String(row.company),
    email: String(row.email),
    phone: String(row.phone ?? ""),
    status: row.status as CustomerStatus,
    notes: String(row.notes ?? ""),
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString()
  };
}

function mapTicket(row: Record<string, unknown>): Ticket {
  return {
    id: String(row.id),
    title: String(row.title),
    description: String(row.description ?? ""),
    customerId: String(row.customer_id),
    customerName: String(row.customer_name),
    priority: row.priority as Priority,
    status: row.status as TicketStatus,
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString()
  };
}

function mapTask(row: Record<string, unknown>): Task {
  return {
    id: String(row.id),
    title: String(row.title),
    customerId: row.customer_id ? String(row.customer_id) : null,
    customerName: row.customer_name ? String(row.customer_name) : null,
    dueDate: String(row.due_date),
    completed: Boolean(row.completed),
    createdAt: new Date(String(row.created_at)).toISOString()
  };
}

function mapActivityNote(row: Record<string, unknown>): ActivityNote {
  return {
    id: String(row.id),
    customerId: String(row.customer_id),
    body: String(row.body),
    createdAt: new Date(String(row.created_at)).toISOString()
  };
}

export async function getCustomers(search?: string) {
  const pool = getPool();
  if (!pool) {
    const query = search?.toLowerCase().trim();
    return query
      ? demoCustomers.filter((customer) =>
          [customer.name, customer.company, customer.email, customer.status].some((value) =>
            value.toLowerCase().includes(query)
          )
        )
      : demoCustomers;
  }

  const values = search ? [`%${search}%`] : [];
  const result = await pool.query(
    `select * from customers
     where $1::text is null
        or name ilike $1
        or company ilike $1
        or email ilike $1
        or status::text ilike $1
     order by updated_at desc`,
    [values[0] ?? null]
  );
  return result.rows.map(mapCustomer);
}

export async function getCustomer(id: string) {
  const pool = getPool();
  if (!pool) {
    return demoCustomers.find((customer) => customer.id === id) ?? null;
  }

  const result = await pool.query("select * from customers where id = $1", [id]);
  return result.rows[0] ? mapCustomer(result.rows[0]) : null;
}

export async function getTickets() {
  const pool = getPool();
  if (!pool) {
    return demoTickets;
  }

  const result = await pool.query(
    `select tickets.*, customers.company as customer_name
     from tickets
     join customers on customers.id = tickets.customer_id
     order by tickets.updated_at desc`
  );
  return result.rows.map(mapTicket);
}

export async function getTasks() {
  const pool = getPool();
  if (!pool) {
    return demoTasks;
  }

  const result = await pool.query(
    `select tasks.*, customers.company as customer_name
     from tasks
     left join customers on customers.id = tasks.customer_id
     order by tasks.completed asc, tasks.due_date asc`
  );
  return result.rows.map(mapTask);
}

export async function getActivityNotes(customerId: string) {
  const pool = getPool();
  if (!pool) {
    return demoActivityNotes.filter((note) => note.customerId === customerId);
  }

  const result = await pool.query("select * from activity_notes where customer_id = $1 order by created_at desc", [
    customerId
  ]);
  return result.rows.map(mapActivityNote);
}

export async function getDashboardMetrics() {
  const [customers, tickets, tasks] = await Promise.all([getCustomers(), getTickets(), getTasks()]);
  const today = new Date().toISOString().slice(0, 10);

  return {
    totalCustomers: customers.length,
    openTickets: tickets.filter((ticket) => ticket.status !== "Resolved").length,
    resolvedTickets: tickets.filter((ticket) => ticket.status === "Resolved").length,
    overdueTasks: tasks.filter((task) => !task.completed && task.dueDate < today).length
  };
}

export async function createCustomer(formData: FormData) {
  "use server";

  const pool = getPool();
  if (!pool) {
    revalidatePath("/customers");
    return;
  }

  await pool.query(
    `insert into customers (name, company, email, phone, status, notes)
     values ($1, $2, $3, $4, $5, $6)`,
    [
      formData.get("name"),
      formData.get("company"),
      formData.get("email"),
      formData.get("phone"),
      formData.get("status"),
      formData.get("notes")
    ]
  );
  revalidatePath("/");
  revalidatePath("/customers");
}

export async function updateCustomer(id: string, formData: FormData) {
  "use server";

  const pool = getPool();
  if (!pool) {
    revalidatePath(`/customers/${id}`);
    return;
  }

  await pool.query(
    `update customers
     set name = $1, company = $2, email = $3, phone = $4, status = $5, notes = $6, updated_at = now()
     where id = $7`,
    [
      formData.get("name"),
      formData.get("company"),
      formData.get("email"),
      formData.get("phone"),
      formData.get("status"),
      formData.get("notes"),
      id
    ]
  );
  revalidatePath("/");
  revalidatePath("/customers");
  revalidatePath(`/customers/${id}`);
}

export async function createTicket(formData: FormData) {
  "use server";

  const pool = getPool();
  if (!pool) {
    revalidatePath("/tickets");
    return;
  }

  await pool.query(
    `insert into tickets (title, description, customer_id, priority, status)
     values ($1, $2, $3, $4, $5)`,
    [
      formData.get("title"),
      formData.get("description"),
      formData.get("customerId"),
      formData.get("priority"),
      formData.get("status")
    ]
  );
  revalidatePath("/");
  revalidatePath("/tickets");
}

export async function updateTicket(id: string, formData: FormData) {
  "use server";

  const pool = getPool();
  if (!pool) {
    revalidatePath("/tickets");
    return;
  }

  await pool.query("update tickets set status = $1, priority = $2, updated_at = now() where id = $3", [
    formData.get("status"),
    formData.get("priority"),
    id
  ]);
  revalidatePath("/");
  revalidatePath("/tickets");
}

export async function createTask(formData: FormData) {
  "use server";

  const pool = getPool();
  if (!pool) {
    revalidatePath("/tasks");
    return;
  }

  const customerId = formData.get("customerId") || null;
  await pool.query("insert into tasks (title, customer_id, due_date, completed) values ($1, $2, $3, false)", [
    formData.get("title"),
    customerId,
    formData.get("dueDate")
  ]);
  revalidatePath("/");
  revalidatePath("/tasks");
}

export async function updateTask(id: string, formData: FormData) {
  "use server";

  const pool = getPool();
  if (!pool) {
    revalidatePath("/tasks");
    return;
  }

  await pool.query("update tasks set completed = $1 where id = $2", [formData.get("completed") === "true", id]);
  revalidatePath("/");
  revalidatePath("/tasks");
}

export async function createActivityNote(customerId: string, formData: FormData) {
  "use server";

  const pool = getPool();
  if (!pool) {
    revalidatePath(`/customers/${customerId}`);
    return;
  }

  await pool.query("insert into activity_notes (customer_id, body) values ($1, $2)", [customerId, formData.get("body")]);
  await pool.query("update customers set updated_at = now() where id = $1", [customerId]);
  revalidatePath("/");
  revalidatePath("/customers");
  revalidatePath(`/customers/${customerId}`);
}
