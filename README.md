# Embassy branding update (unofficial prototype)

Files:
- `public/embassy-emblem.png` — user-provided emblem
- `app/EmbassyHeader.tsx` — responsive multilingual header

## Integrate into the existing Next.js project
1. Upload `public/embassy-emblem.png` to the repository's `public` folder.
2. Upload `app/EmbassyHeader.tsx` to the repository's `app` folder.
3. In `app/site.tsx`, add `import EmbassyHeader from './EmbassyHeader';` near the other imports.
4. Find the existing `<header ...>` block, starting with `<header className="bg-white border-b border-gray-100 sticky top-0 z-20">` and ending at its matching `</header>` before `{!page?`. Replace that entire header block with `<EmbassyHeader locale={locale} page={page} />`.
5. Keep the existing prominent unofficial-design banner above the header. Do not remove it.
6. Commit changes to `main` and inspect the new Vercel deployment.

This update is visual only. It does not create an official embassy website or authorize the use of government services.
