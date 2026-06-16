import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// Pricing logic
function calcEstimatedCost(serviceType: string, areaSize: string): number {
  const base: Record<string, number> = {
    DEVICE_ONLY: 5_000_000,
    READY_MADE: 15_000_000,
    CUSTOM_AZ: 30_000_000,
  };
  const multiplier: Record<string, number> = {
    SMALL: 1,
    MEDIUM: 2.5,
    LARGE: 6,
  };
  return (base[serviceType] ?? 15_000_000) * (multiplier[areaSize] ?? 1);
}

// POST /api/leads — public
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, phone, location, serviceType, areaSize, note } = body;

    if (!fullName || !phone || !serviceType || !areaSize) {
      return NextResponse.json({ error: "Thiếu thông tin bắt buộc" }, { status: 400 });
    }

    const estimatedCost = calcEstimatedCost(serviceType, areaSize);

    const lead = await prisma.lead.create({
      data: { fullName, phone, location, serviceType, areaSize, estimatedCost, note },
    });

    return NextResponse.json(lead, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
  }
}

// GET /api/leads — admin only
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const status = req.nextUrl.searchParams.get("status");
  const leads = await prisma.lead.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(leads);
}

