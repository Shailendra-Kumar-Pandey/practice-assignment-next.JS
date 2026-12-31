# VitricIQ University course caching

This Next.js 16 example caches the public course catalog with Cache Components.
`getCourses()` uses `"use cache"`, `cacheLife("hours")`, and the `courses` tag.
The admin Server Action validates submitted fields and checks its admin key
before adding a course. After a successful write, it calls `updateTag("courses")`
for read-your-own-writes and `revalidatePath("/admin/courses")` to refresh the
admin page.

## Run locally

```bash
npm install
npm run dev
```

Open `/courses` to see the catalog and `/admin/courses` to add a course. In
development, the demo admin key is `local-demo-admin`. To use another key, set
`COURSE_ADMIN_KEY` in `.env.local` and restart the server. Production has no
fallback key and requires `COURSE_ADMIN_KEY` to be configured.

The sample course store is in memory so additions are lost when the server
restarts, and separate server instances do not share writes. Replace
`lib/courses.ts` storage operations with a database for durable or multi-instance
deployments.

## Cache and privacy notes

Only public course fields are returned by the shared cached function. Student
records, grades, contact details, and other user-specific information must stay
out of `getCourses()` and other shared cache scopes; fetch private data in an
authorized, request-specific data-access path instead.

Applying `force-cache` to every API response is not a good default: some
responses are personalized or permission-sensitive, and indiscriminate caching
can retain private data or return stale information after a mutation. Cache
stable public data deliberately, and choose invalidation and freshness behavior
for each endpoint.
