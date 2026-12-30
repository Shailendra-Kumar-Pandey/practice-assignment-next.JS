import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { getCurrentUser } from "@/lib/auth";

async function LoginContent() {
  await io();
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  const isDevelopment = process.env.NODE_ENV !== "production";

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-16">
      <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 md:grid-cols-2">
        <section className="bg-blue-800 p-8 text-white sm:p-12">
          <Link className="text-sm font-semibold tracking-wide text-blue-100" href="/">
            NORTHSTAR UNIVERSITY
          </Link>
          <h1 className="mt-16 text-4xl font-semibold tracking-tight">
            Your campus, at your fingertips.
          </h1>
          <p className="mt-5 leading-7 text-blue-100">
            Sign in to access your university dashboard and services.
          </p>
        </section>
        <section className="p-8 sm:p-12">
          <h2 className="text-2xl font-semibold text-slate-950">Welcome back</h2>
          <p className="mt-2 mb-8 text-sm text-slate-600">
            Use your university account to continue.
          </p>
          <LoginForm />
          {isDevelopment && (
            <p className="mt-6 rounded-lg bg-slate-50 p-4 text-xs leading-5 text-slate-600">
              Development accounts: admin@university.edu / Admin123! (admin) and
              {" "}student@university.edu / Student123! (student).
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-slate-50" />}>
      <LoginContent />
    </Suspense>
  );
}
