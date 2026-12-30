import type { Metadata } from "next";
import ContentPage from "@/components/content-page";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Explore undergraduate programs in computer science, environmental studies, and business at VitricIQ University.",
  alternates: { canonical: "/courses" },
};

const courses = [
  ["Computer Science", "Build foundations in software, systems, and responsible technology."],
  ["Environmental Studies", "Explore climate, ecosystems, and sustainable communities."],
  ["Business Administration", "Develop skills in strategy, leadership, and entrepreneurship."],
];

export default function CoursesPage() {
  return (
    <ContentPage eyebrow="Find your direction" title="Programs built for discovery.">
      <p>
        Our interdisciplinary programs pair academic depth with projects that
        connect learning to the wider world.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {courses.map(([name, description]) => (
          <section key={name} className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-950">{name}</h2>
            <p className="mt-2 text-sm leading-6">{description}</p>
          </section>
        ))}
      </div>
    </ContentPage>
  );
}
