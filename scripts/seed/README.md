# Content seeding

Seed CMS content into Strapi through the **REST API**, so the same command works
against local dev and any deployed instance (Strapi Cloud, etc.).

## One command

```bash
npm run seed                    # seed everything
npm run seed -- home            # seed only the home page
npm run seed -- header footer   # seed specific targets (space-separated)
```

> Note the `--` before the target name — it tells npm to pass the argument
> through to the script. (Or run directly: `node scripts/seed/index.mjs home`.)

Current targets: **home**, **header**, **footer** (or **all** / no arg = everything).

## Requirements

- Strapi must be running and reachable.
- A **Full access** API token (Strapi admin → Settings → API Tokens).

Config is read from env, falling back to the project `.env`:

| Var | Default | Purpose |
|-----|---------|---------|
| `STRAPI_URL` | `http://localhost:1337` | Target Strapi base URL |
| `STRAPI_WRITE_TOKEN` | — | Full-access token (required) |

## Seed a deployed instance

Same command, just point it at prod (nothing hard-coded):

```bash
STRAPI_URL=https://<project>.strapiapp.com \
STRAPI_WRITE_TOKEN=<prod full-access token> \
npm run seed -- header
```

## Behaviour

- **Idempotent** — re-running updates existing content (collection entries matched
  by `slug`, single types replaced). It does not create duplicates.
- **Publishes** the content (REST create/update returns published entries).
- A collection seed **overwrites** that entry with the data in its module
  (e.g. seeding `home` sets its `blocks` to exactly what `home.mjs` defines).

## Files

```
scripts/seed/
  lib.mjs      # env + REST client + upsert + uploadMedia helpers (shared)
  home.mjs     # HOME data + seedHome()
  header.mjs   # HEADER data + seedHeader()
  footer.mjs   # FOOTER data + seedFooter()
  index.mjs    # CLI dispatch — reads target name(s) from argv
  assets/      # image files committed for upload (e.g. home-hero-preview.png)
```

## Images / media

Media fields store a Media Library **id**, so an image has to be in the library
before it can be referenced. The seed handles this itself:

1. Put the image file in `scripts/seed/assets/` (commit it).
2. In the target module, `await uploadMedia("<file-name>")` to get its id, then
   set the media field to that id:

   ```js
   const previewId = await uploadMedia("home-hero-preview.png");
   // ...
   image: { media: previewId, alt: "Open Jar product preview" }
   ```

`uploadMedia` is **idempotent by file name** — if a file with that name already
exists in the library it is reused (no re-upload), so re-running the seed never
creates duplicate media, on local or prod. **To swap an image, replace the file
in `assets/` keeping the same name** and re-run (or rename + update the module to
force a fresh upload).

## Add a new page / target

1. Create a module, e.g. `about.mjs`:

   ```js
   import { upsertBySlug } from "./lib.mjs";

   export const ABOUT = { title: "About", slug: "about", /* ...blocks */ };

   export async function seedAbout() {
     console.log("-", await upsertBySlug("pages", ABOUT));
   }
   ```

2. Register it in `index.mjs`:

   ```js
   import { seedAbout } from "./about.mjs";
   const TARGETS = { home: seedHome, header: seedHeader, footer: seedFooter, about: seedAbout };
   ```

3. Seed it: `npm run seed -- about`.

To edit existing content, change the data object in the matching module and
re-run the seed for that target.
