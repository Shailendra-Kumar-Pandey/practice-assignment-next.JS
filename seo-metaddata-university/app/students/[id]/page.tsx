import { Suspense } from "react";
import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/site-header";
import { absoluteSiteUrl } from "@/lib/site";
import { getStudentById } from "@/lib/students";

type StudentPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata(
  { params }: StudentPageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { id } = await params;
  const student = getStudentById(id);
  if (!student) notFound();

  const title = `${student.name} - Student Profile`;
  const description = `${student.name} is a Year ${student.year} ${student.program} student at VitricIQ University. ${student.profile}`;
  const parentMetadata = await parent;
  const openGraphImages = parentMetadata.openGraph?.images ?? [];
  const twitterImages = parentMetadata.twitter?.images ?? openGraphImages;

  return {
    title,
    description,
    alternates: { canonical: `/students/${student.id}` },
    openGraph: {
      title: `${title} | VitricIQ`,
      description,
      url: absoluteSiteUrl(`/students/${student.id}`),
      type: "profile",
      images: openGraphImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | VitricIQ`,
      description,
      images: twitterImages,
    },
  };
}

async function StudentProfile({ params }: StudentPageProps) {
  const { id } = await params;
  const student = getStudentById(id);
  if (!student) notFound();

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-8">
      <SiteHeader />
      <article className="mx-auto max-w-3xl py-16">
        <Link
          href="/"
          className="text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Back to VitricIQ
        </Link>
        <p className="mt-10 text-sm font-semibold uppercase tracking-wider text-blue-700">
          Student profile · {student.id}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
          {student.name}
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">{student.profile}</p>
        <dl className="mt-8 grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-slate-500">Program</dt>
            <dd className="mt-1 font-semibold text-slate-900">{student.program}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Year</dt>
            <dd className="mt-1 font-semibold text-slate-900">Year {student.year}</dd>
          </div>
        </dl>
      </article>
    </main>
  );
}

export default function StudentPage({ params }: StudentPageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto min-h-screen max-w-5xl px-6 py-16">
          <div className="h-8 w-40 animate-pulse rounded bg-slate-200" />
          <div className="mt-12 h-12 max-w-lg animate-pulse rounded bg-slate-200" />
          <div className="mt-6 h-24 max-w-2xl animate-pulse rounded bg-slate-100" />
        </main>
      }
    >
      <StudentProfile params={params} />
    </Suspense>
  );
}
