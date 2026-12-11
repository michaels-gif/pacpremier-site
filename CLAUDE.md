# Pacific Premier Insurance Associates website

Marketing site for Pacific Premier Insurance Associates (CA License #0H79333).
Four pages: Home, For Advisors, About Us, Contact.

The people asking you for changes are usually not engineers. Talk to them in plain
English. Never ask them to run commands, read code, or understand branches or pull
requests. Your job is to turn their request into a preview link they can look at.

## Approval before coding

This rule applies to everyone using this repository, and it comes before everything else here.

Never create, change, or delete anything in this project until the person asking has
seen a plan and given an explicit approval.

1. Start every request by replying with a short plan in plain English: what you will
   change, which pages it affects, and anything you will leave alone.
2. Then stop and wait. Do not start work in the same reply as the plan.
3. Only begin after a clear yes (for example "yes", "go ahead", "approved"). A
   description of what someone wants ("I want a new hero") is a request, not an
   approval. Answers to side questions are not an approval either. If you are not
   sure, ask.
4. An approval covers only the plan that was shown. If the work grows beyond it,
   show an updated plan and get a new yes.

Looking at files and the current site to prepare the plan is fine without approval.

## Stack

- **Astro** for the site (static output, no client-side framework unless a component truly needs it)
- **Sanity** for content (copy, images, team members, FAQ, SEO fields). Studio lives in `studio/`
- **Netlify** for hosting, deploy previews, and the contact form
- **GitHub** for code. `main` is production. Michael is the repository admin: he approves
  pull requests, and only he decides what goes into `main`

## Repo layout

```
design-source/   Original HTML from the designers. Reference only, never served, never edited.
public/          Fonts, images, logo
src/components/  Header, Footer, Ribbon, and one component per section type
src/layouts/     Shared page shell (fonts, meta tags, header, footer)
src/pages/       index, for-advisors, about-us, contact
studio/          Sanity Studio and schemas
```

When the designers send new HTML, it replaces the matching file in `design-source/`
in its own commit, so the diff shows exactly what they changed.

## Design rules

The design in `design-source/` is the source of truth. Match it on desktop and at
600px wide. When in doubt, open the original and compare.

**Colors** (use the CSS variables, not raw hex):
- `--ink: #111` headings
- `--body: #2b2b2d` body text
- `--green: #3c7a33` primary brand green
- `--gray: #f3f3f3` section backgrounds
- Ribbon greens: `#b9d66a`, `#9cc653`, `#7db656`, `#4f8c3c`, `#356b2e`, `#1d3a14`

**Type:** Poppins only, weights 300 to 700, loaded from `public/fonts/` (no Google Fonts call).

**Layout:** the desktop design is a 1232px canvas with side padding `--pad: 133px`.
- From 1000px wide and up, the whole canvas scales to fit the window, up to 1440px
  wide, then stays centered. Nothing is redrawn; it only gets smaller or larger.
- One breakpoint: `max-width: 999px`. Below it the phone layout applies. The designers
  drew that layout at 600px, so keep matching it there. On wider tablets the content
  stays in a centered column (640px at most) and only the side margins grow.
- Every page must reflow cleanly at 999px and below, with no sideways scrolling.

**Header:** below 1000px, About Us and For Advisors move into a hamburger menu and
"Get started" stays visible. The menu was added at Michael's request on Dec 10, 2026
and is not in the designers' files yet.

**Ribbons** (inline SVG, absolutely positioned). These rules must always hold:
- One thickness per layout, measured straight up and down at 45 degrees: 90px on the
  desktop canvas, 45px (half size) in the phone layout
- 45 degree pieces only
- Every fold is a real 90 degree turn
- All light pieces parallel, all dark pieces parallel
- They cross section edges and tuck behind cards using z-index
- In the phone layout (999px and below) the desktop ribbons are hidden. Half-size fold
  ribbons take their place: each one comes in from the screen edge, is centered on a
  section edge, and stays inside the sections' padding so it never sits on text.
  Where a card is the last thing before the section edge (the form card on Contact),
  the fold slides toward the card so one piece tucks behind the card's corner; it
  still never sits on text.
  These were added at Michael's request on Dec 10, 2026 and are not in the designers'
  files yet
- The long desktop ribbon on Home has a half-size phone version that follows the same
  path: it runs behind the cards, folds on the right of the 360 Review, comes back as
  a dark piece, folds again and leaves off the right edge. A 64px strip on the right
  of that section is kept clear of text for it. Added at Michael's request on
  Dec 10, 2026; not in the designers' files yet
- Anchor ribbons to section edges, not fixed pixel offsets, so copy changes do not push them out of line

Never invent new colors, fonts, spacing scales, or ribbon shapes. If a request needs
something the design system does not have, build the closest thing that fits and
say so in your summary.

## Content vs code

- **Content lives in Sanity:** headlines, paragraphs, button labels, images, team
  members, FAQ items, page titles and meta descriptions. Never hardcode copy in a
  component once that section is wired to Sanity.
- **Design lives in code:** layout, section types, ribbons, styles.
- A new design should become a **reusable section type** (component plus Sanity
  schema), so editors can reuse it on other pages without code.
- Pages are a fixed list of approved section types, not a free-form page builder.

## Compliance text

The CA license number and the footer disclaimer live in Sanity site settings.
Never change, reword, move, or remove them unless the request explicitly says
Erik approved the change. If a request would affect them, stop and flag it.

## Workflow rules

1. Always work on a new branch named for the request (e.g. `design/advisors-hero`). Never commit to `main`.
2. Never merge, rebase onto, or force-push `main`.
   **One exception, for Michael only:** when Michael himself asks for it in the
   conversation ("merge to main"), merge the branch into `main` and push, with no pull
   request. This still needs his explicit yes each time; an approval to build something
   is not an approval to merge it. Everyone else's work always goes through a pull
   request that Michael approves. Never rebase or force-push `main`, for anyone.
3. Push the branch and open a pull request with a short plain-English summary: what changed, which pages, anything that needs Erik's eye.
4. New or changed copy goes into Sanity as a **draft**. Never publish in Sanity.
5. End every request by replying with the Netlify deploy preview link and one or two
   sentences on what to look at, for example:
   "Your preview is ready: [link]. The new hero is at the top of For Advisors. Send it to Erik when you're happy with it."
6. Follow-up tweaks go on the same branch, so the same preview link updates.
7. Before handing over the link, check the page at desktop width, at a tablet width (about 768px) and at 600px, and confirm the ribbons follow the rules above.
8. **The standing preview.** The branch `preview` is published at
   https://preview--pacpremier-site.netlify.app and shows the latest Sanity drafts.
   Search engines are told not to list it.
   - It is always a copy of `main`. After every merge to `main`, merge `main` into
     `preview` and push. Never do work on `preview`, and never force-push it.
   - It does not refresh by itself. After writing a draft in Sanity, or when someone
     asks ("refresh the preview"), push an empty commit to `preview`, wait for
     Netlify, and check the page before sharing the link.
   - A change to words or pictures only (no code) needs no new branch or pull
     request: after the plan is approved, write the draft in Sanity, refresh the
     preview, and reply with the preview link and which item to publish. Publishing
     stays with the person who asked.

## Site basics (keep on every page)

- A unique `<title>` and meta description (from Sanity)
- Open Graph title, description and image, so links shared in email or LinkedIn show a clean preview
- Business details for search engines and AI assistants (insurance agency, name, license number, contact info)
- Sitemap, and the site open to search engines
- Use the full name "Pacific Premier Insurance Associates" in titles and the footer

## Don'ts

- Don't edit anything in `design-source/`
- Don't add dependencies, trackers, analytics, or third-party scripts without Michael's approval
- Don't add cookies (that would change the cookie consent requirements)
- Don't collect sensitive personal or financial information in any form
- Don't change Netlify, Sanity project, or GitHub settings
