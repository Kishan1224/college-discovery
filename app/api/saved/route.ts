import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic'
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const saved = await prisma.savedCollege.findMany({ where: { userId: user.id }, include: { college: true }, orderBy: { createdAt: "desc" } });
    return NextResponse.json({ saved });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { collegeId } = await req.json();
    if (!collegeId) return NextResponse.json({ error: "collegeId required" }, { status: 400 });
    const existing = await prisma.savedCollege.findUnique({ where: { userId_collegeId: { userId: user.id, collegeId } } });
    if (existing) {
      await prisma.savedCollege.delete({ where: { userId_collegeId: { userId: user.id, collegeId } } });
      return NextResponse.json({ saved: false, message: "Removed from saved" });
    }
    await prisma.savedCollege.create({ data: { userId: user.id, collegeId } });
    return NextResponse.json({ saved: true, message: "Added to saved" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
