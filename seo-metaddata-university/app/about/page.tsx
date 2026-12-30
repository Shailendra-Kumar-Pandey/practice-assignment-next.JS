import type { Metadata } from "next";
import ContentPage from "@/components/content-page";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about VitricIQ University's mission, community, and commitment to practical, inclusive education.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <ContentPage eyebrow="Our university" title="Curiosity with purpose.">
      <p>
        VitricIQ University is a learning community where academic foundations
        meet real-world questions. Students and faculty work together to build
        knowledge that serves people and communities.
      </p>
      <p>
        Our programs emphasize thoughtful inquiry, collaboration, and the
        confidence to keep learning as the world changes.
      </p>
    </ContentPage>
  );
}
