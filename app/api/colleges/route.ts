import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic'
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") ?? "";
    const state = searchParams.get("state") ?? undefined;
    const type = searchParams.get("type") ?? undefined;
    const minFees = Number(searchParams.get("minFees") ?? 0);
    const maxFees = Number(searchParams.get("maxFees") ?? 2000000);
    const accreditation = searchParams.get("accreditation") ?? undefined;
    const minRating = Number(searchParams.get("minRating") ?? 0);
    const sortBy = searchParams.get("sortBy") ?? "relevance";
    const page = Number(searchParams.get("page") ?? 1);
    const limit = Number(searchParams.get("limit") ?? 12);

    const where = {
      AND: [
        search
          ? {
              OR: [
                { name: { contains: search, mode: "insensitive" as const } },
                { city: { contains: search, mode: "insensitive" as const } },
                { state: { contains: search, mode: "insensitive" as const } },
                { courses: { some: { name: { contains: search, mode: "insensitive" as const } } } },
              ],
            }
          : {},
        state ? { state } : {},
        type ? { type: { contains: type, mode: "insensitive" as const } } : {},
        accreditation ? { accreditation } : {},
        { annualFees: { gte: minFees, lte: maxFees } },
        { rating: { gte: minRating } },
      ],
    };

    const orderBy = sortBy === "rating" ? { rating: "desc" as const } : sortBy === "fees_asc" ? { annualFees: "asc" as const } : sortBy === "fees_desc" ? { annualFees: "desc" as const } : sortBy === "placement" ? { placementPercent: "desc" as const } : { ranking: "asc" as const };

    const [colleges, total] = await Promise.all([
      prisma.college.findMany({ where, orderBy, skip: (page - 1) * limit, take: limit, select: { id:true,name:true,slug:true,shortName:true,city:true,state:true,imageUrl:true,accreditation:true,rating:true,totalReviews:true,annualFees:true,placementPercent:true,avgPackage:true,ranking:true,courses:{select:{id:true,name:true},take:4} } }),
      prisma.college.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);
    return NextResponse.json({ colleges, total, page, totalPages, hasNext: page < totalPages, hasPrev: page > 1 });
  } catch {
    return NextResponse.json({ error: "Failed to fetch colleges" }, { status: 500 });
  }
}
