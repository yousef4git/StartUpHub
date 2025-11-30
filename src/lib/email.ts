import * as ics from 'ics';
import { Event } from '@prisma/client';
import { formatInTimeZone } from 'date-fns-tz';

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
  attachments?: Array<{
    filename: string;
    content: string | Buffer;
    contentType?: string;
  }>;
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  // In production, use Resend or configured SMTP
  // For now, log to console
  // Log email sending for debugging (remove in production)
  // console.log('📧 Sending email:', { to: options.to, subject: options.subject });

  try {
    // If using Resend (uncomment in production):
    // const { Resend } = require('resend');
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: process.env.EMAIL_FROM!,
    //   ...options,
    // });

    // If using SMTP (Nodemailer):
    if (process.env.EMAIL_SERVER_HOST) {
      const nodemailer = require('nodemailer');
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_SERVER_HOST,
        port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
        secure: false,
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      });

      await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        ...options,
      });
    }

    return true;
  } catch (error) {
    console.error('Failed to send email:', error);
    return false;
  }
}

export function createEventICS(event: Event): string {
  const timeZone = 'Asia/Riyadh';
  
  const icsEvent: ics.EventAttributes = {
    start: [
      event.startAt.getFullYear(),
      event.startAt.getMonth() + 1,
      event.startAt.getDate(),
      event.startAt.getHours(),
      event.startAt.getMinutes(),
    ],
    end: [
      event.endAt.getFullYear(),
      event.endAt.getMonth() + 1,
      event.endAt.getDate(),
      event.endAt.getHours(),
      event.endAt.getMinutes(),
    ],
    title: event.title_en,
    description: event.description_en,
    location: event.location,
    status: 'CONFIRMED',
    busyStatus: 'BUSY',
    organizer: { name: 'StartUpHubRuh', email: process.env.EMAIL_FROM || 'no-reply@startuphubruh.sa' },
  };

  const { error, value } = ics.createEvent(icsEvent);
  
  if (error) {
    console.error('Failed to create ICS:', error);
    return '';
  }

  return value || '';
}

interface RSVPEmailData {
  name: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  count: number;
}

export function generateRSVPConfirmationEmail(data: RSVPEmailData, locale: string): { html: string; text: string } {
  if (locale === 'ar') {
    return {
      html: `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #1a5f7a; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 8px 8px; }
            .details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>تأكيد حجز الفعالية</h1>
            </div>
            <div class="content">
              <p>مرحباً ${data.name}،</p>
              <p>شكراً لتسجيلك في فعاليتنا! نتطلع لرؤيتك.</p>
              <div class="details">
                <h2>تفاصيل الفعالية:</h2>
                <p><strong>الفعالية:</strong> ${data.eventTitle}</p>
                <p><strong>التاريخ:</strong> ${data.eventDate}</p>
                <p><strong>الوقت:</strong> ${data.eventTime}</p>
                <p><strong>المكان:</strong> ${data.eventLocation}</p>
                <p><strong>عدد الحضور:</strong> ${data.count}</p>
              </div>
              <p>ستجد ملف التقويم (ICS) مرفقاً مع هذا البريد الإلكتروني.</p>
              <div class="footer">
                <p>مع تحيات فريق StartUpHubRuh</p>
                <p>الرياض، المملكة العربية السعودية</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
مرحباً ${data.name}،

شكراً لتسجيلك في فعاليتنا! نتطلع لرؤيتك.

تفاصيل الفعالية:
- الفعالية: ${data.eventTitle}
- التاريخ: ${data.eventDate}
- الوقت: ${data.eventTime}
- المكان: ${data.eventLocation}
- عدد الحضور: ${data.count}

مع تحيات فريق StartUpHubRuh
      `.trim(),
    };
  }

  // English version
  return {
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #1a5f7a; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 8px 8px; }
          .details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Event Registration Confirmed</h1>
          </div>
          <div class="content">
            <p>Hello ${data.name},</p>
            <p>Thank you for registering for our event! We look forward to seeing you.</p>
            <div class="details">
              <h2>Event Details:</h2>
              <p><strong>Event:</strong> ${data.eventTitle}</p>
              <p><strong>Date:</strong> ${data.eventDate}</p>
              <p><strong>Time:</strong> ${data.eventTime}</p>
              <p><strong>Location:</strong> ${data.eventLocation}</p>
              <p><strong>Attendees:</strong> ${data.count}</p>
            </div>
            <p>You'll find a calendar file (ICS) attached to this email.</p>
            <div class="footer">
              <p>Best regards,<br>StartUpHubRuh Team</p>
              <p>Riyadh, Saudi Arabia</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
Hello ${data.name},

Thank you for registering for our event! We look forward to seeing you.

Event Details:
- Event: ${data.eventTitle}
- Date: ${data.eventDate}
- Time: ${data.eventTime}
- Location: ${data.eventLocation}
- Attendees: ${data.count}

Best regards,
StartUpHubRuh Team
    `.trim(),
  };
}

export function generateContactReceiptEmail(name: string, message: string, locale: string): { html: string; text: string } {
  if (locale === 'ar') {
    return {
      html: `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <body style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>شكراً لتواصلك معنا</h2>
          <p>مرحباً ${name}،</p>
          <p>لقد استلمنا رسالتك وسنرد عليك في أقرب وقت ممكن.</p>
          <p><strong>رسالتك:</strong></p>
          <p style="background: #f8f9fa; padding: 15px; border-radius: 8px;">${message}</p>
          <p>مع تحيات فريق StartUpHubRuh</p>
        </body>
        </html>
      `,
      text: `مرحباً ${name}،\n\nلقد استلمنا رسالتك وسنرد عليك في أقرب وقت ممكن.\n\nمع التحيات،\nفريق StartUpHubRuh`,
    };
  }

  return {
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <body style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Thank you for contacting us</h2>
        <p>Hello ${name},</p>
        <p>We have received your message and will respond as soon as possible.</p>
        <p><strong>Your message:</strong></p>
        <p style="background: #f8f9fa; padding: 15px; border-radius: 8px;">${message}</p>
        <p>Best regards,<br>StartUpHubRuh Team</p>
      </body>
      </html>
    `,
    text: `Hello ${name},\n\nWe have received your message and will respond as soon as possible.\n\nBest regards,\nStartUpHubRuh Team`,
  };
}

