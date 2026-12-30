import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: { absolute: "VitricIQ University | VitricIQ" },
  description:
    "Explore VitricIQ University programs, campus services, student stories, and academic resources.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-8">
      <SiteHeader />
      <section className="grid gap-12 py-20 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-28">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
            Learn boldly. Lead thoughtfully.
          </p>
          <h1 className="mt-5 text-5xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-6xl">
            Your next chapter starts here.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            VitricIQ University brings curious minds together with hands-on
            learning, supportive faculty, and opportunities to make a difference.
          </p>
          <Link
            href="/courses"
            className="mt-9 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Explore courses
          </Link>
        </div>
        <div className="rounded-3xl bg-blue-950 p-8 text-white sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
            At a glance
          </p>
          <p className="mt-5 text-4xl font-semibold">A university for what&apos;s next.</p>
          <p className="mt-4 leading-7 text-blue-100">
            Find your field, meet your community, and turn your questions into
            meaningful work.
          </p>
          <div className="mt-8 border-t border-blue-800 pt-5">
            <Link href="/about" className="font-semibold text-white hover:underline">
              Discover VitricIQ →
            </Link>
          </div>
        </div>
      </section>
      <section className="grid gap-4 border-t border-slate-200 py-10 sm:grid-cols-3">
        {[
          ["About", "/about", "Our mission, community, and approach to learning."],
          ["Courses", "/courses", "Find a program that fits your ambitions."],
          ["Contact", "/contact", "Connect with the university team."],
        ].map(([title, href, description]) => (
          <Link
            key={title}
            href={href}
            className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-sm"
          >
            <h2 className="font-semibold text-slate-950">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
