import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import sharp from 'sharp';

const MAX_SIZE = 15 * 1024 * 1024; // 15MB limit
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/gif'];

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const folder = (formData.get('folder') as string) || 'banners';

    if (!file) {
      return NextResponse.json({ success: false, error: 'File gambar wajib dipilih.' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: 'Format file tidak didukung. Harap unggah PNG, JPG, WEBP, atau SVG.' },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json({ success: false, error: 'Ukuran file melebihi 15MB.' }, { status: 400 });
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

    if (file.type === 'image/svg+xml') {
      finalExt = 'svg';
      finalContentType = 'image/svg+xml';
    } else {
      try {
        const resizeWidth = folder === 'logos' ? 800 : 1920;
        finalBuffer = await sharp(buffer)
          .resize({ width: resizeWidth, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 82, effort: 5 })
          .toBuffer();
      } catch (sharpErr) {
        console.warn('Sharp compression fallback, keeping buffer as webp:', sharpErr);
      }
    }

    const filePath = `settings/${folder}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${finalExt}`;

    const { data: uploadData, error: uploadErr } = await admin.storage
      .from('event-assets')
      .upload(filePath, finalBuffer, {
        contentType: finalContentType,
        cacheControl: '3600',
        upsert: true,
      });

    if (uploadErr) {
      console.error('Supabase storage upload error:', uploadErr);
      return NextResponse.json(
        { success: false, error: `Gagal mengunggah file ke Supabase Storage: ${uploadErr.message}` },
        { status: 500 }
      );
    }

    const { data: publicUrlData } = admin.storage.from('event-assets').getPublicUrl(uploadData.path);

    return NextResponse.json({
      success: true,
      url: publicUrlData.publicUrl,
      size: finalBuffer.length,
      format: finalExt,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Terjadi kesalahan sistem saat unggah gambar.';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

