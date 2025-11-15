import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyWebhookSignature, erbClient } from '@/lib/erb';
import { createAuditLog, AuditActions } from '@/lib/audit';
import { revalidatePath } from 'next/cache';

export async function POST(req: NextRequest) {
  try {
    const signature = req.headers.get('x-erb-signature');
    if (!signature) {
      return NextResponse.json({ error: 'Missing signature' }, { status: 401 });
    }

    const body = await req.text();
    
    // Verify webhook signature
    if (!verifyWebhookSignature(body, signature)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const payload = JSON.parse(body);
    const { event, data } = payload;

    // Log webhook receipt
    await createAuditLog({
      action: AuditActions.ERB_WEBHOOK_RECEIVED,
      entity: 'erb_webhook',
      meta: { event, dataId: data?.id },
    });

    // Handle different webhook events
    switch (event) {
      case 'office.updated':
      case 'office.created':
        await handleOfficeUpdate(data);
        revalidatePath('/[locale]/offices', 'page');
        break;

      case 'contract.created':
      case 'contract.updated':
      case 'contract.ended':
        await handleContractUpdate(data);
        revalidatePath('/[locale]/offices', 'page');
        break;

      default:
        console.log('Unhandled webhook event:', event);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('ERB webhook error:', error);
    return NextResponse.json(
      { error: 'Failed to process webhook' },
      { status: 500 }
    );
  }
}

async function handleOfficeUpdate(data: any) {
  const officeData = {
    name: data.name,
    sizeSqm: data.size_sqm,
    status: erbClient.mapOfficeStatus(data.status),
    monthlyPriceSar: data.monthly_price_sar,
    floor: data.floor,
    amenities: data.amenities || [],
    photos: data.photos || [],
    externalRef: data.id,
  };

  await prisma.office.upsert({
    where: { externalRef: data.id },
    update: officeData,
    create: officeData,
  });

  await createAuditLog({
    action: AuditActions.OFFICE_UPDATED,
    entity: 'office',
    entityId: data.id,
    meta: { source: 'erb_webhook' },
  });
}

async function handleContractUpdate(data: any) {
  const office = await prisma.office.findUnique({
    where: { externalRef: data.office_id },
  });

  if (!office) {
    console.error('Office not found for contract:', data.office_id);
    return;
  }

  const contractData = {
    officeId: office.id,
    tenantName: data.tenant_name,
    startDate: new Date(data.start_date),
    endDate: data.end_date ? new Date(data.end_date) : null,
    monthlyPriceSar: data.monthly_price_sar,
    status: erbClient.mapContractStatus(data.status),
  };

  await prisma.contract.upsert({
    where: { 
      id: data.id 
    },
    update: contractData,
    create: {
      id: data.id,
      ...contractData,
    },
  });

  await createAuditLog({
    action: AuditActions.CONTRACT_UPDATED,
    entity: 'contract',
    entityId: data.id,
    meta: { source: 'erb_webhook' },
  });
}

