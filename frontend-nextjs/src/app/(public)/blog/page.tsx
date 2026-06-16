import Image from "next/image";
import Link from "next/link";
import { Clock, Calendar } from "lucide-react";
import type { Post } from "@/types";

function readingTime(content: string) {
  return Math.max(1, Math.ceil(content.replace(/<[^>]+>/g, "").split(/\s+/).length / 200));
}

async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL}/api/posts?published=true`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return res.json();
  } catch { return []; }
}

export const metadata = { title: "Blog & Kiến Thức — Smart Fountain" };

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-white pt-28 pb-16">
      <div className="container mx-auto px-6">
        <div className="mb-14">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm text-gray-600 ring-1 ring-gray-900/10 mb-4">Blog &amp; Kiến Thức</div>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Xu hướng &amp; kinh nghiệm thực tế
          </h1>
          <p className="text-gray-500 text-base mt-3 max-w-xl leading-relaxed">
            Những bài viết chuyên sâu về thiết kế nhạc nước, công nghệ LED, bảo trì và xu hướng mới nhất.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-24 ring-1 ring-gray-200 rounded-2xl bg-gray-50">
            <div className="w-12 h-12 rounded-full ring-1 ring-gray-200 bg-white flex items-center justify-center mx-auto mb-4 shadow-sm">
              <span className="text-gray-400 text-xs">—</span>
            </div>
            <p className="text-gray-500 text-sm font-medium">Chưa có bài viết nào</p>
            <p className="text-gray-400 text-xs mt-1">Hãy quay lại sớm</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                <article className="h-full rounded-2xl ring-1 ring-gray-200 bg-white overflow-hidden hover:ring-blue-300 hover:shadow-md transition-all duration-200">
                  {post.coverImageUrl && (
                    <div className="relative aspect-video overflow-hidden bg-slate-100">
                      <Image src={post.coverImageUrl} alt={post.title} fill
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-5">
                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="px-2 py-0.5 rounded-full ring-1 ring-blue-200 bg-blue-50 text-blue-700 text-xs font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <h2 className="text-gray-900 font-semibold leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors text-sm">
                      {post.title}
                    </h2>
                    <p className="text-slate-500 text-xs mt-2 line-clamp-2 leading-relaxed">{post.summary}</p>
                    <div className="flex items-center gap-4 mt-4 text-slate-400 text-xs font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" strokeWidth={1.5} />
                        {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("vi-VN") : ""}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" strokeWidth={1.5} />
                        {readingTime(post.content)} phút
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
