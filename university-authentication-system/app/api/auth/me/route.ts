import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "You need to log in." }, { status: 401 });
  }

  await connectToDatabase();
  const user = await User.findById(session.id).select("name email role");
  if (!user) {
    return NextResponse.json({ error: "Your account is no longer available." }, { status: 401 });
  }

  return NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
}
