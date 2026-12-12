---
name: data-fetching
description: Photos, projects and music fetch client-side with react-query; errors and empty results are separate states
metadata:
  type: project
---

`lib/api.ts` fetches personal-api from the browser and validates every response with
zod. `PhotoGallery`, `ProjectsContent` and `MusicContent` are client components using
`useQuery`; the route pages are static shells.

Each one renders three distinct states: a skeleton while pending, the kit's
`ErrorState` when the request fails, and `EmptyState` when it succeeds with nothing.
A failed request must never be shown as empty data, because that hides an outage.

The API only allows the origins in its `ALLOW_ORIGINS` (by default `https://nandanjp.io`,
`http://localhost:3000` and `http://localhost:8888`), so a local run on any other port
sits on the skeleton forever.
