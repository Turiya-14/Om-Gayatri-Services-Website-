# Om Gayatri Multi Services

The site opens in Marathi at `/` and English at `/en/`. Each page links to the same content in the other language. The site runs without an account or database. Ticks stay in the visitor's browser. WhatsApp opens a draft for the visitor to review and send.

## Preview the site

1. Extract the ZIP. Open the project folder containing `package.json` in a terminal.
2. Use Node.js 22.23.4 or newer with npm. The build was tested with Node 24.18.0.
3. Run `npm ci` once to install the versions listed in the lockfile.
4. Run `npm run dev` and open the Local address printed in the terminal. Press Ctrl+C to stop it.

On Windows, use `npm.cmd` if PowerShell blocks the npm shortcut. For the compiled site, run `npm run build` and then `npm run preview`. Use its Local address because site links start at the server root.

## Edit the shop details

Open `src/config/shop.ts` in a text editor. Save the file as UTF-8. Update both languages where shown.

- Change `phone` for the displayed number. Set `tel` to the international number beginning with `tel:+91` and set `whatsapp` to digits only, including 91. Confirm the WhatsApp account separately.
- Leave `hours` as null until confirmed. To show hours, replace the entire hours line with a weekly schedule using Mon, Tue, Wed, Thu, Fri, Sat, Sun keys. Each open day takes one pair of 24-hour times. The syntax for a single day is `hours: { Mon: ['HH:MM', 'HH:MM'] },`. Replace the example times with confirmed opening and closing times and add each open day. Omitted days are closed. The open indicator checks India time when the page loads.
- `domain` controls the sitemap, canonical links and social previews. Set the final address with https and no trailing slash.
- Page names, other service links and common phrases are in `src/config/i18n.ts`. The guide lives in `src/content/guides/`.

## Change a checklist

Find the matching files in `src/content/services/mr/` and `src/content/services/en/`. For income certificates, edit both copies of `income.md`. Keep the document order identical because a tick is shared across languages by its position.

The first checklist uses `documents` with an optional `mode` label. Additional application types use `variants`, each with a title and document list. Both languages must contain the same application types in the same order. Add official links to `sources` and include conditional requirements in `tips`.

Each entry starts with `- text:`. Optional `note:` lines belong underneath that text and explain acceptable alternatives. Maintain the existing indentation. Use one checkbox for a choice of several proofs. If changing order or replacing items, increment the version in the storage key in `src/scripts/checklist.ts` to avoid old ticks being applied to different documents.

Only set `approved: true` when the shop has reviewed that translation. Record a confirmed date as `lastChecked: YYYY-MM-DD`. Leave unknown dates and deadlines as `null`.

## Add a service

1. Copy the two files for a similar service and give both the same new filename.
2. Give both files a shared unique `id` and each a unique URL `slug` in its own language. Retain the file's language and an existing group.
3. Replace the titles, summary, purpose, documents, tips and search keywords. Use existing service IDs for related links. Set unconfirmed values to null and approval to false.
4. Optionally add the shared ID to the order in `src/config/catalog.ts`. Otherwise it appears at the end. Add the service icon in `src/components/Stamp.astro`. Keep the lists of sources, variants and related IDs consistent in both languages.
5. Run the checks below. The build checks bilingual pairing and requires at least one document.

## Replace a picture

Replace the PNG with the same filename in `src/assets/images/`. Keep the shop sign centred and check it on a phone. Edit alternative text in `src/components/Photo.astro` when needed. The build creates responsive images and a 1200 × 630 social preview. Fontsource supplies the four self-hosted families imported in the Base layout. The type stacks live in `src/styles/tokens.css`.

## Review and publish

Run `npm run check`, then `npm run build`. Review any service warnings, preview with `npm run preview`, test the real phone and WhatsApp account, and confirm the map pin. Review the pre-launch list in REPORT.md.

The delivered build has `LIVE = false`. It requests no indexing. This setting does not provide access control. When the shop approves the content and domain, change `LIVE` to `true` in `src/config/shop.ts` and rebuild. The 404 page stays excluded from indexing.

Use Cloudflare Workers static assets with the included `wrangler.jsonc`. It serves the generated `dist` folder and uses the custom 404. From the project folder, the owner can sign into Cloudflare with `npx wrangler login` and publish with `npx wrangler deploy` after verifying the account and Worker name. Connect the confirmed domain in Cloudflare and check both languages, the sitemap and the contact links on the public address. Repeat the build and publishing steps after future edits.
