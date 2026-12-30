# Northstar University Portal

A small Next.js university portal with cookie-based authentication, student and
administrator dashboards, and independently protected API routes.

## Run locally

```bash
npm install
npm run dev
```

In development, the sign-in page provides two demo accounts:

- Admin: `admin@university.edu` / `Admin123!`
- Student: `student@university.edu` / `Student123!`

The admin dashboard is available at `/admin`. Student accounts are redirected
to `/unauthorized` if they try to access it. The `GET /api/admin/overview`
endpoint independently returns `401` without a valid session and `403` for
authenticated non-admin users.

In production, configure `SESSION_SECRET` with a random value of at least 32
characters, plus `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `STUDENT_EMAIL`, and
`STUDENT_PASSWORD`. Development demo credentials are disabled in production.
This project uses a small environment-configured account set for the exercise;
use a persistent identity store and password hashing for a real deployment.

## Authentication behavior

- `proxy.ts` redirects requests without a session cookie from `/dashboard` to
  `/login`, and redirects cookie-holding requests away from `/login`.
- Server pages validate the signed, expiring session token with
  `getCurrentUser()` rather than relying on the proxy check alone.
- API route handlers perform their own authentication and authorization checks;
  the proxy does not protect API routes.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
