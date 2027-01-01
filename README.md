# Lumnus Consulting

The UC San Diego student consulting website uses Next.js, React and Tailwind CSS.

## Local preview

Install Node.js 22 and npm. From the repository root, run these commands on first use.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For subsequent previews, run just `npm run dev`. To use a different port, run `npm run dev -- --port 3447` and open [localhost:3447](http://localhost:3447).

## Editing the site

- Start at [app/page.tsx](app/page.tsx) for the homepage and [app/layout.tsx](app/layout.tsx) for shared navigation and the footer.
- [PageHero](app/components/PageHero.tsx) controls the image and heading on interior pages.
- Update About through [members.json](app/about/members.json) and [gallery.json](app/about/gallery.json).
- Project summaries, service lists and reports live in the corresponding route under `app/`. Store public assets in `public/`.
- Email and payment integrations use server configuration. Keep credentials out of the repository.

## Browser checks

With Google Chrome installed and the local server running, use a second terminal.

```sh
npm run test:home
npm run test:pages
```

For a custom port, prefix either command with `BASE_URL=http://127.0.0.1:3447`. The checks cover desktop and mobile layouts, mobile menu focus, project filters, service disclosures, report files and form presence. They do not send messages or initiate payments.
