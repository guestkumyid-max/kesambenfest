import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Parse .env.local manually
function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return {};
  const content = fs.readFileSync(envPath, 'utf8');
  const env = {};
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx !== -1) {
      const key = trimmed.slice(0, idx).trim();
      const val = trimmed.slice(idx + 1).trim();
      env[key] = val;
    }
  }
  return env;
}

const env = loadEnv();
const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL || '';
const serviceRoleKey =
  env.SUPABASE_SERVICE_ROLE_KEY ||
  env.SUPABASE_SECRET_KEY ||
  env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  '';

if (!supabaseUrl || !serviceRoleKey) {
  console.error('Konfigurasi Supabase tidak ditemukan di .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function resetTestData() {
  console.log('--- MEMULAI PEMBERSIHAN DATA TESTING SUPABASE ---');

  // 1. Delete all registrations (CASCADE deletes participants, payments, payment_logs, email_logs)
  const { error: regErr, count: regCount } = await supabase
    .from('registrations')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000');

  if (regErr) {
    console.warn('Hapus registrations error:', regErr.message);
  } else {
    console.log('✓ Seluruh data registrasi test berhasil dihapus');
  }

  // 2. Delete email logs
  const { error: emailErr } = await supabase
    .from('email_logs')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000');
  if (!emailErr) console.log('✓ Log email test berhasil dibersihkan');

  // 3. Delete audit logs
  const { error: auditErr } = await supabase
    .from('audit_logs')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000');
  if (!auditErr) console.log('✓ Log audit test berhasil dibersihkan');

  // 4. Reset ticket packages registered_count to 0
  const { error: pkgErr } = await supabase
    .from('ticket_packages')
    .update({ registered_count: 0 })
    .neq('id', '00000000-0000-0000-0000-000000000000');
  if (!pkgErr) console.log('✓ Kuota paket tiket (registered_count) di-reset ke 0');

  // 5. Reset voucher used_count to 0
  const { error: vchErr } = await supabase
    .from('vouchers')
    .update({ used_count: 0 })
    .neq('id', '00000000-0000-0000-0000-000000000000');
  if (!vchErr) console.log('✓ Penggunaan voucher (used_count) di-reset ke 0');

  // 6. Clean storage bucket payment-proofs
  try {
    const { data: files } = await supabase.storage.from('payment-proofs').list();
    if (files && files.length > 0) {
      const pathsToDelete = [];
      for (const f of files) {
        if (f.name) {
          // If folder or file
          const { data: subFiles } = await supabase.storage.from('payment-proofs').list(f.name);
          if (subFiles && subFiles.length > 0) {
            for (const sf of subFiles) {
              pathsToDelete.push(`${f.name}/${sf.name}`);
            }
          }
          pathsToDelete.push(f.name);
        }
      }
      if (pathsToDelete.length > 0) {
        await supabase.storage.from('payment-proofs').remove(pathsToDelete);
        console.log(`✓ ${pathsToDelete.length} file bukti transfer test dibersihkan dari Storage`);
      }
    }
  } catch (storageErr) {
    console.warn('Storage cleanup info:', storageErr.message);
  }

  // 7. Verify remaining counts
  const { count: remReg } = await supabase.from('registrations').select('*', { count: 'exact', head: true });
  const { count: remPart } = await supabase.from('participants').select('*', { count: 'exact', head: true });
  const { count: remPay } = await supabase.from('payments').select('*', { count: 'exact', head: true });

  console.log('\n--- VERIFIKASI SISA DATA ---');
  console.log(`- Registrations : ${remReg || 0} data`);
  console.log(`- Participants  : ${remPart || 0} data`);
  console.log(`- Payments      : ${remPay || 0} data`);
  console.log('----------------------------');
  console.log('Database siap untuk menerima pendaftaran peserta asli!');
}

resetTestData().catch(err => {
  console.error('Terjadi kesalahan:', err);
  process.exit(1);
});

