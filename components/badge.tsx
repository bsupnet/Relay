const styles: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Prospect: "bg-blue-50 text-blue-700 ring-blue-200",
  Inactive: "bg-slate-100 text-slate-700 ring-slate-200",
  New: "bg-blue-50 text-blue-700 ring-blue-200",
  "In Progress": "bg-amber-50 text-amber-700 ring-amber-200",
  Waiting: "bg-violet-50 text-violet-700 ring-violet-200",
  Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Low: "bg-slate-100 text-slate-700 ring-slate-200",
  Medium: "bg-amber-50 text-amber-700 ring-amber-200",
  High: "bg-rose-50 text-rose-700 ring-rose-200"
};

export function Badge({ children }: { children: string }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${styles[children] ?? styles.Low}`}>
      {children}
    </span>
  );
}
