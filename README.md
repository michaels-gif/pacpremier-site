# pacpremier-site
Pac Premier main website

## Where things live
- **Words and pictures** are edited in the Studio: https://pacpremier.sanity.studio (Sanity project `22p13xd7`, dataset `production`).
- **Design** (layout, section types, ribbons, styles) lives in this repository. See `CLAUDE.md` for the rules.
- `studio/` holds the Studio and its content types. After changing anything in `studio/schemaTypes/`, run `npx sanity deploy` inside `studio/` so the online Studio picks it up.

## How content reaches the site
- The live site (`main` on Netlify) reads **published** content only. If something required is not published, the build stops and the previous version stays live.
- The standing preview at https://preview--pacpremier-site.netlify.app (branch `preview`) shows the latest drafts. It refreshes when a commit is pushed to that branch; see `CLAUDE.md`.
- Preview links read **drafts** as well. This needs a read-only Sanity key stored in Netlify as `SANITY_READ_TOKEN`. The key is never stored in this repository.
- Team photos and share images are copied into the site when it builds, so visitors only load files from the site's own address.

## Previewing on your own computer
- `npm run dev` shows published content.
- To see drafts, sign in once with `npx sanity login` inside `studio/`, then run
  `SITE_CMD=dev npx sanity exec scripts/local.ts --with-user-token` inside `studio/`.
