import Link from "next/link";
import { getCourses } from "@/lib/courses";

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <main className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Course catalog</p>
          <h1>Available courses</h1>
        </div>
        <Link href="/">Home</Link>
      </header>
      <ul className="course-list">
        {courses.map((course) => (
          <li className="course-card" key={course.id}>
            <p className="course-code">{course.code} · {course.credits} credits</p>
            <h2>{course.title}</h2>
            <p>{course.department}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
