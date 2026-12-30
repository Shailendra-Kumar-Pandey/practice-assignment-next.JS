import type { Metadata } from "next";
import ContentPage from "@/components/content-page";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact VitricIQ University for admissions, student services, campus information, and general enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <ContentPage eyebrow="Get in touch" title="We&apos;re here to help.">
      <p>
        The university information team can help you find the right office,
        understand campus services, or connect with an academic department.
      </p>
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="font-semibold text-slate-900">Information desk</p>
        <p className="mt-2">Email: hello@vitriciq.example</p>
        <p>Phone: +1 (555) 010-2400</p>
      </div>
    </ContentPage>
  );
}
