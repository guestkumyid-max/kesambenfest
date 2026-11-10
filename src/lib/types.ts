export type RegistrationStatus =
  | 'PENDING_PAYMENT'
  | 'WAITING_VERIFICATION'
  | 'APPROVED'
  | 'REJECTED'
  | 'EXPIRED'
  | 'CANCELLED';

export type PaymentStatus = 'WAITING_VERIFICATION' | 'APPROVED' | 'REJECTED';

export type DiscountType = 'PERCENTAGE' | 'NOMINAL';

export type IdentityType = 'KTP' | 'KK' | 'Kartu Pelajar' | 'SIM' | 'Paspor' | '-';

export type JerseySize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | '3XL';

export type BloodType = 'A' | 'B' | 'AB' | 'O' | '-';

export interface EventInfo {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  logo_url: string;
  banner_url: string;
  event_date: string;
  event_time: string;
  event_location: string;
  event_address: string;
  maps_url: string;
  whatsapp_number: string;
  contact_email: string;
  instagram_url: string;
  route_info: string;
  regulations: string;
  faq: { question: string; answer: string }[];
  payment_expiry_hours: number;
  registration_status: 'OPEN' | 'CLOSED' | 'SOLD_OUT';
  created_at?: string;
  updated_at?: string;
}

export interface TicketPackage {
  id: string;
  event_id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  thumbnail_url: string;
  participant_count: number;
  min_age: number;
  quota: number;
  registered_count: number;
  facilities: string[];
  is_active: boolean;
  sort_order: number;
  sale_start?: string;
  sale_end?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Participant {
  id: string;
  registration_id: string;
  bib_number: string;
  bib_name?: string;
  username: string;
  full_name: string;
  email: string;
  whatsapp?: string;
  birth_date: string;
  gender: 'L' | 'P';
  identity_type: IdentityType;
  identity_number: string;
  category_variant?: string;
  jersey_size: JerseySize;
  blood_type?: BloodType;
  community?: string;
  emergency_name: string;
  emergency_relation: string;
  emergency_phone: string;
  created_at?: string;
  updated_at?: string;
}

export interface Registration {
  id: string;
  registration_code: string;
  access_token: string;
  event_id: string;
  package_id: string;
  package?: TicketPackage;
  pic_name: string;
  pic_email: string;
  pic_whatsapp: string;
  subtotal: number;
  discount: number;
  total_amount: number;
  voucher_id?: string;
  voucher_code?: string;
  status: RegistrationStatus;
  payment_deadline: string;
  terms_accepted: boolean;
  notes?: string;
  created_at: string;
  updated_at: string;
  participants?: Participant[];
  payments?: Payment[];
}

export interface BankAccount {
  id: string;
  bank_name: string;
  account_number: string;
  account_holder: string;
  logo_url?: string;
  qr_code_url?: string;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
}

export interface Payment {
  id: string;
  registration_id: string;
  bank_account_id?: string;
  bank_account?: BankAccount;
  amount: number;
  proof_path?: string;
  proof_url?: string;
  status: PaymentStatus;
  rejection_reason?: string;
  rejection_description?: string;
  verified_by?: string;
  verified_by_name?: string;
  verified_at?: string;
  uploaded_at: string;
  created_at: string;
}

export interface Voucher {
  id: string;
  code: string;
  name: string;
  discount_type: DiscountType;
  discount_value: number;
  minimum_transaction: number;
  maximum_discount?: number;
  usage_limit: number;
  used_count: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
  created_at?: string;
}

export interface MediaPartner {
  id: string;
  event_id: string;
  name: string;
  type: 'SPONSOR' | 'MEDIA_PARTNER' | 'COMMUNITY_PARTNER';
  logo_url: string;
  website_url?: string;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
}

export interface AdminUser {
  id: string;
  auth_user_id: string;
  email: string;
  full_name: string;
  role: 'SUPER_ADMIN' | 'ADMIN' | 'VERIFIER';
  is_active: boolean;
  created_at?: string;
}

export interface PaymentLog {
  id: string;
  payment_id: string;
  registration_id: string;
  admin_id?: string;
  admin_name?: string;
  previous_status: string;
  new_status: string;
  notes?: string;
  created_at: string;
}

export interface EmailLog {
  id: string;
  registration_id: string;
  recipient_email: string;
  email_type:
    | 'REGISTRATION_CREATED'
    | 'PAYMENT_PROOF_RECEIVED'
    | 'PAYMENT_APPROVED'
    | 'PAYMENT_REJECTED'
    | 'PAYMENT_REMINDER'
    | 'REGISTRATION_EXPIRED';
  status: 'SENT' | 'FAILED' | 'PENDING';
  error_message?: string;
  retry_count: number;
  sent_at?: string;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_id?: string;
  user_email?: string;
  action: string;
  entity: string;
  entity_id?: string;
  details?: Record<string, unknown>;
  ip_address?: string;
  created_at: string;
}
