/**
 * Quotas & Business Rules
 * Handles monthly quota resets, deductions, and access control
 */

import type { MembershipPlan, AccessWindow } from '@/types/memberships';

/**
 * Quota status for a user's membership
 */
export interface QuotaStatus {
  memberId: string;
  planCode: string;
  
  // Meeting room hours
  meetingRoomHoursTotal: number;
  meetingRoomHoursUsed: number;
  meetingRoomHoursRemaining: number;
  
  // Brainstorm room hours
  brainstormHoursTotal: number;
  brainstormHoursUsed: number;
  brainstormHoursRemaining: number;
  
  // Reset info
  resetDate: Date; // Next reset date (beginning of next month)
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
}

/**
 * Calculate the next reset date (beginning of next month)
 */
export function getNextResetDate(fromDate: Date = new Date()): Date {
  const nextMonth = new Date(fromDate);
  nextMonth.setMonth(nextMonth.getMonth() + 1);
  nextMonth.setDate(1);
  nextMonth.setHours(0, 0, 0, 0);
  return nextMonth;
}

/**
 * Get current period boundaries (start and end of current month)
 */
export function getCurrentPeriod(referenceDate: Date = new Date()): {
  start: Date;
  end: Date;
} {
  const start = new Date(referenceDate);
  start.setDate(1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(referenceDate);
  end.setMonth(end.getMonth() + 1);
  end.setDate(0); // Last day of current month
  end.setHours(23, 59, 59, 999);

  return { start, end };
}

/**
 * Check if a quota has been exhausted
 */
export function isQuotaExhausted(quota: QuotaStatus, type: 'meeting' | 'brainstorm'): boolean {
  if (type === 'meeting') {
    return quota.meetingRoomHoursRemaining <= 0;
  }
  return quota.brainstormHoursRemaining <= 0;
}

/**
 * Check if the user can make a booking based on quota
 */
export function canBook(
  quota: QuotaStatus,
  roomType: 'meeting' | 'brainstorm',
  durationHours: number
): {
  allowed: boolean;
  reason?: string;
} {
  const remaining =
    roomType === 'meeting'
      ? quota.meetingRoomHoursRemaining
      : quota.brainstormHoursRemaining;

  if (remaining <= 0) {
    return {
      allowed: false,
      reason: 'quota_exhausted',
    };
  }

  if (durationHours > remaining) {
    return {
      allowed: false,
      reason: 'insufficient_quota',
    };
  }

  return { allowed: true };
}

/**
 * Deduct hours from quota (called after successful booking)
 */
export function deductQuota(
  quota: QuotaStatus,
  roomType: 'meeting' | 'brainstorm',
  durationHours: number
): QuotaStatus {
  const updated = { ...quota };

  if (roomType === 'meeting') {
    updated.meetingRoomHoursUsed += durationHours;
    updated.meetingRoomHoursRemaining = Math.max(
      0,
      updated.meetingRoomHoursTotal - updated.meetingRoomHoursUsed
    );
  } else {
    updated.brainstormHoursUsed += durationHours;
    updated.brainstormHoursRemaining = Math.max(
      0,
      updated.brainstormHoursTotal - updated.brainstormHoursUsed
    );
  }

  return updated;
}

/**
 * Reset quotas for a new period (called at the beginning of each month)
 */
export function resetQuotas(quota: QuotaStatus): QuotaStatus {
  const period = getCurrentPeriod();
  
  return {
    ...quota,
    meetingRoomHoursUsed: 0,
    meetingRoomHoursRemaining: quota.meetingRoomHoursTotal,
    brainstormHoursUsed: 0,
    brainstormHoursRemaining: quota.brainstormHoursTotal,
    currentPeriodStart: period.start,
    currentPeriodEnd: period.end,
    resetDate: getNextResetDate(),
  };
}

/**
 * Initialize quota from membership plan
 */
export function initializeQuotaFromPlan(
  memberId: string,
  plan: MembershipPlan
): QuotaStatus {
  const meetingRoomHours =
    plan.features.find((f) => f.key === 'MEETING_ROOM_HOURS')?.value || 0;
  const brainstormHours =
    plan.features.find((f) => f.key === 'BRAINSTORM_HOURS')?.value || 0;

  const period = getCurrentPeriod();

  return {
    memberId,
    planCode: plan.code,
    meetingRoomHoursTotal: typeof meetingRoomHours === 'number' ? meetingRoomHours : 0,
    meetingRoomHoursUsed: 0,
    meetingRoomHoursRemaining: typeof meetingRoomHours === 'number' ? meetingRoomHours : 0,
    brainstormHoursTotal: typeof brainstormHours === 'number' ? brainstormHours : 0,
    brainstormHoursUsed: 0,
    brainstormHoursRemaining: typeof brainstormHours === 'number' ? brainstormHours : 0,
    resetDate: getNextResetDate(),
    currentPeriodStart: period.start,
    currentPeriodEnd: period.end,
  };
}

/**
 * Check if booking time is within access window
 */
export function isWithinAccessWindow(
  bookingTime: Date,
  access: AccessWindow | null
): {
  allowed: boolean;
  reason?: string;
} {
  // No access restriction (coworking plans)
  if (!access) {
    return { allowed: true };
  }

  // 24/7 access
  if (access.type === 'TWENTY_FOUR_SEVEN') {
    return { allowed: true };
  }

  // Check time window
  const bookingHour = bookingTime.getHours();
  const bookingMinute = bookingTime.getMinutes();
  const bookingTimeInMinutes = bookingHour * 60 + bookingMinute;

  const [startHour, startMinute] = (access.start || '00:00').split(':').map(Number);
  const startTimeInMinutes = startHour * 60 + startMinute;

  const [endHour, endMinute] = (access.end || '23:59').split(':').map(Number);
  const endTimeInMinutes = endHour * 60 + endMinute;

  if (
    bookingTimeInMinutes < startTimeInMinutes ||
    bookingTimeInMinutes > endTimeInMinutes
  ) {
    return {
      allowed: false,
      reason: 'outside_access_window',
    };
  }

  return { allowed: true };
}

/**
 * Check for booking collision (same member or same room)
 */
export interface Booking {
  id: string;
  memberId: string;
  roomId: string;
  startTime: Date;
  endTime: Date;
}

export function hasCollision(
  newBooking: Omit<Booking, 'id'>,
  existingBookings: Booking[]
): {
  hasCollision: boolean;
  collidingBooking?: Booking;
  reason?: 'same_member' | 'same_room';
} {
  for (const existing of existingBookings) {
    // Check time overlap
    const timesOverlap =
      newBooking.startTime < existing.endTime &&
      newBooking.endTime > existing.startTime;

    if (timesOverlap) {
      // Same member collision
      if (newBooking.memberId === existing.memberId) {
        return {
          hasCollision: true,
          collidingBooking: existing,
          reason: 'same_member',
        };
      }

      // Same room collision
      if (newBooking.roomId === existing.roomId) {
        return {
          hasCollision: true,
          collidingBooking: existing,
          reason: 'same_room',
        };
      }
    }
  }

  return { hasCollision: false };
}

/**
 * Get user-friendly quota messages
 */
export function getQuotaMessage(
  reason: string,
  locale: 'ar' | 'en',
  remaining?: number
): string {
  const messages: Record<string, { ar: string; en: string }> = {
    quota_exhausted: {
      ar: 'تم استهلاك رصيدك الشهري. سيتم التجديد في بداية الشهر القادم.',
      en: 'Your monthly quota has been exhausted. It will reset at the beginning of next month.',
    },
    insufficient_quota: {
      ar: `رصيدك المتبقي (${remaining} ساعة) لا يكفي لهذا الحجز.`,
      en: `Your remaining quota (${remaining} hours) is insufficient for this booking.`,
    },
    outside_access_window: {
      ar: 'وقت الحجز خارج نطاق ساعات الوصول المسموح بها لعضويتك.',
      en: 'Booking time is outside your membership access hours.',
    },
  };

  return messages[reason]?.[locale] || reason;
}

