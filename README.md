# Bhairava Pets

Website for Bhairava Pets, Vellore. Built with Astro and TypeScript.

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # output in dist/

## What to edit

| File | What it holds |
| --- | --- |
| `src/data/site.ts` | Phone, WhatsApp, address, hours, registration number, about text |
| `src/data/puppies.ts` | Puppy listings |
| `src/data/training.ts` | Training programmes |
| `public/photos/`, `public/videos/` | Photos and clips shown on the site |
| `originals/` | The WhatsApp files as received. Not published, not in git |

## Before going live

1. Fill in `src/data/site.ts`.
2. Check the breeds, and add age, sex and price for each puppy.
3. Check the training programmes with the trainer.
4. Set `live: true`. This removes the draft bar and lets Google index the site.

## Deploy on Cloudflare

Push to GitHub and connect the repo as a Worker.
Build command `npm run build`, deploy command `npx wrangler deploy`.
Then add `bhairavapetsvellore.in` as a custom domain.
