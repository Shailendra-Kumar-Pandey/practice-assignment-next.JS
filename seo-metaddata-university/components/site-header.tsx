import Link from "next/link";

const links = [
  ["About", "/about"],
  ["Courses", "/courses"],
  ["Students", "/students/STU-1001"],
  ["Contact", "/contact"],
];

export default function SiteHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-5 border-b border-slate-200 pb-5">
      <Link href="/" className="text-lg font-bold tracking-tight text-blue-950">
        VitricIQ <span className="font-medium text-slate-500">University</span>
      </Link>
      <nav aria-label="Main navigation" className="flex flex-wrap gap-x-6 gap-y-2">
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
