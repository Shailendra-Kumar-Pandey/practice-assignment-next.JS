import { Suspense } from "react";
import Link from "next/link";
import { getStudents } from "@/lib/university-data";
import StudentStatistics from "./student-statistics";
import TeacherStatistics from "./teacher-statistics";

function StatisticsFallback({ label }: { label: string }) {
  return (
    <div
      className="flex min-h-48 items-center justify-center rounded-2xl border border-slate-200 bg-white"
      role="status"
      aria-label={`Loading ${label}`}
    >
      <span
        className="h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700"
        aria-hidden="true"
      />
    </div>
  );
}

export default async function DashboardPage() {
  const students = await getStudents();

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-12">
      <header className="border-b border-slate-200 pb-7">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
          Northstar University
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
          Management dashboard
        </h1>
        <p className="mt-2 text-slate-600">
          A current overview of students, faculty, and academic programs.
        </p>
      </header>

      <section className="grid gap-5 py-8 md:grid-cols-2" aria-label="University statistics">
        <Suspense fallback={<StatisticsFallback label="student statistics" />}>
          <StudentStatistics />
        </Suspense>
        <Suspense fallback={<StatisticsFallback label="teacher statistics" />}>
          <TeacherStatistics />
        </Suspense>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">Students</h2>
            <p className="mt-1 text-sm text-slate-600">Select an ID to view its record.</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
            {students.length} records
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-3 font-semibold">Student ID</th>
                <th className="px-6 py-3 font-semibold">Name</th>
                <th className="px-6 py-3 font-semibold">Program</th>
                <th className="px-6 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((student) => (
                <tr key={student.id}>
                  <td className="px-6 py-4">
                    <Link
                      className="font-semibold text-blue-700 hover:underline"
                      href={`/dashboard/students/${student.id}`}
                    >
                      {student.id}
                    </Link>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900">{student.name}</td>
                  <td className="px-6 py-4 text-slate-600">{student.program}</td>
                  <td className="px-6 py-4 text-slate-600">{student.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
