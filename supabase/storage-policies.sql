-- ==============================================================================
-- SUPABASE STORAGE CONFIGURATION
-- Jalankan script ini di Supabase SQL Editor setelah menjalankan schema.sql
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- BUCKET: payment-proofs (private — hanya backend & admin yang bisa akses)
-- ------------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'payment-proofs',
  'payment-proofs',
  false,                          -- private bucket
  5242880,                        -- max 5MB per file
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- ------------------------------------------------------------------------------
-- BUCKET: event-assets (public — logo, banner, thumbnail)
-- ------------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'event-assets',
  'event-assets',
  true,                           -- public bucket
  10485760,                       -- max 10MB per file
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/gif']
)
ON CONFLICT (id) DO UPDATE SET
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- ==============================================================================
-- STORAGE RLS POLICIES: payment-proofs
-- ==============================================================================

-- Hapus policy lama jika ada (idempotent)
DROP POLICY IF EXISTS "Service role can upload payment proofs" ON storage.objects;
DROP POLICY IF EXISTS "Service role can read payment proofs" ON storage.objects;
DROP POLICY IF EXISTS "Service role can delete payment proofs" ON storage.objects;
DROP POLICY IF EXISTS "Admins can read payment proofs" ON storage.objects;

-- 1. Service role (backend API) bisa upload bukti bayar
CREATE POLICY "Service role can upload payment proofs"
ON storage.objects FOR INSERT
TO service_role
WITH CHECK (bucket_id = 'payment-proofs');

-- 2. Service role bisa baca (untuk generate signed URL)
CREATE POLICY "Service role can read payment proofs"
ON storage.objects FOR SELECT
TO service_role
USING (bucket_id = 'payment-proofs');

-- 3. Service role bisa hapus (cleanup / replace)
CREATE POLICY "Service role can delete payment proofs"
ON storage.objects FOR DELETE
TO service_role
USING (bucket_id = 'payment-proofs');

-- 4. Admin yang sudah login bisa baca bukti bayar
CREATE POLICY "Admins can read payment proofs"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'payment-proofs'
  AND EXISTS (
    SELECT 1 FROM public.admins
    WHERE auth_user_id = auth.uid()
    AND is_active = true
  )
);

-- ==============================================================================
-- STORAGE RLS POLICIES: event-assets
-- ==============================================================================

DROP POLICY IF EXISTS "Public can read event assets" ON storage.objects;
DROP POLICY IF EXISTS "Admins can upload event assets" ON storage.objects;
DROP POLICY IF EXISTS "Admins can delete event assets" ON storage.objects;
DROP POLICY IF EXISTS "Service role full access event assets" ON storage.objects;

-- 1. Semua orang bisa baca (public bucket)
CREATE POLICY "Public can read event assets"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'event-assets');

-- 2. Admin yang sudah login bisa upload
CREATE POLICY "Admins can upload event assets"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'event-assets'
  AND EXISTS (
    SELECT 1 FROM public.admins
    WHERE auth_user_id = auth.uid()
    AND is_active = true
  )
);

-- 3. Admin yang sudah login bisa hapus
CREATE POLICY "Admins can delete event assets"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'event-assets'
  AND EXISTS (
    SELECT 1 FROM public.admins
    WHERE auth_user_id = auth.uid()
    AND is_active = true
  )
);

-- 4. Service role full access
CREATE POLICY "Service role full access event assets"
ON storage.objects FOR ALL
TO service_role
USING (bucket_id = 'event-assets')
WITH CHECK (bucket_id = 'event-assets');

