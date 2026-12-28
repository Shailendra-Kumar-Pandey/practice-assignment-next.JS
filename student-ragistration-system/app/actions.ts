"use server";

import bcrypt from "bcryptjs";
import Student from "@/models/Student";
import { connectDB } from "@/lib/db";
import { loginSchema, registrationSchema } from "@/lib/validation";

type FieldErrors = Record<string, string>;
type ActionResult = {
  success: boolean;
  message: string;
  fieldErrors?: FieldErrors;
};

function firstFieldErrors(error: { flatten: () => { fieldErrors: Record<string, string[] | undefined> } }): FieldErrors {
  return Object.fromEntries(
    Object.entries(error.flatten().fieldErrors)
      .filter((entry): entry is [string, string[]] => Array.isArray(entry[1]) && entry[1].length > 0)
      .map(([field, messages]) => [field, messages[0]]),
  );
}

function isDuplicateKeyError(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === 11000;
}

export async function registerStudentAction(input: unknown): Promise<ActionResult> {
  const parsed = registrationSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      fieldErrors: firstFieldErrors(parsed.error),
    };
  }

  try {
    await connectDB();
    await Student.init();

    const email = parsed.data.email.toLowerCase();
    const existingStudent = await Student.exists({ email });
    if (existingStudent) {
      return {
        success: false,
        message: "An account with this email already exists.",
        fieldErrors: { email: "This email is already registered. Try signing in instead." },
      };
    }

    const password = await bcrypt.hash(parsed.data.password, 12);
    await Student.create({ ...parsed.data, email, password });
    return { success: true, message: "Your account is ready. Welcome to Northstar!" };
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      return {
        success: false,
        message: "An account with this email already exists.",
        fieldErrors: { email: "This email is already registered. Try signing in instead." },
      };
    }
    console.error("Student registration failed:", error);
    return {
      success: false,
      message: "Registration is temporarily unavailable. Please try again.",
    };
  }
}

export async function loginAction(input: unknown): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      fieldErrors: firstFieldErrors(parsed.error),
    };
  }

  try {
    await connectDB();
    const student = await Student.findOne({ email: parsed.data.email.toLowerCase() }).select("+password");
    const passwordMatches = student
      ? await bcrypt.compare(parsed.data.password, student.password)
      : false;

    if (!student || !passwordMatches) {
      return {
        success: false,
        message: "Email or password is incorrect.",
        fieldErrors: { password: "Check your email and password, then try again." },
      };
    }

    return { success: true, message: `Credentials verified. Welcome back, ${student.name}.` };
  } catch (error) {
    console.error("Student login failed:", error);
    return {
      success: false,
      message: "Sign in is temporarily unavailable. Please try again.",
    };
  }
}
