-- ==============================================================================
-- RUNNING EVENT REGISTRATION & TICKETING MANAGEMENT SYSTEM
-- Comprehensive PostgreSQL Schema with RLS, Atomic BIB Allocation & Sequences
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 1. TABLE: events
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    tagline TEXT DEFAULT 'Lari Bersama Meraih Batas Tertinggi',
    description TEXT,
    logo_url TEXT,
    banner_url TEXT,
    event_date TIMESTAMPTZ NOT NULL,
    event_time TEXT DEFAULT '05:30 WIB',
    event_location TEXT NOT NULL,
    event_address TEXT,
    maps_url TEXT,
    whatsapp_number TEXT NOT NULL,
    contact_email TEXT NOT NULL,
    instagram_url TEXT,
    route_info TEXT,
    regulations TEXT,
    faq JSONB DEFAULT '[]'::jsonb,
    payment_expiry_hours INTEGER DEFAULT 24,
    registration_status TEXT DEFAULT 'OPEN' CHECK (registration_status IN ('OPEN', 'CLOSED', 'SOLD_OUT')),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- 2. TABLE: ticket_packages
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.ticket_packages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    slug TEXT NOT NULL,
    description TEXT,
    price NUMERIC(12,2) NOT NULL DEFAULT 0,
    thumbnail_url TEXT,
    participant_count INTEGER NOT NULL DEFAULT 1 CHECK (participant_count >= 1),
    min_age INTEGER NOT NULL DEFAULT 2,
    quota INTEGER NOT NULL DEFAULT 100,
    registered_count INTEGER NOT NULL DEFAULT 0,
    facilities JSONB DEFAULT '[]'::jsonb,
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    sale_start TIMESTAMPTZ,
    sale_end TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    CONSTRAINT unique_package_slug_per_event UNIQUE (event_id, slug)
);

-- ==============================================================================
-- 3. TABLE: bank_accounts
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.bank_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bank_name TEXT NOT NULL,
    account_number TEXT NOT NULL,
    account_holder TEXT NOT NULL,
    logo_url TEXT,
    qr_code_url TEXT,
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- 4. TABLE: vouchers
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.vouchers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    discount_type TEXT NOT NULL CHECK (discount_type IN ('PERCENTAGE', 'NOMINAL')),
    discount_value NUMERIC(12,2) NOT NULL CHECK (discount_value > 0),
    minimum_transaction NUMERIC(12,2) DEFAULT 0,
    maximum_discount NUMERIC(12,2),
    usage_limit INTEGER DEFAULT 100,
    used_count INTEGER DEFAULT 0,
    start_date TIMESTAMPTZ NOT NULL,
    end_date TIMESTAMPTZ NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- 5. TABLE: registrations
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    registration_code TEXT UNIQUE NOT NULL,
    access_token TEXT UNIQUE NOT NULL,
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    package_id UUID NOT NULL REFERENCES public.ticket_packages(id) ON DELETE RESTRICT,
    pic_name TEXT NOT NULL,
    pic_email TEXT NOT NULL,
    pic_whatsapp TEXT NOT NULL,
    subtotal NUMERIC(12,2) NOT NULL,
    discount NUMERIC(12,2) NOT NULL DEFAULT 0,
    total_amount NUMERIC(12,2) NOT NULL,
    voucher_id UUID REFERENCES public.vouchers(id) ON DELETE SET NULL,
    voucher_code TEXT,
    status TEXT NOT NULL DEFAULT 'PENDING_PAYMENT' 
        CHECK (status IN ('PENDING_PAYMENT', 'WAITING_VERIFICATION', 'APPROVED', 'REJECTED', 'EXPIRED', 'CANCELLED')),
    payment_deadline TIMESTAMPTZ NOT NULL,
    terms_accepted BOOLEAN DEFAULT true,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- 6. TABLE: participants
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    registration_id UUID NOT NULL REFERENCES public.registrations(id) ON DELETE CASCADE,
    bib_number TEXT UNIQUE NOT NULL,
    bib_name TEXT,
    username TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    whatsapp TEXT,
    birth_date DATE NOT NULL,
    gender TEXT NOT NULL CHECK (gender IN ('L', 'P')),
    identity_type TEXT NOT NULL CHECK (identity_type IN ('KTP', 'Kartu Pelajar', 'SIM', 'Paspor')),
    identity_number TEXT NOT NULL,
    category_variant TEXT,
    jersey_size TEXT NOT NULL CHECK (jersey_size IN ('XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL')),
    blood_type TEXT CHECK (blood_type IN ('A', 'B', 'AB', 'O', '-', 'TIDAK_TAHU')),
    community TEXT,
    emergency_name TEXT NOT NULL,
    emergency_relation TEXT NOT NULL,
    emergency_phone TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- 7. TABLE: payments
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    registration_id UUID NOT NULL REFERENCES public.registrations(id) ON DELETE CASCADE,
    bank_account_id UUID REFERENCES public.bank_accounts(id) ON DELETE SET NULL,
    amount NUMERIC(12,2) NOT NULL,
    proof_path TEXT,
    proof_url TEXT,
    status TEXT NOT NULL DEFAULT 'WAITING_VERIFICATION' CHECK (status IN ('WAITING_VERIFICATION', 'APPROVED', 'REJECTED')),
    rejection_reason TEXT,
    rejection_description TEXT,
    verified_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    verified_by_name TEXT,
    verified_at TIMESTAMPTZ,
    uploaded_at TIMESTAMPTZ DEFAULT now(),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- 8. TABLE: media_partners
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.media_partners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    type TEXT DEFAULT 'SPONSOR' CHECK (type IN ('SPONSOR', 'MEDIA_PARTNER', 'COMMUNITY_PARTNER')),
    logo_url TEXT NOT NULL,
    website_url TEXT,
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- 9. TABLE: admins
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.admins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT DEFAULT 'ADMIN' CHECK (role IN ('SUPER_ADMIN', 'ADMIN', 'VERIFIER')),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- 10. TABLE: payment_logs
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.payment_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id UUID NOT NULL REFERENCES public.payments(id) ON DELETE CASCADE,
    registration_id UUID NOT NULL REFERENCES public.registrations(id) ON DELETE CASCADE,
    admin_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    admin_name TEXT,
    previous_status TEXT,
    new_status TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- 11. TABLE: email_logs
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.email_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    registration_id UUID NOT NULL REFERENCES public.registrations(id) ON DELETE CASCADE,
    recipient_email TEXT NOT NULL,
    email_type TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('SENT', 'FAILED', 'PENDING')),
    error_message TEXT,
    retry_count INTEGER DEFAULT 0,
    sent_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- 12. TABLE: audit_logs
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID,
    user_email TEXT,
    action TEXT NOT NULL,
    entity TEXT NOT NULL,
    entity_id TEXT,
    details JSONB,
    ip_address TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- INDEXES FOR MAXIMUM QUERY PERFORMANCE
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_registrations_code ON public.registrations(registration_code);
CREATE INDEX IF NOT EXISTS idx_registrations_token ON public.registrations(access_token);
CREATE INDEX IF NOT EXISTS idx_registrations_status ON public.registrations(status);
CREATE INDEX IF NOT EXISTS idx_registrations_event ON public.registrations(event_id);
CREATE INDEX IF NOT EXISTS idx_participants_registration ON public.participants(registration_id);
CREATE INDEX IF NOT EXISTS idx_participants_bib ON public.participants(bib_number);
CREATE INDEX IF NOT EXISTS idx_participants_identity ON public.participants(identity_number);
CREATE INDEX IF NOT EXISTS idx_participants_email ON public.participants(email);
CREATE INDEX IF NOT EXISTS idx_payments_registration ON public.payments(registration_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON public.payments(status);

-- ==============================================================================
-- ATOMIC BIB SEQUENCE & PROCEDURES
-- ==============================================================================
CREATE SEQUENCE IF NOT EXISTS public.bib_sequence START WITH 1 INCREMENT BY 1;

-- Function to allocate next unique BIB
CREATE OR REPLACE FUNCTION public.next_bib_number()
RETURNS TEXT AS $$
DECLARE
    next_val BIGINT;
    new_bib TEXT;
BEGIN
    SELECT nextval('public.bib_sequence') INTO next_val;
    new_bib := 'BIB-' || LPAD(next_val::TEXT, 4, '0');
    RETURN new_bib;
END;
$$ LANGUAGE plpgsql;

-- Function to generate unique username from full name
CREATE OR REPLACE FUNCTION public.generate_unique_username(p_full_name TEXT)
RETURNS TEXT AS $$
DECLARE
    clean_name TEXT;
    candidate_username TEXT;
    counter INTEGER := 1;
    exists_count INTEGER;
BEGIN
    -- Extract first word and keep only alphanumeric
    clean_name := LOWER(REGEXP_REPLACE(SPLIT_PART(TRIM(p_full_name), ' ', 1), '[^a-z0-9]', '', 'g'));
    IF clean_name = '' THEN
        clean_name := 'runner';
    END IF;

    candidate_username := clean_name;

    LOOP
        SELECT COUNT(*) INTO exists_count FROM public.participants WHERE username = candidate_username;
        IF exists_count = 0 THEN
            RETURN candidate_username;
        END IF;

        candidate_username := clean_name || LPAD(counter::TEXT, 2, '0');
        counter := counter + 1;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- ==============================================================================
-- CHECK DUPLICATE REGISTRATION FUNCTION
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.check_duplicate_participant(
    p_event_id UUID,
    p_identity_number TEXT,
    p_email TEXT
)
RETURNS BOOLEAN AS $$
DECLARE
    match_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO match_count
    FROM public.participants p
    JOIN public.registrations r ON p.registration_id = r.id
    WHERE r.event_id = p_event_id
      AND (r.status IN ('PENDING_PAYMENT', 'WAITING_VERIFICATION', 'APPROVED'))
      AND (p.identity_number = p_identity_number OR LOWER(p.email) = LOWER(p_email));

    RETURN (match_count > 0);
END;
$$ LANGUAGE plpgsql;

-- ==============================================================================
-- AUTO EXPIRED REGISTRATIONS CLEANUP PROCEDURE
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.cleanup_expired_registrations()
RETURNS INTEGER AS $$
DECLARE
    expired_count INTEGER := 0;
BEGIN
    UPDATE public.registrations
    SET status = 'EXPIRED',
        updated_at = now()
    WHERE status = 'PENDING_PAYMENT'
      AND payment_deadline < now();

    GET DIAGNOSTICS expired_count = ROW_COUNT;
    RETURN expired_count;
END;
$$ LANGUAGE plpgsql;

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ticket_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bank_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vouchers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- PUBLIC READ POLICIES
CREATE POLICY "Public read events" ON public.events FOR SELECT USING (true);
CREATE POLICY "Public read ticket packages" ON public.ticket_packages FOR SELECT USING (is_active = true);
CREATE POLICY "Public read bank accounts" ON public.bank_accounts FOR SELECT USING (is_active = true);
CREATE POLICY "Public read media partners" ON public.media_partners FOR SELECT USING (is_active = true);

-- REGISTRATION ACCESS FOR USERS VIA TOKEN
CREATE POLICY "Public can insert registration" ON public.registrations FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can view own registration" ON public.registrations FOR SELECT USING (true);
CREATE POLICY "Public can update own registration payment" ON public.registrations FOR UPDATE USING (true);

CREATE POLICY "Public can insert participants" ON public.participants FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can view participants" ON public.participants FOR SELECT USING (true);

CREATE POLICY "Public can insert payment" ON public.payments FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can view payment" ON public.payments FOR SELECT USING (true);

-- ADMIN ACCESS POLICIES (Full control for authenticated admins)
CREATE POLICY "Admins full access events" ON public.events FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid() AND is_active = true));

CREATE POLICY "Admins full access packages" ON public.ticket_packages FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid() AND is_active = true));

CREATE POLICY "Admins full access bank accounts" ON public.bank_accounts FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid() AND is_active = true));

CREATE POLICY "Admins full access vouchers" ON public.vouchers FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid() AND is_active = true));

CREATE POLICY "Admins full access media partners" ON public.media_partners FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid() AND is_active = true));

CREATE POLICY "Admins full access registrations" ON public.registrations FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid() AND is_active = true));

CREATE POLICY "Admins full access participants" ON public.participants FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid() AND is_active = true));

CREATE POLICY "Admins full access payments" ON public.payments FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid() AND is_active = true));

CREATE POLICY "Admins full access payment logs" ON public.payment_logs FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid() AND is_active = true));

CREATE POLICY "Admins full access email logs" ON public.email_logs FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid() AND is_active = true));

CREATE POLICY "Admins full access audit logs" ON public.audit_logs FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid() AND is_active = true));

-- ==============================================================================
-- STORAGE BUCKETS CONFIGURATION
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES ('event-assets', 'event-assets', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public) 
VALUES ('payment-proofs', 'payment-proofs', false)
ON CONFLICT (id) DO NOTHING;

-- ==============================================================================
-- VOUCHER USAGE INCREMENT (called by backend on successful registration)
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.increment_voucher_usage(voucher_id_input UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE public.vouchers
  SET used_count = used_count + 1
  WHERE id = voucher_id_input;
END;
$$ LANGUAGE plpgsql;
