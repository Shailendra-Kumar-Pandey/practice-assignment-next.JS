"use client";

import { type FormEvent, useCallback, useMemo, useState } from "react";
import Link from "next/link";

export type Student = {
  _id: string;
  name: string;
  email: string;
  age: number;
};

type StudentForm = {
  name: string;
  email: string;
  age: string;
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
};

const emptyForm: StudentForm = { name: "", email: "", age: "" };

type StudentManagerProps = {
  initialStudents: Student[];
};

async function requestApi<T>(url: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
  const responseText = await response.text();
  let result: ApiResponse<T>;
  try {
    result = JSON.parse(responseText) as ApiResponse<T>;
  } catch {
    throw new Error(response.ok ? "The server returned an invalid response." : `Request failed (${response.status}).`);
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Something went wrong. Please try again.");
  }

  return result;
}

export default function StudentManager({ initialStudents }: StudentManagerProps) {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<StudentForm>(emptyForm);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ text: string; isError: boolean } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const loadStudents = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await requestApi<Student[]>("/api/student");
      setStudents(result.data ?? []);
    } catch (error) {
      setNotice({
        text: error instanceof Error ? error.message : "Unable to load students.",
        isError: true,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return students;
    return students.filter((student) =>
      `${student.name} ${student.email}`.toLowerCase().includes(query),
    );
  }, [search, students]);

  function openCreateForm() {
    setEditing(null);
    setForm(emptyForm);
    setIsFormOpen(true);
    setFormError(null);
    setNotice(null);
  }

  function openEditForm(student: Student) {
    setEditing(student);
    setForm({
      name: student.name,
      email: student.email,
      age: String(student.age),
    });
    setIsFormOpen(true);
    setFormError(null);
    setNotice(null);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditing(null);
    setForm(emptyForm);
    setFormError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      age: Number(form.age),
    };

    if (!payload.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setFormError("Enter a name and a valid email address.");
      return;
    }
    if (!Number.isInteger(payload.age) || payload.age < 1 || payload.age > 120) {
      setFormError("Age must be a whole number between 1 and 120.");
      return;
    }

    setIsSaving(true);
    setFormError(null);
    try {
      if (editing) {
        const changes: Partial<Omit<Student, "_id">> = {};
        if (payload.name !== editing.name) changes.name = payload.name;
        if (payload.email !== editing.email) changes.email = payload.email;
        if (payload.age !== editing.age) changes.age = payload.age;

        if (Object.keys(changes).length === 0) {
          setFormError("There are no changes to save.");
          setIsSaving(false);
          return;
        }

        const method = Object.keys(changes).length === 3 ? "PUT" : "PATCH";
        await requestApi<Student>(`/api/student/${editing._id}`, {
          method,
          body: JSON.stringify(method === "PUT" ? payload : changes),
        });
        setNotice({ text: "Student details updated.", isError: false });
      } else {
        await requestApi<Student>("/api/student", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setNotice({ text: "Student added successfully.", isError: false });
      }

      closeForm();
      await loadStudents();
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to save student.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(student: Student) {
    if (!window.confirm(`Delete ${student.name} from the directory?`)) return;

    setDeletingId(student._id);
    setNotice(null);
    try {
      await requestApi<never>(`/api/student/${student._id}`, { method: "DELETE" });
      setStudents((current) => current.filter((item) => item._id !== student._id));
      setNotice({ text: `${student.name} was removed.`, isError: false });
    } catch (error) {
      setNotice({
        text: error instanceof Error ? error.message : "Unable to delete student.",
        isError: true,
      });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <Link className="brand" href="/" aria-label="Campus home">
          <span className="brand-mark">C</span>
          <span>campus<span className="brand-dot">.</span></span>
        </Link>
        <div className="sidebar-label">WORKSPACE</div>
        <a className="nav-link active" href="#students">
          <span className="nav-icon">▦</span> Students
        </a>
        <div className="sidebar-note">
          <span className="online-dot" />
          <span>Student database<br /><strong>Connected</strong></span>
        </div>
        <div className="sidebar-footer">STUDENT MANAGEMENT<br />ADMIN PORTAL</div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <span className="breadcrumb">Workspace <span>/</span> Students</span>
          <div className="admin-chip"><span className="admin-avatar">A</span> Admin</div>
        </header>

        <div className="content-wrap" id="students">
          <div className="page-heading">
            <div>
              <div className="eyebrow">DIRECTORY</div>
              <h1>Students</h1>
              <p>Manage your student records in one place.</p>
            </div>
            <button className="primary-button" type="button" onClick={openCreateForm}>
              <span aria-hidden="true">+</span> Add student
            </button>
          </div>

          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-icon">♙</div>
              <div><span className="stat-label">TOTAL STUDENTS</span><strong>{students.length}</strong></div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green">✓</div>
              <div><span className="stat-label">DATABASE STATUS</span><strong className="status-text">All systems go</strong></div>
            </div>
          </div>

          {notice && (
            <div className={`notice ${notice.isError ? "notice-error" : "notice-success"}`} role="status">
              <span>{notice.isError ? "!" : "✓"}</span>
              {notice.text}
              <button type="button" aria-label="Dismiss message" onClick={() => setNotice(null)}>×</button>
            </div>
          )}

          <section className="directory-card" aria-label="Student directory">
            <div className="directory-header">
              <div>
                <h2>All students <span className="count-pill">{students.length}</span></h2>
                <p>A list of everyone enrolled in your system.</p>
              </div>
              <label className="search-box">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  placeholder="Search students..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  aria-label="Search students by name or email"
                />
                <kbd>/</kbd>
              </label>
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr><th>STUDENT</th><th>EMAIL ADDRESS</th><th>AGE</th><th className="actions-heading">ACTIONS</th></tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr><td className="table-message" colSpan={4}>Loading student records...</td></tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr>
                      <td className="table-message" colSpan={4}>
                        {search ? "No students match your search." : "No student records yet. Add your first student to get started."}
                      </td>
                    </tr>
                  ) : filteredStudents.map((student, index) => (
                    <tr key={student._id}>
                      <td>
                        <div className="student-cell">
                          <span className={`student-avatar avatar-${index % 5}`}>{student.name.trim().charAt(0).toUpperCase()}</span>
                          <span className="student-name">{student.name}</span>
                        </div>
                      </td>
                      <td className="email-cell">{student.email}</td>
                      <td><span className="age-pill">{student.age} yrs</span></td>
                      <td>
                        <div className="row-actions">
                          <button type="button" className="text-button" onClick={() => openEditForm(student)}>Edit</button>
                          <button
                            type="button"
                            className="text-button delete-action"
                            onClick={() => void handleDelete(student)}
                            disabled={deletingId === student._id}
                          >
                            {deletingId === student._id ? "Deleting..." : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              Showing <strong>{filteredStudents.length}</strong> of <strong>{students.length}</strong> students
              <button type="button" className="refresh-button" onClick={() => void loadStudents()} disabled={isLoading}>
                ↻ Refresh
              </button>
            </div>
          </section>

          <footer className="page-footer">Campus student management <span>·</span> Records stay in your database</footer>
        </div>
      </section>

      {isFormOpen ? (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !isSaving) closeForm();
        }}>
          <section className="student-modal" role="dialog" aria-modal="true" aria-labelledby="student-form-title">
            <div className="modal-heading">
              <div><div className="eyebrow">{editing ? "EDIT RECORD" : "NEW RECORD"}</div><h2 id="student-form-title">{editing ? "Update student" : "Add a student"}</h2></div>
              <button type="button" className="modal-close" onClick={closeForm} aria-label="Close form" disabled={isSaving}>×</button>
            </div>
            <p className="modal-description">{editing ? "Make changes to this student’s details." : "Enter the details below to add a student to your directory."}</p>
            {formError && <div className="form-error" role="alert">{formError}</div>}
            <form onSubmit={handleSubmit}>
              <label className="form-field">Full name
                <input required autoFocus value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Alex Morgan" />
              </label>
              <label className="form-field">Email address
                <input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="alex@university.edu" />
              </label>
              <label className="form-field">Age
                <input required type="number" min="1" max="120" step="1" value={form.age} onChange={(event) => setForm({ ...form, age: event.target.value })} placeholder="e.g. 20" />
              </label>
              <div className="modal-actions">
                <button type="button" className="secondary-button" onClick={closeForm} disabled={isSaving}>Cancel</button>
                <button type="submit" className="primary-button" disabled={isSaving}>{isSaving ? "Saving..." : editing ? "Save changes" : "Add student"}</button>
              </div>
            </form>
          </section>
        </div>
      ) : null}
    </main>
  );
}
