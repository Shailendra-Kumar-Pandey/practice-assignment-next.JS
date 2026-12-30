"use client";

import { useEffect } from "react";
import "./globals.css";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-16 text-slate-900">
        <main className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-red-700">
            Application error
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            We couldn&apos;t load the university portal.
          </h1>
          <p className="mt-4 leading-7 text-slate-600">
            Please try again. If the problem continues, contact the university
            support team.
          </p>
          <button
            className="mt-8 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
            onClick={() => retry()}
            type="button"
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}
