# hugofantin.com

Source of my portfolio, built with [Astro](https://astro.build) and deployed to GitHub Pages on every push to `main`.

## Run it

```bash
npm install
npm run dev     # http://localhost:4321
npm run check   # build + tests, same as CI
```

## Add a project

Create a Markdown file in `src/content/projects/`. Set `featured: true` to show it as a large card with its own case study page (the Markdown body). Set `draft: true` to keep it off the site.

## Add or update a certification

Each certification is a file in `src/content/certifications/`. `status` is `planned`, `in-progress` or `earned`. An earned certification needs `date` (`YYYY-MM`) and `verifyUrl`, otherwise the build fails.

## Resume

Drop `resume.pdf` into `public/`. The Resume button appears on the next build.
