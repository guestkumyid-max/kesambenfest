import { createAdminClient } from './supabase/admin';
import { createServerSupabaseClient } from './supabase/server';
import {
  EventInfo,
  TicketPackage,
  Registration,
  Participant,
  BankAccount,
  Payment,
  Voucher,
  MediaPartner,
  RegistrationStatus,
  JerseySize,
  IdentityType,
  BloodType,
  EmailLog,
} from './types';
import {
  generateRegistrationCode,
  generateBibNumber,
  sanitizeUsername,
  generateSecureToken,
} from './utils';
import { sendNotificationEmail } from './email';

// ============================================================================
// INITIAL SEED DATA (Used for Supabase fallback & immediate interactive demo)
// ============================================================================

const defaultEvent: EventInfo = {
  id: 'e0000000-0000-0000-0000-000000000001',
  name: 'KESAMBENFEST',
  slug: 'kesamben-fest-2026',
  tagline: 'Run On Sunday 5K - Blitar',
  description:
    'Run on Sunday adalah event lari kali kedua yang dipersembahkan untuk seluruh penggiat olahraga yang diperuntukkan untuk umum, pemuda, keluarga, dan seluruh komunitas lari.',
  logo_url: '/images/logo-run-on-sunday.png',
  banner_url: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=1600&auto=format&fit=crop&q=80',
  event_date: '2026-12-20T05:30:00+07:00',
  event_time: '05:30 WIB',
  event_location: 'SMK Pemuda 3 Kesamben, Kabupaten Blitar',
  event_address: 'SMK Pemuda 3 Kesamben, Kec. Kesamben, Kab. Blitar, Jawa Timur',
  maps_url: 'https://maps.google.com/?q=SMK+Pemuda+3+Kesamben+Blitar',
  whatsapp_number: '6285152043694',
  contact_email: 'tiket@kesambenfest.my.id',
  instagram_url: 'https://instagram.com/kesambenfest',
  route_info:
    'Rute 5K dengan titik Start & Finish di SMK Pemuda 3 Kesamben, melintasi kawasan asri dan udara sejuk pedesaan Kecamatan Kesamben, Kabupaten Blitar. Lintasan datar (flat) ramah pemula dan keluarga, dilengkapi pos hidrasi, tim medis siaga, serta marshal Karang Taruna di setiap titik persimpangan. Tidak ada batas Cut Off Time (COT).',
  regulations:
    '1. Aktivitas Fun Run 5K: Event ini bertema lari santai (fun run) dan TIDAK ADA batas Cut Off Time (COT).\n2. Waktu Pelaksanaan: Start race dimulai pukul 05:30 WIB (Minggu, 20 Desember 2026). Titik Start & Finish di SMK Pemuda 3 Kesamben. Seluruh peserta wajib hadir di lokasi kumpul 30 menit sebelum race dimulai (pukul 05:00 WIB).\n3. Batasan Usia: Tidak ada batasan usia untuk mengikuti kegiatan ini (terbuka untuk umum, pemuda, keluarga, dan seluruh komunitas lari).\n4. Nomor BIB & Eliminasi: Seluruh peserta wajib memasang nomor BIB resmi selama perlombaan. Panitia berhak mengeliminasi peserta yang tanpa menggunakan nomor BIB ketika race berlangsung.\n5. Pengambilan Nomor BIB: Pengambilan nomor BIB dilaksanakan pada tanggal 16 - 17 Desember 2026 di Samadya Coffee Kesamben dengan membawa bukti nomor registrasi peserta. Pengambilan nomor BIB dapat diwakilkan dengan membawa nomor registrasi peserta yang diwakilkan. Pengambilan BIB hanya dilayani pada tempat, tanggal, dan jam yang ditentukan oleh panitia.\n6. Larangan Minuman Keras & Diskriminasi: Dilarang membawa alkohol serta zat terlarang lainnya. No space for rasisme, ujaran kebencian, SARA, dan LGBT.\n7. Ganti Rugi Kerusuhan: Melakukan kerusuhan di lokasi acara atau radius kurang dari 5 km dari lokasi wajib mengganti seluruh biaya kerugian yang ditimbulkan.\n8. Tanggung Jawab Barang Pribadi: Untuk barang pribadi peserta yang hilang 100% adalah tanggung jawab peserta.\n9. Dokumentasi & Publikasi: Peserta menyetujui seluruh dokumen baik foto maupun video peserta yang diambil oleh tim official akan dipublish di akun official sosial media Kesamben Fest.\n10. Fasilitas Peserta: Official Medic siaga, Free Fast Cleaning Shoes, Nomor BIB Resmi, Medali Finisher, Refreshment & Isotonik, serta Kupon Doorprize.',
  faq: [
    {
      question: 'Kapan dan di mana pengambilan Nomor BIB?',
      answer:
        'Pengambilan nomor BIB dilaksanakan pada tanggal 16 - 17 Desember 2026 di Samadya Coffee Kesamben dengan membawa bukti nomor registrasi peserta. Pengambilan Nomor BIB dapat diwakilkan dengan membawa nomor registrasi peserta yang diwakilkan. Pengambilan BIB hanya dilayani pada tempat, tanggal, dan jam yang ditentukan oleh panitia.',
    },
    {
      question: 'Apakah ada batasan usia dan Cut Off Time (COT)?',
      answer:
        'Tidak ada batasan usia (semua usia boleh ikut, terbuka untuk umum, keluarga, dan komunitas). Aktivitas bertema Fun Run 5K sehingga tidak ada batasan Cut Off Time (COT).',
    },
    {
      question: 'Apa saja fasilitas yang didapatkan peserta?',
      answer:
        'Setiap peserta mendapatkan Official Medic siaga, Free Fast Cleaning Shoes, Nomor BIB Resmi, Medali Finisher 3D, Refreshment hidrasi & isotonik, serta Kupon Doorprize.',
    },
    {
      question: 'Jam berapa race dimulai dan kapan harus hadir?',
      answer:
        'Start race dimulai pukul 05:30 WIB pada hari Minggu, 20 Desember 2026 dengan titik Start & Finish di SMK Pemuda 3 Kesamben. Peserta wajib hadir di lokasi 30 menit sebelum race dimulai (pukul 05:00 WIB) untuk pemanasan.',
    },
    {
      question: 'Bagaimana jika pengambilan BIB diwakilkan?',
      answer:
        'Pengambilan Nomor BIB dapat diwakilkan dengan menunjukkan bukti nomor registrasi peserta yang diwakilkan kepada petugas panitia di Samadya Coffee Kesamben pada tanggal 16 - 17 Desember 2026.',
    },
  ],
  payment_expiry_hours: 24,
  registration_status: 'OPEN',
};

const defaultPackages: TicketPackage[] = [];

const defaultBankAccounts: BankAccount[] = [];

const defaultVouchers: Voucher[] = [];

const defaultMediaPartners: MediaPartner[] = [];

// Sample existing approved registration for realistic dashboard view
const sampleRegistrations: Registration[] = [];

// Persistent runtime store for when Supabase is running in local fallback mode
// Global singleton pattern on Node.js to persist during dev server hot reloads
const globalStore = global as unknown as {
  _eventStore?: EventInfo;
  _packagesStore?: TicketPackage[];
  _bankStore?: BankAccount[];
  _vouchersStore?: Voucher[];
  _mediaStore?: MediaPartner[];
  _registrationsStore?: Registration[];
  _emailLogsStore?: EmailLog[];
  _bibCounter?: number;
  _regCounter?: number;
  _maxRegNumber?: number;
};

// Clean initialization - zero dummy data
globalStore._eventStore = globalStore._eventStore || { ...defaultEvent };
globalStore._packagesStore = [];
globalStore._bankStore = [];
globalStore._vouchersStore = [];
globalStore._mediaStore = [];
globalStore._registrationsStore = [];
globalStore._emailLogsStore = [];
globalStore._bibCounter = 0;
globalStore._regCounter = 0;
globalStore._maxRegNumber = globalStore._maxRegNumber || 0;

function extractRegNumber(code?: string | null): number {
  if (!code) return 0;
  const match = code.match(/REG-\d{4}-(\d+)/i);
  if (match && match[1]) {
    const num = parseInt(match[1], 10);
    return !isNaN(num) && num > 0 ? num : 0;
  }
  return 0;
}

// ============================================================================
// DATA SERVICE IMPLEMENTATION
// ============================================================================

export const dataService = {
  // 1. EVENT INFORMATION
  async getEvent(): Promise<EventInfo> {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase.from('events').select('*').limit(1).single();
        if (!error && data) {
          const rawFaq = (Array.isArray(data.faq) && data.faq.length > 0 ? data.faq : defaultEvent.faq) as {
            question?: string;
            answer?: string;
          }[];
          const sanitizedFaq = rawFaq.map(item => ({
            question: item.question || '',
            answer: typeof item.answer === 'string'
              ? item.answer.replace(/Raya Coff?ee?/gi, 'Samadya Coffee')
              : item.answer || '',
          }));

          const sanitizedRegulations = (data.regulations || defaultEvent.regulations)
            .replace(/Raya Coff?ee?/gi, 'Samadya Coffee');

          const sanitizedLocation =
            data.event_location && data.event_location.trim() !== '' && !data.event_location.includes('Kecamatan Kesamben, Kabupaten Blitar')
              ? data.event_location
              : 'SMK Pemuda 3 Kesamben, Kabupaten Blitar';

          return {
            ...defaultEvent,
            ...data,
            name: data.name ?? defaultEvent.name,
            tagline: data.tagline ?? '',
            description: data.description ?? '',
            logo_url: data.logo_url && !data.logo_url.includes('images.unsplash.com') ? data.logo_url : '/images/logo-run-on-sunday.png',
            banner_url: data.banner_url ?? '',
            event_date: data.event_date ?? defaultEvent.event_date,
            event_time: data.event_time ?? defaultEvent.event_time,
            event_location: sanitizedLocation,
            event_address:
              data.event_address && data.event_address.trim() !== '' && !data.event_address.includes('Raya Kesamben, Kec. Kesamben')
                ? data.event_address
                : defaultEvent.event_address,
            maps_url:
              data.maps_url && data.maps_url.includes('google.com') && !data.maps_url.includes('q=Kesamben+Blitar')
                ? data.maps_url
                : defaultEvent.maps_url,
            whatsapp_number: data.whatsapp_number ?? '',
            contact_email: data.contact_email ?? '',
            instagram_url: data.instagram_url ?? '',
            route_info: data.route_info ?? defaultEvent.route_info,
            regulations: sanitizedRegulations,
            faq: sanitizedFaq,
            payment_expiry_hours: data.payment_expiry_hours ?? 24,
            registration_status: data.registration_status ?? 'OPEN',
          } as EventInfo;
        }
      } catch (e) {
        console.warn('Supabase fetch event fallback:', e);
      }
    }
    return globalStore._eventStore || defaultEvent;
  },

  async updateEvent(updates: Partial<EventInfo>): Promise<EventInfo> {
    const admin = createAdminClient();
    if (admin) {
      try {
        const { data, error } = await admin
          .from('events')
          .update(updates)
          .eq('id', updates.id || defaultEvent.id)
          .select()
          .single();
        if (!error && data) {
          const rawFaq = (Array.isArray(data.faq) && data.faq.length > 0 ? data.faq : defaultEvent.faq) as {
            question?: string;
            answer?: string;
          }[];
          const sanitizedFaq = rawFaq.map(item => ({
            question: item.question || '',
            answer: typeof item.answer === 'string'
              ? item.answer.replace(/Raya Coff?ee?/gi, 'Samadya Coffee')
              : item.answer || '',
          }));

          const sanitizedRegulations = (data.regulations || defaultEvent.regulations)
            .replace(/Raya Coff?ee?/gi, 'Samadya Coffee');

          const sanitizedLocation =
            data.event_location && data.event_location.trim() !== '' && !data.event_location.includes('Kecamatan Kesamben, Kabupaten Blitar')
              ? data.event_location
              : 'SMK Pemuda 3 Kesamben, Kabupaten Blitar';

          return {
            ...defaultEvent,
            ...data,
            name: data.name ?? defaultEvent.name,
            tagline: data.tagline ?? '',
            description: data.description ?? '',
            logo_url: data.logo_url && !data.logo_url.includes('images.unsplash.com') ? data.logo_url : '/images/logo-run-on-sunday.png',
            banner_url: data.banner_url ?? '',
            event_date: data.event_date ?? defaultEvent.event_date,
            event_time: data.event_time ?? defaultEvent.event_time,
            event_location: sanitizedLocation,
            event_address:
              data.event_address && data.event_address.trim() !== '' && !data.event_address.includes('Raya Kesamben, Kec. Kesamben')
                ? data.event_address
                : defaultEvent.event_address,
            maps_url:
              data.maps_url && data.maps_url.includes('google.com') && !data.maps_url.includes('q=Kesamben+Blitar')
                ? data.maps_url
                : defaultEvent.maps_url,
            whatsapp_number: data.whatsapp_number ?? '',
            contact_email: data.contact_email ?? '',
            instagram_url: data.instagram_url ?? '',
            route_info: data.route_info ?? defaultEvent.route_info,
            regulations: sanitizedRegulations,
            faq: sanitizedFaq,
            payment_expiry_hours: data.payment_expiry_hours ?? 24,
            registration_status: data.registration_status ?? 'OPEN',
          } as EventInfo;
        }
      } catch (e) {
        console.warn('Supabase update event fallback:', e);
      }
    }
    globalStore._eventStore = { ...globalStore._eventStore!, ...updates, updated_at: new Date().toISOString() };
    return globalStore._eventStore;
  },

  // 2. PACKAGES
  async getPackages(): Promise<TicketPackage[]> {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('ticket_packages')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true });
        if (!error && data && data.length > 0) return data as TicketPackage[];
      } catch (e) {
        console.warn('Supabase fetch packages fallback:', e);
      }
    }
    return (globalStore._packagesStore || []).filter(p => p.is_active);
  },

  async getAllPackagesAdmin(): Promise<TicketPackage[]> {
    const admin = createAdminClient();
    if (admin) {
      try {
        const { data, error } = await admin
          .from('ticket_packages')
          .select('*')
          .order('sort_order', { ascending: true });
        if (!error && data) return data as TicketPackage[];
      } catch (e) {
        console.warn('Supabase fetch all packages admin fallback:', e);
      }
    }
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('ticket_packages')
          .select('*')
          .order('sort_order', { ascending: true });
        if (!error && data && data.length > 0) return data as TicketPackage[];
      } catch (e) {
        console.warn('Supabase fetch all packages fallback:', e);
      }
    }
    return globalStore._packagesStore || [];
  },

  async getPackageById(id: string): Promise<TicketPackage | null> {
    const packages = await this.getAllPackagesAdmin();
    return packages.find(p => p.id === id || p.slug === id) || null;
  },

  async savePackage(pkg: Partial<TicketPackage>): Promise<TicketPackage> {
    const admin = createAdminClient();
    if (!admin) {
      // In-memory fallback if no Supabase configured
      if (pkg.id) {
        const idx = (globalStore._packagesStore || []).findIndex(p => p.id === pkg.id);
        if (idx !== -1) {
          globalStore._packagesStore![idx] = { ...globalStore._packagesStore![idx], ...pkg } as TicketPackage;
          return globalStore._packagesStore![idx];
        }
      }
      const newPkg: TicketPackage = {
        id: pkg.id || `p_${Date.now()}`,
        event_id: pkg.event_id || defaultEvent.id,
        name: pkg.name || 'Paket Lari Baru',
        slug: pkg.slug || (pkg.name || 'paket').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        description: pkg.description || '',
        price: Number(pkg.price) || 0,
        thumbnail_url: pkg.thumbnail_url || 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600',
        participant_count: Number(pkg.participant_count) || 1,
        min_age: Number(pkg.min_age) || 15,
        quota: Number(pkg.quota) || 100,
        registered_count: pkg.registered_count || 0,
        facilities: pkg.facilities || [],
        is_active: pkg.is_active ?? true,
        sort_order: Number(pkg.sort_order) || 1,
      };
      (globalStore._packagesStore || (globalStore._packagesStore = [])).push(newPkg);
      return newPkg;
    }

    // Pastikan ada event di tabel events Supabase agar foreign key tidak error
    const { data: existingEvents } = await admin.from('events').select('id').limit(1);
    let eventId = existingEvents?.[0]?.id;
    if (!eventId) {
      const { data: newEv } = await admin.from('events').insert({
        id: defaultEvent.id,
        name: defaultEvent.name,
        slug: defaultEvent.slug,
        tagline: defaultEvent.tagline,
        event_date: defaultEvent.event_date,
        event_location: defaultEvent.event_location,
        whatsapp_number: defaultEvent.whatsapp_number,
        contact_email: defaultEvent.contact_email,
      }).select('id').single();
      eventId = newEv?.id || defaultEvent.id;
    }

    // Generate unique slug per event
    const baseSlug = (pkg.slug || pkg.name || 'paket')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'paket';

    let finalSlug = baseSlug;
    let counter = 1;
    while (true) {
      let query = admin
        .from('ticket_packages')
        .select('id')
        .eq('event_id', eventId)
        .eq('slug', finalSlug);

      if (pkg.id) {
        query = query.neq('id', pkg.id);
      }

      const { data: existingSlug } = await query.limit(1);
      if (!existingSlug || existingSlug.length === 0) {
        break;
      }
      counter++;
      finalSlug = `${baseSlug}-${counter}`;
    }

    const packageData = {
      event_id: pkg.event_id || eventId,
      name: (pkg.name || '').trim() || 'Paket Tiket',
      slug: finalSlug,
      description: pkg.description ?? '',
      price: Math.max(0, Number(pkg.price) || 0),
      thumbnail_url: (pkg.thumbnail_url || '').trim() || 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600',
      participant_count: Math.max(1, Number(pkg.participant_count) || 1),
      min_age: Math.max(0, Number(pkg.min_age) || 0),
      quota: Math.max(1, Number(pkg.quota) || 100),
      facilities: Array.isArray(pkg.facilities) ? pkg.facilities : [],
      is_active: pkg.is_active ?? true,
      sort_order: Number(pkg.sort_order) || 0,
      updated_at: new Date().toISOString(),
    };

    if (pkg.id) {
      // UPDATE
      const { data, error } = await admin
        .from('ticket_packages')
        .update(packageData)
        .eq('id', pkg.id)
        .select()
        .single();

      if (error) {
        console.error('Supabase update package error:', error);
        throw new Error(`Gagal memperbarui paket tiket: ${error.message}`);
      }

      // Update in-memory sync
      const idx = (globalStore._packagesStore || []).findIndex(p => p.id === data.id);
      if (idx !== -1) globalStore._packagesStore![idx] = data as TicketPackage;
      else (globalStore._packagesStore || (globalStore._packagesStore = [])).push(data as TicketPackage);

      return data as TicketPackage;
    } else {
      // INSERT
      const { data, error } = await admin
        .from('ticket_packages')
        .insert({
          ...packageData,
          registered_count: 0,
        })
        .select()
        .single();

      if (error) {
        console.error('Supabase insert package error:', error);
        throw new Error(`Gagal menambahkan paket tiket baru: ${error.message}`);
      }

      (globalStore._packagesStore || (globalStore._packagesStore = [])).push(data as TicketPackage);
      return data as TicketPackage;
    }
  },

  async deletePackage(id: string): Promise<{ success: boolean; error?: string }> {
    const admin = createAdminClient();
    if (admin) {
      try {
        const { error } = await admin.from('ticket_packages').delete().eq('id', id);
        if (error) return { success: false, error: error.message };
        globalStore._packagesStore = (globalStore._packagesStore || []).filter(p => p.id !== id);
        return { success: true };
      } catch (e) {
        console.warn('Supabase delete package fallback:', e);
        return { success: false, error: e instanceof Error ? e.message : 'Gagal menghapus paket tiket.' };
      }
    }
    globalStore._packagesStore = (globalStore._packagesStore || []).filter(p => p.id !== id);
    return { success: true };
  },

  // 3. BANK ACCOUNTS
  async getBankAccounts(): Promise<BankAccount[]> {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('bank_accounts')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true });
        if (!error && data) return data as BankAccount[];
      } catch (e) {
        console.warn('Supabase bank accounts fallback:', e);
      }
    }
    return globalStore._bankStore || [];
  },

  async saveBankAccount(bank: Partial<BankAccount>): Promise<BankAccount> {
    const admin = createAdminClient();
    if (admin) {
      try {
        if (bank.id) {
          const { data, error } = await admin.from('bank_accounts').update(bank).eq('id', bank.id).select().single();
          if (!error && data) return data as BankAccount;
        } else {
          const { data, error } = await admin.from('bank_accounts').insert(bank).select().single();
          if (!error && data) return data as BankAccount;
        }
      } catch (e) {
        console.warn('Supabase save bank fallback:', e);
      }
    }

    if (bank.id) {
      const idx = globalStore._bankStore!.findIndex(b => b.id === bank.id);
      if (idx !== -1) {
        globalStore._bankStore![idx] = { ...globalStore._bankStore![idx], ...bank };
        return globalStore._bankStore![idx];
      }
    }

    const newBank: BankAccount = {
      id: bank.id || `b_${Date.now()}`,
      bank_name: bank.bank_name || 'Bank Baru',
      account_number: bank.account_number || '',
      account_holder: bank.account_holder || 'PT NUSANTARA EVENT LARI',
      logo_url: bank.logo_url || '',
      is_active: bank.is_active ?? true,
      sort_order: bank.sort_order || (globalStore._bankStore!.length + 1),
    };
    globalStore._bankStore!.push(newBank);
    return newBank;
  },

  async deleteBankAccount(id: string): Promise<{ success: boolean; error?: string }> {
    const admin = createAdminClient();
    if (admin && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
      try {
        const { error } = await admin.from('bank_accounts').delete().eq('id', id);
        if (error) return { success: false, error: error.message };
      } catch (e) {
        console.warn('Supabase delete bank fallback:', e);
      }
    }
    globalStore._bankStore = (globalStore._bankStore || []).filter(b => b.id !== id);
    return { success: true };
  },

  // 4. VOUCHERS
  async getVouchers(): Promise<Voucher[]> {
    const admin = createAdminClient();
    if (admin) {
      try {
        const { data, error } = await admin
          .from('vouchers')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && data) return data as Voucher[];
      } catch (e) {
        console.warn('Supabase admin vouchers fallback:', e);
      }
    }

    const supabase = await createServerSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('vouchers')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && data) return data as Voucher[];
      } catch (e) {
        console.warn('Supabase vouchers fallback:', e);
      }
    }
    return globalStore._vouchersStore || [];
  },

  async validateVoucher(
    code: string,
    subtotal: number
  ): Promise<{ valid: boolean; discount: number; message: string; voucher?: Voucher }> {
    const vouchers = await this.getVouchers();
    const cleanCode = code.trim().toUpperCase();
    const voucher = vouchers.find(v => v.code.toUpperCase() === cleanCode && v.is_active);

    if (!voucher) {
      return { valid: false, discount: 0, message: 'Kode voucher tidak ditemukan atau sudah tidak aktif.' };
    }

    const now = new Date();
    if (voucher.start_date && new Date(voucher.start_date) > now) {
      return { valid: false, discount: 0, message: 'Periode promo voucher ini belum dimulai.' };
    }
    if (voucher.end_date && new Date(voucher.end_date) < now) {
      return { valid: false, discount: 0, message: 'Masa berlaku voucher ini telah berakhir.' };
    }

    if (subtotal < (voucher.minimum_transaction || 0)) {
      return {
        valid: false,
        discount: 0,
        message: `Minimal transaksi untuk voucher ini adalah Rp ${(voucher.minimum_transaction || 0).toLocaleString('id-ID')}.`,
      };
    }

    if (voucher.usage_limit && (voucher.used_count || 0) >= voucher.usage_limit) {
      return { valid: false, discount: 0, message: 'Kuota penggunaan voucher ini sudah habis.' };
    }

    let discount = 0;
    if (voucher.discount_type === 'PERCENTAGE') {
      discount = (subtotal * voucher.discount_value) / 100;
      if (voucher.maximum_discount && discount > voucher.maximum_discount) {
        discount = voucher.maximum_discount;
      }
    } else {
      discount = voucher.discount_value;
    }

    if (discount > subtotal) discount = subtotal;

    return {
      valid: true,
      discount,
      message: `Voucher "${voucher.name}" berhasil diterapkan! Potongan Rp ${discount.toLocaleString('id-ID')}.`,
      voucher,
    };
  },

  async saveVoucher(v: Partial<Voucher>): Promise<Voucher> {
    const admin = createAdminClient();
    const cleanCode = (v.code || 'PROMO').toUpperCase().trim().replace(/\s+/g, '');

    const parseBoundaryDate = (val: string | undefined, endOfDay: boolean): string => {
      if (!val) {
        return endOfDay
          ? new Date(Date.now() + 86400000 * 30).toISOString()
          : new Date().toISOString();
      }
      // If YYYY-MM-DD from <input type="date">, interpret cleanly in WIB (+07:00)
      if (/^\d{4}-\d{2}-\d{2}$/.test(val.trim())) {
        return endOfDay
          ? new Date(`${val.trim()}T23:59:59+07:00`).toISOString()
          : new Date(`${val.trim()}T00:00:00+07:00`).toISOString();
      }
      return new Date(val).toISOString();
    };

    const startDate = parseBoundaryDate(v.start_date, false);
    const endDate = parseBoundaryDate(v.end_date, true);

    const voucherPayload = {
      code: cleanCode,
      name: (v.name || 'Promo Spesial').trim(),
      discount_type: v.discount_type || 'PERCENTAGE',
      discount_value: Number(v.discount_value) || 0,
      minimum_transaction: Number(v.minimum_transaction) || 0,
      maximum_discount:
        v.maximum_discount !== undefined && v.maximum_discount !== null && Number(v.maximum_discount) > 0
          ? Number(v.maximum_discount)
          : null,
      usage_limit: Number(v.usage_limit) || 100,
      used_count: Number(v.used_count) || 0,
      start_date: startDate,
      end_date: endDate,
      is_active: v.is_active ?? true,
    };

    if (admin) {
      const isUuid = Boolean(
        v.id && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v.id)
      );

      if (isUuid && v.id) {
        const { data, error } = await admin
          .from('vouchers')
          .update(voucherPayload)
          .eq('id', v.id)
          .select()
          .single();

        if (error) {
          if (error.code === '23505') {
            throw new Error(`Kode voucher "${cleanCode}" sudah digunakan oleh promo lain.`);
          }
          throw new Error(error.message || 'Gagal memperbarui voucher di database.');
        }

        if (data) {
          const idx = (globalStore._vouchersStore || []).findIndex(item => item.id === data.id);
          if (idx !== -1) globalStore._vouchersStore![idx] = data as Voucher;
          else (globalStore._vouchersStore || (globalStore._vouchersStore = [])).push(data as Voucher);
          return data as Voucher;
        }
      } else {
        const { data, error } = await admin
          .from('vouchers')
          .insert(voucherPayload)
          .select()
          .single();

        if (error) {
          if (error.code === '23505') {
            throw new Error(`Kode voucher "${cleanCode}" sudah ada. Gunakan kode berbeda atau edit voucher yang sudah ada.`);
          }
          throw new Error(error.message || 'Gagal menambahkan voucher baru ke database.');
        }

        if (data) {
          (globalStore._vouchersStore || (globalStore._vouchersStore = [])).push(data as Voucher);
          return data as Voucher;
        }
      }
    }

    // In-memory fallback (only when Supabase admin client is unavailable)
    if (v.id) {
      const idx = (globalStore._vouchersStore || []).findIndex(item => item.id === v.id);
      if (idx !== -1) {
        globalStore._vouchersStore![idx] = {
          ...globalStore._vouchersStore![idx],
          ...v,
          ...voucherPayload,
          maximum_discount: voucherPayload.maximum_discount ?? undefined,
        };
        return globalStore._vouchersStore![idx];
      }
    }
    const newVoucher: Voucher = {
      id: v.id || `v_${Date.now()}`,
      ...voucherPayload,
      maximum_discount: voucherPayload.maximum_discount ?? undefined,
    };
    (globalStore._vouchersStore || (globalStore._vouchersStore = [])).push(newVoucher);
    return newVoucher;
  },

  async deleteVoucher(id: string): Promise<{ success: boolean; error?: string }> {
    const admin = createAdminClient();
    if (admin && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
      try {
        const { error } = await admin.from('vouchers').delete().eq('id', id);
        if (error) return { success: false, error: error.message };
      } catch (e) {
        console.warn('Supabase delete voucher fallback:', e);
      }
    }
    globalStore._vouchersStore = (globalStore._vouchersStore || []).filter(v => v.id !== id);
    return { success: true };
  },

  // 5. MEDIA PARTNERS & SPONSORS
  async getMediaPartners(): Promise<MediaPartner[]> {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('media_partners')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true });
        if (!error && data) return data as MediaPartner[];
      } catch (e) {
        console.warn('Supabase media partners fallback:', e);
      }
    }
    return (globalStore._mediaStore || []).filter(m => m.is_active);
  },

  async getAllMediaPartnersAdmin(): Promise<MediaPartner[]> {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('media_partners')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false });
        if (!error && data) return data as MediaPartner[];
      } catch (e) {
        console.warn('Supabase all media partners fallback:', e);
      }
    }
    return globalStore._mediaStore || [];
  },

  async saveMediaPartner(media: Partial<MediaPartner>): Promise<MediaPartner> {
    const admin = createAdminClient();

    let eventId: string = defaultEvent.id;
    if (media.event_id && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(media.event_id)) {
      eventId = media.event_id;
    } else if (admin) {
      const { data: existingEvents } = await admin.from('events').select('id').limit(1);
      if (existingEvents?.[0]?.id) {
        eventId = existingEvents[0].id;
      }
    }

    const payload = {
      event_id: eventId,
      name: (media.name || 'Partner Baru').trim(),
      type: media.type || 'SPONSOR',
      logo_url: media.logo_url || 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=200',
      website_url: media.website_url?.trim() || undefined,
      is_active: media.is_active ?? true,
      sort_order: Number(media.sort_order) || 1,
    };

    if (admin) {
      try {
        if (media.id && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(media.id)) {
          const { data, error } = await admin
            .from('media_partners')
            .update(payload)
            .eq('id', media.id)
            .select()
            .single();
          if (!error && data) {
            const idx = (globalStore._mediaStore || []).findIndex(m => m.id === data.id);
            if (idx !== -1) globalStore._mediaStore![idx] = data as MediaPartner;
            else (globalStore._mediaStore || (globalStore._mediaStore = [])).push(data as MediaPartner);
            return data as MediaPartner;
          }
          if (error) console.error('Supabase update media partner error:', error);
        } else {
          const { data, error } = await admin
            .from('media_partners')
            .insert(payload)
            .select()
            .single();
          if (!error && data) {
            (globalStore._mediaStore || (globalStore._mediaStore = [])).push(data as MediaPartner);
            return data as MediaPartner;
          }
          if (error) console.error('Supabase insert media partner error:', error);
        }
      } catch (e) {
        console.warn('Supabase save media partner fallback:', e);
      }
    }

    // In-memory fallback
    if (media.id) {
      const idx = (globalStore._mediaStore || []).findIndex(m => m.id === media.id);
      if (idx !== -1) {
        globalStore._mediaStore![idx] = { ...globalStore._mediaStore![idx], ...media, ...payload };
        return globalStore._mediaStore![idx];
      }
    }
    const newMedia: MediaPartner = {
      id: media.id || `m_${Date.now()}`,
      ...payload,
    };
    (globalStore._mediaStore || (globalStore._mediaStore = [])).push(newMedia);
    return newMedia;
  },

  async deleteMediaPartner(id: string): Promise<{ success: boolean; error?: string }> {
    const admin = createAdminClient();
    if (admin && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
      try {
        const { error } = await admin.from('media_partners').delete().eq('id', id);
        if (error) return { success: false, error: error.message };
      } catch (e) {
        console.warn('Supabase delete media partner fallback:', e);
      }
    }
    globalStore._mediaStore = (globalStore._mediaStore || []).filter(m => m.id !== id);
    return { success: true };
  },

  // 6. DUPLICATE CHECK
  async checkDuplicateParticipant(
    eventId: string,
    identityNumber?: string,
    email?: string
  ): Promise<{ isDuplicate: boolean; reason?: string }> {
    const cleanId = (identityNumber || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();

    // Skip duplicate check if identity number is not collected
    if (!cleanId || cleanId === '-' || cleanId === 'NIK_TIDAK_DIPERLUKAN') {
      return { isDuplicate: false };
    }

    // Check in Supabase first (most reliable)
    const admin = createAdminClient();
    if (admin) {
      try {
        const { data } = await admin
          .from('participants')
          .select('identity_number, email, full_name, registrations!inner(registration_code, status, event_id)')
          .eq('registrations.event_id', eventId)
          .in('registrations.status', ['PENDING_PAYMENT', 'WAITING_VERIFICATION', 'APPROVED'])
          .eq('identity_number', cleanId)
          .limit(1);

        if (data && data.length > 0) {
          const p = data[0] as { identity_number: string; email: string; full_name: string; registrations: { registration_code: string }[] };
          const reg = p.registrations?.[0];
          return {
            isDuplicate: true,
            reason: `Nomor identitas "${cleanId}" atas nama ${p.full_name} sudah terdaftar aktif (Kode: ${reg?.registration_code}).`,
          };
        }
        return { isDuplicate: false };
      } catch (e) {
        console.warn('Supabase duplicate check fallback:', e);
      }
    }

    // Fallback: Check against in-memory store
    for (const reg of globalStore._registrationsStore!) {
      if (
        reg.event_id === eventId &&
        ['PENDING_PAYMENT', 'WAITING_VERIFICATION', 'APPROVED'].includes(reg.status)
      ) {
        for (const p of reg.participants || []) {
          if (p.identity_number.trim() === cleanId) {
            return {
              isDuplicate: true,
              reason: `Nomor identitas "${cleanId}" atas nama ${p.full_name} sudah terdaftar aktif (Kode: ${reg.registration_code}).`,
            };
          }
        }
      }
    }
    return { isDuplicate: false };
  },

  // 7. REGISTRATION CREATION (TRANSACTION-SAFE)
  async createRegistration(input: {
    packageId: string;
    picName: string;
    picEmail: string;
    picWhatsapp: string;
    voucherCode?: string;
    notes?: string;
    participants: {
      fullName: string;
      bibName?: string;
      categoryVariant?: string;
      birthDate: string;
      gender: 'L' | 'P';
      identityType?: IdentityType;
      identityNumber?: string;
      email: string;
      whatsapp?: string;
      jerseySize?: JerseySize;
      bloodType?: BloodType;
      community?: string;
      emergencyName: string;
      emergencyRelation: string;
      emergencyPhone: string;
    }[];
  }): Promise<{ success: boolean; registration?: Registration; error?: string }> {
    const pkg = await this.getPackageById(input.packageId);
    if (!pkg) {
      return { success: false, error: 'Paket tiket yang dipilih tidak ditemukan.' };
    }

    // Verify participant count matches package specification
    if (input.participants.length < pkg.participant_count) {
      return {
        success: false,
        error: `Paket ${pkg.name} membutuhkan ${pkg.participant_count} peserta (terisi: ${input.participants.length}).`,
      };
    }

    const event = await this.getEvent();

    // Duplicate check for every participant
    for (const p of input.participants) {
      const dupCheck = await this.checkDuplicateParticipant(event.id, p.identityNumber, p.email);
      if (dupCheck.isDuplicate) {
        return { success: false, error: dupCheck.reason };
      }
    }

    // Server-side calculation of price and discount
    const subtotal = pkg.price;
    let discount = 0;
    let voucherId: string | undefined;
    let voucherCode: string | undefined;

    if (input.voucherCode) {
      const vResult = await this.validateVoucher(input.voucherCode, subtotal);
      if (vResult.valid) {
        discount = vResult.discount;
        voucherId = vResult.voucher?.id;
        voucherCode = vResult.voucher?.code;
      }
    }

    const totalAmount = Math.max(0, subtotal - discount);
    const expiryHours = event.payment_expiry_hours || 24;
    const paymentDeadline = new Date(Date.now() + expiryHours * 3600000).toISOString();

    // Try Supabase-first approach using admin client
    const admin = createAdminClient();
    if (admin) {
      try {
        // 1. Allocate BIB numbers (gap-filling) and unique usernames (batch & DB collision safe)
        const { data: existingParticipantRows } = await admin
          .from('participants')
          .select('bib_number, username');

        const takenBibNumbers = new Set<number>();
        const takenUsernames = new Set<string>();
        for (const row of existingParticipantRows || []) {
          const match = row.bib_number?.match(/BIB-(\d+)/i);
          if (match && match[1]) {
            const num = parseInt(match[1], 10);
            if (!isNaN(num) && num > 0) {
              takenBibNumbers.add(num);
            }
          }
          if (row.username) {
            takenUsernames.add(row.username.toLowerCase());
          }
        }

        let candidateBib = 1;
        const participantsToInsert = [];
        for (const p of input.participants) {
          while (takenBibNumbers.has(candidateBib)) {
            candidateBib++;
          }
          let bibNumber = generateBibNumber(candidateBib);

          // Double check in DB to prevent concurrent duplicate BIB assignment
          let isBibCollision = true;
          while (isBibCollision) {
            const { data: existingBib } = await admin
              .from('participants')
              .select('id')
              .eq('bib_number', bibNumber)
              .maybeSingle();

            if (!existingBib) {
              isBibCollision = false;
            } else {
              takenBibNumbers.add(candidateBib);
              candidateBib++;
              while (takenBibNumbers.has(candidateBib)) {
                candidateBib++;
              }
              bibNumber = generateBibNumber(candidateBib);
            }
          }

          takenBibNumbers.add(candidateBib);
          candidateBib++;

          // Generate unique username safely (tracks both current batch Set and live DB)
          const baseUsername = sanitizeUsername(p.fullName);
          let username = baseUsername;
          let usernameSuffix = 1;

          while (true) {
            while (takenUsernames.has(username)) {
              username = `${baseUsername}${String(usernameSuffix).padStart(2, '0')}`;
              usernameSuffix++;
            }

            const { data: existingUser } = await admin
              .from('participants')
              .select('id')
              .eq('username', username)
              .maybeSingle();

            if (!existingUser) {
              break;
            }

            takenUsernames.add(username);
            username = `${baseUsername}${String(usernameSuffix).padStart(2, '0')}`;
            usernameSuffix++;
          }

          takenUsernames.add(username);

          participantsToInsert.push({
            bib_number: bibNumber,
            username,
            full_name: p.fullName.trim(),
            email: p.email.trim().toLowerCase(),
            whatsapp: p.whatsapp?.trim() || null,
            birth_date: p.birthDate,
            gender: p.gender,
            identity_type: p.identityType || 'KTP',
            identity_number: (p.identityNumber || '-').trim(),
            category_variant: p.categoryVariant || pkg.name,
            jersey_size: p.jerseySize || 'M',
            blood_type: p.bloodType || null,
            community: p.community?.trim() || null,
            emergency_name: p.emergencyName.trim(),
            emergency_relation: p.emergencyRelation.trim(),
            emergency_phone: p.emergencyPhone.trim(),
            bib_name: (p.bibName || p.fullName).trim().slice(0, 16).toUpperCase(),
          });
        }

        // 2. Generate registration code and token (strictly monotonic: never reuses deleted REG codes)
        const { data: existingCodes } = await admin
          .from('registrations')
          .select('registration_code');

        let maxNumber = globalStore._maxRegNumber || 0;
        for (const item of existingCodes || []) {
          const num = extractRegNumber(item.registration_code);
          if (num > maxNumber) {
            maxNumber = num;
          }
        }

        // Also check audit_logs watermark so deleted highest registration codes are never reused
        try {
          const { data: historicalCodes } = await admin
            .from('audit_logs')
            .select('entity_id, details')
            .eq('entity', 'registration_code_history');

          for (const h of historicalCodes || []) {
            const numFromId = extractRegNumber(h.entity_id);
            const detailNum = Number((h.details as { reg_number?: unknown } | null)?.reg_number) || 0;
            maxNumber = Math.max(maxNumber, numFromId, detailNum);
          }
        } catch {
          // Ignore if audit_logs query fails
        }

        let regNumber = maxNumber + 1;
        let registrationCode = generateRegistrationCode(regNumber);

        // Double-check collision safety against both active registrations and historical audit_logs
        let isCodeTaken = true;
        while (isCodeTaken) {
          const { data: existing } = await admin
            .from('registrations')
            .select('id')
            .eq('registration_code', registrationCode)
            .maybeSingle();

          const { data: historical } = await admin
            .from('audit_logs')
            .select('id')
            .eq('entity', 'registration_code_history')
            .eq('entity_id', registrationCode)
            .limit(1)
            .maybeSingle();

          if (!existing && !historical) {
            isCodeTaken = false;
          } else {
            regNumber++;
            registrationCode = generateRegistrationCode(regNumber);
          }
        }

        globalStore._maxRegNumber = Math.max(globalStore._maxRegNumber || 0, regNumber);

        const accessToken = generateSecureToken(32);

        // 3. Insert registration
        const { data: regData, error: regError } = await admin
          .from('registrations')
          .insert({
            registration_code: registrationCode,
            access_token: accessToken,
            event_id: event.id,
            package_id: pkg.id,
            pic_name: input.picName.trim(),
            pic_email: input.picEmail.trim().toLowerCase(),
            pic_whatsapp: input.picWhatsapp.trim(),
            subtotal,
            discount,
            total_amount: totalAmount,
            voucher_id: voucherId || null,
            voucher_code: voucherCode || null,
            status: 'PENDING_PAYMENT',
            payment_deadline: paymentDeadline,
            terms_accepted: true,
            notes: input.notes || null,
          })
          .select()
          .single();

        if (regError || !regData) throw regError;

        // 4. Insert participants (linked to new registration)
        const participantsWithRegId = participantsToInsert.map(p => ({
          ...p,
          registration_id: regData.id,
        }));

        let participantsData = null;
        const { data: pData, error: partError } = await admin
          .from('participants')
          .insert(participantsWithRegId)
          .select();

        if (partError) {
          // If error is about bib_name column missing in DB schema, retry without bib_name
          if (partError.message?.includes('bib_name')) {
            const sanitizedParticipants = participantsWithRegId.map(
              ({ bib_name, ...rest }) => rest
            );
            const { data: retryData, error: retryErr } = await admin
              .from('participants')
              .insert(sanitizedParticipants)
              .select();

            if (retryErr) {
              await admin.from('registrations').delete().eq('id', regData.id);
              throw retryErr;
            }
            participantsData = retryData;
          } else {
            await admin.from('registrations').delete().eq('id', regData.id);
            throw partError;
          }
        } else {
          participantsData = pData;
        }

        // 5. Increment package registered_count
        await admin
          .from('ticket_packages')
          .update({ registered_count: (pkg.registered_count || 0) + 1 })
          .eq('id', pkg.id);

        // 6. Increment voucher used_count if applicable
        if (voucherId) {
          const { error: rpcErr } = await admin.rpc('increment_voucher_usage', {
            voucher_id_input: voucherId,
          });
          if (rpcErr) {
            const { data: vRow } = await admin
              .from('vouchers')
              .select('used_count')
              .eq('id', voucherId)
              .single();
            if (vRow) {
              await admin
                .from('vouchers')
                .update({ used_count: (vRow.used_count || 0) + 1 })
                .eq('id', voucherId);
            }
          }
        }

        // 6b. Record issued registration code in audit_logs watermark so it is never reused even if deleted
        try {
          await admin.from('audit_logs').insert({
            action: 'REGISTRATION_CREATED',
            entity: 'registration_code_history',
            entity_id: registrationCode,
            details: { reg_number: regNumber, registration_id: regData.id },
          });
        } catch {
          // Non-blocking watermark log
        }

        const newRegistration: Registration = {
          ...regData,
          package: pkg,
          participants: (participantsData || []) as Participant[],
          payments: [],
        };

        // Also save to in-memory store for same-request consistency
        globalStore._registrationsStore!.unshift(newRegistration);

        // Send confirmation email
        await sendNotificationEmail({
          registrationId: newRegistration.id,
          recipientEmail: newRegistration.pic_email,
          recipientName: newRegistration.pic_name,
          type: 'REGISTRATION_CREATED',
          data: {
            registrationCode: newRegistration.registration_code,
            accessToken: newRegistration.access_token,
            totalAmount: newRegistration.total_amount,
            packageName: pkg.name,
            paymentDeadline: `${expiryHours} Jam`,
          },
        });

        return { success: true, registration: newRegistration };
      } catch (e: unknown) {
        console.error('Supabase createRegistration error:', e);
        const errObj = e as { message?: string };
        const errMsg = errObj?.message || (e instanceof Error ? e.message : 'Database error');
        return { success: false, error: `Gagal menyimpan pendaftaran: ${errMsg}` };
      }
    }

    // ── Fallback: In-memory implementation (for local dev without Supabase) ──
    // Increment registration & BIB counters
    const nextRegIdx = Math.max(globalStore._regCounter || 3, globalStore._maxRegNumber || 3) + 1;
    globalStore._regCounter = nextRegIdx;
    globalStore._maxRegNumber = nextRegIdx;
    const registrationCode = generateRegistrationCode(nextRegIdx);
    const accessToken = generateSecureToken(32);
    const registrationId = `reg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    // Generate participants with gap-filling BIBs and usernames
    const participantsList: Participant[] = [];
    const existingUsernames = new Set(
      globalStore._registrationsStore!.flatMap(r => (r.participants || []).map(p => p.username))
    );

    const takenInMemoryBibs = new Set<number>();
    for (const r of globalStore._registrationsStore || []) {
      for (const p of r.participants || []) {
        const match = p.bib_number?.match(/BIB-(\d+)/i);
        if (match && match[1]) {
          const num = parseInt(match[1], 10);
          if (!isNaN(num) && num > 0) takenInMemoryBibs.add(num);
        }
      }
    }

    let candidateInMemoryBib = 1;
    for (const p of input.participants) {
      while (takenInMemoryBibs.has(candidateInMemoryBib)) {
        candidateInMemoryBib++;
      }
      const bibNumber = generateBibNumber(candidateInMemoryBib);
      takenInMemoryBibs.add(candidateInMemoryBib);
      candidateInMemoryBib++;

      // Generate unique username based on first name
      const baseUsername = sanitizeUsername(p.fullName);
      let usernameCandidate = baseUsername;
      let counter = 1;
      while (existingUsernames.has(usernameCandidate)) {
        usernameCandidate = `${baseUsername}${String(counter).padStart(2, '0')}`;
        counter++;
      }
      existingUsernames.add(usernameCandidate);

      const participantRecord: Participant = {
        id: `pt_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        registration_id: registrationId,
        bib_number: bibNumber,
        bib_name: (p.bibName || p.fullName).trim().slice(0, 16).toUpperCase(),
        username: usernameCandidate,
        full_name: p.fullName.trim(),
        email: p.email.trim().toLowerCase(),
        whatsapp: p.whatsapp?.trim(),
        birth_date: p.birthDate,
        gender: p.gender,
        identity_type: p.identityType || 'KTP',
        identity_number: (p.identityNumber || '-').trim(),
        category_variant: p.categoryVariant || `${pkg.name}`,
        jersey_size: p.jerseySize || 'M',
        blood_type: p.bloodType,
        community: p.community?.trim(),
        emergency_name: p.emergencyName.trim(),
        emergency_relation: p.emergencyRelation.trim(),
        emergency_phone: p.emergencyPhone.trim(),
        created_at: new Date().toISOString(),
      };
      participantsList.push(participantRecord);
    }

    const newRegistration: Registration = {
      id: registrationId,
      registration_code: registrationCode,
      access_token: accessToken,
      event_id: event.id,
      package_id: pkg.id,
      package: pkg,
      pic_name: input.picName.trim(),
      pic_email: input.picEmail.trim().toLowerCase(),
      pic_whatsapp: input.picWhatsapp.trim(),
      subtotal,
      discount,
      total_amount: totalAmount,
      voucher_id: voucherId,
      voucher_code: voucherCode,
      status: 'PENDING_PAYMENT',
      payment_deadline: paymentDeadline,
      terms_accepted: true,
      notes: input.notes,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      participants: participantsList,
      payments: [],
    };

    // Update package registered count
    pkg.registered_count = (pkg.registered_count || 0) + 1;

    // Save to store
    globalStore._registrationsStore!.unshift(newRegistration);

    // Send email notification to PIC
    await sendNotificationEmail({
      registrationId: newRegistration.id,
      recipientEmail: newRegistration.pic_email,
      recipientName: newRegistration.pic_name,
      type: 'REGISTRATION_CREATED',
      data: {
        registrationCode: newRegistration.registration_code,
        accessToken: newRegistration.access_token,
        totalAmount: newRegistration.total_amount,
        packageName: pkg.name,
        paymentDeadline: `${expiryHours} Jam`,
      },
    });

    return { success: true, registration: newRegistration };
  },

  // 8. GET REGISTRATION
  async getRegistrationByToken(token: string): Promise<Registration | null> {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token);
    const orFilter = isUuid
      ? `id.eq.${token},access_token.eq.${token},registration_code.eq.${token}`
      : `access_token.eq.${token},registration_code.eq.${token}`;

    // Try Supabase first
    const admin = createAdminClient();
    if (admin) {
      try {
        const { data, error } = await admin
          .from('registrations')
          .select(`
            *,
            package:ticket_packages(*),
            participants(*),
            payments(*, bank_account:bank_accounts(*))
          `)
          .or(orFilter)
          .limit(1)
          .maybeSingle();

        if (!error && data) {
          const reg = data as Registration;
          if (reg.status === 'PENDING_PAYMENT' && new Date(reg.payment_deadline).getTime() < Date.now()) {
            await admin
              .from('registrations')
              .update({ status: 'EXPIRED', updated_at: new Date().toISOString() })
              .eq('id', reg.id);
            reg.status = 'EXPIRED';
          }
          return reg;
        }
      } catch (e) {
        console.warn('Supabase getRegistrationByToken fallback:', e);
      }
    }

    // Fallback to in-memory
    const reg = globalStore._registrationsStore!.find(
      r => r.access_token === token || r.id === token || r.registration_code === token
    );
    return reg || null;
  },

  async getRegistrationByCode(code: string): Promise<Registration | null> {
    const raw = code.trim();
    const clean = raw.toUpperCase();
    if (!raw) return null;

    // Try Supabase first
    const admin = createAdminClient();
    if (admin) {
      try {
        let { data, error } = await admin
          .from('registrations')
          .select(`
            *,
            package:ticket_packages(*),
            participants(*),
            payments(*, bank_account:bank_accounts(*))
          `)
          .eq('registration_code', clean)
          .limit(1)
          .maybeSingle();

        if (!data && !error) {
          const tokenRes = await admin
            .from('registrations')
            .select(`
              *,
              package:ticket_packages(*),
              participants(*),
              payments(*, bank_account:bank_accounts(*))
            `)
            .eq('access_token', raw)
            .limit(1)
            .maybeSingle();
          data = tokenRes.data;
          error = tokenRes.error;
        }

        if (!error && data) {
          const reg = data as Registration;
          if (reg.status === 'PENDING_PAYMENT' && new Date(reg.payment_deadline).getTime() < Date.now()) {
            await admin
              .from('registrations')
              .update({ status: 'EXPIRED', updated_at: new Date().toISOString() })
              .eq('id', reg.id);
            reg.status = 'EXPIRED';
          }
          return reg;
        }
      } catch (e) {
        console.warn('Supabase getRegistrationByCode fallback:', e);
      }
    }

    // Fallback to in-memory
    const reg = globalStore._registrationsStore!.find(
      r => r.registration_code.toUpperCase() === clean || r.access_token === raw
    );
    return reg || null;
  },

  // 9. SUBMIT PAYMENT PROOF
  async submitPaymentProof(
    token: string,
    bankAccountId: string,
    proofUrl: string,
    proofPath?: string
  ): Promise<{ success: boolean; error?: string; registration?: Registration }> {
    const reg = await this.getRegistrationByToken(token);
    if (!reg) {
      return { success: false, error: 'Pendaftaran tidak ditemukan.' };
    }

    if (reg.status === 'APPROVED') {
      return { success: false, error: 'Pembayaran pendaftaran ini sudah diverifikasi dan lunas.' };
    }

    if (reg.status === 'EXPIRED') {
      return { success: false, error: 'Batas waktu pembayaran untuk pendaftaran ini telah habis.' };
    }

    const verifiedAt = new Date().toISOString();

    // Try Supabase first
    const admin = createAdminClient();
    if (admin) {
      try {
        // Insert payment record
        const { data: paymentData, error: paymentError } = await admin
          .from('payments')
          .insert({
            registration_id: reg.id,
            bank_account_id: bankAccountId,
            amount: reg.total_amount,
            proof_url: proofUrl,
            proof_path: proofPath || null,
            status: 'WAITING_VERIFICATION',
            uploaded_at: verifiedAt,
          })
          .select('*, bank_account:bank_accounts(*)')
          .single();

        if (paymentError) throw paymentError;

        // Update registration status
        const { data: updatedReg, error: regError } = await admin
          .from('registrations')
          .update({ status: 'WAITING_VERIFICATION', updated_at: verifiedAt })
          .eq('id', reg.id)
          .select(`*, package:ticket_packages(*), participants(*), payments(*, bank_account:bank_accounts(*))`)
          .single();

        if (regError) throw regError;

        const finalReg = updatedReg as Registration;

        // Update in-memory cache for consistency
        const idx = globalStore._registrationsStore?.findIndex(r => r.id === reg.id);
        if (idx !== undefined && idx !== -1) {
          globalStore._registrationsStore![idx] = finalReg;
        }

        // Send email: bukti diterima
        await sendNotificationEmail({
          registrationId: finalReg.id,
          recipientEmail: finalReg.pic_email,
          recipientName: finalReg.pic_name,
          type: 'PAYMENT_PROOF_RECEIVED',
          data: {
            registrationCode: finalReg.registration_code,
            totalAmount: finalReg.total_amount,
            packageName: finalReg.package?.name || 'Paket Lari',
          },
        });

        return { success: true, registration: finalReg };
      } catch (e) {
        console.error('Supabase submitPaymentProof error, falling back:', e);
      }
    }

    // ── Fallback: in-memory ──
    const bank = (globalStore._bankStore || defaultBankAccounts).find(b => b.id === bankAccountId);
    const newPayment: Payment = {
      id: `pm_${Date.now()}`,
      registration_id: reg.id,
      bank_account_id: bankAccountId,
      bank_account: bank,
      amount: reg.total_amount,
      proof_url: proofUrl,
      proof_path: proofPath,
      status: 'WAITING_VERIFICATION',
      uploaded_at: verifiedAt,
      created_at: verifiedAt,
    };

    reg.payments = [newPayment, ...(reg.payments || [])];
    reg.status = 'WAITING_VERIFICATION';
    reg.updated_at = verifiedAt;

    await sendNotificationEmail({
      registrationId: reg.id,
      recipientEmail: reg.pic_email,
      recipientName: reg.pic_name,
      type: 'PAYMENT_PROOF_RECEIVED',
      data: {
        registrationCode: reg.registration_code,
        totalAmount: reg.total_amount,
        packageName: reg.package?.name || 'Paket Lari',
      },
    });

    return { success: true, registration: reg };
  },

  // 10. ADMIN VERIFY (APPROVE)
  async adminApprovePayment(
    registrationId: string,
    adminName: string = 'Admin Panitia'
  ): Promise<{ success: boolean; error?: string; emailSent?: boolean; emailError?: string }> {
    const verifiedAt = new Date().toISOString();

    // Try Supabase first
    const admin = createAdminClient();
    if (admin) {
      try {
        // Fetch registration with participants for email
        const { data: reg, error: fetchError } = await admin
          .from('registrations')
          .select('*, package:ticket_packages(*), participants(*), payments(*)')
          .eq('id', registrationId)
          .single();

        if (fetchError || !reg) return { success: false, error: 'Pendaftaran tidak ditemukan.' };

        // Update registration status
        await admin
          .from('registrations')
          .update({ status: 'APPROVED', updated_at: verifiedAt })
          .eq('id', registrationId);

        // Update latest payment
        const latestPayment = (reg.payments as Payment[])?.[0];
        if (latestPayment?.id) {
          await admin
            .from('payments')
            .update({
              status: 'APPROVED',
              verified_by_name: adminName,
              verified_at: verifiedAt,
            })
            .eq('id', latestPayment.id);
        }

        // Update in-memory cache
        const idx = globalStore._registrationsStore?.findIndex(r => r.id === registrationId);
        if (idx !== undefined && idx !== -1) {
          globalStore._registrationsStore![idx].status = 'APPROVED';
          globalStore._registrationsStore![idx].updated_at = verifiedAt;
        }

        // Send Approval Email
        const typedReg = reg as Registration;
        const emailResult = await sendNotificationEmail({
          registrationId: typedReg.id,
          recipientEmail: typedReg.pic_email,
          recipientName: typedReg.pic_name,
          type: 'PAYMENT_APPROVED',
          data: {
            registrationCode: typedReg.registration_code,
            accessToken: typedReg.access_token,
            totalAmount: typedReg.total_amount,
            packageName: typedReg.package?.name || 'Paket Lari',
            participants: (typedReg.participants || []).map(p => ({
              fullName: p.full_name,
              bibNumber: p.bib_number,
              bibName: p.bib_name || p.username || p.full_name,
              email: p.email,
              username: p.username,
              jerseySize: p.jersey_size,
            })),
          },
        });

        return { success: true, emailSent: emailResult.success, emailError: emailResult.error };
      } catch (e) {
        console.error('Supabase adminApprovePayment error, falling back:', e);
      }
    }

    // ── Fallback: in-memory ──
    const reg = globalStore._registrationsStore!.find(r => r.id === registrationId);
    if (!reg) return { success: false, error: 'Pendaftaran tidak ditemukan.' };

    reg.status = 'APPROVED';
    reg.updated_at = verifiedAt;
    if (reg.payments && reg.payments.length > 0) {
      reg.payments[0].status = 'APPROVED';
      reg.payments[0].verified_by_name = adminName;
      reg.payments[0].verified_at = verifiedAt;
    }

    const emailResult = await sendNotificationEmail({
      registrationId: reg.id,
      recipientEmail: reg.pic_email,
      recipientName: reg.pic_name,
      type: 'PAYMENT_APPROVED',
      data: {
        registrationCode: reg.registration_code,
        accessToken: reg.access_token,
        totalAmount: reg.total_amount,
        packageName: reg.package?.name || 'Paket Lari',
        participants: (reg.participants || []).map(p => ({
          fullName: p.full_name,
          bibNumber: p.bib_number,
          bibName: p.bib_name || p.username || p.full_name,
          email: p.email,
          username: p.username,
          jerseySize: p.jersey_size,
        })),
      },
    });

    return { success: true, emailSent: emailResult.success, emailError: emailResult.error };
  },

  // 11. ADMIN VERIFY (REJECT)
  async adminRejectPayment(
    registrationId: string,
    reason: string,
    description?: string,
    adminName: string = 'Admin Panitia'
  ): Promise<{ success: boolean; error?: string; emailSent?: boolean; emailError?: string }> {
    const verifiedAt = new Date().toISOString();

    // Try Supabase first
    const admin = createAdminClient();
    if (admin) {
      try {
        const { data: reg, error: fetchError } = await admin
          .from('registrations')
          .select('*, package:ticket_packages(*), participants(*), payments(*)')
          .eq('id', registrationId)
          .single();

        if (fetchError || !reg) return { success: false, error: 'Pendaftaran tidak ditemukan.' };

        // Update registration status back to PENDING_PAYMENT so user can re-upload
        await admin
          .from('registrations')
          .update({ status: 'REJECTED', updated_at: verifiedAt })
          .eq('id', registrationId);

        // Update latest payment
        const latestPayment = (reg.payments as Payment[])?.[0];
        if (latestPayment?.id) {
          await admin
            .from('payments')
            .update({
              status: 'REJECTED',
              rejection_reason: reason,
              rejection_description: description || null,
              verified_by_name: adminName,
              verified_at: verifiedAt,
            })
            .eq('id', latestPayment.id);
        }

        // Update in-memory cache
        const idx = globalStore._registrationsStore?.findIndex(r => r.id === registrationId);
        if (idx !== undefined && idx !== -1) {
          globalStore._registrationsStore![idx].status = 'REJECTED';
          globalStore._registrationsStore![idx].updated_at = verifiedAt;
        }

        // Send Rejection Email
        const typedReg = reg as Registration;
        const emailResult = await sendNotificationEmail({
          registrationId: typedReg.id,
          recipientEmail: typedReg.pic_email,
          recipientName: typedReg.pic_name,
          type: 'PAYMENT_REJECTED',
          data: {
            registrationCode: typedReg.registration_code,
            accessToken: typedReg.access_token,
            totalAmount: typedReg.total_amount,
            packageName: typedReg.package?.name || 'Paket Lari',
            rejectionReason: reason,
            rejectionDescription: description,
          },
        });

        return { success: true, emailSent: emailResult.success, emailError: emailResult.error };
      } catch (e) {
        console.error('Supabase adminRejectPayment error, falling back:', e);
      }
    }

    // ── Fallback: in-memory ──
    const reg = globalStore._registrationsStore!.find(r => r.id === registrationId);
    if (!reg) return { success: false, error: 'Pendaftaran tidak ditemukan.' };

    reg.status = 'REJECTED';
    reg.updated_at = verifiedAt;
    if (reg.payments && reg.payments.length > 0) {
      reg.payments[0].status = 'REJECTED';
      reg.payments[0].rejection_reason = reason;
      reg.payments[0].rejection_description = description;
      reg.payments[0].verified_by_name = adminName;
      reg.payments[0].verified_at = verifiedAt;
    }

    const emailResult = await sendNotificationEmail({
      registrationId: reg.id,
      recipientEmail: reg.pic_email,
      recipientName: reg.pic_name,
      type: 'PAYMENT_REJECTED',
      data: {
        registrationCode: reg.registration_code,
        accessToken: reg.access_token,
        totalAmount: reg.total_amount,
        packageName: reg.package?.name || 'Paket Lari',
        rejectionReason: reason,
        rejectionDescription: description,
      },
    });

    return { success: true, emailSent: emailResult.success, emailError: emailResult.error };
  },

  // 11b. ADMIN CANCEL / REFUND
  async adminCancelRegistration(
    registrationId: string,
    reason: string = 'Dibatalkan / Refund oleh Admin',
    adminName: string = 'Admin Panitia'
  ): Promise<{ success: boolean; error?: string }> {
    const updatedAt = new Date().toISOString();

    const admin = createAdminClient();
    if (admin) {
      try {
        const { data: reg, error: fetchError } = await admin
          .from('registrations')
          .select('*, participants(*)')
          .eq('id', registrationId)
          .single();

        if (fetchError || !reg) return { success: false, error: 'Pendaftaran tidak ditemukan.' };
        if (reg.status === 'CANCELLED') return { success: false, error: 'Pendaftaran ini sudah berstatus dibatalkan / refund.' };

        // 1. Update status to CANCELLED
        const { error: updateError } = await admin
          .from('registrations')
          .update({
            status: 'CANCELLED',
            notes: reason ? `[${adminName}: ${reason}]` : `[Dibatalkan/Refund oleh ${adminName}]`,
            updated_at: updatedAt,
          })
          .eq('id', registrationId);

        if (updateError) throw updateError;

        // 2. Restore quota if it was not expired
        if (reg.status !== 'EXPIRED' && reg.package_id) {
          const { data: pkg } = await admin
            .from('ticket_packages')
            .select('registered_count')
            .eq('id', reg.package_id)
            .single();

          if (pkg && (pkg.registered_count || 0) > 0) {
            const count = (reg.participants?.length as number) || 1;
            await admin
              .from('ticket_packages')
              .update({ registered_count: Math.max(0, (pkg.registered_count || 0) - count) })
              .eq('id', reg.package_id);
          }
        }

        // 3. Restore voucher if used
        if (reg.status !== 'EXPIRED' && reg.voucher_id) {
          const { data: v } = await admin
            .from('vouchers')
            .select('used_count')
            .eq('id', reg.voucher_id)
            .single();

          if (v && (v.used_count || 0) > 0) {
            await admin
              .from('vouchers')
              .update({ used_count: Math.max(0, (v.used_count || 0) - 1) })
              .eq('id', reg.voucher_id);
          }
        }

        // 4. Update in-memory store
        const idx = globalStore._registrationsStore?.findIndex(r => r.id === registrationId);
        if (idx !== undefined && idx !== -1) {
          globalStore._registrationsStore![idx].status = 'CANCELLED';
          globalStore._registrationsStore![idx].updated_at = updatedAt;
        }

        return { success: true };
      } catch (e: unknown) {
        console.error('Supabase adminCancelRegistration error, falling back:', e);
      }
    }

    // Fallback: in-memory
    const reg = globalStore._registrationsStore?.find(r => r.id === registrationId);
    if (!reg) return { success: false, error: 'Pendaftaran tidak ditemukan.' };
    if (reg.status === 'CANCELLED') return { success: false, error: 'Pendaftaran ini sudah berstatus dibatalkan.' };

    const wasExpired = reg.status === 'EXPIRED';
    reg.status = 'CANCELLED';
    reg.updated_at = updatedAt;

    if (!wasExpired && reg.package_id) {
      const pkg = globalStore._packagesStore?.find(p => p.id === reg.package_id);
      if (pkg && (pkg.registered_count || 0) > 0) {
        const count = reg.participants?.length || 1;
        pkg.registered_count = Math.max(0, (pkg.registered_count || 0) - count);
      }
    }

    return { success: true };
  },

  // 11c. ADMIN HARD DELETE REGISTRATION
  async adminDeleteRegistration(
    registrationId: string
  ): Promise<{ success: boolean; error?: string }> {
    const admin = createAdminClient();
    if (admin) {
      try {
        const { data: reg, error: fetchError } = await admin
          .from('registrations')
          .select('*, participants(*)')
          .eq('id', registrationId)
          .single();

        if (fetchError || !reg) return { success: false, error: 'Pendaftaran tidak ditemukan.' };

        // 1. Restore quota if it wasn't expired or cancelled
        if (reg.status !== 'EXPIRED' && reg.status !== 'CANCELLED' && reg.package_id) {
          const { data: pkg } = await admin
            .from('ticket_packages')
            .select('registered_count')
            .eq('id', reg.package_id)
            .single();

          if (pkg && (pkg.registered_count || 0) > 0) {
            const count = (reg.participants?.length as number) || 1;
            await admin
              .from('ticket_packages')
              .update({ registered_count: Math.max(0, (pkg.registered_count || 0) - count) })
              .eq('id', reg.package_id);
          }
        }

        // 2. Restore voucher if used
        if (reg.status !== 'EXPIRED' && reg.status !== 'CANCELLED' && reg.voucher_id) {
          const { data: v } = await admin
            .from('vouchers')
            .select('used_count')
            .eq('id', reg.voucher_id)
            .single();

          if (v && (v.used_count || 0) > 0) {
            await admin
              .from('vouchers')
              .update({ used_count: Math.max(0, (v.used_count || 0) - 1) })
              .eq('id', reg.voucher_id);
          }
        }

        // 2b. Retire the deleted registration_code in audit_logs so it is never reassigned to another person
        const deletedCode = reg.registration_code as string | undefined;
        const deletedNum = extractRegNumber(deletedCode);
        if (deletedNum > 0) {
          globalStore._maxRegNumber = Math.max(globalStore._maxRegNumber || 0, deletedNum);
          try {
            await admin.from('audit_logs').insert({
              action: 'REGISTRATION_DELETED',
              entity: 'registration_code_history',
              entity_id: deletedCode,
              details: { reg_number: deletedNum, registration_id: registrationId },
            });
          } catch {
            // Non-blocking audit log
          }
        }

        // 3. Delete from registrations (CASCADE will delete participants and payments automatically)
        const { error: deleteError } = await admin
          .from('registrations')
          .delete()
          .eq('id', registrationId);

        if (deleteError) throw deleteError;

        // 4. Update in-memory store
        if (globalStore._registrationsStore) {
          globalStore._registrationsStore = globalStore._registrationsStore.filter(r => r.id !== registrationId);
        }

        return { success: true };
      } catch (e: unknown) {
        console.error('Supabase adminDeleteRegistration error, falling back:', e);
      }
    }

    // Fallback: in-memory
    if (globalStore._registrationsStore) {
      const reg = globalStore._registrationsStore.find(r => r.id === registrationId);
      if (!reg) return { success: false, error: 'Pendaftaran tidak ditemukan.' };

      if (reg.status !== 'EXPIRED' && reg.status !== 'CANCELLED' && reg.package_id) {
        const pkg = globalStore._packagesStore?.find(p => p.id === reg.package_id);
        if (pkg && (pkg.registered_count || 0) > 0) {
          const count = reg.participants?.length || 1;
          pkg.registered_count = Math.max(0, (pkg.registered_count || 0) - count);
        }
      }

      const deletedNum = extractRegNumber(reg.registration_code);
      if (deletedNum > 0) {
        globalStore._maxRegNumber = Math.max(globalStore._maxRegNumber || 0, deletedNum);
      }

      globalStore._registrationsStore = globalStore._registrationsStore.filter(r => r.id !== registrationId);
      return { success: true };
    }

    return { success: false, error: 'Database client tidak tersedia.' };
  },

  // 11d. ADMIN UPDATE REGISTRATION PIC & NOTES
  async adminUpdateRegistrationPic(
    registrationId: string,
    payload: {
      pic_name: string;
      pic_email: string;
      pic_whatsapp: string;
      notes?: string | null;
    }
  ): Promise<{ success: boolean; error?: string; registration?: Partial<Registration> }> {
    const updatedAt = new Date().toISOString();
    const updateData = {
      pic_name: payload.pic_name.trim(),
      pic_email: payload.pic_email.trim().toLowerCase(),
      pic_whatsapp: payload.pic_whatsapp.trim(),
      notes: payload.notes ? payload.notes.trim() : null,
      updated_at: updatedAt,
    };

    const admin = createAdminClient();
    if (admin) {
      try {
        const { data, error } = await admin
          .from('registrations')
          .update(updateData)
          .eq('id', registrationId)
          .select('id, pic_name, pic_email, pic_whatsapp, notes, updated_at')
          .single();

        if (error || !data) {
          return { success: false, error: error?.message || 'Pendaftaran tidak ditemukan.' };
        }

        const idx = globalStore._registrationsStore?.findIndex(r => r.id === registrationId);
        if (idx !== undefined && idx !== -1) {
          Object.assign(globalStore._registrationsStore![idx], updateData);
        }

        return { success: true, registration: data as Partial<Registration> };
      } catch (e: unknown) {
        console.error('Supabase adminUpdateRegistrationPic error:', e);
        const msg = e instanceof Error ? e.message : 'Gagal memperbarui data PIC.';
        return { success: false, error: msg };
      }
    }

    const reg = globalStore._registrationsStore?.find(r => r.id === registrationId);
    if (!reg) return { success: false, error: 'Pendaftaran tidak ditemukan.' };
    Object.assign(reg, {
      ...updateData,
      notes: updateData.notes || undefined,
    });
    return { success: true, registration: updateData as Partial<Registration> };
  },

  // 11e. ADMIN UPDATE PARTICIPANT DATA
  async adminUpdateParticipant(
    participantId: string,
    payload: {
      full_name: string;
      bib_name?: string | null;
      email: string;
      whatsapp?: string | null;
      birth_date: string;
      gender: 'L' | 'P';
      identity_type: IdentityType;
      identity_number: string;
      category_variant?: string | null;
      jersey_size: JerseySize;
      blood_type?: BloodType | 'TIDAK_TAHU' | null;
      community?: string | null;
      emergency_name: string;
      emergency_relation: string;
      emergency_phone: string;
    }
  ): Promise<{ success: boolean; error?: string; participant?: Participant }> {
    const updatedAt = new Date().toISOString();
    const updateData = {
      full_name: payload.full_name.trim(),
      bib_name: (payload.bib_name || payload.full_name).trim().slice(0, 16).toUpperCase(),
      email: payload.email.trim().toLowerCase(),
      whatsapp: payload.whatsapp?.trim() || null,
      birth_date: payload.birth_date,
      gender: payload.gender,
      identity_type: payload.identity_type || 'KTP',
      identity_number: (payload.identity_number || '-').trim(),
      category_variant: payload.category_variant?.trim() || null,
      jersey_size: payload.jersey_size || 'M',
      blood_type: payload.blood_type === 'TIDAK_TAHU' ? '-' : payload.blood_type || '-',
      community: payload.community?.trim() || null,
      emergency_name: payload.emergency_name.trim(),
      emergency_relation: payload.emergency_relation.trim(),
      emergency_phone: payload.emergency_phone.trim(),
      updated_at: updatedAt,
    };

    const admin = createAdminClient();
    if (admin) {
      try {
        let { data, error } = await admin
          .from('participants')
          .update(updateData)
          .eq('id', participantId)
          .select()
          .single();

        // Fallback if bib_name column doesn't exist in older DB schema
        if (error && error.message?.includes('bib_name')) {
          const { bib_name: _unused, ...withoutBibName } = updateData;
          void _unused;
          const retry = await admin
            .from('participants')
            .update(withoutBibName)
            .eq('id', participantId)
            .select()
            .single();
          data = retry.data;
          error = retry.error;
        }

        if (error || !data) {
          return { success: false, error: error?.message || 'Peserta tidak ditemukan.' };
        }

        // Sync in-memory cache if present
        for (const reg of globalStore._registrationsStore || []) {
          const pIdx = reg.participants?.findIndex(p => p.id === participantId);
          if (pIdx !== undefined && pIdx !== -1 && reg.participants) {
            reg.participants[pIdx] = data as Participant;
          }
        }

        return { success: true, participant: data as Participant };
      } catch (e: unknown) {
        console.error('Supabase adminUpdateParticipant error:', e);
        const msg = e instanceof Error ? e.message : 'Gagal memperbarui data peserta.';
        return { success: false, error: msg };
      }
    }

    for (const reg of globalStore._registrationsStore || []) {
      const p = reg.participants?.find(item => item.id === participantId);
      if (p) {
        Object.assign(p, updateData);
        return { success: true, participant: p };
      }
    }

    return { success: false, error: 'Peserta tidak ditemukan.' };
  },

  // 12. ADMIN STATS & CHARTS
  async getAdminStats() {
    // Proactively clean up expired pending registrations before calculating stats
    try {
      await this.cleanupExpiredRegistrations();
    } catch (e) {
      console.warn('Error running cleanupExpiredRegistrations before stats:', e);
    }

    // Try Supabase first
    const admin = createAdminClient();
    if (admin) {
      try {
        const { data: regs } = await admin
          .from('registrations')
          .select('status, total_amount');

        const { data: parts } = await admin
          .from('participants')
          .select('id', { count: 'exact', head: false });

        const { data: pkgs } = await admin
          .from('ticket_packages')
          .select('quota, registered_count');

        if (regs) {
          const totalRegistrations = regs.length;
          const totalParticipants = parts?.length || 0;
          const waitingVerification = regs.filter(r => r.status === 'WAITING_VERIFICATION').length;
          const approved = regs.filter(r => r.status === 'APPROVED').length;
          const rejected = regs.filter(r => r.status === 'REJECTED').length;
          const expired = regs.filter(r => r.status === 'EXPIRED').length;
          const pendingPayment = regs.filter(r => r.status === 'PENDING_PAYMENT').length;
          const totalRevenue = regs
            .filter(r => r.status === 'APPROVED')
            .reduce((acc, r) => acc + (r.total_amount || 0), 0);
          const totalQuota = (pkgs || []).reduce((acc, p) => acc + (p.quota || 0), 0);
          const usedQuota = (pkgs || []).reduce((acc, p) => acc + (p.registered_count || 0), 0);

          return {
            totalRegistrations,
            totalParticipants,
            waitingVerification,
            approved,
            rejected,
            expired,
            pendingPayment,
            totalRevenue,
            totalQuota,
            usedQuota,
            remainingQuota: Math.max(0, totalQuota - usedQuota),
          };
        }
      } catch (e) {
        console.warn('Supabase getAdminStats fallback:', e);
      }
    }

    // Fallback: in-memory
    const registrations = globalStore._registrationsStore || [];
    const totalRegistrations = registrations.length;
    const totalParticipants = registrations.reduce((acc, r) => acc + (r.participants?.length || 0), 0);
    const waitingVerification = registrations.filter(r => r.status === 'WAITING_VERIFICATION').length;
    const approved = registrations.filter(r => r.status === 'APPROVED').length;
    const rejected = registrations.filter(r => r.status === 'REJECTED').length;
    const expired = registrations.filter(r => r.status === 'EXPIRED').length;
    const pendingPayment = registrations.filter(r => r.status === 'PENDING_PAYMENT').length;
    const totalRevenue = registrations
      .filter(r => r.status === 'APPROVED')
      .reduce((acc, r) => acc + r.total_amount, 0);
    const packages = globalStore._packagesStore || defaultPackages;
    const totalQuota = packages.reduce((acc, p) => acc + p.quota, 0);
    const usedQuota = packages.reduce((acc, p) => acc + (p.registered_count || 0), 0);

    return {
      totalRegistrations,
      totalParticipants,
      waitingVerification,
      approved,
      rejected,
      expired,
      pendingPayment,
      totalRevenue,
      totalQuota,
      usedQuota,
      remainingQuota: Math.max(0, totalQuota - usedQuota),
    };
  },

  // 13. ADMIN LIST REGISTRATIONS
  async getAdminRegistrations(filters?: {
    search?: string;
    status?: RegistrationStatus;
    packageId?: string;
  }): Promise<Registration[]> {
    // Proactively clean up expired pending registrations before fetching list
    try {
      await this.cleanupExpiredRegistrations();
    } catch (e) {
      console.warn('Error running cleanupExpiredRegistrations before list:', e);
    }

    // Try Supabase first
    const admin = createAdminClient();
    if (admin) {
      try {
        let query = admin
          .from('registrations')
          .select(`
            *,
            package:ticket_packages(*),
            participants(*),
            payments(*, bank_account:bank_accounts(*))
          `)
          .order('created_at', { ascending: false });

        if (filters?.status) query = query.eq('status', filters.status);
        if (filters?.packageId) query = query.eq('package_id', filters.packageId);

        const { data, error } = await query;
        if (!error && data) {
          let list = data as Registration[];
          if (filters?.search) {
            const q = filters.search.toLowerCase().trim();
            list = list.filter(
              r =>
                r.registration_code.toLowerCase().includes(q) ||
                r.pic_name.toLowerCase().includes(q) ||
                r.pic_email.toLowerCase().includes(q) ||
                r.pic_whatsapp.includes(q) ||
                (r.participants || []).some(
                  p =>
                    p.full_name.toLowerCase().includes(q) ||
                    p.bib_number.toLowerCase().includes(q) ||
                    p.username.toLowerCase().includes(q)
                )
            );
          }
          return list;
        }
      } catch (e) {
        console.warn('Supabase getAdminRegistrations fallback:', e);
      }
    }

    // Fallback: in-memory
    let list = [...(globalStore._registrationsStore || [])];
    if (filters?.status) list = list.filter(r => r.status === filters.status);
    if (filters?.packageId) list = list.filter(r => r.package_id === filters.packageId);
    if (filters?.search) {
      const q = filters.search.toLowerCase().trim();
      list = list.filter(
        r =>
          r.registration_code.toLowerCase().includes(q) ||
          r.pic_name.toLowerCase().includes(q) ||
          r.pic_email.toLowerCase().includes(q) ||
          r.pic_whatsapp.includes(q) ||
          (r.participants || []).some(
            p =>
              p.full_name.toLowerCase().includes(q) ||
              p.bib_number.toLowerCase().includes(q) ||
              p.username.toLowerCase().includes(q)
          )
      );
    }
    return list;
  },

  // 14. ADMIN PARTICIPANTS LIST
  async getAdminParticipants(filters?: { search?: string; jerseySize?: string }): Promise<
    (Participant & { registration_code: string; status: RegistrationStatus; pic_name: string })[]
  > {
    // Proactively clean up expired pending registrations before fetching participants
    try {
      await this.cleanupExpiredRegistrations();
    } catch (e) {
      console.warn('Error running cleanupExpiredRegistrations before participants:', e);
    }

    // Try Supabase first
    const admin = createAdminClient();
    if (admin) {
      try {
        let query = admin
          .from('participants')
          .select('*, registrations!inner(registration_code, status, pic_name)')
          .order('created_at', { ascending: false });

        if (filters?.jerseySize) query = query.eq('jersey_size', filters.jerseySize);

        const { data, error } = await query;
        if (!error && data) {
          type ParticipantQueryRow = Participant & {
            registrations?: { registration_code?: string; status?: string; pic_name?: string } | { registration_code?: string; status?: string; pic_name?: string }[];
          };
          let list = (data as unknown as ParticipantQueryRow[]).map(p => {
            const reg = Array.isArray(p.registrations) ? p.registrations[0] : p.registrations;
            return {
              ...p,
              registration_code: reg?.registration_code || '',
              status: (reg?.status || 'PENDING_PAYMENT') as RegistrationStatus,
              pic_name: reg?.pic_name || '',
            };
          });

          if (filters?.search) {
            const q = filters.search.toLowerCase().trim();
            list = list.filter(
              p =>
                p.full_name.toLowerCase().includes(q) ||
                p.bib_number.toLowerCase().includes(q) ||
                p.username.toLowerCase().includes(q) ||
                p.email.toLowerCase().includes(q) ||
                p.registration_code.toLowerCase().includes(q)
            );
          }
          return list;
        }
      } catch (e) {
        console.warn('Supabase getAdminParticipants fallback:', e);
      }
    }

    // Fallback: in-memory
    const result: (Participant & { registration_code: string; status: RegistrationStatus; pic_name: string })[] = [];
    for (const reg of globalStore._registrationsStore || []) {
      for (const p of reg.participants || []) {
        result.push({ ...p, registration_code: reg.registration_code, status: reg.status, pic_name: reg.pic_name });
      }
    }

    let filtered = result;
    if (filters?.jerseySize) filtered = filtered.filter(p => p.jersey_size === filters.jerseySize);
    if (filters?.search) {
      const q = filters.search.toLowerCase().trim();
      filtered = filtered.filter(
        p =>
          p.full_name.toLowerCase().includes(q) ||
          p.bib_number.toLowerCase().includes(q) ||
          p.username.toLowerCase().includes(q) ||
          p.email.toLowerCase().includes(q) ||
          p.registration_code.toLowerCase().includes(q)
      );
    }
    return filtered;
  },

  // 15. CLEANUP EXPIRED REGISTRATIONS (CRON ROUTE & ON-THE-FLY TRIGGER)
  async cleanupExpiredRegistrations(): Promise<number> {
    let count = 0;
    const nowIso = new Date().toISOString();
    const now = Date.now();

    // 1. Supabase direct check & update
    const admin = createAdminClient();
    if (admin) {
      try {
        // Query overdue PENDING_PAYMENT registrations
        const { data: expiredRecords, error: selectErr } = await admin
          .from('registrations')
          .select('id, package_id, voucher_code')
          .eq('status', 'PENDING_PAYMENT')
          .lt('payment_deadline', nowIso);

        if (!selectErr && expiredRecords && expiredRecords.length > 0) {
          const expiredIds = expiredRecords.map(r => r.id);

          // Update them to EXPIRED
          const { error: updateErr } = await admin
            .from('registrations')
            .update({ status: 'EXPIRED', updated_at: nowIso })
            .in('id', expiredIds);

          if (!updateErr) {
            count = expiredIds.length;

            // Restore package quotas
            for (const r of expiredRecords) {
              if (r.package_id) {
                const { data: pkg } = await admin
                  .from('ticket_packages')
                  .select('registered_count')
                  .eq('id', r.package_id)
                  .single();

                if (pkg && (pkg.registered_count || 0) > 0) {
                  await admin
                    .from('ticket_packages')
                    .update({ registered_count: Math.max(0, (pkg.registered_count || 0) - 1) })
                    .eq('id', r.package_id);
                }
              }
            }
          }
        } else {
          // As a secondary safety net, trigger the RPC if defined in Supabase
          try {
            await admin.rpc('cleanup_expired_registrations');
          } catch {
            // Ignore if RPC doesn't exist
          }
        }
      } catch (e) {
        console.warn('Supabase cleanupExpired error:', e);
      }
    }

    // 2. Also sync in-memory store
    for (const reg of globalStore._registrationsStore || []) {
      if (reg.status === 'PENDING_PAYMENT') {
        const deadline = new Date(reg.payment_deadline).getTime();
        if (deadline < now) {
          reg.status = 'EXPIRED';
          reg.updated_at = nowIso;
          count++;
          const pkg = globalStore._packagesStore?.find(p => p.id === reg.package_id);
          if (pkg && pkg.registered_count > 0) pkg.registered_count--;
        }
      }
    }

    return count;
  },

  // 16. EMAIL LOGS
  async getEmailLogs(limit = 100): Promise<(EmailLog & { registration?: { registration_code: string; pic_name: string } })[]> {
    const admin = createAdminClient();
    if (admin) {
      try {
        const { data, error } = await admin
          .from('email_logs')
          .select(`
            id,
            registration_id,
            recipient_email,
            email_type,
            status,
            error_message,
            retry_count,
            sent_at,
            created_at,
            registrations:registration_id (
              registration_code,
              pic_name
            )
          `)
          .order('created_at', { ascending: false })
          .limit(limit);

        if (!error && data) {
          type EmailLogQueryRow = EmailLog & {
            registrations?: { registration_code?: string; pic_name?: string };
          };
          return (data as unknown as EmailLogQueryRow[]).map(item => ({
            id: item.id,
            registration_id: item.registration_id,
            recipient_email: item.recipient_email,
            email_type: item.email_type,
            status: item.status,
            error_message: item.error_message,
            retry_count: item.retry_count ?? 0,
            sent_at: item.sent_at,
            created_at: item.created_at,
            registration: item.registrations
              ? {
                  registration_code: item.registrations.registration_code || '',
                  pic_name: item.registrations.pic_name || '',
                }
              : undefined,
          }));
        }
      } catch (e) {
        console.warn('Supabase getEmailLogs fallback:', e);
      }
    }

    return (globalStore._emailLogsStore || []).slice(0, limit);
  },
};
