import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="w-full max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
          Northstar University
        </p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          University management portal
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Review student and teacher statistics, explore student records, and
          experience resilient loading and error states.
        </p>
        <Link
          href="/dashboard"
          className="mt-8 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
        >
          Open dashboard
        </Link>
      </section>
    </main>
  );
}
