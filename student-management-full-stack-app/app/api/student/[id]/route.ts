// put and patch API routes for student management system

import { connectDB } from "@/lib/db";
import { NextResponse, NextRequest } from "next/server";
import Student from "@/models/Student";

type RouteContext = {
  params: Promise<{ id: string }>;
};

// this API route is for updating a student by ID using the PUT method
export async function PUT(
  request: NextRequest,
  { params }: RouteContext
) {
  const { id } = await params;

  if(!id){
    return NextResponse.json(
      {
        success: false,
        message: "Student ID is required",
      },
      { status: 400 }
    );
  }
  await connectDB();

  const oldStudent = await Student.findById(id);
  
  // id check: if student with the given ID does not exist, return 404 error
  if (!oldStudent) {
    return NextResponse.json(
      {
        success: false,
        message: "Student not found",
      },
      { status: 404 }
    );
  }

  const {name, email, age} = await request.json();

  if (!name || !email || !age) {
    return NextResponse.json(
      {
        success: false,
        message: "All fields are required",
      },
      { status: 400 }
    );
  }

  // email validation: check if email is valid (must contain "@" and be at least 5 characters long)
  if(email.length < 5 || !email.includes("@") || !email.includes(".")){
    return NextResponse.json(
      {
        success: false,
        message: "Invalid email format",
      },
      { status: 400 }
    );
  }

  // await connectDB();

  // const oldStudent = await Student.findById(id);

  if (!oldStudent) {
    return NextResponse.json(
      {
        success: false,
        message: "Student not found",
      },
      { status: 404 }
    );
  }

  const existingStudent = await Student.findOne({ email, _id: { $ne: id } });
  if (existingStudent) {
    return NextResponse.json(
      {
        success: false,
        message: "Email already exists",
      },
      { status: 400 }
    );
  }

  oldStudent.name = name;
  oldStudent.email = email;
  oldStudent.age = age;
  await oldStudent.save();


  return NextResponse.json({
    success: true,
    message: `Student ${id} updated successfully`,
    data: { name, email, age },
  });
}


export async function PATCH(
  request: NextRequest,
  { params }: RouteContext
) {
  const { id } = await params;

  if (!id) {
    return NextResponse.json(
      {
        success: false,
        message: "Student ID is required",
      },
      { status: 400 }
    );
  }

  const updates: unknown = await request.json();

  if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
    return NextResponse.json(
      { success: false, message: "Updates must be an object" },
      { status: 400 }
    );
  }

  const fields = Object.keys(updates);
  if (fields.length === 0) {
    return NextResponse.json(
      {
        success: false,
        message: "No updates provided",
      },
      { status: 400 }
    );
  }

  if (fields.some((field) => !["name", "email", "age"].includes(field))) {
    return NextResponse.json(
      { success: false, message: "Only name, email, and age can be updated" },
      { status: 400 }
    );
  }

  const partial = updates as Partial<{ name: unknown; email: unknown; age: unknown }>;
  if ("name" in partial && (typeof partial.name !== "string" || !partial.name.trim())) {
    return NextResponse.json(
      { success: false, message: "Name cannot be empty" },
      { status: 400 }
    );
  }
  if ("email" in partial && (
    typeof partial.email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(partial.email)
  )) {
    return NextResponse.json(
      { success: false, message: "Invalid email format" },
      { status: 400 }
    );
  }
  if ("age" in partial && (
    typeof partial.age !== "number" ||
    !Number.isInteger(partial.age) ||
    partial.age < 1 ||
    partial.age > 120
  )) {
    return NextResponse.json(
      { success: false, message: "Age must be a whole number between 1 and 120" },
      { status: 400 }
    );
  }

  await connectDB();

  const oldStudent = await Student.findById(id);

  if (!oldStudent) {
    return NextResponse.json(
      {
        success: false,
        message: "Student not found",
      },
      { status: 404 }
    );
  }

  if (typeof partial.email === "string") {
    const existingStudent = await Student.findOne({
      email: partial.email,
      _id: { $ne: id },
    });
    if (existingStudent) {
      return NextResponse.json(
        { success: false, message: "Email already exists" },
        { status: 400 }
      );
    }
  }

  if (typeof partial.name === "string") oldStudent.name = partial.name.trim();
  if (typeof partial.email === "string") oldStudent.email = partial.email;
  if (typeof partial.age === "number") oldStudent.age = partial.age;
  await oldStudent.save();

  return NextResponse.json({
    success: true,
    message: `Student ${id} updated successfully`,
    data: oldStudent,
  });
}



// delete API route for student management system

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  const { id } = await params;

  if (!id) {
    return NextResponse.json(
      {
        success: false,
        message: "Student ID is required",
      },
      { status: 400 }
    );
  }

  await connectDB();

  const oldStudent = await Student.findById(id);

  if (!oldStudent) {
    return NextResponse.json(
      {
        success: false,
        message: "Student not found",
      },
      { status: 404 }
    );
  }

  await oldStudent.deleteOne();

  return NextResponse.json({
    success: true,
    message: `Student ${oldStudent.name} deleted successfully`,
  });
}
