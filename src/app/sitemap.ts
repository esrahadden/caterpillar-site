import type { MetadataRoute } from 'next';

const BASE = 'https://www.caterpillar-consulting.ai';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE}/guides`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/findings`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/prompts`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/connect`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${BASE}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
