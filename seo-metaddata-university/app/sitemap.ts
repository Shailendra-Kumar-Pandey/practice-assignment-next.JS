import type { MetadataRoute } from "next";
import { absoluteSiteUrl } from "@/lib/site";
import { students } from "@/lib/students";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages: MetadataRoute.Sitemap = [
    { url: absoluteSiteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteSiteUrl("/about"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteSiteUrl("/courses"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteSiteUrl("/contact"), changeFrequency: "yearly", priority: 0.5 },
  ];

  return [
    ...publicPages,
    ...students.map((student) => ({
      url: absoluteSiteUrl(`/students/${student.id}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
