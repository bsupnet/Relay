import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { AuthStatus } from "@/components/auth-status";

export const metadata: Metadata = {
  title: "Relay",
  description: "Customer success and operations workspace for small businesses."
};

const navigation = [
  { href: "/", label: "Dashboard" },
  { href: "/customers", label: "Customers" },
  { href: "/tickets", label: "Tickets" },
  { href: "/tasks", label: "Tasks" }
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">
        <div className="border-b border-line bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
              <Link href="/" className="text-xl font-bold tracking-tight text-ink">
                Relay
              </Link>
              <nav className="flex flex-wrap gap-2 text-sm font-medium text-muted">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-md px-3 py-2 hover:bg-surface hover:text-ink"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <AuthStatus />
          </div>
        </div>
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </body>
    </html>
  );
}
