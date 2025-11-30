import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const createReviewSchema = z.object({
  eventId: z.string(),
  userName: z.string().min(1),
  userEmail: z.string().email(),
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = createReviewSchema.parse(body);

    // Check if user already reviewed this event
    const existingReview = await prisma.review.findFirst({
      where: {
        eventId: validatedData.eventId,
        userEmail: validatedData.userEmail,
      },
    });

    if (existingReview) {
      return NextResponse.json({ error: 'You have already reviewed this event' }, { status: 400 });
    }

    const review = await prisma.review.create({
      data: validatedData,
    });

    return NextResponse.json({ review });
  } catch (error) {
    console.error('Review creation error:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get('eventId');
    const visibleOnly = searchParams.get('visibleOnly') === 'true';

    const reviews = await prisma.review.findMany({
      where: {
        ...(eventId && { eventId }),
        ...(visibleOnly && { isVisible: true }),
      },
      include: {
        event: {
          select: {
            title_ar: true,
            title_en: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ reviews });
  } catch (error) {
    console.error('Reviews fetch error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
