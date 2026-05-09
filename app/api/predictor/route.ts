import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const exam = searchParams.get('exam');
    const rank = parseInt(searchParams.get('rank') || '0');
    const category = searchParams.get('category') || 'General';

    if (!exam || !rank || rank <= 0) {
      return NextResponse.json(
        { error: 'Exam and rank are required' },
        { status: 400 }
      );
    }

    const rankTiers: Record<string, { tier1: number; tier2: number; tier3: number }> = {
      'JEE Main': { tier1: 1000, tier2: 10000, tier3: 100000 },
      'JEE Advanced': { tier1: 500, tier2: 2000, tier3: 10000 },
      'BITSAT': { tier1: 100, tier2: 200, tier3: 350 },
      'VITEEE': { tier1: 5000, tier2: 20000, tier3: 60000 },
      'SRMJEEE': { tier1: 1000, tier2: 10000, tier3: 50000 },
      'MHT-CET': { tier1: 1000, tier2: 10000, tier3: 50000 },
      'AP EAPCET': { tier1: 1000, tier2: 10000, tier3: 80000 },
      'TS EAPCET': { tier1: 1000, tier2: 10000, tier3: 80000 },
    };

    const tiers = rankTiers[exam];
    if (!tiers) {
      return NextResponse.json(
        { error: 'Invalid exam' },
        { status: 400 }
      );
    }

    let minRating = 0;
    if (rank <= tiers.tier1) {
      minRating = 4.2;
    } else if (rank <= tiers.tier2) {
      minRating = 3.7;
    } else if (rank <= tiers.tier3) {
      minRating = 3.2;
    } else {
      return NextResponse.json({
        message: 'Your rank is too high for the available colleges',
        colleges: []
      });
    }

    const colleges = await prisma.college.findMany({
      where: {
        rating: { gte: minRating }
      },
      select: {
        id: true,
        name: true,
        slug: true,
        shortName: true,
        location: true,
        city: true,
        state: true,
        type: true,
        rating: true,
        annualFees: true,
        placementPercent: true,
        avgPackage: true,
        highestPackage: true,
        imageUrl: true,
        ranking: true
      },
      orderBy: {
        placementPercent: 'desc'
      },
      take: 12
    });

    const collegesWithChance = colleges.map(college => {
      let chance: 'High' | 'Moderate' | 'Low' = 'Low';
      if (rank <= tiers.tier1 * 0.5) {
        chance = 'High';
      } else if (rank <= tiers.tier2) {
        chance = 'Moderate';
      }
      
      return {
        ...college,
        chance
      };
    });

    return NextResponse.json({
      colleges: collegesWithChance,
      exam,
      rank,
      category,
      tier: rank <= tiers.tier1 ? 'tier1' : rank <= tiers.tier2 ? 'tier2' : 'tier3'
    });

  } catch (error) {
    console.error('Predictor API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
