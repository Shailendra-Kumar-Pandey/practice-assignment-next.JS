import Link from "next/link";

export default function StudentNotFound() {
  return (
    <main className="page-shell">
      <Link className="brand" href="/students">
        <span className="brand-mark" aria-hidden="true">
          SD
        </span>
        <span>Student Directory</span>
      </Link>
      <section className="intro mt-12">
        <p className="eyebrow">Student profile</p>
        <h1>Student not found</h1>
        <p className="intro-copy">
          We couldn&apos;t find a student with that ID.
        </p>
        <Link className="back-link mt-6" href="/students">
          &larr; Back to students
        </Link>
      </section>
    </main>
  );
}
