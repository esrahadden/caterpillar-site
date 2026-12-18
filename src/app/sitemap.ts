import type { MetadataRoute } from 'next';

const BASE = 'https://www.caterpillar-consulting.ai';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE}/guides`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/findings`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/findings/model-scores`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/findings/surgeon-riddle`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/findings/privacy-section-study`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/findings/offer-test`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/findings/harness-scores`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/prompts`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/connect`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${BASE}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
