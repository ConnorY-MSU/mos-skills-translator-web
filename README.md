# MOS Skills Translator

A web app that helps Marine Corps veterans turn their military specialty and
duties into resume and interview language civilian employers recognize.

CSCI 331 final project, Connor Yetter.

**Live site:** https://mos-skills-translator-web.vercel.app

## Features

- Guided four-step translator with editable resume lines, copy, text download and print to PDF
- Classification-safe wording option
- Civilian job titles ranked by keyword coverage
- Interview practice cards (Situation, Task, Action, Result)
- Job posting matcher that shows covered and missing skills
- Live job dashboard with chart, filter and search, fed by the Jobicy public API
- No accounts: answers stay in the browser

## Built with

Next.js (App Router, `next/image`, `next/font`), React, a cached API route handler,
hand-written responsive CSS and SVG gauges, the browser localStorage, Clipboard and
print APIs, and the Node.js built-in test runner.

## Layout

| Folder | Contents |
|---|---|
| `app/` | Pages, the `/api/jobs` route, styles |
| `components/` | Translator, results, matcher and jobs board |
| `lib/` | Data and pure logic (no React), plus the saved-answers hook |
| `test/` | Unit tests for the logic in `lib/` |

## Run it

    npm install
    npm run dev     # http://localhost:3000
    npm test
    npm run build

## Credits

Job listings: [Jobicy](https://jobicy.com).

Photos are public domain U.S. Marine Corps images via DVIDS; see the `/credits` page
and `lib/photos.js`. The appearance of U.S. Department of Defense visual information
does not imply or constitute endorsement.
