import type { ReactNode } from "react";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

type ContentPageProps = {
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export default function ContentPage({
  eyebrow,
  title,
  children,
}: ContentPageProps) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-8">
      <SiteHeader />
      <article className="mx-auto max-w-3xl py-16">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
          {title}
        </h1>
        <div className="mt-6 space-y-5 leading-7 text-slate-600">{children}</div>
        <Link
          href="/"
          className="mt-9 inline-flex font-semibold text-blue-700 hover:underline"
        >
          ← Back to home
        </Link>
      </article>
    </main>
  );
}
