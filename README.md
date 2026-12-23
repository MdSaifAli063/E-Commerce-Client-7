# SKANDA FASHIONS — Western & Indian Ladies Collection

A production-ready Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 storefront for **Skanda Fashions**, Kengeri Satellite Town, Bengaluru – 560060.

## Local Development

```bash
npm install
cp .env.example .env
# Add your RESEND_API_KEY in .env
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Create optimized production build
- `npm run start` — Start production server
- `npm run typecheck` — Run TypeScript compiler check
- `npm run lint` — Run ESLint

## Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel** (`vercel.com/new`).
3. Framework Preset is auto-detected as **Next.js** (also configured in `vercel.json`).
4. Add the following **Environment Variables** in **Project Settings → Environment Variables**:
   - `RESEND_API_KEY` — Your Resend API key (`re_...`)
   - `RESEND_FROM_EMAIL` — `Skanda Fashions <onboarding@resend.dev>` (or your verified domain sender)
   - `RESEND_TO_EMAIL` — `skandafashion666@gmail.com`
   - `NEXT_PUBLIC_SITE_URL` *(optional)* — Your custom production domain (e.g. `https://skandafashions.in`); falls back automatically to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`.
5. Click **Deploy**.
