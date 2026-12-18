# Smile Dental Clinic CMS setup

## What is connected
- The existing `/admin` login and dashboard are retained.
- Admin-created content is published to the public homepage in dedicated sections: doctors, testimonials, gallery, articles, videos, FAQs and homepage content blocks.
- Draft items are not shown publicly. Items created by the current admin form are published immediately.
- `/api/content/<type>` returns published items only.

## Persistent database (production)
The project supports MongoDB. Add these environment variables to `.env.local` for local use and to your hosting provider for production:

```env
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=smile_dental
```

Keep the existing `ADMIN_ID`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` values. `ADMIN_SESSION_SECRET` must be at least 32 characters. Do not commit `.env.local` or share its values publicly.

If `MONGODB_URI` is not set, the app falls back to `data/cms-content.json` for local development. Do not rely on this file fallback on serverless hosting (for example Vercel): serverless filesystems are not durable. Configure MongoDB before publishing the CMS-enabled website.

## Install and run
```bash
npm install
npm run dev
```

Open `/admin`, sign in with your existing credentials, add content, and refresh the public homepage. For production, configure the environment variables and deploy a fresh build.
