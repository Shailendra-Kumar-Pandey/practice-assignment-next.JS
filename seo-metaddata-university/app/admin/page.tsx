import type { Metadata } from "next";

export const metadata: Metadata = { title: "Administration" };

export default function AdminPage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
        VitricIQ University
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
        Administration
      </h1>
      <p className="mt-4 leading-7 text-slate-600">
        Administrative tools are marked noindex and are not included in the sitemap.
      </p>
    </main>
  );
}
