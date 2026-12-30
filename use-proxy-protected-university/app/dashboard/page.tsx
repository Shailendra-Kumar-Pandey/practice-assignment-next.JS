import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/sign-out-button";
import { getCurrentUser } from "@/lib/auth";

async function DashboardContent() {
  await io();
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
            Northstar University
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
            University dashboard
          </h1>
        </div>
        <SignOutButton />
      </header>
      <section className="py-10">
        <p className="text-slate-600">Signed in as {user.email}</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-950">
          Welcome to your campus portal
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          Find important university information and manage the services available
          to your account.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["Academic calendar", "View upcoming term dates and campus events."],
            ["Student services", "Access guidance and university support."],
            ["Campus directory", "Find departments and university contacts."],
          ].map(([title, description]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
        {user.role === "admin" && (
          <Link
            href="/admin"
            className="mt-8 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Open administrator dashboard
          </Link>
        )}
      </section>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-slate-50" />}>
      <DashboardContent />
    </Suspense>
  );
}
