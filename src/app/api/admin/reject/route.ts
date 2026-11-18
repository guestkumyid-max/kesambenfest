import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { dataService } from '@/lib/data-service';

export async function POST(req: NextRequest) {
  try {
    const { registrationId, reason, description, adminName } = await req.json();

    if (!registrationId || !reason) {
      return NextResponse.json(
        { success: false, error: 'Registration ID dan alasan penolakan wajib disertakan.' },
        { status: 400 }
      );
    }

    const result = await dataService.adminRejectPayment(
      registrationId,
      reason,
      description,
      adminName || 'Admin Panitia'
    );

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 });
    }

    revalidatePath('/admin/participants');
    revalidatePath('/admin/dashboard');
    revalidatePath('/admin/registrations');
    revalidatePath(`/admin/registrations/${registrationId}`);

    return NextResponse.json({
      success: true,
      emailSent: result.emailSent,
      emailError: result.emailError,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error rejecting registration';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
