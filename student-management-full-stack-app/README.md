# Campus Student Manager

A Next.js student directory backed by MongoDB. The dashboard supports searching, creating, editing, and deleting student records.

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

## REST API routes

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/student` | List students |
| `POST` | `/api/student` | Create a student |
| `PUT` | `/api/student/:id` | Replace a student's details |
| `PATCH` | `/api/student/:id` | Update selected student fields |
| `DELETE` | `/api/student/:id` | Delete a student |

Student records contain `name`, `email`, and `age`. Email addresses must be unique.

The dashboard does not call these REST routes; it uses Server Actions for mutations. The routes remain available to API clients and are **not authenticated**. Anyone who can reach the app can call them, so do not expose real private records publicly without adding authentication and authorization.

## How server rendering works here

`app/page.tsx` is a Server Component. For each page request, it waits for the request with `connection()`, connects to MongoDB, and reads the student records on the server. Next.js sends the rendered directory and the serializable student data to the browser. The `<Suspense>` fallback is shown while the database query is pending.

`components/student-manager.tsx` is a Client Component because its search, modal forms, and buttons need React state and browser events. It starts with the records supplied by the server, so it does not need a browser-side request just to show the first list.

Create, edit, and delete call the Server Actions in `app/actions.ts`. Each action validates its input, updates MongoDB on the server, and calls `revalidatePath("/")` so Next.js renders the refreshed directory. The action's explicit return value is only a status message, but Next.js also sends the refreshed RSC payload so the browser can update the displayed rows.

The dashboard no longer makes direct `/api/student` requests during normal use. This does **not** make student data private: the browser can inspect Server Action requests, submitted form values, and all records rendered into the page. The REST routes above also remain unauthenticated, and Server Actions are not authentication. Add login and authorization before exposing private student records publicly.
