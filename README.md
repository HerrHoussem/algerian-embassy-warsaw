# Embassy of Algeria in Warsaw — Unofficial redesign

Independent demonstration, not affiliated with or operated by the Embassy.

## Features
- Next.js App Router, TypeScript, Tailwind CSS, English/French/Arabic and RTL.
- Responsive navigation. Keep your existing public/embassy-emblem.png from GitHub (not included in this package).
- Scrolling announcement links with pause control. These are static official-source links, **not a live feed**.
- Homepage search across section titles and IDs. This is local navigation search, not full-text indexing.
- Embassy contact details, Google Maps embed and directions.
- X and YouTube links. Facebook omitted pending a verified page URL.
- Floating multilingual consular helper with typo-tolerant topic matching, suggested questions, and links to official sources. It uses local rules, not generative AI; questions are not sent to an external AI service.
- Existing consular sections retained as navigation and official-source links. Most pages are not full content reproductions.

## Deploy via GitHub + Vercel
Upload the **contents** of this folder to the repository root, preserving `app`, `lib`, `public` and configuration files. If GitHub web upload fails for nested folders, use GitHub Desktop. Check for accidental spaces in `[locale]` and `[...slug]` directory names. Vercel should use the Next.js preset and root `./`.

## Testing
`npm install && npm run build` with Node.js 20+. The build was **not verified in this environment** because dependency installation timed out without network access. Check Vercel logs after commit.

## Sources and caution
Source material: https://embwarsaw.mfa.gov.dz/en/announcements and https://embwarsaw.mfa.gov.dz/en/news-and-press-releases . Embassy contact details are from its official website. Keep the existing emblem in your repository. Official procedures and fees must be checked at the embassy's site before use. No government authorization is claimed.
