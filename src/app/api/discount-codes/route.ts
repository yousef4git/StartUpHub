import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const createDiscountCodeSchema = z.object({
  code: z.string().min(1),
  type: z.enum(['PERCENTAGE', 'FIXED']),
  value: z.number().min(0),
  maxUses: z.number().optional(),
  validUntil: z.string().optional(),
  description: z.string().optional(),
});

const updateDiscountCodeSchema = z.object({
  type: z.enum(['PERCENTAGE', 'FIXED']).optional(),
  value: z.number().min(0).optional(),
  maxUses: z.number().optional(),
  isActive: z.boolean().optional(),
  validUntil: z.string().optional(),
  description: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = createDiscountCodeSchema.parse(body);

    // Check if code already exists
    const existingCode = await prisma.discountCode.findUnique({
      where: { code: validatedData.code },
    });

    if (existingCode) {
      return NextResponse.json({ error: 'Discount code already exists' }, { status: 400 });
    }

    const discountCode = await prisma.discountCode.create({
      data: {
        code: validatedData.code,
        type: validatedData.type,
        value: validatedData.value,
        maxUses: validatedData.maxUses,
        validUntil: validatedData.validUntil ? new Date(validatedData.validUntil) : null,
        description: validatedData.description,
      },
    });

    return NextResponse.json({ discountCode });
  } catch (error) {
    console.error('Discount code creation error:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const discountCodes = await prisma.discountCode.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ discountCodes });
  } catch (error) {
    console.error('Discount codes fetch error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
