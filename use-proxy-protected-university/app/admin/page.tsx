import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/sign-out-button";
import { getCurrentUser } from "@/lib/auth";

async function AdminContent() {
  await io();
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/unauthorized");

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <Link href="/dashboard" className="text-sm font-medium text-blue-700 hover:underline">
            ← University dashboard
          </Link>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Administrator dashboard
          </h1>
          <p className="mt-2 text-slate-600">Campus overview for {user.email}</p>
        </div>
        <SignOutButton />
      </header>
      <section className="py-10">
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            ["1,248", "Enrolled students"],
            ["86", "Faculty members"],
            ["32", "Academic programs"],
          ].map(([value, label]) => (
            <article key={label} className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm font-medium text-slate-600">{label}</p>
              <p className="mt-3 text-3xl font-semibold text-slate-950">{value}</p>
            </article>
          ))}
        </div>
        <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-950">Administrator access</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Your administrator role grants access to university-wide management
            information and the protected admin overview API.
          </p>
          <code className="mt-4 inline-block rounded bg-slate-100 px-3 py-2 text-sm text-slate-700">
            GET /api/admin/overview
          </code>
        </article>
      </section>
    </main>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-slate-50" />}>
      <AdminContent />
    </Suspense>
  );
}
