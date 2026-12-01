export type Role = "PATIENT" | "OWNER" | "LAB_STAFF" | "COLLECTION_PARTNER";
export type CollectionType = "HOME" | "LAB";
export type PaymentMode = "CASH" | "UPI" | "PENDING";
export type BookingStatus =
  | "BOOKED"
  | "PARTNER_ASSIGNED"
  | "ON_THE_WAY"
  | "SAMPLE_COLLECTED"
  | "TESTING_IN_LAB"
  | "DOCTOR_VERIFIED"
  | "REPORT_READY"
  | "COMPLETED";
export type TestType = "TEST" | "PACKAGE";
export type Flag = "NORMAL" | "HIGH" | "LOW";
export type Step = BookingStatus;

export interface User {
  id: string;
  name: string;
  phone: string;
  role: Role;
  rating?: number;
  avatar_url?: string | null;
}

export interface FamilyMember {
  id: string;
  user_id: string;
  name: string;
  age: number;
  gender: "MALE" | "FEMALE" | "OTHER";
  relation: string;
}

export interface TestParameterSchema {
  name: string;
  unit: string;
  min: number;
  max: number;
}

export interface Test {
  id: string;
  name: string;
  category: string;
  type: TestType;
  price: number;
  turnaround_hours: number;
  fasting_required: boolean;
  fasting_hours?: number;
  parameters_schema: TestParameterSchema[];
  popular?: boolean;
}

export interface BookingItem {
  id: string;
  booking_id: string;
  test_id: string;
  price: number;
}

export interface SampleTimelineLog {
  id: string;
  booking_id: string;
  step: Step;
  timestamp: string;
  whatsapp_sent: boolean;
}

export interface TestResult {
  id: string;
  booking_id: string;
  test_id: string;
  parameter_name: string;
  value: string | number;
  unit: string;
  min_range: number;
  max_range: number;
  flag: Flag;
  verified_by: string | null;
  verified_at: string | null;
}

export interface Booking {
  id: string;
  booking_number: string;
  patient_id: string;
  family_member_id: string | null;
  collection_type: CollectionType;
  home_visit_fee: number;
  scheduled_date: string;
  time_slot: string;
  status: BookingStatus;
  prescription_url: string | null;
  total_amount: number;
  paid_amount: number;
  payment_mode: PaymentMode;
  partner_id: string | null;
  collection_otp: string;
  created_at: string;
}

export interface WhatsAppLog {
  id: string;
  booking_id: string;
  message: string;
  sent_at: string;
  to_phone: string;
}

export interface Language {
  code: "en" | "hi";
  label: string;
}

export interface AppState {
  role: Role;
  language: Language;
  activeBookingId: string | null;
}
