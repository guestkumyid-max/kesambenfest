-- ==============================================================================
-- RUNNING EVENT SEED DATA
-- Default realistic event, packages, bank accounts, media partners & vouchers
-- ==============================================================================

-- 1. Insert Default Event
INSERT INTO public.events (
    id,
    name,
    slug,
    tagline,
    description,
    logo_url,
    banner_url,
    event_date,
    event_time,
    event_location,
    event_address,
    maps_url,
    whatsapp_number,
    contact_email,
    instagram_url,
    route_info,
    regulations,
    faq,
    payment_expiry_hours,
    registration_status
) VALUES (
    'e0000000-0000-0000-0000-000000000001',
    'Nusantara Marathon 2026 - Run for the Future',
    'nusantara-marathon-2026',
    'Lari Bersama Satukan Energi untuk Indonesia Berkelanjutan',
    'Nusantara Marathon 2026 adalah ajang lari tahunan berskala nasional dan internasional yang mengajak seluruh lapisan masyarakat—mulai dari pelari profesional, komunitas, keluarga, hingga anak-anak—untuk merayakan gaya hidup sehat, sportivitas, dan kebersamaan di jantung ibu kota.',
    'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=1600&auto=format&fit=crop&q=80',
    '2026-10-25 05:30:00+07',
    '05:30 - 11:00 WIB',
    'Stadion Utama Gelora Bung Karno (GBK), Senayan, Jakarta',
    'Jl. Pintu Satu Senayan, Gelora, Kecamatan Tanah Abang, Kota Jakarta Pusat, DKI Jakarta 10270',
    'https://maps.google.com/?q=Gelora+Bung+Karno',
    '6281234567890',
    'info@nusantaramarathon.id',
    'https://instagram.com/nusantaramarathon',
    'Rute lari melintasi koridor Sudirman - Thamrin - Semanggi dengan jalan steril berstandar internasional, dilengkapi titik hidrasi setiap 2.5 KM, pos medis setiap 1.5 KM, serta cheermatic cheering zone di 8 titik strategis.',
    '1. Peserta wajib hadir minimal 45 menit sebelum flag-off sesuai kategori masing-masing.\n2. BIB number wajib dipasang di bagian depan dada dan tidak boleh dialihkan ke orang lain.\n3. Peserta di bawah umur wajib didampingi wali/orang tua.\n4. Peserta wajib mematuhi arahan marshal dan tim medis di lintasan.',
    '[
        {"question": "Kapan dan di mana pengambilan Race Pack (RPC)?", "answer": "Pengambilan Race Pack dilaksanakan pada H-3 hingga H-1 sebelum event di Exhibition Hall GBK Senayan mulai pukul 10:00 - 20:00 WIB dengan membawa e-voucher pendaftaran dan identitas diri asli."},
        {"question": "Apakah pendaftaran paket Duo, Triple, atau Quarted bisa diwakilkan saat pengambilan RPC?", "answer": "Bisa, perwakilan PIC atau salah satu peserta dapat mengambil Race Pack untuk seluruh anggota tim dengan membawa surat kuasa dan salinan identitas seluruh anggota."},
        {"question": "Bagaimana ketentuan batas waktu pembayaran?", "answer": "Calon peserta diberikan waktu 24 jam setelah mengisi formulir untuk melakukan transfer dan mengunggah bukti pembayaran. Pendaftaran yang melewati batas waktu akan otomatis dibatalkan sistem."},
        {"question": "Apakah nomor BIB bisa memilih sendiri?", "answer": "Nomor BIB dialokasikan otomatis oleh sistem komputasi berstandar transaksi database untuk memastikan keunikan dan mencegah nomor ganda."},
        {"question": "Apakah biaya pendaftaran dapat di-refund?", "answer": "Biaya pendaftaran yang telah diverifikasi dan disetujui tidak dapat dibatalkan atau di-refund sesuai regulasi perlombaan."}
    ]'::jsonb,
    24,
    'OPEN'
) ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    tagline = EXCLUDED.tagline,
    description = EXCLUDED.description;

-- 2. Insert Ticket Packages
INSERT INTO public.ticket_packages (
    id,
    event_id,
    name,
    slug,
    description,
    price,
    thumbnail_url,
    participant_count,
    min_age,
    quota,
    registered_count,
    facilities,
    is_active,
    sort_order
) VALUES 
(
    'p0000000-0000-0000-0000-000000000001',
    'e0000000-0000-0000-0000-000000000001',
    'Single 10K Run',
    'single-10k-run',
    'Kategori individu 10K untuk pelari yang ingin menguji ketahanan, kecepatan, dan personal best dengan rute aspal steril.',
    250000,
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&auto=format&fit=crop&q=80',
    1,
    15,
    500,
    12,
    '["BIB Number dengan RFID Timing Chip", "Jersey Lari Dry-Fit Eksklusif", "Finisher Medal Logam Premium", "Hydration & Nutrition Refreshment", "Asuransi Perlombaan", "Goodie Bag & Produk Sponsor", "E-Certificate Resmi"]'::jsonb,
    true,
    1
),
(
    'p0000000-0000-0000-0000-000000000002',
    'e0000000-0000-0000-0000-000000000002',
    'Duo 5K Challenge',
    'duo-5k-challenge',
    'Paket untuk 2 orang peserta. Cocok untuk pasangan, sahabat, atau orang tua dan anak (usia minimal 2 tahun).',
    450000,
    'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&auto=format&fit=crop&q=80',
    2,
    2,
    300,
    8,
    '["2x BIB Number Unik Berurutan", "2x Jersey Lari Duo Edition", "2x Finisher Medal Berpasangan", "Hydration & Buah Segar", "Foto Finisher Eksklusif di Backdrop", "2x Asuransi Perlombaan", "2x Goodie Bag"]'::jsonb,
    true,
    2
),
(
    'p0000000-0000-0000-0000-000000000003',
    'e0000000-0000-0000-0000-000000000003',
    'Triple Fun Run',
    'triple-fun-run',
    'Paket grup 3 orang peserta. Sangat pas untuk trio komunitas, keluarga kecil, atau rekan kerja (usia minimal 2 tahun).',
    650000,
    'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600&auto=format&fit=crop&q=80',
    3,
    2,
    200,
    5,
    '["3x BIB Number Unik", "3x Jersey Lari Spesial Komunitas", "3x Finisher Medal", "Hydration & Isotonik", "3x E-Certificate", "3x Goodie Bag Sponsor", "Stiker Tim Eksklusif"]'::jsonb,
    true,
    3
),
(
    'p0000000-0000-0000-0000-000000000004',
    'e0000000-0000-0000-0000-000000000004',
    'Quarted Family Run',
    'quarted-family-run',
    'Paket spesial 4 orang peserta untuk keluarga besar atau regu sahabat. Seru, sehat, dan penuh kenangan (usia minimal 2 tahun).',
    850000,
    'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&auto=format&fit=crop&q=80',
    4,
    2,
    150,
    4,
    '["4x BIB Number Unik", "4x Jersey Lari Family Series", "4x Finisher Medal Interlocking", "Paket Snack Sehat & Minuman", "Sesi Foto Finisher Keluarga di VIP Zone", "4x Asuransi Perlombaan", "4x Goodie Bag Komplit"]'::jsonb,
    true,
    4
) ON CONFLICT (id) DO NOTHING;

-- 3. Insert Bank Accounts
INSERT INTO public.bank_accounts (
    id,
    bank_name,
    account_number,
    account_holder,
    logo_url,
    is_active,
    sort_order
) VALUES
(
    'b0000000-0000-0000-0000-000000000001',
    'Bank Central Asia (BCA)',
    '8001234567',
    'PT NUSANTARA EVENT LARI',
    'https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg',
    true,
    1
),
(
    'b0000000-0000-0000-0000-000000000002',
    'Bank Mandiri',
    '1370098765432',
    'PT NUSANTARA EVENT LARI',
    'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg',
    true,
    2
),
(
    'b0000000-0000-0000-0000-000000000003',
    'Bank Rakyat Indonesia (BRI)',
    '012301009988501',
    'PT NUSANTARA EVENT LARI',
    'https://upload.wikimedia.org/wikipedia/commons/6/68/BANK_BRI_logo.svg',
    true,
    3
),
(
    'b0000000-0000-0000-0000-000000000004',
    'Bank Negara Indonesia (BNI)',
    '0987654321',
    'PT NUSANTARA EVENT LARI',
    'https://upload.wikimedia.org/wikipedia/id/5/55/BNI_logo.svg',
    true,
    4
) ON CONFLICT (id) DO NOTHING;

-- 4. Insert Vouchers
INSERT INTO public.vouchers (
    id,
    code,
    name,
    discount_type,
    discount_value,
    minimum_transaction,
    maximum_discount,
    usage_limit,
    used_count,
    start_date,
    end_date,
    is_active
) VALUES
(
    'v0000000-0000-0000-0000-000000000001',
    'EARLYBIRD26',
    'Diskon Early Bird Pelari Cepat 15%',
    'PERCENTAGE',
    15,
    200000,
    50000,
    100,
    14,
    now() - INTERVAL '10 days',
    now() + INTERVAL '60 days',
    true
),
(
    'v0000000-0000-0000-0000-000000000002',
    'RUNKOMUNITAS',
    'Potongan Spesial Komunitas Rp 50.000',
    'NOMINAL',
    50000,
    400000,
    50000,
    50,
    6,
    now() - INTERVAL '5 days',
    now() + INTERVAL '90 days',
    true
) ON CONFLICT (id) DO NOTHING;

-- 5. Insert Media Partners & Sponsors
INSERT INTO public.media_partners (
    id,
    event_id,
    name,
    type,
    logo_url,
    website_url,
    is_active,
    sort_order
) VALUES
(
    'm0000000-0000-0000-0000-000000000001',
    'e0000000-0000-0000-0000-000000000001',
    'Pocari Sweat Ion Water',
    'SPONSOR',
    'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=200&auto=format&fit=crop&q=80',
    'https://pocarisweat.id',
    true,
    1
),
(
    'm0000000-0000-0000-0000-000000000002',
    'e0000000-0000-0000-0000-000000000001',
    'Garmin Indonesia',
    'SPONSOR',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&auto=format&fit=crop&q=80',
    'https://garmin.co.id',
    true,
    2
),
(
    'm0000000-0000-0000-0000-000000000003',
    'e0000000-0000-0000-0000-000000000001',
    'Running Indonesia Magazine',
    'MEDIA_PARTNER',
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=200&auto=format&fit=crop&q=80',
    'https://runningindonesia.com',
    true,
    3
),
(
    'm0000000-0000-0000-0000-000000000004',
    'e0000000-0000-0000-0000-000000000001',
    'Jakarta Runners Community',
    'COMMUNITY_PARTNER',
    'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=200&auto=format&fit=crop&q=80',
    'https://instagram.com/jakartarunners',
    true,
    4
) ON CONFLICT (id) DO NOTHING;
