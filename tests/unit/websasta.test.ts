import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  RESUME_EDUCATION,
  RESUME_PROFILE,
  RESUME_PROJECTS,
  RESUME_SKILLS,
  RESUME_TIMELINE,
  RESUME_TOOL_STACK,
} from '@/lib/resume/data';
import {
  buildEnquiryWhatsAppUrl,
  buildGmailComposeUrl,
  buildMailtoHref,
  formatEnquiryWhatsAppMessage,
  PORTFOLIO_PROJECTS,
} from '@/lib/websasta/config';
import { checkRateLimit } from '@/lib/websasta/rate-limit';
import {
  isValidPhoneNumber,
  normalizePhoneNumber,
  publicLeadSchema,
} from '@/lib/websasta/validation';

describe('WebSasta validation and phone normalization', () => {
  it('validates and normalizes Indian and international phone numbers', () => {
    expect(isValidPhoneNumber('9149691391')).toBe(true);
    expect(normalizePhoneNumber('9149691391')).toBe('+919149691391');

    expect(isValidPhoneNumber('+91 91496 91391')).toBe(true);
    expect(normalizePhoneNumber('+91 91496 91391')).toBe('+919149691391');

    expect(isValidPhoneNumber('09149691391')).toBe(true);
    expect(normalizePhoneNumber('09149691391')).toBe('+919149691391');

    expect(isValidPhoneNumber('+44 7911 123456')).toBe(true);
    expect(normalizePhoneNumber('+44 7911 123456')).toBe('+447911123456');

    expect(isValidPhoneNumber('12345')).toBe(false);
    expect(isValidPhoneNumber('abc1234567')).toBe(false);
  });

  it('validates public lead payloads including unlimited and tech support services', () => {
    const customValid = publicLeadSchema.safeParse({
      fullName: 'Aamir Lone',
      businessName: 'Chinar Crafts',
      phone: '+91 9149691391',
      service: 'Custom / Unlimited Website',
      email: 'aamir@example.com',
      websiteOrInstagram: '@chinarcrafts',
      budget: '₹5,000–₹15,000',
      requirements: 'Need an e-commerce catalog with booking support.',
      utmSource: 'instagram',
      utmMedium: 'social',
      utmCampaign: 'bio',
    });
    expect(customValid.success).toBe(true);

    const supportValid = publicLeadSchema.safeParse({
      fullName: 'Sana Mir',
      businessName: 'Dal Crafts',
      phone: '+91 9906001122',
      service: 'Tech Support & Maintenance',
      requirements: 'SSL and mobile layout fix needed.',
    });
    expect(supportValid.success).toBe(true);

    const invalid = publicLeadSchema.safeParse({
      fullName: 'A',
      businessName: '',
      phone: '123',
      service: 'Invalid Package',
      email: 'not-an-email',
    });
    expect(invalid.success).toBe(false);
  });

  it('enforces rate limiting after configured quota', () => {
    const key = `test-${crypto.randomUUID()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    const blocked = checkRateLimit(key, 2, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
  });

  it('builds prefilled WhatsApp enquiry messages and URLs cleanly', () => {
    const msg = formatEnquiryWhatsAppMessage({
      referenceCode: 'WS-261206-AB12',
      fullName: 'Tariq Ahmad',
      businessName: 'Chinar Travels',
      phone: '+91 9876543210',
      service: 'Landing Page',
      budget: '₹1,000–₹3,000',
      requirements: 'Need fast launch',
    });
    expect(msg).toContain('WS-261206-AB12');
    expect(msg).toContain('Name: Tariq Ahmad');
    expect(msg).toContain('Service: Landing Page');

    const url = buildEnquiryWhatsAppUrl({
      fullName: 'Tariq Ahmad',
      businessName: 'Chinar Travels',
      phone: '+91 9876543210',
      service: 'Landing Page',
    });
    expect(url.startsWith('https://wa.me/919149691391?text=')).toBe(true);
    expect(decodeURIComponent(url)).toContain('Chinar Travels');
  });

  it('includes Wonderway Tour and Travels as the first project and ensures all portfolio assets exist', () => {
    expect(PORTFOLIO_PROJECTS[0]?.id).toBe('wonderway-travels');
    expect(PORTFOLIO_PROJECTS[0]?.number).toBe('01');
    expect(PORTFOLIO_PROJECTS[0]?.liveUrl).toBe('https://wonderwaytravels.in');

    const gmailUrl = buildGmailComposeUrl('Test Subject', 'Hello WebSasta');
    expect(gmailUrl).toContain('to=websasta10%40gmail.com');
    expect(gmailUrl).toContain('su=Test+Subject');

    const mailtoHref = buildMailtoHref('Test Subject', 'Hello WebSasta');
    expect(mailtoHref.startsWith('mailto:websasta10@gmail.com?')).toBe(true);

    const publicDir = path.resolve(process.cwd(), 'public');
    for (const project of PORTFOLIO_PROJECTS) {
      for (const assetPath of [project.coverImage, project.liveScreenshot]) {
        const fullPath = path.join(publicDir, assetPath.replace(/^\/+/, ''));
        expect(fs.existsSync(fullPath), `Missing public asset: ${assetPath}`).toBe(true);
      }
    }
  });

  it('configures /resume data with requested education, skills, projects, and privacy omissions', () => {
    expect(RESUME_PROFILE.name).toBe('Owais Ahmad Mir');
    expect(RESUME_PROFILE.email).toBe('owaisusuf10@gmail.com');
    expect(RESUME_PROFILE.phoneDisplay).toBe('+91-9149691391');

    const serialized = JSON.stringify({
      RESUME_PROFILE,
      RESUME_EDUCATION,
      RESUME_TIMELINE,
      RESUME_SKILLS,
      RESUME_TOOL_STACK,
    }).toLowerCase();
    expect(serialized).not.toContain('yousuf');
    expect(serialized).not.toContain('s/o');
    expect(serialized).not.toContain('ms office');
    expect(serialized).not.toContain('3+ yrs');
    expect(serialized).not.toContain('3 yrs');
    expect(serialized).not.toContain('3 years');
    expect(serialized).not.toContain('premier sales');
    expect(serialized).not.toContain('assistant manager');
    expect(serialized).toContain('islamia model school');
    expect(serialized).toContain('2015');
    expect(serialized).toContain('candid higher secondary school');
    expect(serialized).toContain('2017');
    expect(serialized).toContain('canva');
    expect(serialized).toContain('framer');
    expect(serialized).toContain('vercel');
    expect(serialized).toContain('next.js');
    expect(serialized).toContain('node.js');
    expect(serialized).toContain('vibe coding');
    expect(RESUME_PROJECTS.length).toBe(6);
    expect(RESUME_PROJECTS[0]?.liveUrl).toBe('https://wonderwaytravels.in');
    const drTramboo = RESUME_PROJECTS.find((p) => p.id === 'dr-tramboo');
    expect(drTramboo?.liveUrl).toBe('https://dr-tramboo.vercel.app');
    expect(drTramboo?.roleLabel).toBe('Work in Progress');

    const drTrambooImg = path.resolve(
      process.cwd(),
      'public',
      'websasta',
      'projects',
      'drtramboo',
      'live.webp'
    );
    expect(fs.existsSync(drTrambooImg)).toBe(true);

    const pdfPath = path.resolve(process.cwd(), 'public', 'owais-ahmad-mir-cv.pdf');
    expect(fs.existsSync(pdfPath)).toBe(true);
  });
});
