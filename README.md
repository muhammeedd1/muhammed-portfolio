# Muhammed Hussien — Portfolio

Personal portfolio of **Muhammed Hussien**, Junior AI / Machine Learning Developer.
Built with React, TypeScript, Vite and Tailwind CSS, deployed on Vercel.

## Commands

```bash
npm install        # install dependencies (first time only)
npm run dev        # local dev server → http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build → http://localhost:4173
```

Requires Node.js 20+.

## Project structure

```
muhammed-portfolio/
├── public/
│   ├── images/profile.jpg     ← your photo goes here (not included yet)
│   ├── certificates/          ← optional public certificate files
│   ├── favicon.svg, favicon-32.png, apple-touch-icon.png, icon-512.png
│   └── og-image.png           ← social preview image (1200×630)
├── src/
│   ├── data/                  ← ALL site content lives here
│   │   ├── profile.ts         name, title, bio, email, social links, SEO text
│   │   ├── education.ts       faculty, university, department, graduation year
│   │   ├── skills.ts          skill groups, "Currently exploring", services
│   │   ├── projects.ts        project case studies
│   │   ├── certifications.ts  training & certificates
│   │   └── types.ts           content types (shape of the data)
│   ├── sections/              one component per homepage section
│   ├── components/            shared UI (navbar, cards, illustrations…)
│   ├── pages/                 Home, project case-study page, 404
│   ├── lib/                   small helpers
│   └── index.css              design tokens (colours, fonts) & utilities
├── index.html                 meta tags, Open Graph, structured data
├── vite.config.ts             build config; generates sitemap.xml & robots.txt
├── vercel.json                Vercel routing (SPA rewrites) & security headers
└── .env.example               documents the optional VITE_SITE_URL variable
```

You should only need to edit files in **`src/data/`** to keep the portfolio up to date.

## Common updates

### Change your photo
1. Save a portrait (4:5, ≥ 800×1000 px, < 300 KB) as **`public/images/profile.jpg`**.
2. Restart `npm run dev`, or rebuild. The site detects the file automatically.
3. Without the file, an "MH" monogram is shown. No broken image is ever displayed.

### Add your email
In `src/data/profile.ts` set `email: 'you@example.com'`. Email links appear in the
Contact section and footer automatically. While it is `null`, none are shown.

### Add a project
In `src/data/projects.ts`, copy an existing project object and edit it:
- `slug` becomes the URL: `/projects/<slug>` (also added to the sitemap automatically).
- `visual`: `'churn' | 'spam' | 'triage'` reuse an existing illustration; for a new one,
  add a component in `src/components/ProjectVisual.tsx` and add its name to `types.ts`.
- `screenshots`: put images in `public/images/projects/` and list them.
- `liveUrl`: only set this when a working public demo exists.

### Add or complete a certificate
In `src/data/certifications.ts` fill in `date`, `credentialUrl` and/or `file`
(e.g. `'/certificates/ml-certificate.pdf'` after copying the file to `public/certificates/`).
Empty (`null`) fields are hidden. **Please confirm the exact title of your Machine
Learning certificate**: it is currently shown as "Machine Learning, DeepLearning.AI · Andrew Ng".

### Update skills
Edit `src/data/skills.ts`. Move an item into **Practical Experience** only once a
public project uses it. `exploring` and `services` lists are in the same file.

### Change contact / social links
`socials` in `src/data/profile.ts`.

## Deployment (Vercel)

### First deployment
1. **Create the GitHub repository** named `muhammed-portfolio` at https://github.com/new
   (empty: no README, no .gitignore, no licence).
2. **Push this folder** from a terminal in the project directory:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/muhammeedd1/muhammed-portfolio.git
   git push -u origin main
   ```
3. **Import into Vercel**: go to https://vercel.com/new and sign in with GitHub, then
   *Import* `muhammed-portfolio`. Vercel detects Vite automatically (build command
   `npm run build`, output `dist`, both also set in `vercel.json`). Click **Deploy**.
4. **Pick the URL**: in *Project → Settings → Domains*, edit the default domain to
   `muhammed-hussien.vercel.app` (or whatever is available).
5. **If the final URL differs** from `https://muhammed-hussien.vercel.app`, add an
   environment variable in *Settings → Environment Variables*:
   `VITE_SITE_URL = https://your-final-url` and redeploy. This fixes the canonical
   URL, social preview tags, sitemap and robots.txt. It is not a secret.
6. **Check public access**: open the URL in a private/incognito window and on your
   phone. In *Settings → Deployment Protection*, make sure **Vercel Authentication is
   disabled for Production** so visitors don't need a Vercel login.

### Publishing updates
Edit files → `npm run build` to check → then
```bash
git add .
git commit -m "Describe your change"
git push
```
Vercel redeploys automatically on every push to `main` (about a minute).

### Custom domain (optional, later)
*Project → Settings → Domains → Add*, then follow Vercel's DNS instructions and set
`VITE_SITE_URL` to the new domain.

## Privacy
No analytics, trackers, cookies or third-party requests: fonts are self-hosted.
There is no contact form. Visitors reach you through your links.
