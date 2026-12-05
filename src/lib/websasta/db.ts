import crypto from 'node:crypto';
import type { ServiceOption } from './config';
import { normalizePhoneNumber } from './validation';

export interface EnquiryRecord {
  id: string;
  referenceCode: string;
  fullName: string;
  businessName: string;
  phone: string;
  normalizedPhone: string;
  email: string;
  requiredService: ServiceOption;
  websiteOrInstagram: string;
  budget: string;
  requirements: string;
  leadSource: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  createdAt: string;
}

const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;
const recentSubmissions = new Map<string, { referenceCode: string; timestamp: number }>();

export function generateReferenceCode(): string {
  const now = new Date();
  const yy = String(now.getUTCFullYear()).slice(-2);
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `WS-${yy}${mm}-${suffix}`;
}

export function checkDuplicateSubmission(
  phone: string,
  service: ServiceOption
): { duplicate: boolean; referenceCode?: string } {
  const normalized = normalizePhoneNumber(phone);
  const key = `${normalized}:${service}`;
  const now = Date.now();
  const existing = recentSubmissions.get(key);

  if (existing && now - existing.timestamp < DUPLICATE_WINDOW_MS) {
    return { duplicate: true, referenceCode: existing.referenceCode };
  }

  return { duplicate: false };
}

export function recordSubmission(enquiry: EnquiryRecord): void {
  const key = `${enquiry.normalizedPhone}:${enquiry.requiredService}`;
  const now = Date.now();
  recentSubmissions.set(key, { referenceCode: enquiry.referenceCode, timestamp: now });

  if (recentSubmissions.size > 1000) {
    for (const [k, v] of recentSubmissions.entries()) {
      if (now - v.timestamp >= DUPLICATE_WINDOW_MS) {
        recentSubmissions.delete(k);
      }
    }
  }
}
