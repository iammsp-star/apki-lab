-- prisma/seed.sql
-- Seed data for Aapki Lab (Indian pathology & diagnostic lab).
-- Mirrors the mock store used by the Next.js runtime so every screen works out of the box.
-- Run against the PostgreSQL database: psql -f prisma/seed.sql

-- Enable uuid extension if needed
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users
INSERT INTO users (id, name, phone, role, rating, avatar_url, created_at) VALUES
  ('user_patient_1', 'Ramesh Agarwal', '+91 98765 43210', 'PATIENT', NULL, NULL, now()),
  ('user_owner_1', 'Malik saab', '+91 90000 00000', 'OWNER', NULL, NULL, now()),
  ('user_staff_1', 'Dr. Anita Verma', '+91 91111 11111', 'LAB_STAFF', 4.9, NULL, now()),
  ('user_partner_1', 'R. More', '+91 92222 22222', 'COLLECTION_PARTNER', 4.8, NULL, now());

-- Family members under one patient phone number
INSERT INTO family_members (id, user_id, name, age, gender, relation, created_at) VALUES
  ('fm_1', 'user_patient_1', 'Ramesh Agarwal', 42, 'MALE', 'Self', now()),
  ('fm_2', 'user_patient_1', 'Sita Agarwal', 39, 'FEMALE', 'Spouse', now()),
  ('fm_3', 'user_patient_1', 'Aarav Agarwal', 12, 'MALE', 'Son', now());

-- Tests & packages (price in paise)
INSERT INTO tests (id, name, category, type, price, turnaround_hours, fasting_required, fasting_hours, parameters_schema, popular, created_at) VALUES
  ('test_1', 'CBC (Complete Blood Count)', 'Blood', 'TEST', 30000, 6, false, NULL, '[{"name":"Haemoglobin","unit":"g/dL","min":12.0,"max":15.5},{"name":"WBC Count","unit":"/cumm","min":4000,"max":11000},{"name":"Platelets","unit":"/cumm","min":150000,"max":450000}]', true, now()),
  ('test_2', 'Thyroid Profile (T3, T4, TSH)', 'Hormones', 'TEST', 55000, 24, false, NULL, '[{"name":"TSH","unit":"µIU/mL","min":0.4,"max":4.0},{"name":"T3","unit":"ng/mL","min":0.8,"max":2.0},{"name":"T4","unit":"µg/dL","min":5.0,"max":12.0}]', true, now()),
  ('test_3', 'Sugar (Fasting)', 'Diabetes', 'TEST', 10000, 4, true, 10, '[{"name":"Sugar (Fasting)","unit":"mg/dL","min":70,"max":99}]', true, now()),
  ('test_4', 'Lipid Profile', 'Cardiac', 'TEST', 60000, 8, true, 10, '[{"name":"Total Cholesterol","unit":"mg/dL","min":125,"max":200},{"name":"LDL","unit":"mg/dL","min":0,"max":100},{"name":"HDL","unit":"mg/dL","min":40,"max":60},{"name":"Triglycerides","unit":"mg/dL","min":0,"max":150}]', true, now()),
  ('pkg_1', 'Full Body Checkup', 'Packages', 'PACKAGE', 249900, 24, true, 10, '[{"name":"Haemoglobin","unit":"g/dL","min":12.0,"max":15.5},{"name":"TSH","unit":"µIU/mL","min":0.4,"max":4.0},{"name":"Sugar (Fasting)","unit":"mg/dL","min":70,"max":99},{"name":"Total Cholesterol","unit":"mg/dL","min":125,"max":200}]', true, now()),
  ('test_5', 'Vitamin D', 'Vitamins', 'TEST', 120000, 24, false, NULL, '[{"name":"Vitamin D (25-OH)","unit":"ng/mL","min":30,"max":100}]', false, now());

-- Bookings (amounts in paise)
INSERT INTO bookings (id, booking_number, patient_id, family_member_id, collection_type, home_visit_fee, scheduled_date, time_slot, status, prescription_url, total_amount, paid_amount, payment_mode, partner_id, collection_otp, created_at) VALUES
  ('booking_2041', '#2041', 'user_patient_1', 'fm_1', 'HOME', 10000, now() - interval '1 day', '7:00-8:00 AM', 'REPORT_READY', NULL, 65000, 65000, 'UPI', 'user_partner_1', '7342', now() - interval '1 day'),
  ('booking_2042', '#2042', 'user_patient_1', 'fm_2', 'LAB', 0, now() - interval '20 hours', '8:00-9:00 AM', 'SAMPLE_COLLECTED', NULL, 30000, 30000, 'CASH', NULL, '8190', now() - interval '20 hours'),
  ('booking_2043', '#2043', 'user_patient_1', 'fm_3', 'HOME', 10000, now() - interval '10 hours', '9:00-10:00 AM', 'ON_THE_WAY', NULL, 40000, 0, 'PENDING', 'user_partner_1', '2645', now() - interval '10 hours');

-- Booking items
INSERT INTO booking_items (id, booking_id, test_id, price) VALUES
  ('bi_1', 'booking_2041', 'test_2', 55000),
  ('bi_2', 'booking_2041', 'test_3', 10000),
  ('bi_3', 'booking_2042', 'test_1', 30000),
  ('bi_4', 'booking_2043', 'pkg_1', 249900);

-- Sample timeline logs
INSERT INTO sample_timeline_logs (id, booking_id, step, timestamp, whatsapp_sent) VALUES
  ('log_1', 'booking_2041', 'BOOKED', now() - interval '1 day' - interval '1 hour', true),
  ('log_2', 'booking_2041', 'PARTNER_ASSIGNED', now() - interval '1 day', true),
  ('log_3', 'booking_2041', 'ON_THE_WAY', now() - interval '1 day' + interval '30 min', true),
  ('log_4', 'booking_2041', 'SAMPLE_COLLECTED', now() - interval '1 day' + interval '1 hour 30 min', true),
  ('log_5', 'booking_2041', 'TESTING_IN_LAB', now() - interval '1 day' + interval '3 hour', true),
  ('log_6', 'booking_2041', 'DOCTOR_VERIFIED', now() - interval '1 day' + interval '4 hour 15 min', true),
  ('log_7', 'booking_2041', 'REPORT_READY', now() - interval '1 day' + interval '5 hour', true),
  ('log_8', 'booking_2042', 'BOOKED', now() - interval '20 hours', true),
  ('log_9', 'booking_2042', 'SAMPLE_COLLECTED', now() - interval '18 hours', true),
  ('log_10', 'booking_2043', 'BOOKED', now() - interval '10 hours', true),
  ('log_11', 'booking_2043', 'PARTNER_ASSIGNED', now() - interval '10 hours' + interval '5 min', true),
  ('log_12', 'booking_2043', 'ON_THE_WAY', now() - interval '9 hours', true);

-- Test results (booking_2041 - verified)
INSERT INTO test_results (id, booking_id, test_id, parameter_name, value, unit, min_range, max_range, flag, verified_by, verified_at) VALUES
  ('r1', 'booking_2041', 'test_2', 'TSH', '6.8', 'µIU/mL', 0.4, 4.0, 'HIGH', 'user_staff_1', now() - interval '1 day' + interval '4 hour 15 min'),
  ('r2', 'booking_2041', 'test_2', 'T3', '1.2', 'ng/mL', 0.8, 2.0, 'NORMAL', 'user_staff_1', now() - interval '1 day' + interval '4 hour 15 min'),
  ('r3', 'booking_2041', 'test_2', 'T4', '8.1', 'µg/dL', 5.0, 12.0, 'NORMAL', 'user_staff_1', now() - interval '1 day' + interval '4 hour 15 min'),
  ('r4', 'booking_2041', 'test_1', 'Haemoglobin', '11.2', 'g/dL', 12.0, 15.5, 'LOW', 'user_staff_1', now() - interval '1 day' + interval '4 hour 15 min'),
  ('r5', 'booking_2041', 'test_3', 'Sugar (Fasting)', '92', 'mg/dL', 70, 99, 'NORMAL', 'user_staff_1', now() - interval '1 day' + interval '4 hour 15 min');

-- WhatsApp logs (simulated automated notifications)
INSERT INTO whatsapp_logs (id, booking_id, message, sent_at, to_phone) VALUES
  ('w1', 'booking_2041', 'Aapki Lab: Aapka sample collect ho gaya hai. Report 12:05 PM tak ready ho jayegi.', now() - interval '1 day' + interval '1 hour 30 min', '+91 98765 43210'),
  ('w2', 'booking_2041', 'Aapki Lab: Doctor ne aapki report verify kar li hai.', now() - interval '1 day' + interval '4 hour 15 min', '+91 98765 43210'),
  ('w3', 'booking_2041', 'Aapki Lab: Aapki report ready hai. Neeche diye gaye link se download karein.', now() - interval '1 day' + interval '5 hour', '+91 98765 43210');
