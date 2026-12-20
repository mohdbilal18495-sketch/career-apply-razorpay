# Career Apply — Razorpay Standard Checkout

This project is a static HTML frontend plus Vercel Node.js serverless API routes.

## What changed
- `index.html`: Razorpay checkout button and payment result handling.
- `api/create-order.js`: server creates a ₹21 (2100 paise) Razorpay order.
- `api/verify-payment.js`: verifies the Razorpay HMAC-SHA256 signature.
- `package.json`: Razorpay Node SDK dependency.
- `.env.example`: environment variable template (no live secrets).
- `.gitignore`: excludes local environment files and dependencies.
- `vercel.json`: Vercel Node runtime configuration.

## Important security note
A Razorpay Key Secret was pasted into chat. Treat it as exposed and rotate/regenerate it in Razorpay Dashboard before use. Do not put the old secret in this project, GitHub, or frontend code. Use the new TEST key pair first. Never expose `RAZORPAY_KEY_SECRET` as a `NEXT_PUBLIC_`, `VITE_`, or `REACT_APP_` variable.

## Local test
1. Install Node.js (20 or newer) and the Vercel CLI.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and enter the newly generated TEST key ID and TEST key secret.
4. Run `npx vercel dev`.
5. Open the local URL shown by Vercel, select a job, complete the form, then click **Pay ₹21 & Submit Application**.
6. Use Razorpay test payment details from the Razorpay documentation/dashboard. Do not use real card/UPI details in test mode.
7. Confirm the success screen appears only after the backend signature verification succeeds. Dismiss/fail checkout to test error handling.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. In Vercel → Project → Settings → Environment Variables, add:
   - `RAZORPAY_KEY_ID` = newly generated TEST key ID
   - `RAZORPAY_KEY_SECRET` = newly generated TEST key secret
4. Redeploy after adding variables.
5. Connect `careerapply.site` to the Vercel project and configure the DNS records Vercel provides.
6. Test end-to-end in TEST mode. Switch to LIVE keys only after Razorpay approves KYC and enables live payments, and after reviewing legal/compliance and refund requirements.

## Current application-data limitation
The existing starter stores application details in the applicant's browser `localStorage`. Payment signature verification is server-side, but application records are not yet persisted to a protected database or admin dashboard. Do not treat localStorage as a secure application-management system. The supplied `supabase-schema.sql` is only a starter schema and has no production RLS policies or server-side application workflow.
