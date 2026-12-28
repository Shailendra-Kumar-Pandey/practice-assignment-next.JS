# Northstar Student Registration

A student registration portal built with Next.js Server Actions, React Hook Form, Zod, Mongoose, and bcryptjs. It supports account creation with duplicate-email prevention and a login form that verifies credentials.

## Setup

1. Install dependencies with `npm install`.
2. Set `MONGODB_URI` in `.env.local` to your MongoDB connection string. `MONGO_URL` is also accepted.
3. Start the development server with `npm run dev`, then open [http://localhost:3000](http://localhost:3000).

New registrations are validated on both client and server. Passwords are hashed before they are stored. Login verifies the supplied credentials but does not create an authenticated session.

## Checks

- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`
