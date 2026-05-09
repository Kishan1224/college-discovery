import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const question = await prisma.question.findUnique({
      where: { id: params.id },
      include: {
        college: {
          select: {
            name: true,
            slug: true
          }
        },
        answers: {
          orderBy: [
            { isAccepted: 'desc' },
            { createdAt: 'asc' }
          ]
        }
      }
    });

    if (!question) {
      return NextResponse.json(
        { error: 'Question not found' },
        { status: 404 }
      );
    }

    // Increment view count
    await prisma.question.update({
      where: { id: params.id },
      data: { views: { increment: 1 } }
    });

    return NextResponse.json(question);

  } catch (error) {
    console.error('Question GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
