# Content rules

All facts shown on davidebert.it live in **`src/data/profile.js`**. The React sections, the
`<title>` and meta tags, the JSON-LD, `sitemap.xml`, `llms.txt` and the pre-rendered
`/about`, writing and project pages are all generated from it (see `scripts/profile-plugin.js`
and `scripts/render.js`). Do not copy facts into components or into `index.html` / `about.html`
or the inner-page HTML entries.

## Rules

- Facts must match the public CV, `public/Davide_Bert_CV_public.pdf`. The HTML source is
  `cv/Davide_Bert_CV.html`. Rebuild the PDF with Chrome headless after editing that file. When the
  CV changes, replace the PDF and update `profile.js` **in the same PR**.
- Availability is one line, `profile.site.availability`, shown in the hero and the contact section.
  Do not add job-search banners, notice period or visa lines.
- Never put a phone number, an employer email address, internal hostnames/IPs, internal system
  names or security details on the site or in the PDF.
- The FERCAM start date (Feb 2018) and "8+ years (since 2018)" come from the CV. Do not change
  one without the other.

## Common edits

| Change | Where |
| --- | --- |
| Headline, motto, summary, location, education | `profile.site` |
| About page title, description, H1 | `profile.about` |
| Writing and project page titles, descriptions, H1s | `profile.pages` |
| Availability line, contact text | `profile.site.availability`, `profile.site.contactLine` |
| "Where I can help" section | `profile.services` |
| Page dates (articles, sitemap) | `datePublished`, `dateModified` |
| Links (email, LinkedIn, GitHub, X) | `profile.links` |
| Hide or show every CV link | `profile.cv.enabled` |
| Roles, dates, bullets | `profile.experience` |
| Projects, open source, case studies, footer mentions | `profile.flagship`, `profile.brt`, `profile.projects`, `profile.openSource`, `profile.caseStudies`, `profile.offTheClock` |
| Social preview images | `scripts/og-card.html` (render at 1200×630 into `public/og.png` and `public/og-<card>.png`) |

## Analytics (GoatCounter, cookieless, no cookie banner)

Nothing is loaded until a site code is set. To switch it on:

1. Create a free account at <https://www.goatcounter.com/signup>. Choose a site code (for example
   `davidebert`). The code is the part before `.goatcounter.com`. Use the personal (free,
   non-commercial) plan.
2. In `src/data/profile.js`, set `analytics.goatcounterCode` to that code. (Alternative: set the
   `VITE_GOATCOUNTER_CODE` environment variable in the build.)
3. Merge. The deploy workflow rebuilds the site and the script
   `<script data-goatcounter="https://CODE.goatcounter.com/count" async src="https://gc.zgo.at/count.js">`
   appears in the page head.
4. Page views are counted automatically. CV downloads are counted as an event named
   `cv-download` (see `src/lib/analytics.js`). In the GoatCounter dashboard, events show up in the
   page list with the event marker.

GoatCounter sets no cookies and stores no personal data, so no cookie banner is needed.
