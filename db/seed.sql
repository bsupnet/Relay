insert into customers (id, name, company, email, phone, status, notes, created_at, updated_at)
values
  ('7c3455b1-a7b3-4f8f-8cbb-6d7c9319941d', 'Maya Chen', 'Northstar Bakery', 'maya@northstar.example', '(555) 014-2210', 'Active', 'Prefers concise weekly updates and morning service calls.', '2026-06-12 13:20:00+00', '2026-07-02 16:10:00+00'),
  ('f47f3d6f-4555-40f9-a34c-26a208d64a32', 'Elliot Rivera', 'Harbor Fitness', 'elliot@harborfitness.example', '(555) 011-7834', 'Prospect', 'Evaluating support response times before signing annual plan.', '2026-06-20 09:00:00+00', '2026-06-28 11:35:00+00'),
  ('5413dd7b-6421-48aa-b97c-78e8ff2ad0cd', 'Priya Shah', 'Ledger & Lane', 'priya@ledgerlane.example', '(555) 018-9455', 'Active', 'Needs invoice questions routed to operations owner.', '2026-05-30 14:45:00+00', '2026-07-01 10:15:00+00')
on conflict (id) do nothing;

insert into tickets (id, title, description, customer_id, priority, status, created_at, updated_at)
values
  ('bb986ab2-b16d-4803-bf0e-c13e0a56926e', 'Billing portal access issue', 'Customer cannot invite their bookkeeper to the billing portal.', '5413dd7b-6421-48aa-b97c-78e8ff2ad0cd', 'High', 'In Progress', '2026-07-01 15:00:00+00', '2026-07-03 12:30:00+00'),
  ('92b5be58-5f85-426a-83ea-2263b80c3941', 'Service checklist request', 'Needs an updated checklist for weekly catering order handoffs.', '7c3455b1-a7b3-4f8f-8cbb-6d7c9319941d', 'Medium', 'Waiting', '2026-06-30 18:10:00+00', '2026-07-02 09:20:00+00'),
  ('259112c0-0c8a-44f3-b6d4-2f7708a52e82', 'Trial onboarding questions', 'Prospect asked for details on support coverage and setup timing.', 'f47f3d6f-4555-40f9-a34c-26a208d64a32', 'Low', 'Resolved', '2026-06-22 17:30:00+00', '2026-06-25 14:00:00+00')
on conflict (id) do nothing;

insert into tasks (id, title, customer_id, due_date, completed, created_at)
values
  ('6de88270-d967-43fc-8db5-6084b9301183', 'Follow up on billing portal fix', '5413dd7b-6421-48aa-b97c-78e8ff2ad0cd', '2026-07-04', false, '2026-07-01 19:00:00+00'),
  ('5e2f550d-79b4-4201-a7ef-7dcc620fd87d', 'Send catering checklist draft', '7c3455b1-a7b3-4f8f-8cbb-6d7c9319941d', '2026-07-08', false, '2026-07-02 10:00:00+00'),
  ('fd7db40d-14ce-4376-a88d-b85e32d76e3c', 'Archive completed trial notes', 'f47f3d6f-4555-40f9-a34c-26a208d64a32', '2026-06-28', true, '2026-06-25 15:00:00+00')
on conflict (id) do nothing;

insert into activity_notes (id, customer_id, body, created_at)
values
  ('c5e1d523-6ae5-4ae1-9c05-41dc8c90f333', '7c3455b1-a7b3-4f8f-8cbb-6d7c9319941d', 'Confirmed weekly order review cadence with Maya.', '2026-07-02 16:10:00+00'),
  ('12911a0f-6ac8-4203-b41f-6b3ffb545c56', '5413dd7b-6421-48aa-b97c-78e8ff2ad0cd', 'Escalated billing portal invitation issue to operations.', '2026-07-03 12:30:00+00')
on conflict (id) do nothing;
