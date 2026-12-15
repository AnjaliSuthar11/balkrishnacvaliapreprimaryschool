# Shri Balkrishna C Valia Pre-Primary School – Next.js rebuild

Next.js 14 (App Router, JavaScript) + Tailwind CSS 3.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```
Needs Node 18.17+ and an internet connection (Google Fonts are fetched at build time,
and photos are loaded from the school's current website).

## Pages
/ · /about · /classes · /events · /parents-speak · /contact

## Fun bits
- Poppable balloons + tappable PLAY blocks in the hero
- Click sparkles anywhere on the site
- Flip cards (classes), event tabs and favourite chips (events)
- Photo gallery with lightbox (click, arrow keys, Esc)
- Auto-rotating parent reviews
- Admission enquiry form that opens WhatsApp with the details pre-filled

## Editing content
All text, image URLs, colours-per-card and reviews live in `lib/data.js`.
Brand colours and fonts are in `tailwind.config.js` and `app/layout.js`.
