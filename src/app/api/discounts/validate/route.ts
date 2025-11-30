import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST /api/discounts/validate - Validate a discount code
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, type, amount } = body;

    if (!code || !type) {
      return NextResponse.json(
        { error: 'Code and type are required' },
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

    // Check if applicable to this type
    if (!discount.applicableTo.includes(type)) {
      return NextResponse.json(
        { error: 'Discount code not applicable to this item' },
        { status: 400 }
      );
    }

    // Check minimum amount
    if (amount && amount < discount.minimumAmount) {
      return NextResponse.json(
        { error: `Minimum amount of ${discount.minimumAmount} required` },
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

    // Calculate discount amount
    let discountAmount = 0;
    if (discount.type === 'PERCENTAGE') {
      discountAmount = amount ? (amount * discount.value) / 100 : 0;
    } else {
      discountAmount = discount.value;
    }

    // Ensure discount doesn't exceed the total amount
    if (amount && discountAmount > amount) {
      discountAmount = amount;
    }

    return NextResponse.json({
      valid: true,
      discount: {
        id: discount.id,
        code: discount.code,
        type: discount.type,
        value: discount.value,
        discountAmount,
        description: discount.description,
      },
    });
  } catch (error) {
    console.error('Error validating discount:', error);
    return NextResponse.json(
      { error: 'Failed to validate discount code' },
      { status: 500 }
    );
  }
}
