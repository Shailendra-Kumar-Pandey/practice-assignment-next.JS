import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-16">
      <div className="mb-12 inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800">
        <span className="h-2 w-2 rounded-full bg-blue-600" />
        Campus operations, made simple
      </div>
      <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
        Welcome to Northstar University
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        A secure place for students and administrators to access university
        services, manage campus information, and keep the community connected.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/login"
          className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800"
        >
          Sign in
        </Link>
        <Link
          href="/dashboard"
          className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
        >
          Open dashboard
        </Link>
      </div>
    </main>
  );
}
