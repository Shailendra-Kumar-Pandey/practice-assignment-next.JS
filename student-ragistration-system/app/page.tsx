import { AuthForms } from "@/components/auth-forms";
import Link from "next/link";

const highlights = [
  { number: "01", label: "Find your direction" },
  { number: "02", label: "Learn by doing" },
  { number: "03", label: "Build what’s next" },
];

export default function Home() {
  return (
    <main className="portal">
      <section className="welcome-panel" aria-label="Welcome to Northstar">
        <Link className="brand" href="/" aria-label="Northstar home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>northstar<span className="brand-dot">.</span></span>
        </Link>

        <div className="welcome-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT CHAPTER STARTS HERE</p>
          <h1>Make room<br />for <em>what’s next.</em></h1>
          <p className="welcome-description">
            A great education doesn’t just teach you more. It helps you discover
            what you can do with it.
          </p>
          <div className="highlights">
            {highlights.map((item) => (
              <div className="highlight" key={item.number}>
                <span>{item.number}</span>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="campus-note">
          <span className="campus-note-icon" aria-hidden="true">✳</span>
          <p>Curiosity looks good<br />on you.</p>
        </div>
        <p className="panel-footer">A place to begin. A future to make.</p>
      </section>

      <section className="form-panel" aria-label="Student account">
        <AuthForms />
        <p className="form-footer">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>
      </section>
    </main>
  );
}
