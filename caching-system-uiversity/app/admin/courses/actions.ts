"use server";

import { timingSafeEqual } from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import { createCourse } from "@/lib/courses";
import type { CourseActionState } from "./action-state";

function getConfiguredAdminKey(): string | undefined {
  return (
    process.env.COURSE_ADMIN_KEY ??
    (process.env.NODE_ENV === "production" ? undefined : "local-demo-admin")
  );
}

function matchesAdminKey(candidate: string, expected: string): boolean {
  const candidateBytes = Buffer.from(candidate);
  const expectedBytes = Buffer.from(expected);

  return (
    candidateBytes.length === expectedBytes.length &&
    timingSafeEqual(candidateBytes, expectedBytes)
  );
}

export async function addCourse(
  _previousState: CourseActionState,
  formData: FormData,
): Promise<CourseActionState> {
  const adminKey = getConfiguredAdminKey();
  if (!adminKey) {
    return {
      status: "error",
      message: "Course management is unavailable until COURSE_ADMIN_KEY is configured.",
    };
  }

  const submittedKey = formData.get("adminKey");
  if (
    typeof submittedKey !== "string" ||
    !matchesAdminKey(submittedKey, adminKey)
  ) {
    return { status: "error", message: "The admin key is not valid." };
  }

  const codeValue = formData.get("code");
  const titleValue = formData.get("title");
  const departmentValue = formData.get("department");
  const creditsValue = formData.get("credits");

  if (
    typeof codeValue !== "string" ||
    typeof titleValue !== "string" ||
    typeof departmentValue !== "string" ||
    typeof creditsValue !== "string"
  ) {
    return { status: "error", message: "Complete every course field." };
  }

  const code = codeValue.trim().toUpperCase();
  const title = titleValue.trim();
  const department = departmentValue.trim();
  const credits = Number(creditsValue);

  if (!/^[A-Z0-9-]{2,12}$/.test(code)) {
    return {
      status: "error",
      message: "Course code must be 2–12 letters, numbers, or hyphens.",
    };
  }
  if (title.length < 2 || title.length > 100) {
    return { status: "error", message: "Course title must be 2–100 characters." };
  }
  if (department.length < 2 || department.length > 60) {
    return {
      status: "error",
      message: "Department must be 2–60 characters.",
    };
  }
  if (!Number.isInteger(credits) || credits < 1 || credits > 8) {
    return { status: "error", message: "Credits must be a whole number from 1 to 8." };
  }

  let course;
  try {
    course = createCourse({ code, title, department, credits });
  } catch (error) {
    if (error instanceof Error) {
      return { status: "error", message: error.message };
    }
    throw error;
  }

  updateTag("courses");
  revalidatePath("/admin/courses");

  return { status: "success", message: `${course.code} was added to the catalog.` };
}
