"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  loginSchema,
  registrationSchema,
  type LoginFormValues,
  type RegistrationFormValues,
} from "@/lib/validation";
import { loginAction, registerStudentAction } from "@/app/actions";

const courses = [
  "Computer Science",
  "Data Science",
  "Business Administration",
  "Graphic Design",
  "Cybersecurity",
];

type FormNotice = { type: "success" | "error"; message: string };

export function AuthForms() {
  const [mode, setMode] = useState<"register" | "login">("register");
  const [notice, setNotice] = useState<FormNotice | null>(null);

  function changeMode(nextMode: "register" | "login") {
    setMode(nextMode);
    setNotice(null);
  }

  return (
    <div className="auth-card">
      <div className="form-topline">
        <span className="form-kicker">{mode === "register" ? "STUDENT REGISTRATION" : "STUDENT PORTAL"}</span>
        <span className="secure-label"><span aria-hidden="true">●</span> SECURE PORTAL</span>
      </div>

      <div className="form-heading">
        <h2>{mode === "register" ? "Your story starts here." : "Welcome back."}</h2>
        <p>
          {mode === "register"
            ? "Create your account and take the first step."
            : "Sign in to pick up where you left off."}
        </p>
      </div>

      <div className="mode-switch" role="tablist" aria-label="Account action">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "register"}
          className={mode === "register" ? "mode-tab active" : "mode-tab"}
          onClick={() => changeMode("register")}
        >
          Create account
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "login"}
          className={mode === "login" ? "mode-tab active" : "mode-tab"}
          onClick={() => changeMode("login")}
        >
          Sign in
        </button>
      </div>

      {notice && (
        <p className={`form-notice ${notice.type}`} role="status" aria-live="polite">
          <span aria-hidden="true">{notice.type === "success" ? "✓" : "!"}</span>
          {notice.message}
        </p>
      )}

      {mode === "register" ? (
        <RegistrationForm setNotice={setNotice} />
      ) : (
        <LoginForm setNotice={setNotice} />
      )}
    </div>
  );
}

function RegistrationForm({ setNotice }: { setNotice: (notice: FormNotice | null) => void }) {
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    mode: "onBlur",
  });

  async function submit(values: RegistrationFormValues) {
    setNotice(null);
    clearErrors();
    try {
      const result = await registerStudentAction(values);
      if (!result.success) {
        Object.entries(result.fieldErrors ?? {}).forEach(([field, message]) => {
          if (message) {
            setError(field as keyof RegistrationFormValues, { type: "server", message });
          }
        });
        setNotice({ type: "error", message: result.message });
        return;
      }

      setNotice({ type: "success", message: result.message });
    } catch {
      setNotice({ type: "error", message: "We couldn’t complete your request. Please try again." });
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit(submit)} noValidate>
      <div className="field-grid">
        <div className="field full-field">
          <label htmlFor="register-name">Full name</label>
          <input id="register-name" autoComplete="name" placeholder="e.g. Alex Morgan" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "register-name-error" : undefined} {...register("name")} />
          {errors.name && <span className="field-error" id="register-name-error">{errors.name.message}</span>}
        </div>
        <div className="field full-field">
          <label htmlFor="register-email">Email address</label>
          <input id="register-email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "register-email-error" : undefined} {...register("email")} />
          {errors.email && <span className="field-error" id="register-email-error">{errors.email.message}</span>}
        </div>
        <div className="field">
          <label htmlFor="register-phone">Phone number</label>
          <input id="register-phone" type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "register-phone-error" : undefined} {...register("phone")} />
          {errors.phone && <span className="field-error" id="register-phone-error">{errors.phone.message}</span>}
        </div>
        <div className="field">
          <label htmlFor="register-course">Course of interest</label>
          <select id="register-course" defaultValue="" aria-invalid={Boolean(errors.course)} aria-describedby={errors.course ? "register-course-error" : undefined} {...register("course")}>
            <option value="" disabled>Select a course</option>
            {courses.map((course) => <option key={course} value={course}>{course}</option>)}
          </select>
          {errors.course && <span className="field-error" id="register-course-error">{errors.course.message}</span>}
        </div>
        <div className="field full-field">
          <label htmlFor="register-password">Password</label>
          <input id="register-password" type="password" autoComplete="new-password" placeholder="At least 8 characters" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "register-password-error" : "password-hint"} {...register("password")} />
          {errors.password
            ? <span className="field-error" id="register-password-error">{errors.password.message}</span>
            : <span className="field-hint" id="password-hint">Use 8+ characters with a letter and a number.</span>}
        </div>
      </div>

      <button className="submit-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating your account…" : "Create my account"}
        {!isSubmitting && <span aria-hidden="true">↗</span>}
      </button>
      <p className="form-assurance"><span aria-hidden="true">⌑</span> Your information is encrypted and kept private.</p>
    </form>
  );
}

function LoginForm({ setNotice }: { setNotice: (notice: FormNotice | null) => void }) {
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  async function submit(values: LoginFormValues) {
    setNotice(null);
    clearErrors();
    try {
      const result = await loginAction(values);
      if (!result.success) {
        Object.entries(result.fieldErrors ?? {}).forEach(([field, message]) => {
          if (message) setError(field as keyof LoginFormValues, { type: "server", message });
        });
        setNotice({ type: "error", message: result.message });
        return;
      }
      setNotice({ type: "success", message: result.message });
    } catch {
      setNotice({ type: "error", message: "We couldn’t complete your request. Please try again." });
    }
  }

  return (
    <form className="auth-form login-form" onSubmit={handleSubmit(submit)} noValidate>
      <div className="field">
        <label htmlFor="login-email">Email address</label>
        <input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "login-email-error" : undefined} {...register("email")} />
        {errors.email && <span className="field-error" id="login-email-error">{errors.email.message}</span>}
      </div>
      <div className="field">
        <label htmlFor="login-password">Password</label>
        <input id="login-password" type="password" autoComplete="current-password" placeholder="Enter your password" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "login-password-error" : undefined} {...register("password")} />
        {errors.password && <span className="field-error" id="login-password-error">{errors.password.message}</span>}
      </div>
      <button className="submit-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Signing you in…" : "Sign in to your account"}
        {!isSubmitting && <span aria-hidden="true">↗</span>}
      </button>
      <p className="form-assurance"><span aria-hidden="true">⌑</span> Your information is encrypted and kept private.</p>
    </form>
  );
}
