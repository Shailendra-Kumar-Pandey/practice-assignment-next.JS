import { NextResponse } from "next/server";
import { getSessionUser, isUserRole } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

type RouteContext = { params: Promise<{ role: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { role } = await params;
  if (!isUserRole(role)) {
    return NextResponse.json({ error: "Dashboard not found." }, { status: 404 });
  }

  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "You need to log in." }, { status: 401 });
  }

  await connectToDatabase();
  const user = await User.findById(session.id).select("name email role");
  if (!user) {
    return NextResponse.json({ error: "Your account is no longer available." }, { status: 401 });
  }
  if (user.role !== role || session.role !== role) {
    return NextResponse.json({ error: "You do not have access to this dashboard." }, { status: 403 });
  }

  const descriptions = {
    admin: "Manage your university community and keep campus operations moving.",
    teacher: "Plan your classes and support your students throughout the term.",
    student: "Pick up where you left off and make progress toward your goals.",
  };

  return NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    description: descriptions[role],
  });
}
