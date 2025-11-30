import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const createMarketingSlideSchema = z.object({
  type: z.enum(['PARTNER', 'ACCELERATOR', 'SUCCESS_STORY', 'ANNOUNCEMENT']),
  title_ar: z.string().min(1),
  title_en: z.string().min(1),
  description_ar: z.string().optional(),
  description_en: z.string().optional(),
  imageUrl: z.string().optional(),
  linkUrl: z.string().optional(),
  sortOrder: z.number().default(0),
  isActive: z.boolean().default(true),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = createMarketingSlideSchema.parse(body);

    const marketingSlide = await prisma.marketingSlide.create({
      data: validatedData,
    });

    return NextResponse.json({ marketingSlide });
  } catch (error) {
    console.error('Marketing slide creation error:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const activeOnly = searchParams.get('activeOnly') === 'true';

    const marketingSlides = await prisma.marketingSlide.findMany({
      where: activeOnly ? { isActive: true } : {},
      orderBy: { sortOrder: 'asc' },
    });

    return NextResponse.json({ marketingSlides });
  } catch (error) {
    console.error('Marketing slides fetch error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
