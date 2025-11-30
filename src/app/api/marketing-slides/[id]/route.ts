import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const updateMarketingSlideSchema = z.object({
  type: z.enum(['PARTNER', 'ACCELERATOR', 'SUCCESS_STORY', 'ANNOUNCEMENT']).optional(),
  title_ar: z.string().min(1).optional(),
  title_en: z.string().min(1).optional(),
  description_ar: z.string().optional(),
  description_en: z.string().optional(),
  imageUrl: z.string().optional(),
  linkUrl: z.string().optional(),
  sortOrder: z.number().optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const validatedData = updateMarketingSlideSchema.parse(body);

    const marketingSlide = await prisma.marketingSlide.update({
      where: { id: params.id },
      data: validatedData,
    });

    return NextResponse.json({ marketingSlide });
  } catch (error) {
    console.error('Marketing slide update error:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.marketingSlide.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Marketing slide delete error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
