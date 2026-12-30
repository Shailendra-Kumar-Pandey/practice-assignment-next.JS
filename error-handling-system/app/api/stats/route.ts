import { NextResponse } from "next/server";
import { getStudentStatistics, getTeacherStatistics } from "@/lib/university-data";

export async function GET() {
  try {
    const [students, teachers] = await Promise.all([
      getStudentStatistics(),
      getTeacherStatistics(),
    ]);

    return NextResponse.json({ students, teachers });
  } catch (error) {
    console.error("Failed to load university statistics.", error);
    return NextResponse.json(
      { error: "Unable to load university statistics." },
      { status: 500 },
    );
  }
}
