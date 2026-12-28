"use server";

import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Student from "@/models/Student";

type StudentInput = {
  name: string;
  email: string;
  age: number;
};

type ActionResult = {
  success: boolean;
  message: string;
};

function validateStudentInput(input: unknown): StudentInput | string {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return "Student details are required.";
  }

  const values = input as Record<string, unknown>;
  const name = typeof values.name === "string" ? values.name.trim() : "";
  const email = typeof values.email === "string" ? values.email.trim() : "";
  const age = values.age;

  if (!name) return "Name cannot be empty.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  if (typeof age !== "number" || !Number.isInteger(age) || age < 1 || age > 120) {
    return "Age must be a whole number between 1 and 120.";
  }

  return { name, email, age };
}

export async function createStudentAction(input: unknown): Promise<ActionResult> {
  const validated = validateStudentInput(input);
  if (typeof validated === "string") {
    return { success: false, message: validated };
  }

  await connectDB();
  const existingStudent = await Student.findOne({ email: validated.email });
  if (existingStudent) {
    return { success: false, message: "A student with this email already exists." };
  }

  await Student.create(validated);
  revalidatePath("/");
  return { success: true, message: "Student added successfully." };
}

export async function updateStudentAction(id: string, input: unknown): Promise<ActionResult> {
  if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
    return { success: false, message: "Invalid student ID." };
  }

  const validated = validateStudentInput(input);
  if (typeof validated === "string") {
    return { success: false, message: validated };
  }

  await connectDB();
  const student = await Student.findById(id);
  if (!student) {
    return { success: false, message: "Student not found." };
  }

  const existingStudent = await Student.findOne({
    email: validated.email,
    _id: { $ne: id },
  });
  if (existingStudent) {
    return { success: false, message: "A student with this email already exists." };
  }

  student.name = validated.name;
  student.email = validated.email;
  student.age = validated.age;
  await student.save();

  revalidatePath("/");
  return { success: true, message: "Student details updated." };
}

export async function deleteStudentAction(id: string): Promise<ActionResult> {
  if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
    return { success: false, message: "Invalid student ID." };
  }

  await connectDB();
  const student = await Student.findByIdAndDelete(id);
  if (!student) {
    return { success: false, message: "Student not found." };
  }

  revalidatePath("/");
  return { success: true, message: `${student.name} was removed.` };
}
