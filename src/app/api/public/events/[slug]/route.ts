import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const event = await prisma.event.findUnique({
      where: {
        slug: params.slug,
        isPublished: true,
      },
      include: {
        rsvps: {
          where: { status: 'CONFIRMED' },
          select: { count: true },
        },
      },
    });

    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }

    const totalRSVPs = event.rsvps.reduce((sum, rsvp) => sum + rsvp.count, 0);

    return NextResponse.json({
      ...event,
      rsvps: undefined, // Don't expose RSVP details
      totalRSVPs,
      spotsLeft: event.capacity ? event.capacity - totalRSVPs : null,
    });
  } catch (error) {
    console.error('Error fetching event:', error);
    return NextResponse.json(
      { error: 'Failed to fetch event' },
      { status: 500 }
    );
  }
}

