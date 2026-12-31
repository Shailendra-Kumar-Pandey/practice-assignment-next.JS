import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <p className="eyebrow">VitricIQ University</p>
        <h1>University Management System</h1>
        <p className="intro">
          Browse the public course catalog or manage courses from the admin
          workspace.
        </p>
        <div className="actions">
          <Link className="button" href="/courses">
            Browse courses
          </Link>
          <Link className="button button-secondary" href="/admin/courses">
            Admin courses
          </Link>
        </div>
      </section>
    </main>
  );
}
