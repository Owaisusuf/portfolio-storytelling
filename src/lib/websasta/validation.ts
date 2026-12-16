import { z } from 'zod';
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from './config';

export function normalizePhoneNumber(raw: string): string {
  const trimmed = raw.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  if (hasPlus) {
    return `+${digits}`;
  }
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return `+91${digits}`;
  }
  if (digits.length === 11 && digits.startsWith('0') && /^0[6-9]/.test(digits)) {
    return `+91${digits.slice(1)}`;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^91[6-9]/.test(digits)) {
    return `+${digits}`;
  }
  return `+${digits}`;
}

export function isValidPhoneNumber(raw: string): boolean {
  const cleaned = raw.trim();
  if (!/^[+\d\s().-]{7,24}$/.test(cleaned)) {
    return false;
  }
  const digits = cleaned.replace(/\D/g, '');
  if (digits.length === 10) {
    return /^[6-9]\d{9}$/.test(digits);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return /^0[6-9]\d{9}$/.test(digits);
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^91[6-9]\d{9}$/.test(digits);
  }
  return digits.length >= 8 && digits.length <= 15;
}

const optionalUrlOrHandle = z
  .string()
  .trim()
  .max(250, 'URL or Instagram handle must be 250 characters or fewer.')
  .optional()
  .default('')
  .refine(
    (value) => {
      if (!value) return true;
      if (/^@[a-zA-Z0-9._]{2,60}$/.test(value)) return true;
      if (/^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(value)) return true;
      if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(value)) return true;
      return false;
    },
    { message: 'Enter a valid website URL or @instagram handle.' }
  );

export const publicLeadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(100, 'Full name must be 100 characters or fewer.'),
  businessName: z
    .string()
    .trim()
    .min(2, 'Please enter your business or brand name.')
    .max(120, 'Business name must be 120 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .max(24, 'Phone number is too long.')
    .refine(isValidPhoneNumber, {
      message: 'Enter a valid Indian mobile or international WhatsApp number.',
    }),
  service: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: 'Please select a valid service.' }),
  }),
  email: z
    .string()
    .trim()
    .max(160, 'Email must be 160 characters or fewer.')
    .optional()
    .default('')
    .refine((v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
      message: 'Enter a valid email address.',
    }),
  websiteOrInstagram: optionalUrlOrHandle,
  budget: z
    .union([z.enum(BUDGET_OPTIONS), z.literal('')])
    .optional()
    .default(''),
  requirements: z
    .string()
    .trim()
    .max(2000, 'Project requirements must be 2000 characters or fewer.')
    .optional()
    .default(''),
  leadSource: z.string().trim().max(80).optional().default('website'),
  utmSource: z.string().trim().max(120).optional().default(''),
  utmMedium: z.string().trim().max(120).optional().default(''),
  utmCampaign: z.string().trim().max(120).optional().default(''),
  utmContent: z.string().trim().max(120).optional().default(''),
  companyWebsiteFax: z.string().max(100).optional().default(''),
  referenceCode: z.string().trim().max(32).optional().default(''),
});

export type PublicLeadInput = z.infer<typeof publicLeadSchema>;
