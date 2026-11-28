# datacenter.how

An interactive explainer of how an AI data center gets built: from an empty field to a signed power agreement, a lease, a loan, a building, racks of chips and the first rent. A sister site to [semis.how](https://semis.how), built on the same engine.

- **The campus**: a 3D model of a 100 MW campus you can take apart by layer. The layers are the ones a deal is cut along: who owns each, who pays for it and how long it lasts.
- **The journey**: a scroll story in twenty steps. The same site is found (with what runs past it colour-coded), audited, held by option, planned on the ground, permitted, built and handed over hall by hall. In between, a ledger scene counts out the money in blocks of $10 million: the six parties and the order they commit (with six real deals that can be seated at the table), the lease, the cost, the loan (and how Meta financed Hyperion off its books), and who takes the profit. Other scenes: a calendar of how long each piece of equipment takes to arrive, a stick-built hall racing a modular one, the power path through the four tiers of backup, and a rack going into a hall and being tested. A globe follows demand, the grid queues and the chips. Phrases, figures and the labels in the pictures carry hover notes with the detail.
- **Who does what**: every seat at the table with its leading companies, market value and listing.

## Run it

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Publish it

The site is static. It is hosted on Firebase Hosting as a second site, `datacenter-how`, inside the `semishow` project that also serves semis.how. `firebase.json` names the site, so a deploy from this folder only ever touches this one:

```sh
npm run build
firebase deploy --only hosting:datacenter-how
```

It is served at https://datacenter-how.web.app. The domain `datacenter.how` is attached to the same site. Once Firebase has verified it, build with the domain as the site's address, so the canonical, share and sitemap addresses use it:

```sh
SITE_URL=https://datacenter.how npm run build
```

## Search engines

The page's text is built by scripts beside 3D scenes that need WebGL, which a crawler may not run. So `vite.config.js` writes the same words into `index.html` when the site is built: every step, every layer, every seat and company. The scripts take that copy away once the scenes are up. Add `?static` to the address to see the text-only version a crawler gets.

## Where the figures come from

The story's wording and figures come from a set of source notes; the name after each figure in `src/data/` is the source those notes cite. The worked example (a 100 MW campus, and who makes what when it is sold) is an illustration on assumed terms, not a forecast.
