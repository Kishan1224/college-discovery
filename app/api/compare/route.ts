import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const idsParam = searchParams.get("ids");
    
    if (!idsParam) {
      return NextResponse.json({ colleges: [] });
    }
    
    const ids = idsParam.split(",").filter(Boolean).slice(0, 3); // Take first 3 only
    
    if (ids.length < 2) {
      return NextResponse.json({ colleges: [] });
    }

    const colleges = await prisma.college.findMany({ 
      where: { id: { in: ids } }, 
      include: { 
        courses: true,
        reviews: true
      } 
    });

    // Filter out any colleges that weren't found (graceful handling)
    const foundColleges = colleges.filter(college => ids.includes(college.id));
    
    return NextResponse.json({ colleges: foundColleges });
  } catch (error) {
    console.error('Compare API error:', error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
