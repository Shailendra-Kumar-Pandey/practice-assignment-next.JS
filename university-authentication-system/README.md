# Northstar University Authentication

A Next.js authentication starter with student registration, bcrypt password hashing, JWT sessions in HTTP-only cookies, and role-protected admin, teacher, and student dashboards.

## Requirements

- Node.js supported by the installed Next.js version
- A MongoDB database
- A JWT signing secret of at least 32 bytes

Create `.env.local` in this directory:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
JWT_SECRET=replace-this-with-a-random-secret-at-least-32-bytes-long
```

Keep `.env.local` private and do not commit real credentials. Generate a secret with a password manager or a cryptographically secure random generator.

## Start the application

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), create a student account, then sign in. The account is created with the `student` role; the registration API intentionally does not accept a role from the browser.

## Roles

The user schema supports `admin`, `teacher`, and `student`. Only trusted university operators should assign or change privileged roles. To promote an existing account, update its `role` field in the `users` collection using an authenticated administrative process or a trusted database console. Do not expose a public role-change endpoint.

Each dashboard API request verifies the signed session and checks the user's current database role. A signed-in user cannot access another role's dashboard by changing the URL. The session expires after eight hours; logging out clears the HTTP-only cookie.

## Authentication endpoints

- `POST /api/auth/register` — validates and creates a student account, preventing duplicate email addresses.
- `POST /api/auth/login` — verifies credentials and creates an HTTP-only JWT cookie.
- `POST /api/auth/logout` — expires the session cookie.
- `GET /api/auth/me` — returns the current account profile.
- `GET /api/dashboard/{admin|teacher|student}` — role-protected dashboard data.

Registration validates name, email, and password. Passwords are hashed with bcrypt; the database stores only the hash. Login failures return a generic invalid-credentials message.

## Production notes

Use HTTPS in production; the session cookie is marked `Secure` automatically in production mode. Use a high-entropy secret and a restricted MongoDB user. For multi-instance deployments, add a shared rate limiter and centralized session revocation if required by your threat model.
