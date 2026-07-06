import type { ActivityNote, Customer, Task, Ticket } from "@/lib/types";

export const demoCustomers: Customer[] = [
  {
    id: "7c3455b1-a7b3-4f8f-8cbb-6d7c9319941d",
    name: "Maya Chen",
    company: "Northstar Bakery",
    email: "maya@northstar.example",
    phone: "(555) 014-2210",
    status: "Active",
    notes: "Prefers concise weekly updates and morning service calls.",
    createdAt: "2026-06-12T13:20:00.000Z",
    updatedAt: "2026-07-02T16:10:00.000Z"
  },
  {
    id: "f47f3d6f-4555-40f9-a34c-26a208d64a32",
    name: "Elliot Rivera",
    company: "Harbor Fitness",
    email: "elliot@harborfitness.example",
    phone: "(555) 011-7834",
    status: "Prospect",
    notes: "Evaluating support response times before signing annual plan.",
    createdAt: "2026-06-20T09:00:00.000Z",
    updatedAt: "2026-06-28T11:35:00.000Z"
  },
  {
    id: "5413dd7b-6421-48aa-b97c-78e8ff2ad0cd",
    name: "Priya Shah",
    company: "Ledger & Lane",
    email: "priya@ledgerlane.example",
    phone: "(555) 018-9455",
    status: "Active",
    notes: "Needs invoice questions routed to operations owner.",
    createdAt: "2026-05-30T14:45:00.000Z",
    updatedAt: "2026-07-01T10:15:00.000Z"
  }
];

export const demoTickets: Ticket[] = [
  {
    id: "bb986ab2-b16d-4803-bf0e-c13e0a56926e",
    title: "Billing portal access issue",
    description: "Customer cannot invite their bookkeeper to the billing portal.",
    customerId: demoCustomers[2].id,
    customerName: demoCustomers[2].company,
    priority: "High",
    status: "In Progress",
    createdAt: "2026-07-01T15:00:00.000Z",
    updatedAt: "2026-07-03T12:30:00.000Z"
  },
  {
    id: "92b5be58-5f85-426a-83ea-2263b80c3941",
    title: "Service checklist request",
    description: "Needs an updated checklist for weekly catering order handoffs.",
    customerId: demoCustomers[0].id,
    customerName: demoCustomers[0].company,
    priority: "Medium",
    status: "Waiting",
    createdAt: "2026-06-30T18:10:00.000Z",
    updatedAt: "2026-07-02T09:20:00.000Z"
  },
  {
    id: "259112c0-0c8a-44f3-b6d4-2f7708a52e82",
    title: "Trial onboarding questions",
    description: "Prospect asked for details on support coverage and setup timing.",
    customerId: demoCustomers[1].id,
    customerName: demoCustomers[1].company,
    priority: "Low",
    status: "Resolved",
    createdAt: "2026-06-22T17:30:00.000Z",
    updatedAt: "2026-06-25T14:00:00.000Z"
  }
];

export const demoTasks: Task[] = [
  {
    id: "6de88270-d967-43fc-8db5-6084b9301183",
    title: "Follow up on billing portal fix",
    customerId: demoCustomers[2].id,
    customerName: demoCustomers[2].company,
    dueDate: "2026-07-04",
    completed: false,
    createdAt: "2026-07-01T19:00:00.000Z"
  },
  {
    id: "5e2f550d-79b4-4201-a7ef-7dcc620fd87d",
    title: "Send catering checklist draft",
    customerId: demoCustomers[0].id,
    customerName: demoCustomers[0].company,
    dueDate: "2026-07-08",
    completed: false,
    createdAt: "2026-07-02T10:00:00.000Z"
  },
  {
    id: "fd7db40d-14ce-4376-a88d-b85e32d76e3c",
    title: "Archive completed trial notes",
    customerId: demoCustomers[1].id,
    customerName: demoCustomers[1].company,
    dueDate: "2026-06-28",
    completed: true,
    createdAt: "2026-06-25T15:00:00.000Z"
  }
];

export const demoActivityNotes: ActivityNote[] = [
  {
    id: "c5e1d523-6ae5-4ae1-9c05-41dc8c90f333",
    customerId: demoCustomers[0].id,
    body: "Confirmed weekly order review cadence with Maya.",
    createdAt: "2026-07-02T16:10:00.000Z"
  },
  {
    id: "12911a0f-6ac8-4203-b41f-6b3ffb545c56",
    customerId: demoCustomers[2].id,
    body: "Escalated billing portal invitation issue to operations.",
    createdAt: "2026-07-03T12:30:00.000Z"
  }
];
