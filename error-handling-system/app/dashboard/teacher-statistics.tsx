import { getTeacherStatistics } from "@/lib/university-data";

export default async function TeacherStatistics() {
  const statistics = await getTeacherStatistics();

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-600">Teacher statistics</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{statistics.total}</p>
          <p className="mt-1 text-sm text-slate-500">faculty members</p>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-lg text-violet-700">
          T
        </span>
      </div>
      <div className="mt-6 flex justify-between border-t border-slate-100 pt-4 text-sm">
        <span className="text-slate-600">Available now</span>
        <span className="font-semibold text-slate-900">{statistics.available}</span>
      </div>
      <div className="mt-3 flex justify-between text-sm">
        <span className="text-slate-600">Departments</span>
        <span className="font-semibold text-slate-900">{statistics.departments}</span>
      </div>
    </article>
  );
}
