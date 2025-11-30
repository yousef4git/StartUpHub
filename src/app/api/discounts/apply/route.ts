import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST /api/discounts/apply - Apply a discount code (increment usage)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code } = body;

    if (!code) {
      return NextResponse.json(
        { error: 'Discount code is required' },
        { status: 400 }
      );
    }

    const discount = await prisma.discountCode.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (!discount) {
      return NextResponse.json(
        { error: 'Invalid discount code' },
        { status: 400 }
      );
    }

    // Check if discount is active
    if (!discount.isActive) {
      return NextResponse.json(
        { error: 'Discount code is inactive' },
        { status: 400 }
      );
    }

    // Check validity dates
    const now = new Date();
    if (now < discount.validFrom || now > discount.validUntil) {
      return NextResponse.json(
        { error: 'Discount code has expired' },
        { status: 400 }
      );
    }

    // Check usage limit
    if (discount.maxUses && discount.usedCount >= discount.maxUses) {
      return NextResponse.json(
        { error: 'Discount code usage limit exceeded' },
        { status: 400 }
      );
    }

    // Increment usage count
    const updatedDiscount = await prisma.discountCode.update({
      where: { id: discount.id },
      data: {
        usedCount: { increment: 1 },
      },
    });

    return NextResponse.json({
      success: true,
      discount: {
        id: updatedDiscount.id,
        code: updatedDiscount.code,
        usedCount: updatedDiscount.usedCount,
      },
    });
  } catch (error) {
    console.error('Error applying discount:', error);
    return NextResponse.json(
      { error: 'Failed to apply discount code' },
      { status: 500 }
    );
  }
}
