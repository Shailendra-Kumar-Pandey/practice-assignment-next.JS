export default function StudentsLoading() {
  return (
    <main className="page-shell" aria-busy="true" aria-live="polite">
      <header className="topbar">
        <span className="brand">
          <span className="brand-mark" aria-hidden="true">
            SD
          </span>
          <span>Student Directory</span>
        </span>
        <span className="topbar-label">Campus workspace</span>
      </header>
      <section className="intro">
        <p className="eyebrow">People &amp; community</p>
        <h1>Students</h1>
      </section>
      <p className="state-message">Loading students and teachers...</p>
    </main>
  );
}
