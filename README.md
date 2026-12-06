# MPA Cuisine Wonders

A single-page site for a Chennai restaurant serving street-food classics — Burmese-style
Atho, Egg Bhejo, Kothu Parotta, Chicken 65 — alongside biryani, filter coffee and a few
Chettinad mains.

Built with plain HTML, CSS and JavaScript. No framework, no build step, no backend:
the menu, the takeaway order and the table booking all run in the browser and persist in
`localStorage`.

## What it does

- **Menu** — 14 dishes with price, veg/non-veg marking and a description, filtered by
  category (street food, starters, mains, desserts, drinks) and searchable by name.
- **Takeaway order** — add dishes, change quantities, see the running total, then place the
  order and get a reference code. The order survives a page reload.
- **Table booking** — name, phone (validated as an Indian mobile number), date (today to 90
  days ahead), time slot, party size and notes, with inline error messages and a confirmation
  panel showing the reference.
- **Accessible by default** — skip link, semantic landmarks, labelled controls, live regions
  for menu/cart/booking updates, `aria-expanded` on the mobile menu, visible focus rings and
  `prefers-reduced-motion` support.
- **Responsive** — one layout from 360 px phones to wide desktop.

## Run it locally

Any static file server works:

```bash
python3 -m http.server 5173
# then open http://localhost:5173
```

Opening `index.html` directly in a browser also works.

## Project structure

```
.
├── index.html              # the whole page
├── assets/
│   ├── css/
│   │   ├── base.css        # design tokens, reset, layout, header, hero, footer
│   │   ├── components.css  # buttons, cards, menu, cart drawer, forms
│   │   └── responsive.css  # breakpoints
│   ├── js/
│   │   ├── menu-data.js    # dish list — edit prices and dishes here
│   │   ├── store.js        # localStorage wrapper, price formatting, toast
│   │   ├── menu.js         # renders the menu, filters and search
│   │   ├── cart.js         # takeaway cart and drawer
│   │   ├── booking.js      # booking validation and confirmation
│   │   └── main.js         # navigation and scroll state
│   └── images/
├── netlify.toml            # publish config + cache headers
└── README.md
```

## Editing the menu

Everything about a dish lives in `assets/js/menu-data.js`:

```js
{
  id: 'atho',
  name: 'Atho',
  price: 120,
  category: 'street',   // street | starters | mains | desserts | drinks
  veg: false,
  description: '…',
  image: 'assets/images/food1.png',
  imageAlt: 'A bowl of Atho noodles with lime and coriander'
}
```

The grid, filters, search and cart all read from that array — no other file needs to change.

## Deploying

Drag the folder onto [Netlify Drop](https://app.netlify.com/drop), or connect the repository
and let Netlify read `netlify.toml`. Any static host (GitHub Pages, Vercel, Cloudflare Pages)
works the same way.

## Data and privacy

Nothing leaves the browser. Orders and bookings are stored in `localStorage` under the
`mpa:` prefix (`mpa:cart`, `mpa:orders`, `mpa:bookings`) and are never sent anywhere.
"Place takeaway order" and "Confirm reservation" are front-end confirmations only; a real
deployment would replace them with API calls.

## Tech

HTML5 · CSS3 (custom properties, grid, flexbox) · vanilla JavaScript (ES2017, no dependencies)
· Rubik and Monoton from Google Fonts.
