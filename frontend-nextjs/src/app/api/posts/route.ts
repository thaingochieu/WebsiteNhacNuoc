import { NextRequest, NextResponse } from "next/server";
import { prisma, withTimeout } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SEED_POSTS } from "@/lib/seed-data";

export async function GET(req: NextRequest) {
  const onlyPublished = req.nextUrl.searchParams.get("published") === "true";
  try {
    const posts = await withTimeout(
      prisma.post.findMany({
        where: onlyPublished ? { isPublished: true } : undefined,
        orderBy: { publishedAt: "desc" },
        select: {
          id: true, title: true, slug: true, summary: true,
          content: true, coverImageUrl: true, tags: true, authorName: true,
          isPublished: true, publishedAt: true, createdAt: true, updatedAt: true,
        },
      })
    );
    return NextResponse.json(posts);
  } catch {
    const posts = SEED_POSTS.filter(p => !onlyPublished || p.isPublished);
    return NextResponse.json(posts);
  }
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  if (body.isPublished && !body.publishedAt) body.publishedAt = new Date().toISOString();
  const post = await prisma.post.create({ data: body });
  return NextResponse.json(post, { status: 201 });
}

