# Dental Website

A responsive Next.js App Router dental clinic website with Three.js / React Three Fiber visuals.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customize
- Update clinic details in `data/clinic.ts`.
- Replace images in `public/images/`.
- Add your own `.glb` model to `public/models/` if you want to use a custom 3D tooth.
- The appointment API currently validates and acknowledges a submission only. Connect an email/CRM/database provider before using it in production.
<<<<<<< HEAD

## Secure admin panel

The admin portal is available at `/admin`. It uses server-side credentials from environment variables and an HTTP-only, signed, eight-hour session cookie. Admin APIs reject requests without a valid session.

1. Copy `.env.example` to `.env.local`.
2. Set a private `ADMIN_ID`, a long unique `ADMIN_PASSWORD`, and a random `ADMIN_SESSION_SECRET` (at least 32 characters). Never commit `.env.local` or share credentials in chat.
3. Run `npm install` and `npm run dev`, then open `http://localhost:3000/admin`.
4. Add/edit/delete testimonials, blogs, videos, gallery entries, doctors, FAQs and homepage content. Use publicly accessible image URLs (for example, images hosted by your image/CDN provider).

**Storage/deployment note:** this starter CMS stores records in `data/cms-content.json` on the server filesystem. It is suitable for a persistent Node.js host with write access to the project data directory. It is not durable on serverless/ephemeral deployments (such as standard Vercel functions) or multiple instances. For those deployments, connect a persistent database (MongoDB/Atlas, PostgreSQL, etc.) and object storage for uploaded media. The current panel stores image/video URLs; it does not upload files itself.

The public read endpoints are `/api/content/testimonials`, `/api/content/blogs`, `/api/content/videos`, `/api/content/gallery`, `/api/content/doctors`, `/api/content/faqs`, and `/api/content/homepage`. Existing hard-coded website sections still need to be switched to these endpoints before admin changes automatically replace their current displayed content.
=======
>>>>>>> 7c74c52edd226b02790e3b95d2996060de8b0fd3
