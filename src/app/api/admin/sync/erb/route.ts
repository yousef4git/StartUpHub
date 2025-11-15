import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { erbClient } from '@/lib/erb';
import { createAuditLog, AuditActions } from '@/lib/audit';
import { revalidatePath } from 'next/cache';

export async function POST(req: NextRequest) {
  try {
    // TODO: Add authentication check here
    // const session = await getServerSession(authOptions);
    // if (!session || session.user.role !== 'EMPLOYEE') {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    // }

    await createAuditLog({
      action: AuditActions.ERB_SYNC_STARTED,
      entity: 'erb_sync',
      meta: { timestamp: new Date().toISOString() },
    });

    // Fetch offices from ERB
    const erbOffices = await erbClient.getOffices();
    let syncedCount = 0;

    for (const erbOffice of erbOffices) {
      const officeData = {
        name: erbOffice.name,
        sizeSqm: erbOffice.size_sqm,
        status: erbClient.mapOfficeStatus(erbOffice.status),
        monthlyPriceSar: erbOffice.monthly_price_sar,
        floor: erbOffice.floor,
        amenities: erbOffice.amenities || [],
        photos: erbOffice.photos || [],
        externalRef: erbOffice.id,
      };

      await prisma.office.upsert({
        where: { externalRef: erbOffice.id },
        update: officeData,
        create: officeData,
      });

      syncedCount++;
    }

    // Fetch contracts from ERB
    const erbContracts = await erbClient.getContracts();

    for (const erbContract of erbContracts) {
      const office = await prisma.office.findUnique({
        where: { externalRef: erbContract.office_id },
      });

      if (office) {
        const contractData = {
          officeId: office.id,
          tenantName: erbContract.tenant_name,
          startDate: new Date(erbContract.start_date),
          endDate: erbContract.end_date ? new Date(erbContract.end_date) : null,
          monthlyPriceSar: erbContract.monthly_price_sar,
          status: erbClient.mapContractStatus(erbContract.status),
        };

        await prisma.contract.upsert({
          where: { id: erbContract.id },
          update: contractData,
          create: {
            id: erbContract.id,
            ...contractData,
          },
        });
      }
    }

    await createAuditLog({
      action: AuditActions.ERB_SYNC_COMPLETED,
      entity: 'erb_sync',
      meta: {
        officesSynced: syncedCount,
        contractsSynced: erbContracts.length,
        timestamp: new Date().toISOString(),
      },
    });

    // Revalidate offices page
    revalidatePath('/[locale]/offices', 'page');

    return NextResponse.json({
      success: true,
      officesSynced: syncedCount,
      contractsSynced: erbContracts.length,
    });
  } catch (error) {
    console.error('ERB sync error:', error);
    return NextResponse.json(
      { error: 'Failed to sync with ERB' },
      { status: 500 }
    );
  }
}

