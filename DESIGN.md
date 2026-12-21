# Lily Paw Digital — design guide

This is the full brief for anyone (person or AI assistant) who works on this
theme after the sessions that built it. Read it before changing anything
visual. It records what the design is, why each decision was made, what the
owner has already rejected, and how to check work before showing it.

If a rule here conflicts with something that "looks nicer", the rule wins
unless the owner asks otherwise: most of these rules exist because the
alternative was tried and sent back.

- [1. Who this is for and what they want](#1-who-this-is-for-and-what-they-want)
- [2. The design in one paragraph](#2-the-design-in-one-paragraph)
- [3. Things the owner has rejected](#3-things-the-owner-has-rejected)
- [4. Colour](#4-colour)
- [5. Type](#5-type)
- [6. Spacing](#6-spacing)
- [7. Layout](#7-layout)
- [8. Components](#8-components)
- [9. Imagery](#9-imagery)
- [10. Motion](#10-motion)
- [11. Copy](#11-copy)
- [12. Accessibility and phones](#12-accessibility-and-phones)
- [13. How the theme is put together](#13-how-the-theme-is-put-together)
- [14. WordPress traps that have already bitten](#14-wordpress-traps-that-have-already-bitten)
- [15. How to make a change](#15-how-to-make-a-change)
- [16. Recipes](#16-recipes)
- [17. Open questions](#17-open-questions)

---

## 1. Who this is for and what they want

Lily Paw Digital is a small North East England business: web design and
hosting for local businesses and clubs, and colocation in a Newcastle data
centre (Reliance House). The site is `lilypaw.digital` (older address
`lilypawdigital.xyz` redirects to it). Customers are small-business owners
and club volunteers, not technical buyers, plus a smaller technical audience
for colocation.

What the owner has asked for, in their own words across the project:

- "sexy, professional, and premium **without the AI look**"
- "good animations", specifically Apple-style full-page scroll scenes
- Sora as the typeface: "it's my brand"
- full-width pages, "not just centred"
- everything should work "on phone and computer"
- spacing that is correct everywhere (raised three separate times — treat
  any spacing inconsistency as a bug, not a nit)

Reference the owner likes: <https://stacklayer.host> (dark, confident,
large type, real product imagery, scroll-driven sections).

The owner looks at the result on a real phone and a real computer and judges
it by feel. They do not read code. Report in plain English, say exactly what
was and was not tested, and never claim something works on their site unless
it was verified on their site.

## 2. The design in one paragraph

A dark brand-purple page with large, tightly-set Sora headings, where
sections alternate between "night" (purple) and "light" (pale lilac)
surfaces. Colour is restrained: solid paw pink for buttons, and the logo's
pink-to-orange gradient reserved for icons, progress lines and one loud
offer panel. Content sits in rounded panels on a single spacing scale.
Pictures are always real: the client sites the business built and the actual
data hall. Motion answers the scroll rather than decorating it: one entrance
on the hero, then a sentence that lights up word by word, a process track
that fills, and one pinned colocation scene. The footer has two cats whose
eyes follow the pointer, named for Lily, the cat the business is named after.

## 3. Things the owner has rejected

These were all tried. Do not bring them back.

| Rejected | What happened |
|---|---|
| Centred, narrow inner pages | "make the pages full ones not just centred" |
| Gradient headline text, glowing blobs, glassmorphism cards, mono-spaced "eyebrow" labels above headings, emoji icons, identical card grids with a fade-in on every card | "make it look less AI" |
| A hero that stays pinned and dims while the page slides over it ("curtain") | "the new animation from hero to the rest of the page is horrible" |
| Beige/paper light sections, near-black navy | "colours or fonts feel wrong" — now lilac and brand purple |
| Text-on-hairlines layouts with a sticky heading in a half-empty left column | "too plain and text-heavy", "layout feels unbalanced" |
| Scroll effects built on CSS `animation-timeline` | did not run in their browsers; "the whole page animation doesn't work" |
| Screenshots with a cookie banner in them, or cropped through a button | "weird" |

General "AI look" tells to keep out: purple-to-blue gradients on everything,
three equal feature cards with icon-title-text, centred hero with a pill
badge above it, every element fading up on scroll, decorative sparkles,
stock illustrations, vague superlatives in copy.

One exception, asked for by the owner: the services line "Web Design •
Hosting • Cybersecurity • Communications" above the hero headline. It is
set in Sora at reading size (about 1.35rem, weight 500), in normal case
with pink separators, never as a small uppercase or monospaced label.
Keep it that way, and don't add similar lines above other headings.

## 4. Colour

All colours are variables at the top of `lilypawdigital/style.css`. Never
write a hex value anywhere else in the stylesheet.

| Token | Value | Use |
|---|---|---|
| `--night` | `#1d0e38` | Page colour, dark sections, text on pink |
| `--night-deep` | `#140928` | Footer, image placeholders |
| `--navy` | `#2a1650` | Panels on night; the Process and Stats sections |
| `--navy-hi` | `#351d63` | Panels on navy; hover on a night panel that is a link |
| `--light` | `#f5f1fb` | Light sections (lilac white) |
| `--white` | `#ffffff` | Panels on light |
| `--ink` | `#1d0e38` | Text on light |
| `--cream` | `#fbf7f2` | Text on night (warm, not pure white) |
| `--pink` | `#f0529c` | Primary buttons, focus ring, selection |
| `--pink-hi` | `#ff76b4` | Hover on pink, focus outline |
| `--pink-ink` | `#b3276b` | Pink text and links on light (passes contrast) |
| `--orange` | `#fb7a3c` | Only inside the paw gradient |
| `--paw` | `linear-gradient(115deg, pink, #f6677a, orange)` | Icons, progress lines, "Most Popular" badge, the offer panel |

Rules:

- **The gradient is a surface, never text.** No gradient headings.
- **One loud panel per page.** `.lpd-cta-banner` is the only large area in
  the full gradient. Text on it is `--night`, and its button is night-coloured.
- **Buttons are solid pink with night text**, not gradient. Secondary buttons
  are outlined in the current text colour.
- Pink text on night uses `--accent-text` (`#ff8fc2`); on light it uses
  `--pink-ink`. Don't use `--pink` itself for body-size text on light: it
  fails contrast.

### Surfaces

Components never name a colour directly. They read contextual variables:
`--bg`, `--panel`, `--fg`, `--fg-dim`, `--rule`, `--rule-strong`,
`--accent-text`, `--field-bg`, `--field-border`. A section switches surface
by redeclaring those once (see the "Surfaces" block in `style.css`). This is
why the same pricing card works on lilac and, when `.lpd-featured`, flips to
night inside it.

Current assignment:

- **Night** (default): hero, statement, services, features, colocation
  scene, "How We're Different", testimonial, inner-page bands (`.lpd-band`).
- **Navy** (a step lighter): How It Works, stats.
- **Light**: pricing, the offer, FAQ on the home page, About, Contact,
  `.lpd-band-alt`, `.lpd-form-card`.

To add a section, give it one of these by adding its class to the right
selector list in "Surfaces". Do not invent a fourth surface.

## 5. Type

Sora everywhere, one self-hosted variable file
(`assets/fonts/sora-latin-wght-normal.woff2`, weights 100–800), preloaded in
`functions.php`. No second typeface, no mono labels.

| Role | Size | Weight | Tracking | Line height |
|---|---|---|---|---|
| Hero services line | `clamp(1.05rem, 1.55vw, 1.35rem)` | 500 | -0.02em | 1.3 |
| Hero h1 | `clamp(2.6rem, 6.3vw, 5.75rem)` | 600 | -0.045em | 0.98 |
| Page title (inner) | `clamp(2.6rem, 7vw, 5.75rem)` | 600 | -0.05em | 0.98 |
| Section h2 | `clamp(2rem, 4.4vw, 3.5rem)` | 600 | -0.045em | 1.02 |
| Statement | `clamp(1.7rem, 4.2vw, 3.6rem)` | 500 | -0.04em | 1.12 |
| Card h3 | `1.2rem`–`2.4rem` by component | 600 | -0.035em | 1.0–1.15 |
| Big numerals (stats, steps, prices) | up to `6rem` | 600 | -0.06em | 0.9–1.0, tabular figures |
| Lead paragraph | `clamp(1.02rem, 1.3vw, 1.15rem)` | 400 | body | 1.55 |
| Body | `1.0625rem` | 400 | -0.011em | 1.65 |
| Small print | `0.86`–`0.92rem` | 400 | body | 1.45 |

Rules:

- Headings are large and tight; body is comfortable and plain. The contrast
  between the two is most of the "premium" feel. Don't shrink headings to fit
  more in — cut words instead.
- Never go tighter than **-0.06em** (numerals only) or **-0.05em** (words).
- Maximum display size is about **6rem**. Bigger reads as a template.
- Headings use `text-wrap: balance`; paragraphs `text-wrap: pretty`.
- Cap paragraph width (`max-width: 44ch`–`60ch`). Full-width paragraphs on
  a 1240px column are unreadable.
- Title Case for headings is the owner's existing style ("Web Design &
  Hosting", "How It Works"). Keep it.
- Form inputs are **16px** minimum or iPhones zoom the page on focus.

## 6. Spacing

This is the area the owner has complained about most. There is **one
scale**, and nothing sets a one-off distance.

| Token | Value | Meaning |
|---|---|---|
| `--section` | `clamp(80px, 10vw, 152px)` | Padding above and below every section |
| `--head` | `clamp(32px, 4.4vw, 60px)` | Section heading to its content |
| `--gap` | `clamp(12px, 1.4vw, 20px)` | Between cards in any grid |
| `--pad` | `clamp(22px, 2.6vw, 36px)` | Inside any panel or card |
| `--gutter` | `clamp(20px, 4.4vw, 64px)` | Page side margin |
| `--wrap` | `1240px` | Maximum content width |
| `--bar` | `64px` | Header height |
| `--radius` / `--radius-sm` | `24px` / `10px` | Panels / inputs and small frames |

How it works:

- Every section is a full-width element containing `.lpd-inner`, which
  provides the gutters and `--section` top and bottom padding.
- **Two neighbouring sections on the same surface share one gap.** The
  second one's top padding is removed (see "Section rhythm" in `style.css`
  and the matching rule for `.lpd-band`). So the distance between any two
  sections' content is always exactly `--section` when the background does
  not change, and `2 × --section` (one each side of the colour edge) when
  it does.
- The hero's fact rail already leaves space below itself, so the statement
  after it subtracts that amount. Likewise the first band after an inner
  page title uses a smaller top padding.
- Larger internal gaps (split layouts, two-column About) use
  `clamp(28px, 5vw, 80px)`. That is the only other distance in use.
- WordPress gives `.wp-block-columns`, `.wp-block-image`,
  `.wp-block-buttons` and `.wp-block-gallery` margins of their own. These
  are zeroed inside `.lpd-front-page` and `.lpd-bands`; every gap is set by
  our layout rules.

**When adding a section:** add its class to the correct surface list *and*
to the matching group in the "Section rhythm" rule, or its gap will be
double.

**How to check:** `node tools/preview/gaps.js site 1440 900` prints the
measured gap above every section on every page. At 1440px every same-surface
gap should read **144** and every surface change **288**; at 390px, **80**
and **160**. Expected exceptions at 1440px: **56** (hero text to its fact
rail), **116** (inner page title to first band), **242** (into the pinned
colocation stage, which has its own header clearance) and a figure in the
thousands straight after the colocation scene (its pinned scroll length).
Any other number is a bug.

## 7. Layout

- Content column is 1240px with fluid gutters. Sections are full-bleed;
  only their contents are constrained.
- Section heading: `h2` with an optional one-line intro beneath, left
  aligned, sitting `--head` above a **full-width** grid. Do not put the
  heading in its own column beside the content, except in the three places
  where the content is genuinely a narrow list or a form: FAQ, About,
  Contact (5fr / 7fr).
- Grids are CSS grid on `.wp-block-columns`, with explicit column counts
  per component and `minmax(0, 1fr)` tracks so long words can't blow them
  out.
- Don't make every grid the same. Services is 2 large media panels plus a
  full-width line; features is 4 tiles; differences is 2×2; steps is 4
  columns on a track; stats is 3 numeral tiles; pricing is 4 + 2. That
  variety is deliberate.
- Breakpoints in use: **1100 / 1080** (4-up grids go 2-up, nav tightens),
  **900** (two-column layouts stack, mobile menu, scene switches to phone
  layout), **760 / 640** (grids go single column), **400** (logo shrinks).
- Left-align everything. No centred text anywhere (owner's request,
  after a centred-headings pass and a centred article column were both
  reported as "all the text is centred"). Centred text is only used inside
  buttons.

## 8. Components

Class names are a contract with the page content stored in the WordPress
database. **Never rename or remove an `lpd-*` class**: pages that were
edited by hand keep the old markup forever.

| Component | Class | Notes |
|---|---|---|
| Header | `.site-header` | 64px, fixed, transparent over the hero; after 24px of scrolling it becomes a translucent purple material (72% opacity, 20px blur, no dividing line). Blur only ≥901px (see §14). Links are 0.88rem regular weight; the current page is brighter, never underlined. Client Login is a small filled pill linking to https://my.lilypaw.digital (also in the footer). |
| Buttons | `.wp-block-button.lpd-btn-primary` / `.lpd-btn-secondary`, `.btn` | Pill, 50px tall, press scales to 0.97. |
| Hero | `.lpd-hero`, `.lpd-hero-heading`, `.lpd-hero-text`, `.lpd-hero-actions`, `.lpd-hero-note`, `.lpd-rail` | Bottom-aligned. Left: the services line "Web Design • Hosting • Cybersecurity • Communications" (`.lpd-hero-kicker`; JS keeps each item on one line, colours the separators pink and keeps each separator with the item before it), then the headline "Capable. Connected. Considered.", one word to a line, each full stop pink (`.lpd-dot`, added by JS, which also splits it under reduced motion). Right: nothing. The owner removed the intro sentence and both buttons; `.lpd-hero-text` and `.lpd-hero-actions` styles remain only for older content. Three facts on a rail below (on phones, just their titles as a short list). The price line under the buttons (`.lpd-hero-note`) was removed at the owner's request; its styles remain only for older content. Entrance: the services rise in one by one, then the headline words (140ms apart). On screens under 900px the headline is set larger, up to 4.5rem. |
| Statement | `.lpd-statement`, `.lpd-statement-text` | One sentence, set large. |
| Section heading | `.lpd-section-heading` | h2 + optional p. |
| Service panel | `.lpd-service-card` + `.lpd-service-web` / `.lpd-service-colo` / `.lpd-service-more` | Picture on top (CSS background), title, text, price line, outline link. |
| Service tile | `.lpd-service-grid` > `.lpd-service-tile` (+ `.lpd-service-<name>` for its icon), `.lpd-service-sub`, `.lpd-service-list`, `.lpd-service-link`; `.lpd-service-tile-more` for the dashed "Something Else?" tile, always last | Further services under the two picture panels in "What We Do". The grid takes any number, about three to a row. Each tile: gradient icon, title, the owner's one-line summary, ticked list, link to Contact. No prices on any service panel or tile. Every tile links "Learn more" to its own page. (`.lpd-service-soon` + `.lpd-service-badge` can mark a service that isn't live yet; none use it now.) |
| Tile | `.lpd-card`; icon via `.lpd-why-*` or position in `.lpd-features` | Gradient icon top-left, generous space, then title and text. |
| Steps | `.lpd-process`, `.lpd-step`, `.lpd-step-number`; `.lpd-steps-3` for three | Track fills with scroll; vertical on phones. |
| Stats | `.lpd-stat`, `.lpd-stat-number`, `.lpd-stat-label` | Count up once. Content writes "+15"; JS shows "15+". |
| Pricing | `.lpd-pricing-card` (+ `.lpd-featured`), `-badge`, `-name`, `-domain`, `-price`, `-subprice`, `-desc`, `-feature`; `.lpd-colocation-pricing` | Buttons pinned to the bottom so they line up. A card with no features is the dashed "Custom" card. |
| Plan helper | `.lpd-plan-helper` (built by JS), `.lpd-pricing-card.is-suggested` | Dashed panel above the home page plans: "sell online?" then "how many pages?", then it names a plan and outlines its card. All names, prices and page limits are read from the cards, so plan edits in WordPress flow through. It needs each plan to keep a feature like "Up to 8 pages" and the shop plan to mention "shop" or "checkout". Appears only when at least two cards carry page limits. |
| Offer | `.lpd-cta-section` > `.lpd-cta-banner` | The one gradient panel. |
| FAQ | `.lpd-faq`, `.lpd-faq-list`, `.lpd-faq-item` (h3 + p) | JS turns each h3 into a real button and animates to measured height. |
| Colocation scene | `.lpd-scene`, `.lpd-scene-stage`, `.lpd-scene-photos`, `.lpd-scene-photo`, `.lpd-scene-copy`, `.lpd-scene-intro`, `.lpd-scene-caps`, `.lpd-scene-cap`, `.lpd-colo-price` | See §10. |
| Testimonial + work | `.lpd-proof`, `.lpd-reviews`, `.lpd-proof-grid`, `.lpd-testimonial*`, `.lpd-shots`, `.lpd-shot-desktop`, `.lpd-shot-phone` | Each `.lpd-proof-grid` inside `.lpd-reviews` is one review: quote beside the site it is about. With two or more, JS shows one at a time and adds previous/next arrows, a counter and swipe (`.is-carousel`, `.lpd-reviews-nav`, `.lpd-reviews-btn`). The first one in the content is the main review. All share one grid cell so the section height never changes. |
| Inner-page band | `.lpd-band`, `.lpd-band-alt`, `.lpd-split` (`-top`, `-narrow`), `.lpd-grid-2`, `.lpd-grid-3`, `.lpd-lead`, `.lpd-prose`, `.lpd-checklist`, `.lpd-form-card`, `.lpd-pointer`, `.lpd-photo`, `.lpd-alt-contact`, `.lpd-colo-gallery` | A page whose content contains `lpd-band` renders full width (`page.php`); otherwise it falls back to a single reading column. |
| Specification | `.lpd-figures` > `.lpd-figure` (`-number`, `-label`); `.lpd-spec` > `.lpd-spec-row` (h3 + list) | Colocation page. Four headline figures, then labelled rows of ticked facts. Figures do not count up. |
| Page not found | `404.php`, `.lpd-404-links` | Same title header as any page, the owner's sentence as a lead, then four link panels. |
| Price calculator (retired) | `.lpd-calculator`, `.lpd-calc-wrap` | The owner removed the price calculator from the site. Get Started now carries the contact form in a `.lpd-form-card`, written for every service, not just websites. The calculator styles remain only in case a page still holds the shortcode. Plan buttons link to plain `/get-started/` (no `?service=`/`plan=` parameters). The SEO plugin redirects `/price-calculator/` to `/get-started/` once that page is deleted. |
| Forms | `.lpd-form-wrap` / `.lpd-form` from the owner's form plugin (`[lpd_form …]`) | The plugin caps forms at 520px, centres them and sets its own font and colours. `style.css` overrides that so a form fills its card and uses Sora, the site's 52px fields and the pink pill submit button. Tested against the plugin's real markup and inline CSS copied from the live Contact page. |
| Blog | `home.php` (the posts page), `archive.php`, `single.php`, helpers in `inc/blog.php`; `.lpd-post-card` (`-featured`), `.lpd-post-grid`, `.lpd-article*`, `.lpd-related`, `.lpd-latest` | Posts page: title and intro come from the Blog page itself; newest post as a large side-by-side card, the rest in a 3-column grid, 9 a page, pill page numbers. Cards: picture (featured image, else the theme's cover `assets/images/blog/<slug>.jpg`, else `default.jpg`; see `lpd_post_image_url()`), category, reading time, title, excerpt, date. Article: the same header as every page (category, date and reading time in a small line, the title, the drawn track; long titles have their word stagger squeezed so they arrive as quickly as short ones), then on the night surface like other pages: breadcrumbs, the picture up to 1000px, text column 720px at 1.12rem, all left-aligned on the same edge as the title (the owner disliked a centred column), with a right-hand column on screens over 1100px holding a sticky "On this page" list (built from the article's h2s, which get ids; the current section is highlighted) and a gradient "Need a hand with this?" card; below 1100px the list becomes a collapsible panel above the text. The header carries the excerpt as a standfirst; a 3px paw-gradient reading-progress line sits under the site header. After the text: tags, share links (LinkedIn, Facebook, X, copy link; plain links, no tracking scripts) and a "Written by Lily Paw Digital" box linking to About. Quotes are panels with a short gradient rule. tags, related posts and a call to action. The site's generic `.entry-content` styles exclude `.lpd-article-body`, or they override the article styles. Home: "From the Blog" (`[lpd_latest_posts count="3"]`) before Contact, hidden until there are posts. |
| Legacy | `.lpd-colo-teaser`, `.lpd-page-content` | Styled so old content still looks right. Don't use in new content. |
| Footer | `.site-footer`, `.lpd-footer-cats`, `.lpd-cat-eye` | Cats stay. |

Component rules:

- Panels are a flat fill (`--panel`) with `--radius`. **No borders plus
  shadows plus gradients on one card.** Shadows are used once: under the
  work screenshots.
- A thin outline instead of a fill (`box-shadow: inset 0 0 0 1px
  var(--rule-strong)`, transparent background) means "this one is
  different / not a product": the Custom plan, the plan helper, the
  pricing pointer, "Something Else?". No dashed borders anywhere.
- No hairlines inside cards; separate content with space. Links inside
  service panels and tiles ("See web design", "Learn more") are outlined
  pill buttons that fill on hover (owner's request); they replaced the
  earlier chevron text links.
- Icons are the SVGs in `assets/icons/`, drawn as CSS masks filled with the
  paw gradient. 34px on home tiles, 30px on inner pages. Add a new icon by
  adding the SVG and one `--icon` line; don't use an icon font or emoji.
- Hover effects are wrapped in `@media (hover: hover) and (pointer: fine)`
  so phones never get stuck hover states.

## 9. Imagery

**Real pictures only.** No stock photos, no illustrations, no AI images.

| File | What |
|---|---|
| `assets/images/colocation/colocation-1/2/3.jpg` | The actual data hall, cable trays, fire suppression |
| `assets/images/work/ryton-singers-desktop.jpg`, `ryton-singers-phone.jpg` | rytonsingers.org.uk — Web Design service panel, and beside Joanna T's review (the main one) |
| `assets/images/work/ryton-cc-desktop.jpg`, `ryton-cc-phone.jpg` | rytoncc.org.uk — beside Amanda's testimonial and on Our Work |
| `assets/images/share.jpg` | 1200×630 link-preview image (logo, the three-word headline, services). Source page: `.preview/share/index.html` is not committed; rebuild it from this description if the headline changes. `lpd_share_meta()` in `functions.php` prints it with a title and description unless an SEO plugin is active. Regenerate it if the headline or logo changes. |
| `assets/images/hero-tyne.jpg`, `assets/video/hero-tyne.mp4` | Hero film: an aerial pull-back over the Tyne bridges (Pexels video 31183278, free licence, no credit needed), first 11 seconds played forward then back (22-second loop) so it loops without a jump, 1280×720, 24fps, no sound, H.264 MP4 only (about 1.8 MB; every current browser plays it, and a WebM came out larger). Skipped on phones, data saver and reduced motion; the still is shown instead. Give replacement media a new file name so caches can't serve the old one. |

Rules for client-site screenshots:

- Dismiss the cookie banner before capturing, and hide any floating
  "manage consent" tab.
- The top of the page must be complete: logo, navigation, headline and its
  buttons all inside the frame. If the buttons fall off the bottom, capture
  with a taller window (Ryton CC needed 1440×1000).
- Desktop at 1440 wide; phone at 390×844. Save as JPEG, quality ~82.
- The frame's `aspect-ratio` in CSS must equal the image's, so nothing is
  cropped (`.lpd-shot-desktop` takes its image's own height, so give the `<img>`
  `width` and `height` attributes; `.lpd-shot-phone` is 390/844).
- **Keep a testimonial beside the site it is about.** Joanna T's review is
  of Ryton Singers, Amanda's is of the cricket club; never cross them.
- The Ryton Singers project description on Our Work was read off the site's
  navigation and then confirmed by the owner.
- Reviews are quoted word for word. The one agreed exception: Joanna T's
  review said "Lou Paw Digital" and the owner chose to correct it to
  "Lily Paw Digital".

## 10. Motion

Principle: **motion answers the visitor**. One authored entrance, then
things respond to scrolling. No element fades in just because it arrived.

What exists:

1. **Hero entrance** (once, on load): headline rises word by word out of
   its own line box (55ms stagger, 0.9s), then text, buttons, note and the
   rail follow.
2. **Hero film** drifts slightly slower than the page.
3. **Statement**: words go from 30% to full opacity in order as the
   sentence travels up the screen.
4. **How It Works**: the gradient track fills left to right (top to bottom
   on phones) and each numeral comes up to strength as the track reaches it.
   When the steps are already on screen as the page opens (Get Started),
   the track fills on a timer instead, once, so it never sits half-lit.
   Inner page titles sit on the same track, drawn once on load (hidden on
   a page that opens straight onto the steps).
5. **Colocation scene**: the section is 320vh tall and its stage pins to
   the screen. Photo 2 wipes up over photo 1 around a third of the way,
   photo 3 around two thirds, each settling from a slight zoom; the matching
   fact comes to full strength and a gradient bar tracks progress. On phones
   the photo sits on top and one fact shows at a time.
6. Stats count up once. Inner-page photographs unveil once. FAQ answers
   open to their measured height. Pages cross-fade (`@view-transition`).
   The cats' pupils follow the pointer.

How it is built (important):

- `js/interactions.js` runs one `requestAnimationFrame` loop on scroll and
  resize. For each scene it measures progress from `getBoundingClientRect()`
  and writes it to `--p` (0–1) on the element. CSS uses `var(--p)` directly.
- The colocation scene's photos and captions are styled **directly by the
  script** (`clip-path`, `transform`, `opacity` as inline styles).
- The class `lpd-scrub` on `<html>` means the script is running; every
  pinned or scrubbed style is scoped under it, so without JavaScript the
  page is ordinary sections.
- **Do not use CSS `animation-timeline` / `view()` / `scroll()`**, and do
  not use the "paused keyframes scrubbed by a negative `animation-delay`"
  trick. The first is unsupported in Safari and Firefox; the second was
  replaced after the owner reported the scene dead. Plain scroll position in
  JS is the only approach that has been accepted.

Values:

| | |
|---|---|
| Standard ease-out | `cubic-bezier(0.23, 1, 0.32, 1)` |
| In-out (wipes) | `cubic-bezier(0.77, 0, 0.175, 1)` |
| Drawer / mobile menu | `cubic-bezier(0.32, 0.72, 0, 1)` |
| Press | `scale(0.97)`, 160ms |
| Hover colour | 150ms ease |
| Stagger | 45–80ms per item |
| Entrances | 0.8–0.9s; nothing over ~1.1s except the image settle |

Rules:

- Animate `transform`, `opacity` and `clip-path` only. Never animate
  layout properties (height, margin, top) except the FAQ's `max-height`.
- **Reduced motion:** everything is off except the colocation scene, which
  still pins and cross-fades (no wipe, no zoom). This is deliberate: with
  "reduce motion" on, a static section looked exactly like a broken one.
- On a window shorter than 560px the scene un-pins and becomes a normal
  section.
- Before adding motion, ask what it tells the visitor. If the answer is
  "nothing, it looks nice", leave it out. The owner asked for *bolder*
  motion in a few places, not *more* motion everywhere.

## 11. Copy

- Plain, friendly, concrete. "Clear pricing, real people, no jargon." is
  the brand in five words.
- Every service has its own page. Web Design and Colocation are long
  pages; the other seven (Web Hosting, Website Maintenance, Domains and DNS,
  Business Email, Website Security, Microsoft 365, Hosted PBX) are generated by
  `tools/make-service-pages.py` from a short definition each: lead, one
  paragraph, the owner's "what's included" list, three company reasons,
  and a call to action. Edit the definition there and re-run it rather
  than editing the HTML. A definition with `plans` also gets a pricing
  band (Microsoft 365, Web Hosting); `plan_button` sets the card button's
  label and link. Optional `features` (an "Everything Included" card grid)
  and `faq` (questions in the Colocation FAQ layout, so the FAQPage data is
  built automatically) are used by Web Hosting. Service pages are not
  in the header menu (`'menu' => false` in `lpd_setup_pages()`); they are
  linked from the home page tiles and the footer's Services column.
- **App hosting pages** (/wordpress-hosting/, /woocommerce-hosting/, /joomla-hosting/,
  /drupal-hosting/, /prestashop-hosting/, /opencart-hosting/, /moodle-hosting/,
  /phpbb-hosting/, /mediawiki-hosting/, /matomo-hosting/) are written by
  `tools/make-app-pages.py`, one definition per app with its own lead, reasons,
  plan advice and questions. Plan names and prices come from the Web Hosting
  definition, so a price change there reaches them all. They are linked from the
  Web Hosting page's "One-Click Apps" spec row, not the menu. Keep each page
  genuinely different: `test-blog.php` fails if two share 60% or more of their
  vocabulary (Google treats near-identical pages as doorway pages). Only add apps
  that suit 2 cores / 2GB shared hosting (not Magento).
- **Discord** (/discord/): welcome, rules, Join button and Discord's live widget,
  printed by `[lpd_discord_widget]` from `inc/discord.php` (server id and invite
  live there). Never paste the widget iframe into page content: WordPress can
  strip iframes on save. The widget only shows if it is switched on in Discord
  (Server Settings > Widget). The footer's Discord link goes to this page.
- **Logo strip** (`.lpd-logos`): "The technology behind our hosting" with
  logos for Dell EMC, HPE, cPanel, CloudLinux OS and LiteSpeed from
  `assets/images/logos/`, defined once as `LOGOS`/`logos()` in
  `tools/make-service-pages.py`. On Web Hosting (end of The Specification) and
  Home (end of What We Do). Dark sections only, never Colocation. Worded as the
  technology used, not "partners", unless the owner confirms an official
  partnership. The first look (logos bunched left, all the same height, mixed
  colours) was rejected: the row spreads across the full width
  (space-between) under a hairline, every logo is the same soft white, and each
  has its own height (`--logo-h` on `.lpd-logo-<name>`) worked out so they
  cover about the same area: height = sqrt(4000 / width-to-height ratio).
  On phones (760px and under) a logo wall: each logo centred in an equal
  panel tile, two to a row, an odd last tile spanning the row (the loose
  left-aligned two-column version was rejected). No hairline straight after
  spec rows (they end in one).
- **Trusted by** (`.lpd-logos.lpd-logos-clients`): client logos (Tropical
  Hosting, Ryton Singers, Ryton CC, Vantal) from `assets/images/clients/`,
  `CLIENTS`/`clients()` in `tools/make-service-pages.py`. On Home (end of
  About Us, which is a light section) and Our Work (under the intro). Client
  logos are greyscale, not silhouettes (a white silhouette flattens the
  crest). Logos follow the surface through `--logo-mono` (technology strip)
  and `--logo-tint` (clients), set with the light-surface colours: light on
  dark sections, dark on light ones. Compact marks are capped (crest 46px),
  the Singers clef-and-wordmark taller (62px) so its words read.
- **Never put url() inside a CSS custom property** (`--icon: url(...)`). Safari
  resolves a relative url() in a custom property against the page's address,
  not the stylesheet's, so every icon set that way vanished in Safari while
  Chrome looked fine. Set `mask-image: url(...)` (with `-webkit-mask-image`)
  directly on the element's `::before`, and write mask settings as longhands
  with both prefixes. Safari also still needs `-webkit-user-select`.
- **Mobile menu.** The page scrolls on `<html>` (it has overflow-x: hidden),
  so the open menu locks `html.lpd-menu-open` as well as the body, and the
  menu has `overscroll-behavior: contain`. Widening past 1100px closes it
  (`navigation.js`, a matchMedia listener).
- **Fingerprints never shrink.** `tools/update-page-fingerprints.py` starts from
  the existing `known-fingerprints.php` and only adds, because a shallow clone
  does not have the whole history; dropping an old fingerprint would stop the
  theme updating a page pasted from that version.
- **Areas We Cover** (/areas-we-cover/) is the one local page: the counties
  and towns of the North East, from `lpd_service_areas()` in
  `inc/areas.php`. `tools/make-areas-page.py` writes the page from that
  list, and the same list is the business's `areaServed` in the structured
  data (plus the United Kingdom: the owner covers everywhere, with the
  North East as home), so edit the list and re-run the script; never edit the town names
  in the page HTML. Do not add one page per town with the same text
  swapped (Google treats those as doorway pages); a town page is only worth
  it with genuinely local content. The footer carries one plain sentence
  naming the main areas.
- **Structured data** (`inc/blog.php`): ProfessionalService on Home and
  Areas We Cover (phone, area served, Trustpilot in `sameAs`), FAQPage on
  any page with `.lpd-faq-item` blocks (built from the visible questions,
  so it always matches), BlogPosting and breadcrumbs on articles.
  `tools/tests/test-blog.php` checks all of it.
- The home page is about the company, not one service (owner's request).
  Order: hero, statement, About, What We Do, How We're Different, stats,
  testimonials, colocation scene, contact. No web design prices, plans,
  process or FAQ on it: those live on the Web Design page (/web-design/):
  intro with the Ryton Singers screenshots, What You Get, How It Works,
  pricing (with the plan helper), questions, and the free website design
  offer. Colocation detail lives on the Colocation page. Copy on the home
  page speaks for all services ("the technology small businesses depend
  on"), not just websites.
- Sentences, not slogans. No "unleash", "seamless", "elevate", "next-level".
- British English. "We will", not "we'll", in the body copy the owner wrote.
- **Don't rewrite the owner's copy** to suit a layout. Restructure, split or
  move it; if it must change, ask.
- Colocation facility facts come from the building operator's own page,
  <https://wildcard.net.uk/colocation-newcastle/> (the owner pointed to it).
  Use facts about the building, in our own words. Do not name the operator,
  and do not carry over its commercial terms: its network SLA, customer
  count, AS number, memberships, other sites, phone number or hours.
- **No carrier-neutral claims and no named providers** anywhere about
  colocation (owner's request): no fibre operators, network partners,
  transit or peering. Say "diverse fibre" and "flexible bandwidth" instead.
- The owner removed "Free for 30 days" from the hero facts. The trial is
  still described in How It Works, the offer panel and the FAQ; don't
  put it back in the hero.
- **Microsoft 365 prices** are worked out, not copied: Microsoft's UK list
  price (annual commitment, ex VAT, from 1 July 2026: Basic £5.75,
  Standard £11.55, Premium £18.10) plus a 20% markup, plus Stripe's UK card
  fee (1.5% + 20p, the 20p counted per user), rounded up to .49/.99. That
  gives £7.49, £14.49 and £22.49 per user per month. The costs were
  inferred from Microsoft's US increase applied to the earlier UK prices,
  because Microsoft's UK page could not be reached; the owner should
  confirm them against their distributor. The working is in the comment in
  `tools/make-service-pages.py`; change it there when Microsoft changes
  its prices.
- Web Hosting (owner, from their own plans): Singapura £5.99 (6 sites, 10GB SSD, 10 MySQL databases,
  40GB bandwidth, 10 email addresses); Siamese £7.99 (9 sites, 15GB, 20 databases, 60GB, 25 email addresses);
  Maine Coon £9.99 (unlimited sites, 20GB, unlimited databases and bandwidth, 40 email addresses); per month.
  "Order Now" goes to each plan's order page in the client area (my.lilypaw.digital/index.php?rp=/store/webhosting/singapura, /siamese, /maine-coon;
  set by `href` on each plan in `tools/make-service-pages.py`).
  Every plan: cPanel, Imunify360 (owner), LiteSpeed, CloudLinux, free SSL, daily offsite backups
  (JetBackup), Softaculous, PHP/Node.js/Python, free SSH, free migration (from the upstream
  provider's page the owner pointed to; facts only, written in our own words). Email limits are the
  owner's 10/25/40, not the upstream's unlimited.
  Every plan also gets 2 CPU cores and 2GB RAM; servers are dual-CPU, 48+ cores, 128GB+ RAM. The page's
  "The Specification" band (`spec_figures`, `spec_rows`) reuses Colocation's figures and spec rows.
  Below 400px wide, figure numbers scale with the screen (8.5vw) so "128GB" stays on one line.
- Hosted PBX: choice of PBX (FreePBX, FusionPBX and more); from £16.99 a month; powerful security and DDoS protection;
  2 vCores at 4.0GHz, 4GB ECC RAM, 48GB SSD storage, daily backups; phone numbers available on request (owner).
- **Button labels are optically centred.** Sora's capitals sit about 1.5px
  high in a pill, so `style.css` ("Optical centring", near the end) moves
  0.06em of padding from the bottom of each pill to the top. Measured in
  Chrome: every button's capitals now sit within 0.5px of centre. A new
  pill style with its own padding needs the same adjustment.
- **Blog and SEO.** Articles are ordinary WordPress posts. The theme adds
  BlogPosting and BreadcrumbList structured data on articles, a
  ProfessionalService description on the home page, article dates for link
  previews, and a meta description from each post's excerpt. All of it
  steps aside when an SEO plugin (Yoast, Rank Math, AIOSEO, SEOPress, The
  SEO Framework, Slim SEO) is active. WordPress itself provides the sitemap
  (/wp-sitemap.xml) and canonical links. `tools/tests/test-blog.php` checks
  the structured data. Write a custom excerpt for every post: it becomes
  the search result description.
- **Article covers.** Each starter article has a 1600×1000 branded cover in
  `assets/images/blog/`, named by slug (category, short title, track, and
  either a gradient icon on a panel or a real photo under the purple tint).
  They are generated by `.preview/covers/make.js` (not committed; the recipe
  is: Sora 104px title, 34px pink category, 6px paw-gradient track, 330px
  icon; `node .preview/covers/make.js <slug>` renders just one). A featured
  image set in WordPress always takes over. `tools/tests/test-drafts.php`
  fails if a starter article has no cover.
- **Starter articles** live in `lilypawdigital/inc/drafts/` (block HTML)
  with their titles, excerpts, categories and tags in `inc/drafts.php`.
  Page Setup → "Add draft articles" saves them as drafts, skipping any slug
  that already exists. `tools/make-articles-page.py` rebuilds the readable
  copy in `page-content/blog-articles.html`. Each article ends by linking
  to its service page; `tools/tests/test-drafts.php` checks those links
  point at pages the theme creates. Preview any of them in the real post
  layout with `LPD_ARTICLE=<slug> php tools/preview/render.php ... post theme`.
- **SEO plugin.** `lilypaw-seo/` (a plugin, so it survives a theme change)
  owns titles, meta descriptions, link-preview tags, the sitemap at
  /sitemap.xml and the indexing rules. Suggested titles and descriptions
  for each page are in `includes/defaults.php` (titles 60 characters or
  fewer, descriptions 120-160, all different; `tools/tests/test-seo-plugin.php`
  enforces it). The theme's own description and preview tags step aside
  when `LPD_SEO_VERSION` is defined; its structured data stays. Add a
  suggested title and description there for every new page.
- **Comments are off** site-wide (`inc/no-comments.php`, owner's request):
  closed on every post and page, existing comments hidden (not deleted),
  pingbacks refused, and the Comments screen, menu, toolbar item and
  dashboard box removed. `tools/tests/test-comments.php` checks it.
- **Header menu breakpoint is 1100px** (eight pages no longer fit on one
  line below that); the frosted header blur follows the same breakpoint.
- Facts in use (don't alter without the owner): founded 2026; four years'
  web design experience; websites from £99 then £5.75/month; colocation from
  £65.99/month; 30-day free trial on a demo URL; phone 0333 112 7191;
  Reliance House, Newcastle; N+1 UPS, diesel generator, Inergen fire
  suppression; 24/7 access.

## 12. Accessibility and phones

- Text contrast meets WCAG AA on both surfaces. The only intentional
  exceptions are transient scroll states (unlit statement words at 30%,
  inactive scene facts at 62%), which reach full contrast as you scroll.
- Focus ring: 2px `--pink-hi`, 3px offset, on everything focusable.
- FAQ questions are real `<button>`s inside the `<h3>`, with
  `aria-expanded` / `aria-controls`.
- The split hero headline carries an `aria-label` with the whole sentence.
- Touch targets are at least 44px. Tap highlight is removed and replaced by
  the press state.
- Use `100svh` with a `100vh` fallback for full-height things; `vh` alone
  jumps when the mobile address bar hides.
- `body` uses `overflow-x: clip`, never `hidden` (see §14).
- The mobile menu is a full-screen sheet with a clip-path reveal; closing
  waits 320ms (`CLOSE_ANIMATION_MS` in `navigation.js`) for the exit.

## 13. How the theme is put together

```
lilypawdigital/            the theme (zip this folder to install)
  style.css                the whole design; tokens at the top
  functions.php            setup, assets, LPD_VERSION, wrapper removal
  header.php footer.php    chrome (footer holds the cats and status badge)
  front-page.php           home: outputs page content inside .lpd-front-page
  page.php                 inner pages: full width if content has lpd-band
  js/navigation.js         mobile menu
  js/interactions.js       hero film, headline split, scroll scenes, FAQ,
                           stats, image reveal, cats
  inc/pages/*.html         block content for the 13 pages
  inc/pages/known-fingerprints.php   generated; see below
  inc/page-setup.php       creates/updates the pages automatically
  assets/                  fonts, icons, images, video
page-content/copy-all-page-content.html   same content, for pasting by hand
tools/                     preview, checks, tests (see §15)
docs/impeccable-audit.md   earlier accessibility/design audit
.claude/skills/            design skills used on this project
```

Content lives in the database, not the theme. `inc/pages/*.html` is what the
theme installs:

- On activation, and whenever `LPD_VERSION` changes, the theme creates any
  missing page and updates any page **nobody has edited by hand**.
- "Not edited" means its content fingerprint matches one in
  `known-fingerprints.php` (every version ever shipped). Edited pages are
  never touched; **Appearance → Page Setup** can replace one on request and
  keeps the old content as a revision.
- So: after changing anything in `inc/pages/`, run
  `python3 tools/update-page-fingerprints.py`, commit the result, and bump
  `LPD_VERSION` (and `Version:` in `style.css`), or sites will not pick the
  change up.
- Content must be valid block markup (`<!-- wp:group -->` etc.), or the
  editor shows "this block contains unexpected content".
  `python3 tools/blockcheck.py lilypawdigital/inc/pages/*.html` checks it.
- Use `{{theme_uri}}` for theme asset URLs inside page content.

The theme folder was renamed from `lilypaw-digital-editable` to
`lilypawdigital`. WordPress treats them as two different themes.

## 14. WordPress traps that have already bitten

Each of these cost at least one round of "it still doesn't work".

1. **The group wrapper.** On themes without a `theme.json`, WordPress wraps
   the contents of every Group block in
   `<div class="wp-block-group__inner-container">`. That extra element sits
   between every grid/flex container and its children: layouts collapse to
   one column and `position: sticky` has nothing to stick within. This was
   the real cause of "spacing is off on nearly everything" *and* "the
   colocation animation doesn't work". `functions.php` removes the filter
   (`wp_restore_group_inner_container`), strips the wrapper again on
   `render_block_core/group` at priority 99, and CSS sets it to
   `display: contents` as a last resort. **Do not add a `theme.json`
   casually** — it changes many other defaults.
2. **Caching plugin lazy rendering.** The host runs AccelerateWP / WP
   Rocket, which adds `data-wpr-lazyrender` (→ `content-visibility: auto`)
   to sections below the fold. A skipped section has no height, so the page
   changes length while scrolling. The stylesheet forces those sections to
   render. The same plugin **caches pages and minifies JS**: after any
   upload the cache must be cleared, or the old version is what's seen.
3. **Core block CSS with `!important`.** `.wp-block-columns` has
   `align-items: normal !important` and `flex-wrap` rules. You cannot
   vertically centre columns with `align-items`; use `align-self` on the
   column or restructure.
4. **`overflow-x: hidden` on both `html` and `body`** turns `body` into a
   scroll container, which breaks sticky and scroll measurement. `body` is
   `overflow-x: clip`.
5. **`backdrop-filter` on the header** makes it the containing block for
   the fixed full-screen mobile menu and clips it. Blur is desktop only.
6. **An element fully clipped by its own `clip-path` never intersects**, so
   an IntersectionObserver on it never fires. Clip the inner `<img>`.
7. **`.entry-content p` colours** leak into band components. Generic
   content styles are scoped to `.entry-content:not(.lpd-bands)`.
8. **The preview is not WordPress.** `tools/preview` renders the templates
   with a stub. It does not add the group wrapper, run plugins, or cache.
   Trap 1 was invisible in it for several rounds. Treat a clean preview as
   "the CSS is right", not "the site is right".
9. **The live site may not be running this theme.** When last checked,
   `lilypaw.digital` was still serving the old `lilypaw-digital-editable`
   folder with old content. Always confirm where the owner is looking
   before debugging what they report.

## 15. How to make a change

1. Read the relevant part of this guide and the section of `style.css`.
2. Make the change using the tokens. No new colours, no one-off distances.
3. If page content changed: `python3 tools/update-page-fingerprints.py`,
   regenerate `page-content/copy-all-page-content.html` (replace each
   `<textarea id="ta-…">` body with the matching `inc/pages` file, with
   `{{theme_uri}}` → `/wp-content/themes/lilypawdigital`).
4. Bump the version in **both** `style.css` (`Version:`) and
   `functions.php` (`LPD_VERSION`). They are also the cache-busting query
   string for CSS and JS.
5. Check:

   ```bash
   bash tools/check.sh
   ```

   ```bash
   bash tools/preview/build.sh
   ```

   ```bash
   cd .preview && python3 -m http.server 8765 --bind 127.0.0.1
   ```

   Then, from the repository root in another shell:

   ```bash
   node tools/preview/gaps.js site 1440 900
   ```

   ```bash
   node tools/preview/gaps.js site 390 800
   ```

   ```bash
   mkdir -p .preview/shots && node tools/preview/walk.js site home .preview/shots/d 1440 900
   ```

   ```bash
   node tools/preview/walk.js site home .preview/shots/m 390 760 chromium mobile
   ```

   `walk.js` takes a screenshot per screenful (full-page screenshots lie
   about pinned sections); `sheet.py` tiles them into a contact sheet.
   **Look at the screenshots.** Check 1440, 1024, 768 and 390 wide, and
   every page, not only the one you touched.
6. For anything involving sticky or scroll, also test with the group
   wrapper put back (wrap each `.wp-block-group`'s children in a
   `wp-block-group__inner-container` div before scripts run) and with
   `reducedMotion: 'reduce'`.
7. Zip the `lilypawdigital` folder for the owner, commit, push.
8. Tell the owner, in plain words: what changed, what was tested and where,
   what was **not** tested (real WordPress, Safari, a real phone), and that
   the cache needs clearing after upload.

## 16. Recipes

**A new home section.** Group with a class → `.lpd-inner` inside → optional
`.lpd-section-heading` → content. Add the class to a surface list and to the
"Section rhythm" group for that surface. Use `--head`, `--gap`, `--pad`.

**A new inner page.** Bands: `.lpd-band` (night) and `.lpd-band-alt`
(light), each with `.lpd-inner`. Start with a `.lpd-lead` paragraph. Add the
slug to `lpd_setup_pages()` in `inc/page-setup.php`, the `SLUGS` map in
`tools/update-page-fingerprints.py`, and the maps in `tools/preview`.

**A new review on the home page.** Copy a whole `.lpd-proof-grid` columns
block inside `.lpd-reviews` (quote, name, site link on the left; that
site's two screenshots on the right). Put it first to make it the main
review. The arrows and counter appear by themselves.

**A new portfolio project.** Capture desktop and phone screenshots per §9
into `assets/images/work/`. On Our Work, copy a project band (add
`lpd-split-flip` to every other one so the picture alternates sides): `.lpd-split`
with prose and checklist on the left, `.lpd-shots` and (if there is one) the
testimonial on the right. Only attach a testimonial that is about that site.

**A new service.** From the repository root:
`python3 .preview/addtile.py lpd-service-<name> <icon>.svg "Title" "One-line summary" "Ask about …" "Item" "Item" …`
is not committed (it lives in the ignored `.preview` folder); without it,
copy an existing `.lpd-service-tile` column inside `.lpd-service-grid`,
keep "Something Else?" last, and add a `--icon` rule beside
`.lpd-service-maintenance` in `style.css`.

**A new icon tile.** Add the SVG to `assets/icons/`, add
`.lpd-why-yourname { --icon: url('assets/icons/yourname.svg'); }`, and use
`lpd-card lpd-why-item lpd-why-yourname` on the group.

**A new scroll effect.** Register the element in the `scenes` list in
`interactions.js` with mode `through` (0→1 as it crosses the screen), `pin`
(tall section with a sticky stage) or `leave`. Style from `var(--p)` under
`.lpd-scrub`. Give it a sensible look when `--p` is absent (the fallback in
`var(--p, 1)`), because that is what no-JS and reduced-motion visitors get.

**Changing a price or fact.** It appears in several places: pricing cards
(which also feed the plan helper), the offer panel, How It Works step 4
and its disclaimer, FAQ answers, the colocation scene and the colocation
page. Search for the number.

## 17. Open questions

Unresolved when this guide was written:

- **Spacing on the owner's real site.** The owner still reported spacing
  as "a bit off" after v4.6. v4.7 fixed everything measurable in the
  preview, but it has not been confirmed on a real install. The next step
  is to get the address where they are viewing the new theme (or a
  screenshot) and inspect the real output.
- **Nothing has been verified in real WordPress, Safari, Firefox or on a
  physical phone** — only in Chromium against the preview.
- Lily's photo on About is `https://lilypaw.digital/wp-content/uploads/2026/07/Lily-scaled-1.jpeg`
  in the media library (the server refuses automated downloads, so it is
  linked, not copied into the theme).
- The contact form (`[lpd_form id="lpd_form_9d620c8f7c"]`) and the status badge iframe come from outside the theme
  and have only been seen as stand-ins.
