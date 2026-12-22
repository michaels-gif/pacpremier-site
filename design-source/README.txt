PACPREMIER WEBSITE: DESIGN FILES FOR THE BUILD (Dec 22, 2026)
This package replaces every earlier one (Dec 8, Dec 11, Dec 12, Dec 13, Dec 15).

START HERE
- Updating the live site with Claude Code: give it CLAUDE_CODE_INSTRUCTIONS.md.
  It lists what changed since the Dec 8 build and how to check the result.
- FAQ_ANSWERS.md has every FAQ question and answer in plain text.

WHAT'S HERE
- index.html (Home), for-advisors.html, about-us.html, contact.html
  Open any of them in a browser. The pages link to each other.
  These are the design source: copy, layout, ribbons, and the phone layout
  (every page reflows at 600px wide and below).
- images/  Logo lockup, 3D ring, team headshots (all eight on the same wall),
  background photos (coast, Tahoe, apartments), and the For Advisors hero photo
  (images/bg/advisors_hero_wide.jpg, Adobe Stock 1196351403, licensed, free tier).
- fonts/   Poppins 300 to 700 (free from Google Fonts).
- logo/PacPremier_logo.svg  Vector logo. logo/PacPremier_3D_ring.svg is the final
  3D ring. Angelica is making an EPS and a shorter "Pacific Premier" lockup.

LAYOUT
- Colored bands, photos and the footer run the full width of the browser.
- Text and cards sit in a centered column 1200px wide, with at least 40px of
  margin. See the CSS block marked "Wide layout (Dec 12b)" in each page.
- For Advisors hero: the photo is a panel filling the right half of the screen
  from the header down to the green band. On phones it is a full-width panel
  under the header.
- About Us hero: a photo of four people talking over coffee
  (images/bg/about_hero.jpg, Adobe Stock 1217822537, licensed), in the same
  half-screen panel as For Advisors. A leadership photo may replace it later.
- Two layouts are defined: phones (600px and under) and desktop (1232px and
  wider). Between those, the pages hold the desktop layout at 1232px, so
  tablets and small laptop windows scroll sideways. A tablet layout has not
  been designed.

RIBBONS
Inline SVGs in each page, absolutely positioned and pinned to the content
column (left: var(--gut) or right: var(--gut)). They cross section edges and
tuck behind cards using z-index. Rules that have to hold: one thickness
everywhere (90px measured straight up and down at 45 degrees), 45 degree pieces
only, every fold a real 90 degree turn, all light pieces parallel, all dark
pieces parallel. A ribbon never runs under text or between a heading and the
text it leads into. They are hidden on phones (600px and below).

FAQS
Every question on the Homepage (8) and For Advisors (12) has its answer filled
in. The pages show the first one open; opening and closing on click is done in
the live site, not in these files.

CHANGED DEC 22
- Homepage: the 3D ring in the hero is the final version (images/ring3d.png).

CHANGED DEC 15
- About Us: the 3D ring at the top is replaced by the photo above.
- Footer, all pages: the line under the logo is now "The hidden architecture
  of financial freedom."

CHANGED DEC 13
- Homepage: the list in "The Whole Picture" band now scrolls (all ten items, in a
  loop). Earlier files showed a frozen frame with five items.
- Contact page: phone layout added (it had none).
- Homepage: the ribbon fold beside "The PacPremier 360 Review" moved right and
  the gap widened so the fold no longer touches the heading.
- About Us: the unused team-photo styles and image were removed.
- Each page now carries a viewport meta tag so the phone layout works on a
  real phone.

FOOTER
CA License #0H79333 and a compliance disclaimer. The disclaimer is a draft
until Erik approves it.

NOT WIRED UP YET
- Contact form (Contact page): where submissions go is still to decide.
- Buttons: only the header "Get started" links. Every other button
  (Get started, Introduce a client, Request a 360 Review) goes to Contact.
- Privacy Policy page and cookie consent: both needed before launch.

SEARCH
We aren't chasing search rankings, but keep the basics: a page title and short
description on each page, and the site open to Google, so someone who searches
"Pacific Premier Insurance" after an introduction finds it.
