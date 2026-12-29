"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type AuthFormProps = { mode: "login" | "register" };

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isRegister = mode === "register";
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setPending(true);
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { error?: string; role?: string; message?: string };
      if (!response.ok) {
        setError(result.error ?? "We couldn’t complete that request. Please try again.");
        return;
      }
      if (isRegister) {
        setSuccess(result.message ?? "Your student account is ready. You can now log in.");
      } else if (result.role === "admin" || result.role === "teacher" || result.role === "student") {
        router.push(`/dashboard/${result.role}`);
      } else {
        setError("Your account role could not be verified.");
      }
      router.refresh();
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="auth-card">
      <div className="auth-heading">
        <div className="auth-icon" aria-hidden="true">{isRegister ? "✳" : "↗"}</div>
        <span className="eyebrow">{isRegister ? "YOUR NEXT CHAPTER" : "WELCOME BACK"}</span>
        <h1>{isRegister ? "Find your place." : "Good to have you back."}</h1>
        <p>
          {isRegister
            ? "Create your student account and get connected to campus."
            : "Sign in to your Northstar University account."}
        </p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {isRegister && (
          <label className="field">
            <span>Full name</span>
            <input autoComplete="name" name="name" placeholder="e.g. Alex Morgan" required minLength={2} maxLength={80} />
          </label>
        )}
        <label className="field">
          <span>University email</span>
          <input autoComplete="email" name="email" type="email" placeholder="you@university.edu" required maxLength={254} />
        </label>
        <label className="field">
          <span>Password</span>
          <input autoComplete={isRegister ? "new-password" : "current-password"} name="password" type="password" placeholder={isRegister ? "At least 8 characters" : "Enter your password"} required minLength={isRegister ? 8 : undefined} maxLength={72} />
        </label>
        {error && <p className="form-message form-error" role="alert">{error}</p>}
        {success && <p className="form-message form-success" role="status">{success}</p>}
        <button className="button button-dark auth-submit" type="submit" disabled={pending}>
          {pending ? "Please wait…" : isRegister ? "Create student account" : "Sign in"}
          <span aria-hidden="true">→</span>
        </button>
      </form>

      <p className="auth-switch">
        {isRegister ? "Already part of Northstar?" : "New to Northstar?"}{" "}
        <Link href={isRegister ? "/login" : "/register"}>
          {isRegister ? "Log in" : "Create a student account"}
        </Link>
      </p>
      <div className="auth-security"><span aria-hidden="true">◇</span> Your account is protected with secure sign-in.</div>
    </section>
  );
}
