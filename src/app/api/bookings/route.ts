import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const createBookingSchema = z.object({
  bookingType: z.enum(['MEMBERSHIP', 'OFFICE', 'ROOM']),
  membershipPlanId: z.string().optional(),
  officeId: z.string().optional(),
  roomId: z.string().optional(),
  companyName: z.string().min(1),
  companyProfile: z.string().min(1),
  contactName: z.string().min(1),
  contactEmail: z.string().email(),
  contactPhone: z.string().min(1),
  discountCode: z.string().optional(),
  finalPrice: z.number().min(0),
  notes: z.string().optional(),
  bankTransferReceipt: z.string().optional(), // Base64 encoded file
  idDocument: z.string().optional(), // Base64 encoded file
  vatCertificate: z.string().optional(), // Base64 encoded file
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = createBookingSchema.parse(body);

    // Validate that required IDs exist based on booking type
    if (validatedData.bookingType === 'MEMBERSHIP' && !validatedData.membershipPlanId) {
      return NextResponse.json({ error: 'Membership plan ID required' }, { status: 400 });
    }

    if (validatedData.bookingType === 'OFFICE' && !validatedData.officeId) {
      return NextResponse.json({ error: 'Office ID required' }, { status: 400 });
    }

    if (validatedData.bookingType === 'ROOM' && !validatedData.roomId) {
      return NextResponse.json({ error: 'Room ID required' }, { status: 400 });
    }

    // Calculate discount if code provided
    let discountAmount = 0;
    let finalDiscountCode = validatedData.discountCode;

    if (validatedData.discountCode) {
      const discount = await prisma.discountCode.findUnique({
        where: { code: validatedData.discountCode },
      });

      if (discount && discount.isActive && (!discount.validUntil || discount.validUntil > new Date())) {
        if (discount.type === 'PERCENTAGE') {
          discountAmount = (validatedData.finalPrice * discount.value) / 100;
        } else {
          discountAmount = Math.min(discount.value, validatedData.finalPrice);
        }

        // Increment usage count
        await prisma.discountCode.update({
          where: { code: validatedData.discountCode },
          data: { usedCount: { increment: 1 } },
        });
      } else {
        // Invalid discount code - ignore it
        finalDiscountCode = undefined;
      }
    }

    const finalPrice = Math.max(0, validatedData.finalPrice - discountAmount);

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        bookingType: validatedData.bookingType,
        membershipPlanId: validatedData.membershipPlanId,
        officeId: validatedData.officeId,
        roomId: validatedData.roomId,
        companyName: validatedData.companyName,
        companyProfile: validatedData.companyProfile,
        contactName: validatedData.contactName,
        contactEmail: validatedData.contactEmail,
        contactPhone: validatedData.contactPhone,
        discountCode: finalDiscountCode,
        discountAmount,
        finalPrice,
        notes: validatedData.notes,
        bankTransferReceipt: validatedData.bankTransferReceipt,
        // Store additional documents as JSON for now
        // TODO: Implement proper file storage
      },
    });

    return NextResponse.json({ booking, success: true });
  } catch (error) {
    console.error('Booking creation error:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') as any;
    const bookingType = searchParams.get('type') as any;

    const bookings = await prisma.booking.findMany({
      where: {
        ...(status && { status }),
        ...(bookingType && { bookingType }),
      },
      include: {
        membershipPlan: true,
        office: true,
        room: true,
        discount: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ bookings });
  } catch (error) {
    console.error('Bookings fetch error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
