/**
 * Membership types and interfaces
 * Single source of truth for membership-related type definitions
 */

export type AccessWindowType = 'BUSINESS_HOURS' | 'EXTENDED' | 'TWENTY_FOUR_SEVEN';

export interface AccessWindow {
  type: AccessWindowType;
  start?: string; // HH:MM format
  end?: string;   // HH:MM format
}

export type MembershipKind = 'COWORKING' | 'PROGRAM';

export type PlanFeatureKey =
  | 'MEETING_ROOM_HOURS'
  | 'BRAINSTORM_HOURS'
  | 'PRIVATE_OFFICE'
  | 'DEDICATED_DESK'
  | 'EVENT_INVITES'
  | 'SOCIAL_PROMO';

export interface PlanFeature {
  key: PlanFeatureKey;
  value: number | boolean | string;
}

export interface MembershipPlan {
  code: string; // Unique identifier
  name_ar: string;
  name_en: string;
  kind: MembershipKind;
  priceSar: number;
  startingFrom?: boolean; // Display "يبدأ من" / "Starting from"
  vatIncluded?: boolean;  // Default false
  billingPeriod: 'monthly';
  access: AccessWindow | null;
  requiresCommercialRegistration: boolean; // For checkout form logic
  features: PlanFeature[];
  isActive: boolean;
  description_ar?: string;
  description_en?: string;
}

export interface CoworkingPlan extends MembershipPlan {
  kind: 'COWORKING';
}

export interface ProgramPlan extends MembershipPlan {
  kind: 'PROGRAM';
}

/**
 * Helper to get feature display text
 */
export function getFeatureDisplay(
  feature: PlanFeature,
  locale: 'ar' | 'en'
): string {
  const { key, value } = feature;

  const labels: Record<PlanFeatureKey, { ar: string; en: string }> = {
    MEETING_ROOM_HOURS: {
      ar: `${value} ساعات قاعات اجتماعات شهرياً`,
      en: `${value} meeting room hours/month`,
    },
    BRAINSTORM_HOURS: {
      ar: `${value} ساعات قاعات عصف ذهني شهرياً`,
      en: `${value} brainstorm room hours/month`,
    },
    PRIVATE_OFFICE: {
      ar: 'مكتب مغلق خاص',
      en: 'Private office',
    },
    DEDICATED_DESK: {
      ar: 'مكتب مخصص',
      en: 'Dedicated desk',
    },
    EVENT_INVITES: {
      ar: 'دعوات حصرية للفعاليات',
      en: 'Exclusive event invitations',
    },
    SOCIAL_PROMO: {
      ar: 'ترويج على منصات التواصل',
      en: 'Social media promotion',
    },
  };

  return labels[key][locale];
}

/**
 * Helper to get access display text
 */
export function getAccessDisplay(
  access: AccessWindow | null,
  locale: 'ar' | 'en'
): string {
  if (!access) return locale === 'ar' ? 'حسب نوع المكتب' : 'Based on office type';

  switch (access.type) {
    case 'TWENTY_FOUR_SEVEN':
      return locale === 'ar' ? 'وصول على مدار الساعة (24/7)' : '24/7 Access';
    case 'EXTENDED':
      return locale === 'ar'
        ? `وصول ممتد (${access.start} - ${access.end})`
        : `Extended access (${access.start} - ${access.end})`;
    case 'BUSINESS_HOURS':
      return locale === 'ar'
        ? `ساعات العمل (${access.start} - ${access.end})`
        : `Business hours (${access.start} - ${access.end})`;
    default:
      return '';
  }
}

/**
 * Format price with currency
 */
export function formatMembershipPrice(
  price: number,
  locale: 'ar' | 'en',
  options?: {
    startingFrom?: boolean;
    includeVAT?: boolean;
  }
): string {
  const { startingFrom = false, includeVAT = false } = options || {};

  const formattedPrice = price.toLocaleString(locale === 'ar' ? 'ar-SA' : 'en-US');
  const currency = locale === 'ar' ? 'ر.س' : 'SAR';
  const period = locale === 'ar' ? 'شهرياً' : '/month';

  let priceText = `${formattedPrice} ${currency}${period}`;

  if (startingFrom) {
    priceText = locale === 'ar' ? `يبدأ من ${priceText}` : `Starting from ${priceText}`;
  }

  if (!includeVAT) {
    const vatNote = locale === 'ar' ? ' (قبل الضريبة)' : ' (pre-VAT)';
    priceText += vatNote;
  }

  return priceText;
}

