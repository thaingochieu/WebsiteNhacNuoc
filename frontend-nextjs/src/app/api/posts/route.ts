import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const onlyPublished = req.nextUrl.searchParams.get("published") === "true";
  const posts = await prisma.post.findMany({
    where: onlyPublished ? { isPublished: true } : undefined,
    orderBy: { publishedAt: "desc" },
    select: {
      id: true, title: true, slug: true, summary: true,
      coverImageUrl: true, tags: true, authorName: true,
      isPublished: true, publishedAt: true, createdAt: true, updatedAt: true,
    },
  });
  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  if (body.isPublished && !body.publishedAt) body.publishedAt = new Date().toISOString();
  const post = await prisma.post.create({ data: body });
  return NextResponse.json(post, { status: 201 });
}

