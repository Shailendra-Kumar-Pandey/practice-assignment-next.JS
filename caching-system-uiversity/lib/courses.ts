import "server-only";

import { cacheLife, cacheTag } from "next/cache";

export type Course = {
  id: string;
  code: string;
  title: string;
  department: string;
  credits: number;
};

const courses: Course[] = [
  {
    id: "course-1",
    code: "CS101",
    title: "Introduction to Computer Science",
    department: "Computer Science",
    credits: 3,
  },
  {
    id: "course-2",
    code: "BIO204",
    title: "Foundations of Biology",
    department: "Life Sciences",
    credits: 4,
  },
  {
    id: "course-3",
    code: "BUS110",
    title: "Principles of Management",
    department: "Business",
    credits: 3,
  },
];

export async function getCourses(): Promise<Course[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("courses");

  return courses.map((course) => ({ ...course }));
}

export function createCourse(
  input: Omit<Course, "id">,
): Course {
  if (courses.some((course) => course.code === input.code)) {
    throw new Error("A course with that code already exists.");
  }

  const course = { ...input, id: `course-${courses.length + 1}` };
  courses.push(course);
  return { ...course };
}
