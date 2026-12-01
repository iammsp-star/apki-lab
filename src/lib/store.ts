import type {
  Booking,
  Test,
  User,
  FamilyMember,
  TestResult,
  SampleTimelineLog,
  WhatsAppLog,
  Role,
  PaymentMode,
  BookingStatus,
  Flag,
} from "@/types";

type Listener = () => void;

class MockLabStore {
  private listeners = new Set<Listener>();

  // Demo patient (one phone number, multiple family members)
  patient: User = {
    id: "user_patient_1",
    name: "Ramesh Agarwal",
    phone: "+91 98765 43210",
    role: "PATIENT",
  };

  familyMembers: FamilyMember[] = [
    { id: "fm_1", user_id: "user_patient_1", name: "Ramesh Agarwal", age: 42, gender: "MALE", relation: "Self" },
    { id: "fm_2", user_id: "user_patient_1", name: "Sita Agarwal", age: 39, gender: "FEMALE", relation: "Spouse" },
    { id: "fm_3", user_id: "user_patient_1", name: "Aarav Agarwal", age: 12, gender: "MALE", relation: "Son" },
  ];

  owner: User = {
    id: "user_owner_1",
    name: "Malik saab",
    phone: "+91 90000 00000",
    role: "OWNER",
  };

  staff: User = {
    id: "user_staff_1",
    name: "Dr. Anita Verma",
    phone: "+91 91111 11111",
    role: "LAB_STAFF",
    rating: 4.9,
  };

  partner: User = {
    id: "user_partner_1",
    name: "R. More",
    phone: "+91 92222 22222",
    role: "COLLECTION_PARTNER",
    rating: 4.8,
  };

  tests: Test[] = [
    {
      id: "test_1",
      name: "CBC (Complete Blood Count)",
      category: "Blood",
      type: "TEST",
      price: 300,
      turnaround_hours: 6,
      fasting_required: false,
      parameters_schema: [
        { name: "Haemoglobin", unit: "g/dL", min: 12.0, max: 15.5 },
        { name: "WBC Count", unit: "/cumm", min: 4000, max: 11000 },
        { name: "Platelets", unit: "/cumm", min: 150000, max: 450000 },
      ],
      popular: true,
    },
    {
      id: "test_2",
      name: "Thyroid Profile (T3, T4, TSH)",
      category: "Hormones",
      type: "TEST",
      price: 550,
      turnaround_hours: 24,
      fasting_required: false,
      parameters_schema: [
        { name: "TSH", unit: "µIU/mL", min: 0.4, max: 4.0 },
        { name: "T3", unit: "ng/mL", min: 0.8, max: 2.0 },
        { name: "T4", unit: "µg/dL", min: 5.0, max: 12.0 },
      ],
      popular: true,
    },
    {
      id: "test_3",
      name: "Sugar (Fasting)",
      category: "Diabetes",
      type: "TEST",
      price: 100,
      turnaround_hours: 4,
      fasting_required: true,
      fasting_hours: 10,
      parameters_schema: [{ name: "Sugar (Fasting)", unit: "mg/dL", min: 70, max: 99 }],
      popular: true,
    },
    {
      id: "test_4",
      name: "Lipid Profile",
      category: "Cardiac",
      type: "TEST",
      price: 600,
      turnaround_hours: 8,
      fasting_required: true,
      fasting_hours: 10,
      parameters_schema: [
        { name: "Total Cholesterol", unit: "mg/dL", min: 125, max: 200 },
        { name: "LDL", unit: "mg/dL", min: 0, max: 100 },
        { name: "HDL", unit: "mg/dL", min: 40, max: 60 },
        { name: "Triglycerides", unit: "mg/dL", min: 0, max: 150 },
      ],
      popular: true,
    },
    {
      id: "pkg_1",
      name: "Full Body Checkup",
      category: "Packages",
      type: "PACKAGE",
      price: 2499,
      turnaround_hours: 24,
      fasting_required: true,
      fasting_hours: 10,
      parameters_schema: [
        { name: "Haemoglobin", unit: "g/dL", min: 12.0, max: 15.5 },
        { name: "TSH", unit: "µIU/mL", min: 0.4, max: 4.0 },
        { name: "Sugar (Fasting)", unit: "mg/dL", min: 70, max: 99 },
        { name: "Total Cholesterol", unit: "mg/dL", min: 125, max: 200 },
      ],
      popular: true,
    },
    {
      id: "test_5",
      name: "Vitamin D",
      category: "Vitamins",
      type: "TEST",
      price: 1200,
      turnaround_hours: 24,
      fasting_required: false,
      parameters_schema: [{ name: "Vitamin D (25-OH)", unit: "ng/mL", min: 30, max: 100 }],
    },
  ];

  bookings: Booking[] = [
    {
      id: "booking_2041",
      booking_number: "#2041",
      patient_id: "user_patient_1",
      family_member_id: "fm_1",
      collection_type: "HOME",
      home_visit_fee: 100,
      scheduled_date: new Date().toISOString().split("T")[0],
      time_slot: "7:00–8:00 AM",
      status: "REPORT_READY",
      prescription_url: null,
      total_amount: 650,
      paid_amount: 650,
      payment_mode: "UPI",
      partner_id: "user_partner_1",
      collection_otp: "7342",
      created_at: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: "booking_2042",
      booking_number: "#2042",
      patient_id: "user_patient_1",
      family_member_id: "fm_2",
      collection_type: "LAB",
      home_visit_fee: 0,
      scheduled_date: new Date().toISOString().split("T")[0],
      time_slot: "8:00–9:00 AM",
      status: "SAMPLE_COLLECTED",
      prescription_url: null,
      total_amount: 300,
      paid_amount: 300,
      payment_mode: "CASH",
      partner_id: null,
      collection_otp: "8190",
      created_at: new Date(Date.now() - 72000000).toISOString(),
    },
    {
      id: "booking_2043",
      booking_number: "#2043",
      patient_id: "user_patient_1",
      family_member_id: "fm_3",
      collection_type: "HOME",
      home_visit_fee: 100,
      scheduled_date: new Date().toISOString().split("T")[0],
      time_slot: "9:00–10:00 AM",
      status: "ON_THE_WAY",
      prescription_url: null,
      total_amount: 400,
      paid_amount: 0,
      payment_mode: "PENDING",
      partner_id: "user_partner_1",
      collection_otp: "2645",
      created_at: new Date(Date.now() - 36000000).toISOString(),
    },
  ];

  timelineLogs: SampleTimelineLog[] = [
    {
      id: "log_1",
      booking_id: "booking_2041",
      step: "BOOKED",
      timestamp: new Date(Date.now() - 86400000 - 3600000).toISOString(),
      whatsapp_sent: true,
    },
    {
      id: "log_2",
      booking_id: "booking_2041",
      step: "PARTNER_ASSIGNED",
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      whatsapp_sent: true,
    },
    {
      id: "log_3",
      booking_id: "booking_2041",
      step: "ON_THE_WAY",
      timestamp: new Date(Date.now() - 86400000 + 1800000).toISOString(),
      whatsapp_sent: true,
    },
    {
      id: "log_4",
      booking_id: "booking_2041",
      step: "SAMPLE_COLLECTED",
      timestamp: new Date(Date.now() - 86400000 + 5400000).toISOString(),
      whatsapp_sent: true,
    },
    {
      id: "log_5",
      booking_id: "booking_2041",
      step: "TESTING_IN_LAB",
      timestamp: new Date(Date.now() - 86400000 + 10800000).toISOString(),
      whatsapp_sent: true,
    },
    {
      id: "log_6",
      booking_id: "booking_2041",
      step: "DOCTOR_VERIFIED",
      timestamp: new Date(Date.now() - 86400000 + 15300000).toISOString(),
      whatsapp_sent: true,
    },
    {
      id: "log_7",
      booking_id: "booking_2041",
      step: "REPORT_READY",
      timestamp: new Date(Date.now() - 86400000 + 18000000).toISOString(),
      whatsapp_sent: true,
    },
  ];

  testResults: TestResult[] = [
    {
      id: "r1",
      booking_id: "booking_2041",
      test_id: "test_2",
      parameter_name: "TSH",
      value: 6.8,
      unit: "µIU/mL",
      min_range: 0.4,
      max_range: 4.0,
      flag: "HIGH",
      verified_by: "user_staff_1",
      verified_at: new Date(Date.now() - 86400000 + 15300000).toISOString(),
    },
    {
      id: "r2",
      booking_id: "booking_2041",
      test_id: "test_2",
      parameter_name: "T3",
      value: 1.2,
      unit: "ng/mL",
      min_range: 0.8,
      max_range: 2.0,
      flag: "NORMAL",
      verified_by: "user_staff_1",
      verified_at: new Date(Date.now() - 86400000 + 15300000).toISOString(),
    },
    {
      id: "r3",
      booking_id: "booking_2041",
      test_id: "test_2",
      parameter_name: "T4",
      value: 8.1,
      unit: "µg/dL",
      min_range: 5.0,
      max_range: 12.0,
      flag: "NORMAL",
      verified_by: "user_staff_1",
      verified_at: new Date(Date.now() - 86400000 + 15300000).toISOString(),
    },
    {
      id: "r4",
      booking_id: "booking_2041",
      test_id: "test_1",
      parameter_name: "Haemoglobin",
      value: 11.2,
      unit: "g/dL",
      min_range: 12.0,
      max_range: 15.5,
      flag: "LOW",
      verified_by: "user_staff_1",
      verified_at: new Date(Date.now() - 86400000 + 15300000).toISOString(),
    },
    {
      id: "r5",
      booking_id: "booking_2041",
      test_id: "test_3",
      parameter_name: "Sugar (Fasting)",
      value: 92,
      unit: "mg/dL",
      min_range: 70,
      max_range: 99,
      flag: "NORMAL",
      verified_by: "user_staff_1",
      verified_at: new Date(Date.now() - 86400000 + 15300000).toISOString(),
    },
  ];

  whatsappLogs: WhatsAppLog[] = [
    {
      id: "w1",
      booking_id: "booking_2041",
      message:
        "Aapki Lab: Aapka sample collect ho gaya hai. Report 12:05 PM tak ready ho jayegi.",
      sent_at: new Date(Date.now() - 86400000 + 5400000).toISOString(),
      to_phone: "+91 98765 43210",
    },
    {
      id: "w2",
      booking_id: "booking_2041",
      message: "Aapki Lab: Doctor ne aapki report verify kar li hai.",
      sent_at: new Date(Date.now() - 86400000 + 15300000).toISOString(),
      to_phone: "+91 98765 43210",
    },
    {
      id: "w3",
      booking_id: "booking_2041",
      message:
        "Aapki Lab: Aapki report ready hai. Neeche diye gaye link se download karein.",
      sent_at: new Date(Date.now() - 86400000 + 18000000).toISOString(),
      to_phone: "+91 98765 43210",
    },
  ];

  role: Role = "PATIENT";

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    this.listeners.forEach((l) => l());
  }

  setRole(role: Role): void {
    this.role = role;
    this.emit();
  }

  bookTests({
    familyMemberId,
    collectionType,
    timeSlot,
    scheduledDate,
    testIds,
    prescriptionUrl,
    paymentMode,
  }: {
    familyMemberId: string;
    collectionType: "HOME" | "LAB";
    timeSlot: string;
    scheduledDate: string;
    testIds: string[];
    prescriptionUrl: string | null;
    paymentMode: PaymentMode;
  }): Booking {
    const selected = testIds.map((id) => this.tests.find((t) => t.id === id)).filter(Boolean) as Test[];
    const itemsTotal = selected.reduce((sum, t) => sum + t.price, 0);
    const homeFee = collectionType === "HOME" ? 100 : 0;
    const total = itemsTotal + homeFee;
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const now = new Date();
    const bookingNumber = `#${2040 + this.bookings.length + 1}`;

    const booking: Booking = {
      id: `booking_${Date.now()}`,
      booking_number: bookingNumber,
      patient_id: this.patient.id,
      family_member_id: familyMemberId,
      collection_type: collectionType,
      home_visit_fee: homeFee,
      scheduled_date: scheduledDate,
      time_slot: timeSlot,
      status: "BOOKED",
      prescription_url: prescriptionUrl,
      total_amount: total,
      paid_amount: paymentMode === "UPI" ? total : 0,
      payment_mode: paymentMode,
      partner_id: collectionType === "HOME" ? this.partner.id : null,
      collection_otp: otp,
      created_at: now.toISOString(),
    };

    this.bookings.unshift(booking);

    const steps: SampleTimelineLog[] = [
      { id: `log_${Date.now()}_1`, booking_id: booking.id, step: "BOOKED", timestamp: now.toISOString(), whatsapp_sent: true },
    ];
    this.timelineLogs.unshift(...steps);

    const simWhatsApp = {
      id: `w_${Date.now()}`,
      booking_id: booking.id,
      message: `Aapki Lab: Aapki booking confirm ho gayi hai (${bookingNumber}). Collection OTP: ${otp}.`,
      sent_at: now.toISOString(),
      to_phone: this.patient.phone,
    };
    this.whatsappLogs.unshift(simWhatsApp);

    this.emit();
    return booking;
  }

  updateBookingStatus(bookingId: string, step: BookingStatus): void {
    const booking = this.bookings.find((b) => b.id === bookingId);
    if (!booking) return;
    booking.status = step;
    const now = new Date().toISOString();
    this.timelineLogs.unshift({
      id: `log_${Date.now()}_${step}`,
      booking_id: bookingId,
      step,
      timestamp: now,
      whatsapp_sent: true,
    });
    this.emit();
  }

  enterResult({
    bookingId,
    testId,
    parameterName,
    value,
    unit,
    minRange,
    maxRange,
    flag,
  }: {
    bookingId: string;
    testId: string;
    parameterName: string;
    value: string | number;
    unit: string;
    minRange: number;
    maxRange: number;
    flag: Flag;
  }): void {
    const now = new Date().toISOString();
    this.testResults.push({
      id: `r_${Date.now()}`,
      booking_id: bookingId,
      test_id: testId,
      parameter_name: parameterName,
      value,
      unit,
      min_range: minRange,
      max_range: maxRange,
      flag,
      verified_by: this.staff.id,
      verified_at: now,
    });
    this.emit();
  }

  get bookingCountToday(): number {
    const today = new Date().toISOString().split("T")[0];
    return this.bookings.filter((b) => b.created_at.startsWith(today)).length;
  }

  get totalTestsToday(): number {
    return this.bookings.reduce((sum, b) => sum + (b.status === "REPORT_READY" || b.status === "COMPLETED" ? 1 : 0), 0);
  }

  get pendingReports(): number {
    return this.bookings.filter((b) => b.status !== "REPORT_READY" && b.status !== "COMPLETED").length;
  }

  get todayCollection(): { total: number; cash: number; upi: number; pending: number } {
    const today = new Date().toISOString().split("T")[0];
    let total = 0, cash = 0, upi = 0, pending = 0;
    for (const b of this.bookings) {
      if (!b.created_at.startsWith(today)) continue;
      total += b.total_amount;
      if (b.payment_mode === "CASH") cash += b.paid_amount;
      if (b.payment_mode === "UPI") upi += b.paid_amount;
      if (b.payment_mode === "PENDING") pending += b.total_amount - b.paid_amount;
    }
    return { total, cash, upi, pending };
  }

  get pendingPatients(): Booking[] {
    return this.bookings.filter((b) => b.payment_mode === "PENDING" && b.paid_amount < b.total_amount);
  }
}

export const store = new MockLabStore();
