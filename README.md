# datacenters.how

An interactive explainer of how an AI data center gets built: from an empty field to a signed power agreement, a lease, a loan, a building, racks of chips and the first rent. A sister site to [semis.how](https://semis.how), built on the same engine.

- **The campus**: a 3D model of a 100 MW campus you can take apart by layer. The layers are the ones a deal is cut along: who owns each, who pays for it and how long it lasts.
- **The journey**: a scroll story in twenty steps. The same site is found, checked, held by option, planned on the ground, permitted, built and handed over hall by hall. In between, a ledger scene counts out the money in blocks of $10 million (who commits when, the lease, the bill, the loan, who makes the money), a power-path scene walks through the four tiers of backup, and a hall scene shows a rack going in and being tested. A globe follows the equipment and the chips to the site.
- **Who does what**: every seat at the table with its leading companies, market value and listing.

## Run it

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Publish it

The site is static. It is hosted on Firebase Hosting, in the `datacentershow` project:

```sh
npm run build
firebase deploy --only hosting
```

## Search engines

The page's text is built by scripts beside 3D scenes that need WebGL, which a crawler may not run. So `vite.config.js` writes the same words into `index.html` when the site is built: every step, every layer, every seat and company. The scripts take that copy away once the scenes are up. Add `?static` to the address to see the text-only version a crawler gets.

## Where the figures come from

The story's wording and figures come from a set of source notes; the name after each figure in `src/data/` is the source those notes cite. The worked example (a 100 MW campus, and who makes what when it is sold) is an illustration on assumed terms, not a forecast.
