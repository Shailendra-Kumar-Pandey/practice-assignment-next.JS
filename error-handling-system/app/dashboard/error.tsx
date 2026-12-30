"use client";

import { useEffect } from "react";

type DashboardErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function DashboardError({ error, retry }: DashboardErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-16">
      <section className="w-full max-w-lg rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-red-700">
          Dashboard unavailable
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
          Something went wrong.
        </h1>
        <p className="mt-4 leading-7 text-slate-600">
          We couldn&apos;t load the dashboard right now. Please try again.
        </p>
        <button
          className="mt-8 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
          onClick={() => retry()}
          type="button"
        >
          Try Again
        </button>
      </section>
    </main>
  );
}
