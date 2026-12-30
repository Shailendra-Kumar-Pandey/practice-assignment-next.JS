import Image from "next/image";

export type StudentCardProps = {
  name: string;
  email: string;
  studentId: string;
  program: string;
  year: number;
  imageSrc: string;
};

export default function StudentCard({
  name,
  email,
  studentId,
  program,
  year,
  imageSrc,
}: StudentCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
      <div className="relative h-64 sm:h-80 md:h-[22rem]">
        <Image
          src={imageSrc}
          alt={`Portrait of ${name}`}
          fill
          sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), 560px"
          className="object-cover"
          priority
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 to-transparent p-6 pt-16 text-white">
          <p className="text-sm font-medium text-blue-100">{studentId}</p>
          <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">{name}</h2>
        </div>
      </div>
      <div className="p-6 sm:p-8">
        <dl className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              University email
            </dt>
            <dd className="mt-1 break-all font-medium text-slate-900">{email}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Program
            </dt>
            <dd className="mt-1 font-medium text-slate-900">{program}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Year
            </dt>
            <dd className="mt-1 font-medium text-slate-900">Year {year}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
