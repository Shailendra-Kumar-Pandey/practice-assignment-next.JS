import Link from "next/link";

const highlights = [
  {
    number: "01",
    title: "One secure sign-in",
    description:
      "A simple entry point for your university community, backed by protected sessions.",
  },
  {
    number: "02",
    title: "The right access",
    description:
      "Dedicated spaces for students, teachers, and administrators, with permissions checked on the server.",
  },
  {
    number: "03",
    title: "Built for campus",
    description:
      "Keep your academic work and campus resources organized in one trusted place.",
  },
];

export default function Home() {
  return (
    <main className="landing">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Northstar University home">
          <span className="brand-mark">N</span>
          <span>Northstar<span className="brand-light"> University</span></span>
        </Link>
        <nav className="topbar-actions" aria-label="Main navigation">
          <Link className="nav-login" href="/login">Log in</Link>
          <Link className="button button-dark button-small" href="/register">
            Join the university <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> YOUR CAMPUS, CONNECTED</div>
          <h1>Everything starts<br />with <span>belonging.</span></h1>
          <p className="hero-description">
            Your university home for learning, teaching, and leading. Sign in
            securely and get to the work that matters.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/login">
              Access your account <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-outline" href="/register">
              Create a student account
            </Link>
          </div>
          <div className="hero-note">
            <span className="avatar-stack" aria-hidden="true">
              <i>J</i><i>M</i><i>A</i>
            </span>
            <span>One community. Three ways to make an impact.</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of a university campus">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-building">
            <div className="building-roof" />
            <div className="building-body">
              <span /><span /><span /><span /><span />
            </div>
            <div className="building-steps" />
          </div>
          <div className="art-ground" />
          <div className="art-label label-top"><b>01</b><span>LEARN<br />TOGETHER</span></div>
          <div className="art-label label-bottom"><span>EST. FOR<br />WHAT&apos;S NEXT</span><b>✳</b></div>
        </div>
      </section>

      <section className="feature-strip" aria-label="Platform benefits">
        {highlights.map((item) => (
          <article className="feature" key={item.number}>
            <span className="feature-number">{item.number}</span>
            <div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </section>

      <footer className="landing-footer">
        <span>© 2026 Northstar University</span>
        <span>Curiosity takes us further.</span>
      </footer>
    </main>
  );
}
