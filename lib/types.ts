export type CustomerStatus = "Active" | "Prospect" | "Inactive";
export type TicketStatus = "New" | "In Progress" | "Waiting" | "Resolved";
export type Priority = "Low" | "Medium" | "High";

export type Customer = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: CustomerStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type Ticket = {
  id: string;
  title: string;
  description: string;
  customerId: string;
  customerName: string;
  priority: Priority;
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
};

export type Task = {
  id: string;
  title: string;
  customerId: string | null;
  customerName: string | null;
  dueDate: string;
  completed: boolean;
  createdAt: string;
};

export type ActivityNote = {
  id: string;
  customerId: string;
  body: string;
  createdAt: string;
};
