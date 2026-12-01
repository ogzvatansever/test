# test

A small Next.js app with a home page, an about page, and interactive client-side actions. It is statically exported and deployed to GitHub Pages when changes are pushed to `main`; the workflow can also be started manually.

## Run locally

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## GitHub Pages

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The workflow builds the static site into `out/` and deploys it.

GitHub Pages only hosts static files, so server-rendered features, API routes, and Next.js Server Actions are not available. The home page's actions run in the browser.