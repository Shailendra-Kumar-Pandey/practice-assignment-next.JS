import Link from "next/link";
import { getCourses } from "@/lib/courses";
import CourseForm from "./course-form";

export default async function AdminCoursesPage() {
  const courses = await getCourses();

  return (
    <main className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Admin workspace</p>
          <h1>Manage courses</h1>
        </div>
        <Link href="/">Home</Link>
      </header>
      <section className="admin-grid">
        <div className="panel">
          <h2>Add a course</h2>
          <p>
            The Server Action checks the admin key again for every submission;
            hiding this form is not used as authorization.
          </p>
          <CourseForm />
        </div>
        <div className="panel">
          <h2>Current catalog</h2>
          <ul className="compact-list">
            {courses.map((course) => (
              <li key={course.id}>
                <strong>{course.code}</strong> — {course.title}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
