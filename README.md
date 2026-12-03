# EUCHIO · DeburringTech

English marketing site for metal deburring machines. Static build for Cloudflare Pages.

## Develop

```bash
cd site
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

Upload or connect the `dist/` folder to Cloudflare Pages. SPA fallback is in `public/_redirects`.

## Domain

Bind `deburringtech.com` in Cloudflare Pages after DNS is on Cloudflare.
