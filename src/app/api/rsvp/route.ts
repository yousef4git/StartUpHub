import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { sendEmail, generateRSVPConfirmationEmail, createEventICS } from '@/lib/email';
import { createAuditLog, AuditActions } from '@/lib/audit';
import { formatDate, formatDateTime } from '@/lib/utils';
import { RSVPStatus } from '@prisma/client';

const rsvpSchema = z.object({
  eventId: z.string(),
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  count: z.number().min(1).max(10),
  locale: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = rsvpSchema.parse(body);

    // Get event details
    const event = await prisma.event.findUnique({
      where: { id: data.eventId },
    });

    if (!event || !event.isPublished) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }

    // Check capacity if specified
    if (event.capacity) {
      const confirmedCount = await prisma.rSVP.aggregate({
        where: {
          eventId: event.id,
          status: RSVPStatus.CONFIRMED,
        },
        _sum: { count: true },
      });

      const totalConfirmed = confirmedCount._sum.count || 0;
      if (totalConfirmed + data.count > event.capacity) {
        return NextResponse.json(
          { error: 'Event is at capacity' },
          { status: 400 }
        );
      }
    }

    // Create RSVP
    const rsvp = await prisma.rSVP.create({
      data: {
        eventId: data.eventId,
        name: data.name,
        email: data.email,
        company: data.company,
        count: data.count,
        status: RSVPStatus.CONFIRMED,
      },
    });

    // Generate ICS file
    const icsContent = createEventICS(event);

    // Prepare email data
    const locale = data.locale || 'ar';
    const eventTitle = locale === 'ar' ? event.title_ar : event.title_en;
    const emailData = {
      name: data.name,
      eventTitle,
      eventDate: formatDate(event.startAt, locale),
      eventTime: formatDateTime(event.startAt, locale),
      eventLocation: event.location,
      count: data.count,
    };

    const emailContent = generateRSVPConfirmationEmail(emailData, locale);

    // Send confirmation email with ICS attachment
    await sendEmail({
      to: data.email,
      subject: locale === 'ar' 
        ? `تأكيد حجز: ${eventTitle}` 
        : `RSVP Confirmation: ${eventTitle}`,
      html: emailContent.html,
      text: emailContent.text,
      attachments: icsContent ? [
        {
          filename: 'event.ics',
          content: icsContent,
          contentType: 'text/calendar',
        },
      ] : undefined,
    });

    // Create audit log
    await createAuditLog({
      action: AuditActions.RSVP_CREATED,
      entity: 'rsvp',
      entityId: rsvp.id,
      meta: {
        eventId: event.id,
        eventTitle,
        attendees: data.count,
      },
    });

    return NextResponse.json({ success: true, rsvp });
  } catch (error) {
    console.error('RSVP error:', error);
    return NextResponse.json(
      { error: 'Failed to process RSVP' },
      { status: 500 }
    );
  }
}

