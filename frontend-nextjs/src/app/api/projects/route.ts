import { NextRequest, NextResponse } from "next/server";
import { prisma, withTimeout } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SEED_PROJECTS } from "@/lib/seed-data";

export async function GET() {
  try {
    const projects = await withTimeout(
      prisma.project.findMany({ orderBy: { createdAt: "desc" } })
    );
    return NextResponse.json(projects);
  } catch {
    return NextResponse.json(SEED_PROJECTS);
  }
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const project = await prisma.project.create({ data: body });
  return NextResponse.json(project, { status: 201 });
}

