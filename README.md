# CortexDefense website

The website of CortexDefense: security training, penetration testing and integrations.

Live at <https://cortexdefense.ro>.

Built with [Astro](https://astro.build) as a static site.

## Running locally

Needs Node 24 (see `.nvmrc`).

```sh
nvm use
npm install
npm run dev       # dev server on port 4321, reachable from the local network
npm run build     # static build into dist/
npm run preview   # serve the build from dist/
```

## Where things are

| Path | What it holds |
|---|---|
| `src/data/site.ts` | All page copy and company details |
| `src/pages/index.astro` | The page layout |
| `src/styles/` | Styles; brand colours are in `colors.css` |
| `public/` | Files served as-is: favicons and logos |
| `branding/` | The full brand package and brand guide |

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages, using
`.github/workflows/deploy.yml`. In the repository settings, Pages must have
**Source** set to **GitHub Actions**. The custom domain (`cortexdefense.ro`) is
also configured there; with Actions deployments no `CNAME` file is needed.
