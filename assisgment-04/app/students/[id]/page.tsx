import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getStudent, type Student } from "@/lib/students";

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function StudentDetailsLoading() {
  return (
    <main className="page-shell" aria-busy="true" aria-live="polite">
      <p className="state-message">Loading student details...</p>
    </main>
  );
}

export default function StudentDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<StudentDetailsLoading />}>
      <StudentDetails params={params} />
    </Suspense>
  );
}

async function StudentDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let student: Student | null;

  try {
    student = await getStudent(id);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred.";

    return (
      <main className="page-shell">
        <Link className="back-link" href="/students">
          &larr; Back to students
        </Link>
        <p className="state-message error" role="alert">
          Unable to load this student: {message}
        </p>
      </main>
    );
  }

  if (!student) {
    notFound();
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <Link className="brand" href="/students">
          <span className="brand-mark" aria-hidden="true">
            SD
          </span>
          <span>Student Directory</span>
        </Link>
        <span className="topbar-label">Student profile</span>
      </header>

      <Link className="back-link" href="/students">
        &larr; Back to students
      </Link>
      <section className="panel details-panel">
        <p className="eyebrow">Student profile</p>
        <span className="avatar" aria-hidden="true">
          {initials(student.name)}
        </span>
        <h1>{student.name}</h1>
        <p className="section-copy">Student #{student.id}</p>
        <div className="detail-row">
          <span className="detail-label">Email address</span>
          <span className="detail-value">{student.email}</span>
        </div>
      </section>
    </main>
  );
}
