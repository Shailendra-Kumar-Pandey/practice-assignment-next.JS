import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
          404 · Page not found
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 leading-7 text-slate-600">
          The page or university record may have been moved or removed.
        </p>
        <Link
          href="/dashboard"
          className="mt-8 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
        >
          Return to dashboard
        </Link>
      </section>
    </main>
  );
}
