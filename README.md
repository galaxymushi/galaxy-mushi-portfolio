# Galaxy Mushi: developer portfolio

A personal site for Galaxy Mushi, a developer in Dar es Salaam working across
websites, Android apps and AI systems. It uses the bold forest-green, sun-yellow
design language of the reference food site: heavy display headings, cream cards,
big radii, a marquee band and pill buttons.

## Run it

```sh
bun install
bun run dev        # http://localhost:5318 (Vite + the Worker in workerd)
bun run typecheck
bun run build      # dist/client (assets) + dist/galaxy_mushi/index.js (Worker)
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, marquee, stats, selected work, services, process, about band |
| `/work` | Every project, filterable by type |
| `/work/:slug` | Project page: overview, what it does well, links, next project |
| `/about` | Bio, skills, principles, recent builds |
| `/contact` | Contact form with FAQ, direct details and GitHub |

## Edit it

- `src/data.ts` holds every string: brand, contact details, projects, services,
  process, skills, FAQ. Start there.
- `src/styles.css` holds the design tokens (forest, sun, lime, tomato, radii,
  shadows, motion) and the `display`, `eyebrow` and marquee utilities.
- `src/shared/validation.ts` is shared by the form and the Worker, so the rules
  the browser shows are the rules the server enforces.

## The Worker

`src/worker/index.ts` validates the forms and returns a reference. Connect the
routes to email or a D1 table to keep the messages.

| Route | Returns |
| --- | --- |
| `GET /api/health` | `{ ok: true }` |
| `POST /api/contact` | 201 `{ reference }`, 422 with `fieldErrors`, 400 for bad JSON |
| `POST /api/subscribe` | 201, 422 or 400 |
| any other `/api/*` | JSON 404 |

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool (or the Sites API) from this directory.
