
import type { MetadataRoute } from "next";

const experiences = [
  "hands-on-farming",
  "food-and-culture",
  "stays-and-trails",
  "cable-car",
  "fish-therapy",
  "royal-courtyard",
  "yoga-and-ayurveda",
  "kayaking-boats",
  "night-camps",
  "yaga-and-festivals",
  "natural-water-pools",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://rajanganaya-tourism-psi.vercel.app";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...experiences.map((slug) => ({
      url: `${baseUrl}/experiences/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
