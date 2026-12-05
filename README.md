# GyanHub — Complete Starter Package

This ZIP contains two versions:

- **GyanHub 1.0** — standalone animated HTML prototype.
- **GyanHub 2.0** — React + Vite + Supabase starter architecture with student pages, admin-ready structure, database schema, and setup instructions.

## Quick start: GyanHub 1.0
Open `GyanHub_1.0/index.html` in Chrome.

## Quick start: GyanHub 2.0
1. Install Node.js (LTS).
2. Open a terminal in `GyanHub_2.0`.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local` and add your Supabase project URL and anon key.
5. Run `npm run dev`.
6. Open the local URL printed by Vite.

## Important
GyanHub 2.0 is a development starter, not a deployed production service. Create a Supabase project, run `supabase/schema.sql` in its SQL editor, configure Auth redirect URLs, and test row-level security before inviting students. Never put a Supabase service-role key in browser code.

The syllabus, PYQ and solved-paper records included here are sample content. Replace them with verified university material and provide proper PDF/resource links. Attendance in the starter is a self check-in, not official institutional attendance.
