import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import type { Post } from "@/types";
import type { Metadata } from "next";

async function getPost(slug: string): Promise<Post | null> {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL}/api/posts/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    return res.json();
  } catch { return null; }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Không tìm thấy bài viết" };
  return {
    title: post.title, description: post.summary,
    openGraph: { title: post.title, description: post.summary, images: post.coverImageUrl ? [post.coverImageUrl] : [], type: "article", publishedTime: post.publishedAt ?? undefined },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const readingTime = Math.max(1, Math.ceil(post.content.replace(/<[^>]+>/g, "").split(/\s+/).length / 200));

  return (
    <div className="min-h-screen bg-white pt-28 pb-16">
      <div className="container mx-auto px-6 max-w-3xl">
        <Link href="/blog"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-600 text-xs font-mono uppercase tracking-wider mb-10 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} /> Blog
        </Link>

        {post.coverImageUrl && (
          <div className="relative aspect-video rounded-xl overflow-hidden mb-10 border border-slate-200">
            <Image src={post.coverImageUrl} alt={post.title} fill className="object-cover" />
          </div>
        )}

        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {post.tags.map((tag) => (
              <span key={tag} className="px-2 py-0.5 border border-blue-200 bg-blue-50 text-blue-700 text-xs font-mono uppercase rounded">
                {tag}
              </span>
            ))}
          </div>
        )}

        <h1 className="text-2xl md:text-3xl font-bold font-heading text-slate-900 leading-tight mb-5">
          {post.title}
        </h1>

        <div className="flex items-center gap-5 text-slate-400 text-xs font-mono mb-8 pb-8 border-b border-slate-100">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
            {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("vi-VN", { year: "numeric", month: "long", day: "numeric" }) : ""}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" strokeWidth={1.5} /> {readingTime} phút đọc
          </span>
          <span className="text-slate-400">{post.authorName}</span>
        </div>

        <article className="prose-clean" dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>
    </div>
  );
}
