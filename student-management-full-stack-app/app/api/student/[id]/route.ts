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

  // email validation: check my database email is unique (must not be already in the database)
  
    const existingStudent = await Student.findOne({ email });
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

  const updates = await request.json();

  // Check if updates object is empty
  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      {
        success: false,
        message: "No updates provided",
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

  Object.assign(oldStudent, updates);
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
