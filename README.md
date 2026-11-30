# Misa — Personal universe

Bilingual English / Chinese landing page for https://misa.ing/.

## Content

Three projects: Super Dollar, Liquidity Unlocked and Book Bracket.
Three profile links: LinkedIn, YouTube and Spotify.
High-resolution ESO Milky Way panorama with translucent ivory glass cards; responsive layout, reduced-motion support, keyboard focus and semantic bilingual markup.

## Development and publishing

- `npm run dev -- --port 4173`
- `npm run build`
- `npx tsc --noEmit`
- `wrangler deploy --config cloudflare-static.jsonc`

The build statically exports to `dist/client`. The Wrangler configuration publishes only this directory to the Cloudflare Worker `misa-home` with custom domain `misa.ing`. There is no backend or form data collection.

Photo attribution and asset details are recorded in ARTWORK.md. Existing project subdomains are separate deployments.
