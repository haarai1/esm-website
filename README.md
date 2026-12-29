# ESM Home Improvements website

A one-page website for ESM Home Improvements, built and looked after by Nexus Alba as part of Jack's Max plan. The website belongs to ESM; the Nexus Trade app it sends enquiries to does not (it lives in haarai1/nexus-trade). Plain HTML, CSS and a little JavaScript; no build step. Fonts (Zilla Slab, Public Sans, both SIL Open Font License) and photos are served from this folder, so nothing loads from other sites.

## Deploying
Live preview: https://esm-website-roan.vercel.app (until the real web address is connected).
Its own Vercel project from this repo, framework "Other", no build command, Root Directory left blank. `vercel.json` here sets the security headers.

## Enquiry form
- `ENQUIRY_ENDPOINT` in `site.js` is ESM's address in Nexus Trade. Blank: the form only opens the visitor's messages app with the enquiry ready to text to Jack.
- To connect it: step 1 of `docs/WEBSITE-FORM.md` in haarai1/nexus-trade lists this site's web address and gives the address to paste in. List every address the site opens at.
- `TEXT_JACK_TOO` stays `true` until Jack is using Nexus Trade: enquiries are saved there and the visitor is still asked to text Jack. On the day he starts, set it to `false`. After that, visitors are only offered the text if Nexus Trade can't take the enquiry.
- Test link: add `?test` to the website's address. The form then sends only to `TEST_ENDPOINT` (the "Nexus Alba test" account), never to ESM or Jack's phone. This website must be on that account's site list too.
- The form posts JSON: `{ name, phone, email, area, service, message, website }`. `website` is a spam trap and is always empty from real visitors.

## Before launch, Jack to confirm
- Services and their descriptions, especially "Roofline and exterior", "Shop and office fit-outs" and the three added from his photos on 28 Nov: "Stairs and balustrades", "Fitted storage", "Decking and fencing"
- The captions under "Recent work"
- The towns under "Where we work"
- The privacy notice wording and how long enquiries are kept
- Whether to add an email address and Google reviews later

## When the web address is known
Add `<link rel="canonical">`, a full `og:image` address, `url` in the JSON-LD block, and a `sitemap.xml`.
