-- ==============================================================================
-- KESAMBEN FEST 2026 - RESET & BERSIHKAN DATA TESTING PENDAFTARAN
-- ==============================================================================
-- Script ini aman dijalankan sebelum website dipublikasikan secara resmi ke publik.
-- 
-- APA SAJA YANG DIBERSIHKAN:
-- 1. Data registrasi test (registrations)
-- 2. Data peserta test & nomor BIB (participants) -> otomatis terhapus via CASCADE
-- 3. Data pembayaran test (payments) -> otomatis terhapus via CASCADE
-- 4. Log verifikasi pembayaran (payment_logs) -> otomatis terhapus via CASCADE
-- 5. Log pengiriman email test (email_logs)
-- 6. Log audit (audit_logs)
-- 7. Reset nomor urut BIB (bib_sequence) agar peserta asli mulai dari BIB-0001
-- 8. Reset kuota terpakai paket tiket (registered_count) kembali ke 0
-- 9. Reset counter penggunaan voucher (used_count) kembali ke 0
--
-- YANG TETAP AMAN / TIDAK DIHAPUS:
-- - Data Event (nama lomba, tanggal, lokasi, banner)
-- - Paket Tiket & Harga (ticket_packages)
-- - Rekening Bank Panitia (bank_accounts)
-- - Sponsor & Media Partner (media_partners: GudangTech, Kasir Digital, dll.)
-- - Data Kode Voucher (vouchers)
-- - Akun Admin (admins)
-- ==============================================================================

BEGIN;

-- 1. Hapus seluruh data registrasi test (otomatis menghapus participants, payments, logs via CASCADE)
DELETE FROM public.registrations;

-- 2. Hapus riwayat log email dan audit testing
DELETE FROM public.email_logs;
DELETE FROM public.audit_logs;

-- 3. Reset nomor urut BIB agar mulai kembali dari 1 (BIB-0001)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM pg_class WHERE relkind = 'S' AND relname = 'bib_sequence') THEN
        ALTER SEQUENCE public.bib_sequence RESTART WITH 1;
    END IF;
END $$;

-- 4. Reset counter kuota terpakai pada paket tiket menjadi 0
UPDATE public.ticket_packages 
SET registered_count = 0;

-- 5. Reset penggunaan voucher diskon menjadi 0
UPDATE public.vouchers 
SET used_count = 0;

COMMIT;

-- Verifikasi hasil pembersihan
SELECT 'Registrations' as tabel, count(*) as sisa_data FROM public.registrations
UNION ALL
SELECT 'Participants' as tabel, count(*) as sisa_data FROM public.participants
UNION ALL
SELECT 'Payments' as tabel, count(*) as sisa_data FROM public.payments;

