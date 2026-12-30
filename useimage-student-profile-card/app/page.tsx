import Image from "next/image";
import StudentCard from "@/components/StudentCard";

const campusBanner =
  "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=85";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
            VitricIQ University
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Student profile
          </h1>
          <p className="mt-2 text-slate-600">
            Meet a member of our university community.
          </p>
        </header>

        <section
          className="relative mb-10 flex min-h-56 items-end overflow-hidden rounded-3xl bg-blue-950 sm:min-h-72"
          aria-label="VitricIQ University campus"
        >
          <Image
            src={campusBanner}
            alt="University campus building"
            fill
            sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1215px) calc(100vw - 64px), 1152px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-blue-950/40 to-transparent" />
          <div className="relative z-10 max-w-2xl p-6 text-white sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">
              Learn boldly. Lead thoughtfully.
            </p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
              A place to find your path.
            </h2>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,560px)_1fr] lg:items-start">
          <StudentCard
            name="Aarav Sharma"
            email="aarav.sharma@vitriciq.edu"
            studentId="VQ-2026-1048"
            program="Computer Science"
            year={3}
            imageSrc="/images/student-portrait.svg"
          />
          <aside className="rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Campus life
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">
              Learn alongside a curious community.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              From collaborative projects to student clubs, VitricIQ helps
              students connect classroom learning with the work they want to do
              in the world.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
