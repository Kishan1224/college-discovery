import { NextRequest, NextResponse } from 'next/server';
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { content } = body;

    if (!content || content.length < 20) {
      return NextResponse.json(
        { error: 'Answer must be at least 20 characters' },
        { status: 400 }
      );
    }

    // Check if question exists
    const question = await prisma.question.findUnique({
      where: { id: params.id }
    });

    if (!question) {
      return NextResponse.json(
        { error: 'Question not found' },
        { status: 404 }
      );
    }

    const answer = await prisma.answer.create({
      data: {
        content,
        authorId: session.user.id!,
        authorName: session.user.name || 'Anonymous',
        questionId: params.id
      }
    });

    return NextResponse.json(answer, { status: 201 });

  } catch (error) {
    console.error('Answer POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    const body = await request.json();
    const { action, answerId } = body;

    if (action === 'helpful') {
      // Increment helpful count
      const answer = await prisma.answer.update({
        where: { id: answerId },
        data: { helpful: { increment: 1 } }
      });

      return NextResponse.json(answer);
    }

    if (action === 'accept') {
      if (!session?.user) {
        return NextResponse.json(
          { error: 'Authentication required' },
          { status: 401 }
        );
      }

      // Check if user is the question author
      const question = await prisma.question.findUnique({
        where: { id: params.id },
        select: { authorId: true }
      });

      if (!question || question.authorId !== session.user.id) {
        return NextResponse.json(
          { error: 'Only question author can accept answers' },
          { status: 403 }
        );
      }

      // First, unaccept all answers for this question
      await prisma.answer.updateMany({
        where: { questionId: params.id },
        data: { isAccepted: false }
      });

      // Then accept the specified answer
      const answer = await prisma.answer.update({
        where: { id: answerId },
        data: { isAccepted: true }
      });

      return NextResponse.json(answer);
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );

  } catch (error) {
    console.error('Answer PATCH error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
