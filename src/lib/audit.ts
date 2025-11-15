import { prisma } from './prisma';

interface AuditLogData {
  actorUserId?: string;
  action: string;
  entity: string;
  entityId?: string;
  meta?: Record<string, any>;
}

export async function createAuditLog(data: AuditLogData): Promise<void> {
  try {
    await prisma.auditLog.create({
      data: {
        actorUserId: data.actorUserId,
        action: data.action,
        entity: data.entity,
        entityId: data.entityId,
        meta: data.meta || {},
      },
    });
  } catch (error) {
    console.error('Failed to create audit log:', error);
  }
}

export const AuditActions = {
  // Office actions
  OFFICE_CREATED: 'office.created',
  OFFICE_UPDATED: 'office.updated',
  OFFICE_DELETED: 'office.deleted',
  OFFICE_STATUS_CHANGED: 'office.status_changed',

  // Contract actions
  CONTRACT_CREATED: 'contract.created',
  CONTRACT_UPDATED: 'contract.updated',
  CONTRACT_ENDED: 'contract.ended',

  // Event actions
  EVENT_CREATED: 'event.created',
  EVENT_UPDATED: 'event.updated',
  EVENT_PUBLISHED: 'event.published',
  EVENT_CANCELLED: 'event.cancelled',

  // RSVP actions
  RSVP_CREATED: 'rsvp.created',
  RSVP_CANCELLED: 'rsvp.cancelled',

  // Contact actions
  CONTACT_FORM_SUBMITTED: 'contact.form_submitted',

  // Sync actions
  ERB_SYNC_STARTED: 'erb.sync_started',
  ERB_SYNC_COMPLETED: 'erb.sync_completed',
  ERB_WEBHOOK_RECEIVED: 'erb.webhook_received',
} as const;

