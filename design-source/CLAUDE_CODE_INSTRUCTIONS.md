# Instructions for Claude Code: bring the PacPremier site up to the Dec 22 design

You are working in the repository for the Pacific Premier Insurance Associates website (Astro, Sanity for content, deployed on Netlify). The site was first built from design files dated Dec 8. The design has moved on since then. Your job is to make the site match the reference files in this folder.

## What is in this folder

- `index.html` (Home), `for-advisors.html`, `about-us.html`, `contact.html`: the reference pages. These are the source of truth for copy, layout, ribbons and the phone layout. Open them in a browser to see the target.
- `images/`, `fonts/`, `logo/`: every asset the pages use.
- `FAQ_ANSWERS.md`: every FAQ question and answer for both pages, in plain text.
- `README.txt`: background on the design and what is still not wired up.

The reference pages are static HTML with all styles in one `<style>` block per page. Do not paste them in as-is. Port the changes into the way this repository already builds its pages and components.

## Before you change anything

1. Read the repository and work out how each of the four pages is built: which Astro files, which components, where the styles live, and which content comes from Sanity.
2. Work on a new branch. Do not publish to the live production site. Stop at a Netlify deploy preview and give Erik the preview link.
3. If any content you need to change lives in Sanity (the FAQs are the likely case), say so and ask before writing to the Sanity dataset.

## What changed since Dec 8 (all four pages unless noted)

1. **Wide layout.** In each reference page, find the CSS block that starts with the comment `Wide layout (Dec 12b)`. Colored bands, photos and the footer run the full width of the browser. Text and cards sit in a centered column 1200px wide, with at least 40px of margin. Carry this block over exactly, including the `--pad` and `--gut` variables.
2. **Ribbons.** The ribbon SVGs were lengthened and three were redrawn for the wider column (For Advisors "fit" ribbon, Homepage 360 Review ribbon, About Us values ribbon). Copy every ribbon SVG from the reference pages exactly: the polygon points, the viewBox, the gradients and the inline `top` values. Do not redraw or "tidy" them. They are pinned to the column with `left: var(--gut)` or `right: var(--gut)`.
3. **For Advisors hero.** The 3D ring is gone. The photo `images/bg/advisors_hero_wide.jpg` is a panel that fills the right half of the screen from the header down to the green band. The "this page is for you" line and the three jump links now sit in the left column under the buttons. On phones the photo is a full-width panel under the header.
4. **Homepage 360 Review section.** The gap between the heading and the text is now 136px on desktop (`.r360{gap:136px}` inside the wide block) so the ribbon fold sits between them and never touches the heading.
5. **Homepage, 1700px and wider.** The FAQ section sits above the 360 ribbon (`@media (min-width:1700px)` rule) so the ribbon tucks under it.
6. **FAQ answers.** Every question on the Homepage (8) and For Advisors (12) has an answer. Use the text in `FAQ_ANSWERS.md` word for word. Each question opens and closes when clicked, and the first one starts open. The reference pages have no click behavior of their own (they just show the first one open); the live site already has it, so keep that and make sure every answer shows.
7. **Contact page phone layout.** The Contact page now has a phone layout (the CSS block marked `Phone layout for Contact (added Dec 13)`): one column, headline, then the form, then phone, email and address, then the advisors box.
8. **Homepage, "The Whole Picture" band.** The list under the heading scrolls right to left in a slow, continuous loop (about 60 seconds per loop, no pause, no script needed). It shows all ten items in this order: Personal umbrellas, Leased commercial buildings, Apartment portfolios, Condo and HOA communities, Self-storage, Senior housing, Small hotels, Second homes, Vacation rentals, Collections, with a bullet between each. The reference does it in CSS only: the ten items are written twice inside `.band .scroll .track` and the track slides by half its width (`@keyframes bandscroll`). Visitors with "reduce motion" turned on get the same list standing still, wrapped and centered. Earlier files showed this band frozen with five items; that was a still frame, not the design.
9. **About Us hero (Dec 15).** The 3D ring is replaced by a photo of four people talking over coffee by a window (`images/bg/about_hero.jpg`, Adobe Stock 1217822537, licensed). It uses the same half-screen panel as the For Advisors hero: on desktop it fills the right half of the screen from the header down to the next section and runs to the screen edge; on phones it is a full-width panel under the header, above the headline. Copy the `.hero.ph` rules and the hero markup from about-us.html. There is no team group photo; do not add one.
10. **Footer tagline (Dec 15), all four pages.** The line under the logo in the footer now reads "The hidden architecture of financial freedom." It replaces "Insurance for California real estate and the people who own it." Change only the footer; the homepage hero sentence that ends "for California real estate and the people who own it" stays as it is.
11. **For Advisors, step 4** reads "We keep you in the loop."
12. **Homepage hero ring (Dec 22).** `images/ring3d.png` is a new file: the final 3D ring, with a shadow between the top and bottom ribbons and a transparent background. It replaces the old, softer image of the ring in the homepage hero, on desktop and phones. Same pixel size as before (1014 x 1044), same place, same width in the layout; only the picture changes. If the site serves images from Sanity or from its own optimized copy, replace that copy too, and clear any cached version. `logo/PacPremier_3D_ring.svg` is the vector original.

If an earlier package (Dec 15) was already applied, item 12 is the only new change.

## Rules that must hold

- Wording: copy all text exactly as it appears in the reference pages. Do not rewrite, shorten or "improve" any copy. The site says "insurance companies", never "carriers", except where a reference page itself uses another word; leave those as written.
- Ribbons: one thickness everywhere, 45 degree pieces only, every fold a real 90 degree turn, all light pieces parallel, all dark pieces parallel. A ribbon must never run under text or between a heading and the text it leads into. Passing behind cards or a white block is fine. Ribbons are hidden on phones.
- Keep the site's existing `<meta name="viewport">` tag, page titles, descriptions, analytics and form wiring. The reference pages do not define those.
- The contact form destination, the Privacy Policy page and cookie consent are not part of this job. Leave them as they are.

## Screen sizes

The reference pages define two layouts: phones (600px wide and under) and desktop (1232px and wider). Between 601px and 1231px the reference pages simply hold the desktop layout at 1232px, which makes tablets and small laptop windows scroll sideways. Do not invent a tablet layout. Leave that range behaving however the reference does, and tell Erik in your summary what it looks like at 768px and 1024px.

## Check your work before you hand it back

Open the deploy preview and each matching reference page side by side at 1280, 1440 and 1920 pixels wide and on a phone (390 wide). Confirm:

- No ribbon crosses any text at any of those widths.
- Nothing scrolls sideways at 1280 and wider, or on a phone.
- Every FAQ opens and shows its answer.
- The list in "The Whole Picture" band on the homepage is moving, on desktop and on a phone.
- The For Advisors and About Us photos each fill the right half of their hero with no white gap around them.
- The homepage hero shows the new ring (no white outline on the ribbons), on desktop and on a phone.
- The four pages link to each other from the header and footer.

Then give Erik: the preview link, a short list of what you changed, anything in the reference you could not match and why, and what the pages look like at 768px and 1024px. Do not merge or publish until he says so.
