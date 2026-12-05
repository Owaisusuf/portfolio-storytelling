import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  checkDuplicateSubmission,
  generateReferenceCode,
  recordSubmission,
  type EnquiryRecord,
} from '@/lib/websasta/db';
import { sendLeadNotificationEmail } from '@/lib/websasta/email';
import { checkRateLimit } from '@/lib/websasta/rate-limit';
import { normalizePhoneNumber, publicLeadSchema } from '@/lib/websasta/validation';

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const limitResult = checkRateLimit(`lead:${ip}`, 6, 10 * 60 * 1000);
    if (!limitResult.allowed) {
      return NextResponse.json(
        {
          error:
            'Too many enquiries sent from this connection. Please wait a few minutes or message us on WhatsApp.',
        },
        {
          status: 429,
          headers: { 'Retry-After': String(limitResult.retryAfterSeconds) },
        }
      );
    }

    const rawBody = await request.json().catch(() => null);
    if (!rawBody || typeof rawBody !== 'object') {
      return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
    }

    const parsed = publicLeadSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        { error: 'Please check the highlighted fields.', fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.companyWebsiteFax.trim().length > 0) {
      return NextResponse.json({ error: 'Submission could not be processed.' }, { status: 400 });
    }

    const dup = checkDuplicateSubmission(data.phone, data.service);
    if (dup.duplicate) {
      return NextResponse.json(
        {
          error: `We already received your ${data.service} enquiry (Ref: ${dup.referenceCode}). You can also continue directly on WhatsApp.`,
          duplicate: true,
          referenceCode: dup.referenceCode,
        },
        { status: 409 }
      );
    }

    const enquiry: EnquiryRecord = {
      id: crypto.randomUUID(),
      referenceCode: generateReferenceCode(),
      fullName: data.fullName,
      businessName: data.businessName,
      phone: data.phone,
      normalizedPhone: normalizePhoneNumber(data.phone),
      email: data.email,
      requiredService: data.service,
      websiteOrInstagram: data.websiteOrInstagram,
      budget: data.budget,
      requirements: data.requirements,
      leadSource: data.leadSource || 'website',
      utmSource: data.utmSource,
      utmMedium: data.utmMedium,
      utmCampaign: data.utmCampaign,
      utmContent: data.utmContent,
      createdAt: new Date().toISOString(),
    };

    const emailResult = await sendLeadNotificationEmail(enquiry);
    if (emailResult.status !== 'sent') {
      return NextResponse.json(
        {
          error:
            'Could not deliver your email enquiry automatically right now. Please tap "Continue on WhatsApp" below so we can assist immediately.',
          emailStatus: emailResult.status,
        },
        { status: 502 }
      );
    }

    recordSubmission(enquiry);

    return NextResponse.json(
      {
        ok: true,
        referenceCode: enquiry.referenceCode,
        service: enquiry.requiredService,
        provider: emailResult.provider,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to send enquiry.';
    return NextResponse.json(
      {
        error:
          process.env.NODE_ENV === 'production'
            ? 'Unable to send your enquiry right now. Please message us on WhatsApp.'
            : message,
      },
      { status: 500 }
    );
  }
}
