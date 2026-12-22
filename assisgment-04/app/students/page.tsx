import Link from "next/link";
import { getStudents, getTeachers } from "@/lib/students";

async function loadDirectory() {
  try {
    const [students, teachers] = await Promise.all([
      getStudents(),
      getTeachers(),
    ]);

    return { students, teachers };
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "An unexpected error occurred.",
    };
  }
}

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default async function StudentsPage() {
  const directory = await loadDirectory();

  if ("error" in directory) {
    return (
      <main className="page-shell">
        <header className="topbar">
          <Link className="brand" href="/students">
            <span className="brand-mark" aria-hidden="true">
              SD
            </span>
            <span>Student Directory</span>
          </Link>
          <span className="topbar-label">Campus workspace</span>
        </header>
        <section className="intro">
          <p className="eyebrow">People &amp; community</p>
          <h1>Students</h1>
        </section>
        <p className="state-message error" role="alert">
          Unable to load the directory: {directory.error}
        </p>
      </main>
    );
  }

  const { students, teachers } = directory;

  return (
      <main className="page-shell">
        <header className="topbar">
          <Link className="brand" href="/students">
            <span className="brand-mark" aria-hidden="true">
              SD
            </span>
            <span>Student Directory</span>
          </Link>
          <span className="topbar-label">Campus workspace</span>
        </header>

        <section className="intro">
          <p className="eyebrow">People &amp; community</p>
          <h1>Students</h1>
          <p className="intro-copy">
            Find student profiles and connect with the people who make our
            campus a community.
          </p>
        </section>

        <div className="content-grid">
          <section className="panel" aria-labelledby="students-heading">
            <div className="panel-heading">
              <div>
                <h2 id="students-heading">Student directory</h2>
                <p className="section-copy">Browse student profiles</p>
              </div>
              <span className="count-pill" aria-label={`${students.length} students`}>
                {students.length}
              </span>
            </div>

            {students.length === 0 ? (
              <p className="state-message">No students found</p>
            ) : (
              <ul className="student-list list-none">
                {students.map((student) => (
                  <li className="student-row" key={student.id}>
                    <span className="avatar" aria-hidden="true">
                      {initials(student.name)}
                    </span>
                    <div className="person-info">
                      <span className="person-name">{student.name}</span>
                      <p className="person-email">{student.email}</p>
                    </div>
                    <Link className="view-link" href={`/students/${student.id}`}>
                      View profile
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel" aria-labelledby="teachers-heading">
            <div className="panel-heading">
              <div>
                <h2 id="teachers-heading">Teaching staff</h2>
                <p className="section-copy">Meet our educators</p>
              </div>
              <span className="count-pill" aria-label={`${teachers.length} teachers`}>
                {teachers.length}
              </span>
            </div>
            {teachers.length === 0 ? (
              <p className="state-message">No teachers found</p>
            ) : (
              <ul className="teacher-list list-none">
                {teachers.map((teacher) => (
                  <li className="teacher-item" key={teacher.id}>
                    <span className="teacher-avatar" aria-hidden="true">
                      {initials(teacher.name)}
                    </span>
                    <div className="person-info">
                      <span className="person-name">{teacher.name}</span>
                      <p className="person-email">{teacher.email}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
  );
}
