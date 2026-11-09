import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { dataService } from '@/lib/data-service';
import sharp from 'sharp';

// Max file size: 5MB
const MAX_SIZE_BYTES = 5 * 1024 * 1024;
const VALID_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const BUCKET = 'payment-proofs';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const token = formData.get('token') as string;
    const bankAccountId = formData.get('bankAccountId') as string;
    const file = formData.get('file') as File | null;

    if (!token || !bankAccountId || !file) {
      return NextResponse.json(
        { success: false, error: 'Token, rekening tujuan, dan file bukti transfer wajib disertakan.' },
        { status: 400 }
      );
    }

    // Validate file type
    if (!VALID_TYPES.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: 'Format file tidak didukung. Harap unggah file JPG, PNG, atau PDF.' },
        { status: 400 }
      );
    }

    // Validate size (max 5MB — gambar sudah dikompres di client)
    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { success: false, error: 'Ukuran file melebihi 5MB. Silakan pilih file lebih kecil.' },
        { status: 400 }
      );
    }

    const reg = await dataService.getRegistrationByToken(token);
    if (!reg) {
      return NextResponse.json({ success: false, error: 'Pendaftaran tidak ditemukan.' }, { status: 404 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let finalBuffer = buffer;
    let finalExt = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    let finalContentType = file.type;

    // High efficiency WebP compression for images (sharp with EXIF auto-rotation)
    if (file.type.startsWith('image/')) {
      try {
        finalBuffer = await sharp(buffer)
          .rotate() // auto-orient based on camera orientation
          .resize({ width: 1080, height: 1440, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 65, effort: 5 })
          .toBuffer();
        finalExt = 'webp';
        finalContentType = 'image/webp';
      } catch (sharpErr) {
        console.warn('Sharp compression fallback, keeping buffer as is:', sharpErr);
      }
    }

    // Sanitize filename: registration_code / timestamp_originalname
    const safeFilename = `${reg.registration_code}/${Date.now()}.${finalExt}`;

    // Upload to Supabase Storage (required — no base64 fallback)
    const admin = createAdminClient();
    if (!admin) {
      return NextResponse.json(
        { success: false, error: 'Konfigurasi server belum lengkap. Hubungi panitia.' },
        { status: 500 }
      );
    }

    const { data: uploadData, error: uploadErr } = await admin.storage
      .from(BUCKET)
      .upload(safeFilename, finalBuffer, {
        contentType: finalContentType,
        upsert: false,
      });

    if (uploadErr || !uploadData) {
      console.error('Supabase storage upload error:', uploadErr);
      return NextResponse.json(
        { success: false, error: 'Gagal menyimpan file ke storage. Coba beberapa saat lagi.' },
        { status: 500 }
      );
    }

    // Generate signed URL valid 30 hari (admin bisa perpanjang jika perlu)
    const { data: signedData, error: signedErr } = await admin.storage
      .from(BUCKET)
      .createSignedUrl(safeFilename, 60 * 60 * 24 * 30);

    if (signedErr || !signedData?.signedUrl) {
      console.error('Supabase signed URL error:', signedErr);
      return NextResponse.json(
        { success: false, error: 'File tersimpan namun gagal membuat URL akses. Hubungi panitia.' },
        { status: 500 }
      );
    }

    const proofUrl = signedData.signedUrl;
    const proofPath = safeFilename; // path di dalam bucket untuk referensi

    // Record payment and update registration status to WAITING_VERIFICATION
    const submitResult = await dataService.submitPaymentProof(token, bankAccountId, proofUrl, proofPath);

    if (!submitResult.success) {
      return NextResponse.json({ success: false, error: submitResult.error }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      registration: submitResult.registration,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error uploading payment proof';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
