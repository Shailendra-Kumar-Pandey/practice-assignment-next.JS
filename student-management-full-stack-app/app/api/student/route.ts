import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Student from "@/models/Student";

// Regular expression for validating email format
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// GET method to fetch all students from the database
export async function GET() {
  try {
    await connectDB();

    const students = await Student.find();

    return NextResponse.json(
      {
        success: true,
        data: students,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch students",
      },
      { status: 500 }
    );
  }
}

// POST method to create a new student in the database
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();

    const {name , email, age} = body;

    if (!name || !email || !age) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required",
        },
        { status: 400 }
      );
    }

    if(!emailRegex.test(email)){
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email format",
        },
        { status: 400 }
      );
    }

    const exitingStudent = await Student.findOne({ email: email });

    if (exitingStudent) {
      return NextResponse.json(
        {
          success: false,
          message: "Student with this email already exists",
        },
        { status: 400 }
      );
    }

    const student = await Student.create({
      name: name,
      email: email,
      age: age,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Student created successfully",
        data: student,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create student",
      },
      { status: 500 }
    );
  }
}