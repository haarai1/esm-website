# ESM Home Improvements website

A one-page website for ESM Home Improvements, built and looked after by Nexus Alba as part of Jack's Max plan. The website belongs to ESM; the Nexus Trade app it sends enquiries to does not (it lives in haarai1/nexus-trade). Plain HTML, CSS and a little JavaScript; no build step. Fonts (Zilla Slab, Public Sans, both SIL Open Font License) and photos are served from this folder, so nothing loads from other sites.

## Deploying
Live preview: https://esm-website-roan.vercel.app (until the real web address is connected).
Its own Vercel project from this repo, framework "Other", no build command, Root Directory left blank. `vercel.json` here sets the security headers.

## Enquiry form
- Until ESM's Nexus Trade account exists, `ENQUIRY_ENDPOINT` in `site.js` is blank, and the form opens the visitor's messages app with the enquiry ready to text to Jack.
- At launch, set `ENQUIRY_ENDPOINT` to ESM's Nexus Trade enquiry address (task T20), for example `https://trade.nexusalba.com/api/enquiry/<ESM business key>`, and add the site's web address to the allowed-sites list in Nexus Trade (task T20 in haarai1/nexus-trade).
- The form posts JSON: `{ name, phone, email, area, service, message, website }`. `website` is a spam trap and is always empty from real visitors.

## Before launch, Jack to confirm
- Services and their descriptions, especially "Roofline and exterior", "Shop and office fit-outs" and the three added from his photos on 28 Nov: "Stairs and balustrades", "Fitted storage", "Decking and fencing"
- The captions under "Recent work"
- The towns under "Where we work"
- The privacy notice wording and how long enquiries are kept
- Whether to add an email address and Google reviews later

## When the web address is known
Add `<link rel="canonical">`, a full `og:image` address, `url` in the JSON-LD block, and a `sitemap.xml`.
