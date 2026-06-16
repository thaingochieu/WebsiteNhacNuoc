import { NextRequest, NextResponse } from "next/server";
import { prisma, withTimeout } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SEED_TEMPLATES } from "@/lib/seed-data";

export async function GET() {
  try {
    const templates = await withTimeout(
      prisma.designTemplate.findMany({
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
      })
    );
    return NextResponse.json(templates);
  } catch {
    return NextResponse.json(SEED_TEMPLATES);
  }
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const template = await prisma.designTemplate.create({ data: body });
  return NextResponse.json(template, { status: 201 });
}

