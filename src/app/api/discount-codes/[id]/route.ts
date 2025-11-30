import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const updateDiscountCodeSchema = z.object({
  type: z.enum(['PERCENTAGE', 'FIXED']).optional(),
  value: z.number().min(0).optional(),
  maxUses: z.number().optional(),
  isActive: z.boolean().optional(),
  expiresAt: z.string().optional(),
  description: z.string().optional(),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const validatedData = updateDiscountCodeSchema.parse(body);

    const updateData: any = { ...validatedData };
    if (validatedData.expiresAt) {
      updateData.expiresAt = new Date(validatedData.expiresAt);
    }

    const discountCode = await prisma.discountCode.update({
      where: { id: params.id },
      data: updateData,
    });

    return NextResponse.json({ discountCode });
  } catch (error) {
    console.error('Discount code update error:', error);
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
    await prisma.discountCode.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Discount code delete error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
