import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/discounts - Get all discount codes
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const code = searchParams.get('code');

    let whereClause: any = {};

    if (status === 'active') {
      whereClause.isActive = true;
      whereClause.validUntil = { gte: new Date() };
    }

    if (code) {
      whereClause.code = { equals: code, mode: 'insensitive' };
    }

    const discounts = await prisma.discountCode.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ discounts });
  } catch (error) {
    console.error('Error fetching discounts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch discount codes' },
      { status: 500 }
    );
  }
}

// POST /api/discounts - Create a new discount code
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      code,
      description,
      type,
      value,
      maxUses,
      validFrom,
      validUntil,
      isActive = true,
      applicableTo = [],
      minimumAmount = 0,
    } = body;

    // Validate required fields
    if (!code || !type || value === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if code already exists
    const existingDiscount = await prisma.discountCode.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (existingDiscount) {
      return NextResponse.json(
        { error: 'Discount code already exists' },
        { status: 400 }
      );
    }

    const discount = await prisma.discountCode.create({
      data: {
        code: code.toUpperCase(),
        description,
        type,
        value: parseFloat(value),
        maxUses: maxUses ? parseInt(maxUses) : null,
        validFrom: new Date(validFrom),
        validUntil: new Date(validUntil),
        isActive,
        applicableTo,
        minimumAmount: parseFloat(minimumAmount),
        usedCount: 0,
      },
    });

    return NextResponse.json({ discount }, { status: 201 });
  } catch (error) {
    console.error('Error creating discount:', error);
    return NextResponse.json(
      { error: 'Failed to create discount code' },
      { status: 500 }
    );
  }
}
