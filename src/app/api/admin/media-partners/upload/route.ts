import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import sharp from 'sharp';

const MAX_SIZE = 10 * 1024 * 1024; // 10MB input limit
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/gif'];

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: 'File logo wajib dipilih.' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: 'Format file tidak didukung. Harap unggah PNG, JPG, WEBP, atau SVG.' },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json({ success: false, error: 'Ukuran file melebihi 10MB.' }, { status: 400 });
    }

    const admin = createAdminClient();
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Koneksi server Supabase belum terkonfigurasi.' }, { status: 500 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let finalBuffer = buffer;
    let finalExt = 'webp';
    let finalContentType = 'image/webp';

    // SVG retains vector format; all other raster formats (PNG, JPG, GIF, WEBP) are compressed and converted to WebP
    if (file.type === 'image/svg+xml') {
      finalExt = 'svg';
      finalContentType = 'image/svg+xml';
    } else {
      try {
        finalBuffer = await sharp(buffer)
          .resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 80, effort: 6 })
          .toBuffer();
      } catch (sharpErr) {
        console.warn('Sharp compression fallback, keeping buffer as webp:', sharpErr);
      }
    }

    const filePath = `sponsors/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${finalExt}`;

    const { data: uploadData, error: uploadErr } = await admin.storage
      .from('event-assets')
      .upload(filePath, finalBuffer, {
        contentType: finalContentType,
        upsert: false,
      });

    if (uploadErr || !uploadData) {
      console.error('Upload sponsor logo error:', uploadErr);
      return NextResponse.json({ success: false, error: 'Gagal mengunggah logo ke storage.' }, { status: 500 });
    }

    const { data: publicUrlData } = admin.storage.from('event-assets').getPublicUrl(filePath);

    return NextResponse.json({
      success: true,
      url: publicUrlData.publicUrl,
      sizeBytes: finalBuffer.length,
      format: finalExt,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error uploading sponsor logo';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
