import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export default function LoginPage() {
  return (
    <main className="auth-layout">
      <header className="auth-topbar">
        <Link className="brand" href="/"><span className="brand-mark">N</span><span>Northstar<span className="brand-light"> University</span></span></Link>
        <Link className="back-link" href="/">← Back to home</Link>
      </header>
      <div className="auth-content">
        <AuthForm mode="login" />
      </div>
      <footer className="auth-footer"><span>© 2026 Northstar University</span><span>Curiosity takes us further.</span></footer>
    </main>
  );
}
