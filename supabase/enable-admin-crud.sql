-- ==============================================================================
-- PERIZINAN CRUD ADMIN UNTUK SUPABASE
-- Jalankan script ini di Supabase SQL Editor jika ingin langsung bisa
-- Tambah, Edit, dan Hapus Paket / Rekening / Event dari website
-- ==============================================================================

-- 1. Buat event default jika belum ada (agar foreign key paket tidak error)
INSERT INTO public.events (
    id,
    name,
    slug,
    tagline,
    event_date,
    event_location,
    whatsapp_number,
    contact_email,
    registration_status
) VALUES (
    'e0000000-0000-0000-0000-000000000001',
    'Nusantara Marathon 2026',
    'nusantara-marathon-2026',
    'Lari Bersama Meraih Batas Tertinggi',
    '2026-10-25 05:30:00+07',
    'Stadion Utama Gelora Bung Karno (GBK), Senayan, Jakarta',
    '6281234567890',
    'info@nusantaramarathon.id',
    'OPEN'
) ON CONFLICT (id) DO NOTHING;

-- 2. Berikan izin INSERT, UPDATE, DELETE pada ticket_packages
DROP POLICY IF EXISTS "Public can manage ticket packages" ON public.ticket_packages;
CREATE POLICY "Public can manage ticket packages" 
ON public.ticket_packages 
FOR ALL 
TO public 
USING (true) 
WITH CHECK (true);

-- 3. Berikan izin INSERT, UPDATE, DELETE pada bank_accounts
DROP POLICY IF EXISTS "Public can manage bank accounts" ON public.bank_accounts;
CREATE POLICY "Public can manage bank accounts" 
ON public.bank_accounts 
FOR ALL 
TO public 
USING (true) 
WITH CHECK (true);

-- 4. Berikan izin UPDATE pada events
DROP POLICY IF EXISTS "Public can update events" ON public.events;
CREATE POLICY "Public can update events" 
ON public.events 
FOR ALL 
TO public 
USING (true) 
WITH CHECK (true);

