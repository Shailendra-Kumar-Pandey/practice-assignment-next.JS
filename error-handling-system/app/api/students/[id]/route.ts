import { NextResponse } from "next/server";
import { getStudentById } from "@/lib/university-data";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const student = await getStudentById(id);

    if (!student) {
      return NextResponse.json({ error: "Student not found." }, { status: 404 });
    }

    return NextResponse.json({ student });
  } catch (error) {
    console.error("Failed to load student record.", error);
    return NextResponse.json(
      { error: "Unable to load student record." },
      { status: 500 },
    );
  }
}
