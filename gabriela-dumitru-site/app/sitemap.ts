import { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BUSINESS_INFO.url;
  const now = new Date();
  const pages = [
    { url: "/", priority: 1.0, changeFrequency: "monthly" as const },
    { url: "/despre", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/servicii", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/recenzii", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/ce-sa-astepti", priority: 0.6, changeFrequency: "yearly" as const },
    { url: "/termeni", priority: 0.3, changeFrequency: "yearly" as const },
    { url: "/politica-confidentialitate", priority: 0.3, changeFrequency: "yearly" as const }
  ];
  return pages.map((p) => ({
    url: `${base}${p.url}`,
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority
  }));
}
