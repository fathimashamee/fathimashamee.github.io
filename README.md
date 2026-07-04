# shameeha.dev — Professional Website of Fathima Shameeha

> **This is not just a portfolio.** It is the official professional website of
> M.S.M. Fathima Shameeha — software engineer, AI/ML developer, and published
> researcher. Today it serves recruiters, research collaborators, and freelance
> clients. Over time it will grow into her official home for research blogs,
> published works, and professional services. Every architectural decision below
> exists to make that growth cheap: **expandable, never completely changeable.**

---

## Current structure

```
/
├── index.html               ← all page markup (Home · About · Skills · Projects · Research · Contact)
├── Fathima_Shameeha_CV.pdf  ← place the CV PDF here (Download buttons link to it)
├── css/
│   └── style.css            ← entire theme; colors live in :root CSS variables at the top
├── js/
│   ├── main.js              ← page routing, typewriter, starfield (nebula transition preserved but disabled)
│   ├── chatbot-rules.js     ← ★ Astro-Shameeha's knowledge base — edit THIS to change answers
│   └── chatbot.js           ← chat widget logic (rarely needs changes)
├── data/                    ← reserved for future JSON/markdown content (blog posts, works)
└── README.md
```

## Deploy now (GitHub Pages — free)

1. Create a GitHub repository (e.g. `shameeha-website` or `fathimashamee.github.io`).
2. Push all files, keeping this exact folder layout.
3. Add `Fathima_Shameeha_CV.pdf` to the repository root.
4. Repo → Settings → Pages → *Deploy from a branch* → `main` → `/ (root)` → Save.
5. Your site is live at `https://<username>.github.io/<repo>/` within minutes.
6. Put that URL on the CV header, LinkedIn, GitHub profile, and email signature.

**Custom domain (recommended once serious):** buy a domain (e.g. a `.dev` or `.lk`),
add it under Settings → Pages → Custom domain, and set the DNS records your registrar
shows. GitHub provides free HTTPS. A personal domain future-proofs every link you
ever share — the site behind it can change forever; the address never does.

## Run locally

Open `index.html` directly, or serve properly with:
`python -m http.server` → http://localhost:8000

## How to extend (quick reference)

| Add…                    | How                                                                     |
|-------------------------|-------------------------------------------------------------------------|
| A chatbot answer        | One `{k:[...], r:"..."}` object in `js/chatbot-rules.js`. First match wins — put specific rules above general ones. |
| A project card          | Copy a `.proj` div in `index.html` (Projects section).                  |
| A new page              | 1) `<section class="page" id="blog">` in index.html · 2) nav link with `data-page="blog"` · 3) add `'blog'` to the `pages` array in `js/main.js`. |
| A new color theme       | Edit the `:root` CSS variables at the top of `css/style.css`.           |

## Growth roadmap (the professional-website plan)

**Phase 1 — now (static, free, zero backend)**
- Deploy as-is. Everything on the site works with no server.

**Phase 2 — content platform (still static, still free)**
- **Research blog:** store posts as markdown/JSON files in `data/posts/`; add a Blog
  page with a small loader script that lists and renders them. Adding a post = adding a file.
- **Works/Publications page:** a `data/works.json` listing papers, talks, and projects,
  rendered into cards — one JSON entry per new work.
- **"What's new" section:** a static JSON file the homepage reads — cheap notifications
  without any backend.

**Phase 3 — interactive services (needs external services, not a rewrite)**
- **Client/service-request form:** Formspree free tier — a plain HTML form, no server.
- **Real AI chatbot:** a serverless function (Vercel/Netlify) that holds the API key and
  proxies to the model. **Never put an API key in client-side JS.**
- **Real push notifications / comments / guestbook:** need storage (e.g. Supabase free
  tier) — bolt-ons to the static site, chosen per feature.

**Phase 4 — only if the site becomes a large multi-section platform**
- Migrate to Next.js (React knowledge transfers directly). By then, real usage will
  have shown which features earned that complexity.

## Design decisions worth remembering

- **Nebula page transition** exists in `js/main.js` behind `ENABLE_NEBULA = false` —
  built, evaluated, and disabled deliberately: a 1-second effect on every navigation
  taxes visitors who click through quickly. Flip the flag to re-enable.
- **Astro-Shameeha** is fully client-side and honest by design: it never claims to be
  AI, deflects personal questions gracefully, and routes all three audiences
  (recruiters, researchers, clients) to email.
- `prefers-reduced-motion` is respected everywhere; responsive breakpoint at 900px.
- Everything stated on the site is true and interview-defensible. Keep it that way —
  it is the site's real differentiator.

---

Designed and built by **Fathima Shameeha** · Every star drawn live in the browser.
