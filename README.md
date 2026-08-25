# NoteHub (Next.js)

A multi-page rewrite of the NoteHub notes app using Next.js App Router, with SSR + CSR data fetching via TanStack Query.

## Routes

- `/` — landing page with general information about the app.
- `/notes` — list of notes with search, pagination, and note creation. Rendered on the server (prefetch + hydration), with client-side fetching/mutations via TanStack Query.
- `/notes/[id]` — details of a single note (dynamic route), also SSR + hydrated on the client.

## Stack

- Next.js (App Router)
- TypeScript
- CSS Modules
- axios
- TanStack Query (React Query) for CSR state, with SSR prefetch + `HydrationBoundary`
- Formik + Yup for the note creation form
- Prettier for formatting

## Getting started

```bash
npm install
```

Create a `.env.local` file (see `.env.example`) with your NoteHub API token:

```
NEXT_PUBLIC_NOTEHUB_TOKEN="your-token-here"
```

Then run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the dev server.
- `npm run build` — production build.
- `npm run start` — run the production build.
- `npm run lint` — run ESLint.
- `npm run format` — format the codebase with Prettier.

## Project structure

- `app/` — routes, layouts, loading/error states.
- `components/` — reusable components not tied to a specific route, each in its own folder with a `.tsx` file and a `.module.css` file.
- `lib/api.ts` — axios instance and all NoteHub API calls (`fetchNotes`, `fetchNoteById`, `createNote`, `deleteNote`).
- `types/note.ts` — shared `Note`/`NewNote` types.
