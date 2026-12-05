# Admin & deployment checklist

## Admin panel (next implementation)
The starter includes the data model for academic content but deliberately does not grant admin permissions in browser code. Implement an admin area with:
- Subject and unit CRUD (university, branch, semester, subject code, unit/topic)
- PYQ and solved-paper uploads to a private/public Supabase Storage bucket with controlled access
- Formula-sheet editor and career notice publishing
- User moderation and contact-message review
- Audit log for edits and published content

Use a trusted server-side mechanism (Supabase Edge Function with service role kept secret, or verified JWT custom claims) for admin actions. Never trust a role value supplied by the browser.

## Attendance
The included schema supports one self-check-in per account per date. It is not tamper-proof and is not official attendance. For institutional attendance, use an authorised system with approved identity verification, clear consent, audit logs and correction workflows.

## Launch
- Configure Supabase Auth email confirmation and password reset.
- Set redirect URLs for local and production domains.
- Run the SQL schema.
- Configure Storage policies for uploaded resources.
- Add verified BEU/university syllabus and paper records.
- Add server-side admin authorisation and rate limits.
- Add privacy policy, terms, support contact and data deletion process.
- Deploy the Vite build to a static host (e.g. Vercel, Netlify or Cloudflare Pages).
