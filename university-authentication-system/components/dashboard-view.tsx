"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type DashboardRole = "admin" | "teacher" | "student";
type DashboardData = {
  user: { name: string; email: string; role: DashboardRole };
  description: string;
};

const roleDetails: Record<DashboardRole, { label: string; greeting: string; mark: string }> = {
  admin: { label: "Administration", greeting: "Your campus, at a glance.", mark: "A" },
  teacher: { label: "Faculty", greeting: "Make every class count.", mark: "T" },
  student: { label: "Student space", greeting: "A little progress adds up.", mark: "S" },
};

export function DashboardView({ role }: { role: DashboardRole }) {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/dashboard/${role}`)
      .then(async (response) => {
        if (response.status === 401) {
          router.replace("/login");
          return null;
        }
        if (response.status === 403) {
          const me = await fetch("/api/auth/me");
          if (me.ok) {
            const result = (await me.json()) as { user?: { role?: DashboardRole } };
            const actualRole = result.user?.role;
            if (actualRole) router.replace(`/dashboard/${actualRole}`);
            else router.replace("/login");
          } else {
            router.replace("/login");
          }
          return null;
        }
        if (!response.ok) throw new Error("This dashboard could not be loaded.");
        return (await response.json()) as DashboardData;
      })
      .then((result) => {
        if (result) setData(result);
      })
      .catch(() => setError("We couldn’t load your dashboard. Please refresh the page."));
  }, [role, router]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  if (error) return <main className="dashboard-loading"><p role="alert">{error}</p><Link href="/login">Return to sign in</Link></main>;
  if (!data) {
    return <main className="dashboard-loading"><span className="loading-mark">N</span><p>Opening your campus space…</p></main>;
  }

  const details = roleDetails[role];
  return (
    <main className="dashboard">
      <aside className="dashboard-sidebar">
        <Link className="brand" href="/">
          <span className="brand-mark">N</span>
          <span>Northstar<span className="brand-light"> University</span></span>
        </Link>
        <div className="sidebar-label">YOUR CAMPUS</div>
        <div className="sidebar-link active"><span className="sidebar-symbol">⌂</span> Overview</div>
        <div className="sidebar-card">
          <span className="card-spark">✳</span>
          <p>Good things grow<br />from small steps.</p>
          <span className="card-caption">NORTHSTAR NOTE NO. 01</span>
        </div>
        <div className="sidebar-profile">
          <div className="profile-avatar">{details.mark}</div>
          <div className="profile-text"><strong>{data.user.name}</strong><span>{details.label}</span></div>
          <button className="logout-button" onClick={logout} aria-label="Log out" title="Log out">↗</button>
        </div>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="breadcrumb">Campus <span>/</span> {details.label}</div>
          <div className="account-chip"><span className="status-dot" /> Secure session</div>
        </header>
        <div className="dashboard-content">
          <div className="dashboard-eyebrow"><span className="status-dot" /> NORTHSTAR UNIVERSITY · {details.label.toUpperCase()}</div>
          <h1>{details.greeting}</h1>
          <p className="dashboard-description">{data.description}</p>
          <section className="welcome-panel">
            <div className="welcome-copy">
              <span className="panel-kicker">YOUR SPACE, YOUR PACE</span>
              <h2>Welcome in, {data.user.name.split(" ")[0]}.</h2>
              <p>Your Northstar account is ready. This is your home base for the university experience.</p>
              <span className="panel-email">{data.user.email}</span>
            </div>
            <div className="welcome-graphic" aria-hidden="true">
              <div className="graphic-sun" />
              <div className="graphic-ring ring-a" />
              <div className="graphic-ring ring-b" />
              <span className="graphic-star">✳</span>
              <span className="graphic-word">KEEP<br />GOING</span>
            </div>
          </section>
          <div className="dashboard-lower">
            <div className="lower-card">
              <span className="lower-icon">↗</span>
              <div><strong>All set for today</strong><p>You’re signed in with the right permissions for your role.</p></div>
            </div>
            <div className="lower-card">
              <span className="lower-icon lower-icon-warm">✳</span>
              <div><strong>Stay curious</strong><p>Your next step is waiting whenever you are.</p></div>
            </div>
          </div>
          <footer className="dashboard-footer">NORTHSTAR UNIVERSITY <span>© 2026</span></footer>
        </div>
      </section>
    </main>
  );
}
