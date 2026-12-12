# Mahesh Foundation Chhattisgarh - Website

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide · shadcn/ui-style primitives · PWA · deploys on Vercel.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run optimize   # compress images in public/images
```

## Editing content (no code changes)

| What | Where |
|---|---|
| Name, tagline, hero background (image **or video**), donation switch | `src/config/site.json` |
| Menu & footer links | `src/config/navigation.json` |
| Home-page statistics | `src/config/stats.json` |
| Phone, email, address, map, hours, social links (empty = hidden) | `src/config/contact.json` |
| Countdown event | `src/config/event.json` |
| Quote of the day | `src/config/quotes.json` |
| Page titles / descriptions | `src/config/seo.json` |
| About, founder, future vision, FAQ, media | `src/content/*.json` |
| **Initiatives** (one file each, own page) | `src/content/initiatives/<slug>.json` |
| **Campaigns** (one file each, own page) | `src/content/campaigns/<slug>.json` |
| **Gallery** | drop files in `public/images/gallery/<album>/` and `public/videos/gallery/<album>/` |

* New initiative / campaign: copy an existing JSON, change `slug` → it appears in listings, search, sitemap and gets a page automatically.
* Gallery: folder name = album. Optional titles/captions/dates in `src/content/gallery.json`. For a video poster, add `<video-name>.jpg` next to the video.
* Press clippings: add to `media.json → press`. YouTube: `media.json → youtube` (video IDs). PDFs: put in `public/downloads`, add as `"type": "pdf"` download → built-in viewer.

## Environment variables (Vercel → Settings → Environment Variables)

See `.env.example`. Without `FORMS_WEBHOOK_URL` the forms tell visitors submissions are not yet enabled (no fake success). Without Upstash keys the visitor counter is hidden.

## Structure

```
src/app          routes, metadata, sitemap, robots, manifest, API routes, 404/500/offline
src/components   ui/ (shadcn-style) · layout/ · sections/ · gallery/ · media/ · forms/ · shared/
src/config       editable site configuration (JSON)
src/content      editable content (JSON; initiatives/ and campaigns/ auto-discovered)
src/lib          content & gallery loaders, SEO + schema.org builders
src/hooks · animations · utils · types · styles
public           images/ · videos/ · icons/ · sw.js (service worker) · og.jpg
```
