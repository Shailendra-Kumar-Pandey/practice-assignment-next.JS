# Student Directory

A Next.js App Router assignment built with TypeScript. The `/students` page
fetches students from DummyJSON and teaching staff from JSONPlaceholder in
parallel. Student profile pages are available at `/students/[id]`; API requests
use `cache: "no-store"` so they always retrieve fresh data.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The home page redirects to
the student directory.
