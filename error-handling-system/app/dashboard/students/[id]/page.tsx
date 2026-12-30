import Link from "next/link";
import { notFound } from "next/navigation";
import { getStudentById } from "@/lib/university-data";

type StudentPageProps = {
  params: Promise<{ id: string }>;
};

export default async function StudentPage({ params }: StudentPageProps) {
  const { id } = await params;
  const student = await getStudentById(id);

  if (!student) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-12">
      <Link
        href="/dashboard"
        className="text-sm font-medium text-blue-700 hover:underline"
      >
        ← Back to dashboard
      </Link>
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
          Student record · {student.id}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
          {student.name}
        </h1>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-slate-500">University email</dt>
            <dd className="mt-1 font-medium text-slate-900">{student.email}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Program</dt>
            <dd className="mt-1 font-medium text-slate-900">{student.program}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Year</dt>
            <dd className="mt-1 font-medium text-slate-900">Year {student.year}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Status</dt>
            <dd className="mt-1 font-medium text-slate-900">{student.status}</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
