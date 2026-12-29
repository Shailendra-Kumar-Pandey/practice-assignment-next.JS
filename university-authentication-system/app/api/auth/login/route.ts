import { compare } from "bcryptjs";
import { NextResponse } from "next/server";
import { createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

type LoginInput = {
  email?: unknown;
  password?: unknown;
};

export async function POST(request: Request) {
  let input: LoginInput;
  try {
    const body: unknown = await request.json();
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return NextResponse.json({ error: "Enter valid sign-in details." }, { status: 400 });
    }
    input = body as LoginInput;
  } catch {
    return NextResponse.json({ error: "Enter valid sign-in details." }, { status: 400 });
  }
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const password = typeof input.password === "string" ? input.password : "";

  if (!email || !password) {
    return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  }

  await connectToDatabase();
  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user || !(await compare(password, user.passwordHash))) {
    return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  }

  const token = await createSessionToken({ id: user.id, role: user.role });
  const response = NextResponse.json({ role: user.role });
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}
