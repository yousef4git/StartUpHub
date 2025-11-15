import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendEmail, generateContactReceiptEmail } from '@/lib/email';
import { createAuditLog, AuditActions } from '@/lib/audit';

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
  locale: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = contactSchema.parse(body);

    // Generate email content
    const emailContent = generateContactReceiptEmail(
      data.name,
      data.message,
      data.locale || 'ar'
    );

    // Send confirmation email to user
    await sendEmail({
      to: data.email,
      subject: data.locale === 'ar' ? 'شكراً لتواصلك معنا' : 'Thank you for contacting us',
      html: emailContent.html,
      text: emailContent.text,
    });

    // Send notification to admin (optional)
    if (process.env.EMAIL_FROM) {
      await sendEmail({
        to: process.env.EMAIL_FROM,
        subject: `New Contact Form Submission from ${data.name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Message:</strong></p>
          <p>${data.message}</p>
        `,
        text: `New Contact Form Submission\nName: ${data.name}\nEmail: ${data.email}\nMessage: ${data.message}`,
      });
    }

    // Create audit log
    await createAuditLog({
      action: AuditActions.CONTACT_FORM_SUBMITTED,
      entity: 'contact',
      meta: {
        name: data.name,
        email: data.email,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to process contact form' },
      { status: 500 }
    );
  }
}

