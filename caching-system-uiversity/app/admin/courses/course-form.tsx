"use client";

import { useActionState } from "react";
import { addCourse } from "./actions";
import { initialCourseActionState } from "./action-state";

export default function CourseForm() {
  const [state, formAction, isPending] = useActionState(
    addCourse,
    initialCourseActionState,
  );

  return (
    <form action={formAction} className="course-form">
      <label>
        Admin key
        <input autoComplete="current-password" name="adminKey" required type="password" />
      </label>
      <label>
        Course code
        <input maxLength={12} name="code" placeholder="CS205" required />
      </label>
      <label>
        Course title
        <input maxLength={100} name="title" placeholder="Data Structures" required />
      </label>
      <label>
        Department
        <input maxLength={60} name="department" placeholder="Computer Science" required />
      </label>
      <label>
        Credits
        <input max={8} min={1} name="credits" required type="number" />
      </label>
      <button className="button" disabled={isPending} type="submit">
        {isPending ? "Adding course…" : "Add course"}
      </button>
      {state.status !== "idle" && (
        <p
          aria-live="polite"
          className={state.status === "error" ? "form-message error" : "form-message"}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
