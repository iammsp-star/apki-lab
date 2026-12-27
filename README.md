# Aapki Lab

A mobile-first pathology lab and patient portal for Indian diagnostic labs, with a Hinglish interface. Patients can book tests, track sample collection and read reports. Lab owners and staff get a dashboard.

> **This is a demo.** All data comes from an in-memory mock store ([`src/lib/store.ts`](src/lib/store.ts)). There is no login, database, payment gateway or WhatsApp integration behind it, so do not enter real patient data.

## Screens

| Route | Who it is for | What it shows |
|---|---|---|
| `/booking` | Patient | Popular tests and packages, home or lab collection, time slots, order summary |
| `/tracking` | Patient | Booking progress, fasting reminder, assigned phlebotomist, collection OTP |
| `/reports` and `/reports/[id]` | Patient | List of reports and individual results |
| `/profile` | Patient | Bookings, family members, settings |
| `/dashboard` | Owner and staff | Collections, pending dues, sample load, SLA queue, result entry |

Use the **Patient / Staff / Malik** switcher at the top of the screen to change roles.

## Tech stack

Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Recharts, React PDF and Lucide icons.

## Run it locally

```bash
git clone https://github.com/iammsp-star/apki-lab.git
cd apki-lab
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Data model

[`prisma/schema.prisma`](prisma/schema.prisma) describes the intended PostgreSQL schema and [`prisma/seed.sql`](prisma/seed.sql) holds seed data. The running app does not use either yet; the mock store mirrors the same structure.
