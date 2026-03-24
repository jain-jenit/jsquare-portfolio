import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://jsquare.vercel.app";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/why-physics-changes-how-you-think`,
      lastModified: new Date("2024-03-01"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/the-art-of-asking-better-questions`,
      lastModified: new Date("2024-02-01"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/deep-work-in-the-age-of-distraction`,
      lastModified: new Date("2024-01-01"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/quantum-entanglement-explained-simply`,
      lastModified: new Date("2023-12-01"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
