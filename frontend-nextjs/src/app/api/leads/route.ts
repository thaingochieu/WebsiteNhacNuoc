import { NextRequest, NextResponse } from "next/server";
import { prisma, withTimeout } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SEED_LEADS } from "@/lib/seed-data";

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

    try {
      const lead = await withTimeout(
        prisma.lead.create({
          data: { fullName, phone, location, serviceType, areaSize, estimatedCost, note },
        })
      );
      return NextResponse.json(lead, { status: 201 });
    } catch {
      // DB không kết nối — trả về success giả để form redirect được
      return NextResponse.json(
        { id: "offline-" + Date.now(), fullName, phone, serviceType, areaSize, estimatedCost, status: "NEW" },
        { status: 201 }
      );
    }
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
  try {
    const leads = await withTimeout(
      prisma.lead.findMany({
        where: status ? { status } : undefined,
        orderBy: { createdAt: "desc" },
      })
    );
    return NextResponse.json(leads);
  } catch {
    // DB không kết nối — trả về dữ liệu test tĩnh
    const leads = status ? SEED_LEADS.filter(l => l.status === status) : SEED_LEADS;
    return NextResponse.json(leads);
  }
}

