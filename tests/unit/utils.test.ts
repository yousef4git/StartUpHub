import { describe, it, expect } from 'vitest';
import { formatPrice, isExternalUrl, createSlug } from '@/lib/utils';

describe('Utils', () => {
  describe('formatPrice', () => {
    it('formats SAR price in Arabic', () => {
      const result = formatPrice(1015, 'ar-SA');
      expect(result).toContain('١٬٠١٥'); // Arabic numerals
    });

    it('formats SAR price in English', () => {
      const result = formatPrice(1015, 'en-US');
      expect(result).toContain('1,015');
    });

    it('handles decimal values', () => {
      const result = formatPrice(1015.50, 'en-US');
      expect(result).toContain('1,015.50');
    });
  });

  describe('isExternalUrl', () => {
    it('identifies external URLs', () => {
      expect(isExternalUrl('https://google.com')).toBe(true);
      expect(isExternalUrl('https://wadimakkah.sa')).toBe(true);
    });

    it('identifies internal URLs', () => {
      expect(isExternalUrl('https://startuphubruh.sa')).toBe(false);
      expect(isExternalUrl('https://www.startuphubruh.sa')).toBe(false);
    });

    it('identifies localhost as internal', () => {
      expect(isExternalUrl('http://localhost:3000')).toBe(false);
    });

    it('handles invalid URLs', () => {
      expect(isExternalUrl('not-a-url')).toBe(false);
    });
  });

  describe('createSlug', () => {
    it('creates URL-friendly slug', () => {
      expect(createSlug('Hello World')).toBe('hello-world');
      expect(createSlug('Event 2025')).toBe('event-2025');
    });

    it('handles special characters', () => {
      expect(createSlug('Hello, World!')).toBe('hello-world');
      expect(createSlug('Test @#$ Event')).toBe('test--event');
    });

    it('handles multiple spaces', () => {
      expect(createSlug('Hello   World')).toBe('hello-world');
    });
  });
});

