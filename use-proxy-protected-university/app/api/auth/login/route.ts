import { NextResponse } from "next/server";
import {
  createSessionToken,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  type SessionUser,
} from "@/lib/session-token";

type LoginInput = {
  email?: unknown;
  password?: unknown;
};

function getAccounts() {
  const development = process.env.NODE_ENV !== "production";

  return [
    {
      email: process.env.ADMIN_EMAIL ?? (development ? "admin@university.edu" : ""),
      password: process.env.ADMIN_PASSWORD ?? (development ? "Admin123!" : ""),
      role: "admin" as const,
    },
    {
      email: process.env.STUDENT_EMAIL ?? (development ? "student@university.edu" : ""),
      password: process.env.STUDENT_PASSWORD ?? (development ? "Student123!" : ""),
      role: "student" as const,
    },
  ].filter((account) => account.email && account.password);
}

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

  const account = getAccounts().find(
    (candidate) =>
      candidate.email.trim().toLowerCase() === email && candidate.password === password,
  );
  if (!account) {
    return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  }

  const user: SessionUser = {
    id: email,
    email,
    role: account.role,
  };
  const response = NextResponse.json({ role: user.role });
  response.cookies.set(SESSION_COOKIE, createSessionToken(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}
