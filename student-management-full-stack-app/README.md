# Campus Student Manager

A Next.js student directory with a MongoDB-backed API. The dashboard supports searching, creating, editing, and deleting student records.

## Requirements

- Node.js and npm
- MongoDB running locally, or a MongoDB Atlas connection string

## Start the app

From this directory, copy the example environment file and set `MONGO_URL` to your MongoDB connection string:

```powershell
Copy-Item .env.example .env.local
```

For local MongoDB, the example URI uses `mongodb://127.0.0.1:27017/student-management`. For Atlas, replace it with your cluster's connection string. Keep `.env.local` private; it is ignored by Git.

Install dependencies and run the development server:

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Student API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/student` | List students |
| `POST` | `/api/student` | Create a student |
| `PUT` | `/api/student/:id` | Replace a student's details |
| `PATCH` | `/api/student/:id` | Update selected student fields |
| `DELETE` | `/api/student/:id` | Delete a student |

Student records contain `name`, `email`, and `age`. Email addresses must be unique.

## How server rendering works here

`app/page.tsx` is a Server Component. For each page request, it waits for the request with `connection()`, connects to MongoDB, and reads the student records on the server. Next.js sends the rendered directory and the serializable student data to the browser. The `<Suspense>` fallback is shown while the database query is pending.

`components/student-manager.tsx` is a Client Component because its search, modal forms, and buttons need React state and browser events. It starts with the records supplied by the server, so it does not need a browser-side request just to show the first list. Create, edit, delete, and manual refresh still use the student API routes; those actions update the client state after the server responds.
