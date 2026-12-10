# Saloon Spa Website (Glow Luxe Salon & Spa)

Next.js 16 (App Router) · **plain JavaScript** · **Tailwind CSS 4**

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Folder structure

```
public/images/         photos
src/app/               pages (App Router): each folder = a URL
  layout.js            fonts, page title, wraps every page
  page.js              home page  "/"
  globals.css          Tailwind + Glow Luxe theme (colours, fonts)
src/components/home/   home page sections
```

## Styling

Use Tailwind classes in `className`. The Glow Luxe colours (PRD §14) are set in
`src/app/globals.css` and work as normal Tailwind classes:

| Colour      | Classes                          |
| ----------- | -------------------------------- |
| plum        | `bg-plum`, `text-plum`           |
| rose-deep   | `bg-rose-deep`, `text-rose-deep` |
| rose        | `text-rose`                      |
| gold        | `text-gold`, `text-gold-text`    |
| cream/blush | `bg-cream`, `bg-blush`           |
| sage        | `bg-sage`                        |
| text        | `text-ink`, `text-muted`         |
| borders     | `border-line`                    |

Fonts: `font-display` (Playfair Display, headings) and `font-body` (Plus Jakarta Sans).
Page width: `className="page-container"`.

## Team workflow

1. `git checkout main && git pull`
2. `git checkout -b <your-name>-<task>`
3. Work, then `git add` → `git commit` → `git push -u origin <branch>`
4. Open a pull request into `main`
