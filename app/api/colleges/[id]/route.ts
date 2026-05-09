import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic'
export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  try {
    const college = await prisma.college.findFirst({ where: { OR: [{ id: params.id }, { slug: params.id }] }, include: { courses: true, reviews: true } });
    if (!college) return NextResponse.json({ error: "College not found" }, { status: 404 });
    return NextResponse.json(college);
  } catch {
    return NextResponse.json({ error: "Failed to fetch college" }, { status: 500 });
  }
}
