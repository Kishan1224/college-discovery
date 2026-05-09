import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from "@/lib/auth";

export const dynamic = 'force-dynamic'
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const filter = searchParams.get('filter') || 'all';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = 10;
    const skip = (page - 1) * limit;

    const where: any = {
      OR: [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } }
      ]
    };

    if (filter === 'unanswered') {
      where.answers = { none: {} };
    } else if (filter === 'most-viewed') {
      // We'll sort by views later
    }

    const questions = await prisma.question.findMany({
      where,
      include: {
        college: {
          select: {
            name: true,
            slug: true
          }
        },
        _count: {
          select: {
            answers: true
          }
        }
      },
      orderBy: filter === 'most-viewed' 
        ? { views: 'desc' }
        : { createdAt: 'desc' },
      skip,
      take: limit
    });

    const total = await prisma.question.count({ where });

    return NextResponse.json({
      questions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Questions GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { title, content, collegeId } = body;

    if (!title || title.length < 10 || title.length > 150) {
      return NextResponse.json(
        { error: 'Title must be between 10 and 150 characters' },
        { status: 400 }
      );
    }

    if (!content || content.length < 20) {
      return NextResponse.json(
        { error: 'Content must be at least 20 characters' },
        { status: 400 }
      );
    }

    const question = await prisma.question.create({
      data: {
        title,
        content,
        authorId: session.user.id!,
        authorName: session.user.name || 'Anonymous',
        collegeId: collegeId || null
      },
      include: {
        college: {
          select: {
            name: true,
            slug: true
          }
        }
      }
    });

    return NextResponse.json(question, { status: 201 });

  } catch (error) {
    console.error('Questions POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
