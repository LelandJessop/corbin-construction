# Corbine & Mike Associates — Placeholder Map

This is a first-draft platform. Every placeholder is written in square brackets
(`[ ... ]`) or is an obvious fake value (`(555) 555-0123`, `info@example.com`),
so it's easy to find with a text search.

## 1. Easiest way: edit ONE file

Open **`assets/js/site-config.js`**. Every value in it is filled into every page
automatically (any element marked `data-site="..."`):

| Config key      | Placeholder now     | What it is                          |
|-----------------|---------------------|-------------------------------------|
| `companyName`   | Corbine & Mike Associates | Full company name (footer, copy)    |
| `wordmarkTop`   | CORBINE & MIKE     | Text logo, top line                 |
| `wordmarkSub`   | ASSOCIATES          | Text logo, bottom line              |
| `tagline`       | Carpentry & Framing | Reserved for future use             |
| `phoneDisplay`  | (555) 555-0123      | Phone number shown on screen        |
| `phoneTel`      | +15555550123        | Number used by tap-to-call links    |
| `email`         | info@example.com    | Email shown + bid-form mailto target|
| `serviceArea`   | [Your City, State]  | Service area                        |
| `license`       | [License #]         | License number                      |
| `years`         | [X]                 | Years of experience                 |
| `projectsDone`  | [X]                 | Projects completed                  |
| `crewSize`      | [X]                 | Crew size                           |

> **Why the HTML still has the placeholder text:** it's the fallback for
> visitors with JavaScript turned off, and it's what search engines read in
> the page source. After you finalize real values, do a find-and-replace in the
> `.html` files too so the fallback matches. The tables below list every spot.

## 2. Every location, page by page

"Shared header/footer" = the same block repeated on all 5 pages
(`index.html`, `services.html`, `projects.html`, `about.html`, `contact.html`).

### Company name / text logo
| Where | File(s) | How to find |
|---|---|---|
| Browser tab title | all 5 pages | `<title>` in `<head>` (search engines read this; update manually) |
| Social preview title | all 5 pages | `<meta property="og:title">` (update manually) |
| Header text logo | all 5 pages, shared header | `data-site="wordmarkTop"` / `data-site="wordmarkSub"` |
| Slide-in mobile menu | no name shown | — |
| Footer text logo | all 5 pages, shared footer | `data-site="wordmarkTop"` / `data-site="wordmarkSub"` |
| Footer copyright | all 5 pages, shared footer | `data-site="companyName"` |
| "Who We Are" paragraph | `index.html` | `data-site="companyName"` |
| About story paragraph | `about.html` | `data-site="companyName"` |

### Logo image
- Header logo mark: inline SVG square with a roof-truss icon, right before the
  wordmark. Search for **`LOGO SLOT`** in any page's header for the comment
  showing how to swap in `<img src="assets/img/logo.png">`.
- Favicon (browser tab icon): `assets/img/favicon.svg`.

### Phone — (555) 555-0123
| Where | File(s) |
|---|---|
| Header (desktop) | all 5 pages |
| Mobile call/bid bar under the header | all 5 pages |
| Slide-in mobile menu | all 5 pages |
| Footer contact column | all 5 pages |
| Contact info column + "Prefer to talk?" line + form success message | `contact.html` |
| Tap-to-call links use `tel:+15555550123` (`data-site-href="tel"`) | same spots |

### Email — info@example.com
| Where | File(s) |
|---|---|
| Footer contact column | all 5 pages |
| Contact info column | `contact.html` |
| Plans/drawings hint under the form | `contact.html` |
| Bid-form mailto target | read from `site-config.js` (`email`) |

### Service area — [Your City, State]
| Where | File(s) |
|---|---|
| Trust strip under hero ("Serving …") | `index.html` |
| "Who We Are" paragraph | `index.html` |
| Parallax statement band | `index.html` |
| Footer contact column | all 5 pages |
| Contact info column | `contact.html` |
| About story paragraph | `about.html` |

### License — [License #]
| Where | File(s) |
|---|---|
| Trust strip ("License [License #]") | `index.html` |
| Credentials counters | `about.html` |
| Contact info column | `contact.html` |

### Numbers — [X]
| Where | File(s) |
|---|---|
| Trust strip "[X] Years of Experience" | `index.html` |
| Dark stats section: "[X]+ Years…" and "[X]+ Projects Completed" | `index.html` |
| Counters row: Projects / Years / Crew | `index.html` |
| Credentials counters: Years | `about.html` |

### Other placeholders
| Placeholder | Where |
|---|---|
| `[Company story placeholder …]` | `index.html` (Who We Are), `about.html` (story) |
| `[Optional: crew size, specialties …]` | `about.html` |
| `[Insured]` | `about.html` Credentials |
| `[Mon–Fri, 7am–5pm]` (hours) | `contact.html` |
| `[Project Name]`, `[City, State]`, `[Year]` captions | Removed: the home and Projects galleries now show the real "Custom Log Home" project |
| "Placeholder image" tag on hero | Removed: the hero now uses a real project photo |
| `[Confirm whether this service should be listed.]` | `services.html` "Decks & Exterior Carpentry" |
| `[Placeholder gallery …]` | Removed from the `projects.html` intro |

## 3. Placeholder images (replace with real photos)
All images are local SVG illustrations in `assets/img/` — nothing is hotlinked.

| File | Used on |
|---|---|
| `projects/log-home-exterior-clouds.jpg` | **Real photo.** Home hero (`object-position: center 30%` to show the full roofline), home + Projects galleries |
| `banner-framing.svg` | Home parallax statement band |
| `stats-bg.svg` | Home dark stats section background |
| `service-residential-framing.svg` | No longer used on any page (kept in the folder) |
| `service-commercial-framing.svg` | No longer used on any page (kept in the folder) |
| `service-finish-carpentry.svg` | No longer used on any page (kept in the folder) |
| `service-remodels.svg` | No longer used on any page (kept in the folder) |
| `project-roof-trusses.svg` | No longer used on any page (kept in the folder) |
| `project-wall-sheathing.svg` | No longer used on any page (kept in the folder) |
| `project-built-ins.svg` | No longer used on any page (kept in the folder) |
| `project-commercial-interior.svg` | No longer used on any page (kept in the folder) |
| `project-remodel-addition.svg` | No longer used on any page (kept in the folder) |
| `project-floor-system.svg` | No longer used on any page (kept in the folder) |
| `favicon.svg` | Browser tab icon |

Tip: keep the same file names and just overwrite the files with `.jpg`/`.webp`
photos (update the `src` extension in the HTML), or change the `src` paths.

### Real project photos (added Dec 10, 2026)
Owner-supplied photos of one custom log home build, saved in `assets/img/projects/`
(resized to 1600px on the long edge, JPEG quality 80, otherwise unedited).
**Update Dec 10, 2026:** the two exteriors were replaced with clean versions from the owner —
the "AI generated content" labels are gone, so the hero no longer needs bottom-left anchoring.

| File | Photo | Used on |
|---|---|---|
| `projects/log-home-exterior-clouds.jpg` | Exterior, landscape (1600x1032), dramatic clouds, clean | Home hero; row 1 of the gallery (home + Projects) |
| `projects/log-home-exterior-porch.jpg` | Exterior, landscape (1536x1285), porch/gable side, clean | Row 1 of the gallery (home + Projects) |
| `projects/log-home-vaulted-ceiling.jpg` | Interior, vaulted tongue-and-groove ceiling, log trusses | Row 2 of the gallery (home + Projects); About story image |
| `projects/log-home-loft-railing.jpg` | Interior, upstairs loft with log railing | Row 2 of the gallery (home + Projects) |

Gallery layout: a static two-row grid (`.loghome-gallery`) replaced the home project
slider and the Projects page grid. Row 1 = the two exteriors side by side, row 2 = the
two interiors side by side. Photos keep their natural proportions (no cropping). Row 1 columns are 1550fr / 1195fr, matching the two exteriors' aspect ratios (1.55 and 1.195) so both sit at the same height.
On mobile (≤760px) the photos stack in one column, exteriors first.

### Real service photos (added Dec 10, 2026)
Free-to-use real photos from Pexels (Pexels License), saved in `assets/img/services/`
(resized to 1200px on the long edge, JPEG quality 80).

| File | Card | Pexels photo page | Photographer |
|---|---|---|---|
| `services/residential-framing.jpg` | Residential Framing | https://www.pexels.com/photo/40711693/ | D Goug |
| `services/commercial-framing.jpg` | Commercial Framing | Wikimedia Commons: [25 Wood frame condominium construction in Canada - apartment building construction in Fernie, British Columbia](https://commons.wikimedia.org/wiki/File:25_Wood_frame_condominium_construction_in_Canada_-_apartment_building_construction_in_Fernie,_British_Columbia.jpg) (CC BY 3.0) | Marek Ślusarczyk (Tupungato) |
| `services/finish-carpentry-staircase.jpg` | Finish Carpentry | https://www.pexels.com/photo/18179619/ | Raphael Loquellano |
| `services/remodels-additions.jpg` | Remodels & Additions | https://www.pexels.com/photo/4642437/ | Brett Rogers |
| `services/decks-exterior-carpentry.jpg` | Decks & Exterior Carpentry (services.html only; no home card) | https://www.pexels.com/photo/13871279/ | Matheus Bertelli |

Used on the home "What We Do" cards and the matching sections on `services.html`.

v=7 (Dec 11, 2026): replaced Residential Framing (was 13354350, a log home; now a
stick-framed two-story house with exposed roof trusses), Finish Carpentry (was
14906626; now an ornate dark-stained staircase with turned balusters and carved
newels), Remodels & Additions (was 8488031; now an interior with open ceiling
joists, ducts, wood studs and carpenters) and Decks & Exterior Carpentry (was
29242092; now a covered reddish wood deck with string lights at night). Resized to
1200px wide, JPEG quality 80. Previous files are not kept in the repo.

v=8 (Dec 11, 2026): replaced Commercial Framing (was Pexels 210695, a close-up of an
apartment facade under construction) with a wider shot of a whole wood-framed
condominium building under construction (exposed roof trusses, OSB walls, forested
hillside behind). The original 210695 is itself a tight close-up, so zooming out or
changing the crop could not reveal more of the building. Source is 3030x2020,
resized to 1400px wide, JPEG quality 80. The photo is licensed CC BY 3.0, which
requires credit, so a small credit line was added to the footer of `index.html`
and `services.html` ("Commercial framing photo: Marek Ślusarczyk, CC BY 3.0").
Display: on `services.html` the 16:10 slot keeps the full width of the photo. On the
home "What We Do" card (portrait), the photo is shown whole (`object-fit: contain`)
over a blurred copy of itself instead of being cropped to the middle. Note: the
source photo's left edge cuts off the far-left end of the building slightly.

## 4. Bid request form (contact.html)
- Default mode is **mailto**: submitting opens the visitor's email app with the
  request filled in, addressed to the `email` in `site-config.js`.
- To connect a form service later (e.g. Formspree), follow the comment block
  above `<form id="bid-form">` in `contact.html`:
  set `data-form-mode="service"` and `action="https://formspree.io/f/YOUR_FORM_ID"`.

## 5. After publishing changes
CSS/JS links use cache-busting query strings `style.css?v=9`, `main.js?v=9`,
`site-config.js?v=9`). Bump the number (e.g. `?v=7`) after visual changes so
returning visitors don't see stale styles.

## 6. Projects page map, "Where We've Built" (v=9)
- One interactive map showing Montana and Idaho together, side by side in a single frame,
  on `projects.html` below the project photo gallery.
- **SAMPLE DATA:** the 15 pins in `assets/data/projects-map.json` are made-up sample
  locations placed in real towns for the presentation. They are **not real projects**.
  Popups say "Sample project" and the note under the map says
  "Sample project locations shown for illustration." To use real projects, edit that
  file: each entry has `town`, `state`, `lat`, `lng` and `service` (one of the keys in
  `services`). The optional `displayOffsetPx: [x, y]` moves a pin by pixels so nearby
  pins don't overlap, and draws a thin leader line back to the real spot. When real data
  is in, set `"sample": false` to hide the "Sample project" label, and remove or reword
  the note in `projects.html`. A Google Sheet can be used as the source later.
- State outlines: `assets/data/mt-id-states.geojson`, Montana and Idaho only, taken from
  the public-domain US states GeoJSON (PublicaMundi/MappingAPI). It is saved in the repo,
  so the page does not fetch boundaries from another site at runtime.
- Library: Leaflet 1.9.4 (BSD-2-Clause), stored locally in `assets/vendor/`
  (see `assets/vendor/LEAFLET-LICENSE.txt`).
- Basemap tiles: Esri "World Light Gray Canvas" (attribution shown on the map). No API key.
- Code: `assets/js/projects-map.js`. Styles are at the end of `assets/css/style.css`.
