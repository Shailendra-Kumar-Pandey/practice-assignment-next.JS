export type CourseActionState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export const initialCourseActionState: CourseActionState = {
  status: "idle",
};
