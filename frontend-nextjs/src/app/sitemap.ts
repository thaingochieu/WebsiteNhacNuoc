import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/du-an`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/san-pham`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    { url: `${base}/bao-gia`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
  ];

  // Dynamic blog posts
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await fetch(`${base}/api/posts?published=true`, { cache: "no-store" });
    if (res.ok) {
      const posts = await res.json();
      blogRoutes = posts.map((p: { slug: string; updatedAt: string }) => ({
        url: `${base}/blog/${p.slug}`,
        lastModified: new Date(p.updatedAt),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));
    }
  } catch { /* no-op */ }

  return [...staticRoutes, ...blogRoutes];
}

