AGK ERP Cloudflare Pages deployment

1. BACK UP existing ERP JSON data from the OLD Netlify origin before migration. Browser localStorage does NOT transfer between domains.
2. In Supabase SQL Editor run database.sql (only if not already applied).
3. Cloudflare dashboard > Workers & Pages > Create > Pages > Direct Upload. Upload the contents of this ZIP (or the ZIP if supported). Do not upload a folder containing another nested folder.
4. Copy the assigned https://YOUR-PROJECT.pages.dev URL. In Supabase Authentication > URL Configuration, set Site URL to that address and add https://YOUR-PROJECT.pages.dev/** as an allowed Redirect URL. Keep old Netlify URL until migration verified.
5. Sign up/confirm email, sign in, and test saving a sample record on a TEST project.
6. This is a single-owner JSON snapshot prototype, NOT a production-safe multi-user transactional ERP. Avoid simultaneous edits across devices. Sync conflicts require recovery. Existing local backups need a reviewed import workflow; do not assume old Netlify localStorage is present at Cloudflare.
7. Check all modules, invoices, stock and payment balances before production use. Supabase email service may require SMTP for real users.
8. The PWA icons were generated with Microsoft Copilot.
