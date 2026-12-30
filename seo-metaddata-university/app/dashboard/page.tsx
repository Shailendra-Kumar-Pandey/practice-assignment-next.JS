import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
        VitricIQ University
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
        Dashboard
      </h1>
      <p className="mt-4 leading-7 text-slate-600">
        This internal dashboard is marked noindex and is not included in the sitemap.
      </p>
    </main>
  );
}
