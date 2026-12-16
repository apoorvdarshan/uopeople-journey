# My UoPeople journey

I earned my associate’s and bachelor’s degrees in Computer Science at University of the People. I paid **$581.89 out of pocket** and transferred **90 of the 120 credits** on my bachelor’s transcript. Here’s how the payments, scholarships and courses fit together.

[Explore the site](https://uopeople.apoorvdarshan.com) · [Cost breakdown](https://uopeople.apoorvdarshan.com/#cost) · [Timeline](https://uopeople.apoorvdarshan.com/#timeline) · [Transfer credits](https://uopeople.apoorvdarshan.com/#credits) · [Diplomas](https://uopeople.apoorvdarshan.com/#degrees)

This is Apoorv Darshan’s personal record. University of the People has no affiliation with this site and does not endorse it. Costs and transfer decisions can differ for other students. See [Sources & notes](https://uopeople.apoorvdarshan.com/#sources) for official policies and limitations.

## Where the 120 credits came from

Each square at the top of the site represents one three-credit course. The colours show where I earned the credits.

| Where I studied | Courses | Credits |
| --- | ---: | ---: |
| Coursera | 21 | 63 |
| Sophia Learning | 9 | 27 |
| University of the People | 10 | 30 |
| **Total** | **40** | **120** |

The transfer table shows which UoPeople course each transfer counted toward, based on the portal’s transfer evaluation and degree audit. For Sophia, I could match each entry to the exact course I took. For Coursera, the evaluation lists 21 accepted courses without identifying which ACE subject fulfilled each one. I’ve listed those subjects separately by certificate to avoid guessing.

## What I paid

| Expense | Original payment(s) | USD equivalent |
| --- | ---: | ---: |
| UoPeople ledger | $427.00 | $427.00 |
| Sophia Learning | $79.00 | $79.00 |
| ProctorU (three purchases) | $52.08 | $52.08 |
| Coursera Plus, including GST | ₹2,099 | $23.81 |
| **Total** | **$558.08 + ₹2,099** | **$581.89** |

A grant covered my application fee. I received a **$2,100 assessment scholarship**. The report confirms it covered ten assessments but doesn’t say how much of the award I used.

The [sanitized dataset](src/data.json) separates cash payments from awards and waived fees. The total excludes duplicate bank notifications, renewal cancellations and ten unrelated Coursera certificate purchases from February 2025.

### Why the exchange rate matters

The USD total uses the European Central Bank reference rate on the day I paid for Coursera Plus (19 September 2025), via [Frankfurter](https://frankfurter.dev): **₹2,099 ÷ 88.16 = $23.81** after rounding.

Try switching the [cost table](https://uopeople.apoorvdarshan.com/#cost) to INR. Coursera Plus stays at exactly ₹2,099 while the dollar payments convert at the latest available rate. The site defaults to USD and remembers your choice of ECB reference currency in the browser. You can also switch currencies in the header.

Rates come from https://api.frankfurter.dev with a [saved snapshot](src/rates.json) for offline use. Notes, timeline entries and source records retain their original currencies.

## Run locally

From the repository root, use Node.js 22.12+ and npm:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. Vite listens only on the loopback address and stops if port 3000 is already in use.

| Command | Purpose |
| --- | --- |
| `npm test` | Check payment totals, transcript credits, diploma assets, links and visitor counting. |
| `npm run build` | Build the static site into `dist/`. |
| `npm run preview` | Serve the build locally on the same port. Stop the dev server first. |

### Deployment

`npm run deploy` builds the site and runs Wrangler. It requires the Wrangler CLI and Cloudflare access. The checked-in [Workers configuration](wrangler.jsonc) serves static assets on **uopeople.apoorvdarshan.com**. Change the custom domain before deploying a fork.

## Design and attribution

The site uses UoPeople’s plum, berry, pink, teal and gold palette with Atkinson Hyperlegible Next. Light and dark themes follow the visitor’s system setting. The [University of the People logo](https://commons.wikimedia.org/wiki/File:University_of_the_people_logo.webp) is by University of the People (CC BY 4.0 via Wikimedia Commons). The [local brand assets](public/brand/) are recoloured versions.

## Privacy

The site contains selected facts and standalone diploma images requested by the owner. Full transcripts, email bodies, address, date of birth, student identifiers, payment identifiers and credentials are not included. Diploma images are genuine supplied documents. The associate diploma is a phone photo, cleaned only for lighting: uneven light and the shadow removed and the paper whitened. Its wording, seal and signatures are unchanged.

Research was read-only. Emails and source documents were not modified. The owner chose to publish the site publicly.

The footer shows a visitor count from `https://visits.apoorvdarshan.com`, which counts visits anonymously: the IP address and browser type are used only as a salted hash, kept for six hours, to avoid counting the same visit twice; no cookies are set, and the browser stores just the date it was last counted.
