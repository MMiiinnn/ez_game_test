# Pages & Co.

An independent bookshop UI — a multi-page storefront built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools, no dependencies.

---

## Overview

Pages & Co. is a front-end prototype for an online bookshop. It covers the full browsing-to-checkout flow: discovering books on the homepage, filtering by genre, viewing individual titles, and managing a shopping bag.

The project was built to a provided design spec and runs entirely in the browser from static files.

---

## Pages

| File | Route | Description |
|---|---|---|
| `index.html` | `/` | Homepage with hero carousel, genre grid, featured books, promotions, and new arrivals |
| `books.html` | `/books.html` | Full catalogue with genre filter, keyword search, and sort controls |
| `book-detail.html` | `/book-detail.html?id=` | Individual book page with sticky cover, metadata, add-to-bag, and related titles |
| `bag.html` | `/bag.html` | Shopping bag with quantity controls, live subtotal, and order summary |

---

## Project Structure

```
pages-and-co/
├── index.html
├── books.html
├── book-detail.html
├── bag.html
│
├── css/
│   ├── reset.css        # Box-sizing, margin/padding normalisation
│   ├── variables.css    # Design tokens — colours, spacing, typography, shadows
│   ├── components.css   # Shared UI components: navbar, book card, footer, modal
│   ├── home.css         # Homepage-specific styles: carousel, genre grid, promo banner
│   ├── books.css        # Catalogue page: filter bar, books grid
│   ├── detail.css       # Book detail page: two-column hero, metadata grid
│   └── bag.css          # Bag page: item rows, quantity controls, order summary
│
└── js/
    ├── data.js          # Book catalogue data and query helpers (api.*)
    ├── main.js          # Shared card renderer, homepage section hydration
    ├── carousel.js      # Hero carousel: autoplay, indicators, keyboard-safe pause
    ├── filter.js        # Catalogue filtering, sorting, URL state via pushState
    ├── cart.js          # Cart logic with localStorage persistence and toast feedback
    └── modal.js         # Login dialog with light-dismiss fallback
```

---

## Features

- **Zero dependencies** — no React, no Tailwind, no bundler. Opens directly in a browser.
- **Persistent cart** — bag state survives page refreshes via `localStorage`.
- **URL-driven filtering** — genre and sort selections are reflected in the URL, making pages shareable and back-navigable.
- **Sticky book cover** — on the detail page the cover stays in view as the user scrolls through the description and metadata.
- **Accessible dialog** — uses the native `<dialog>` element with a `closedby` attribute and a manual backdrop-click fallback for older browsers.
- **Toast notifications** — non-blocking feedback when items are added to the bag.
- **Responsive layout** — grid columns collapse at 1024 px and 768 px breakpoints.

---

## Getting Started

No installation required. Open `index.html` directly in any modern browser.

---

## Design Tokens

All visual constants live in `css/variables.css` and are exposed as CSS custom properties.

| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#f5f0e8` | Page background |
| `--color-accent` | `#8b3a2b` | Buttons, prices, links |
| `--color-primary` | `#3d5c41` | Promo banner, slide backgrounds |
| `--color-gold` | `#c9922a` | Bestseller badge, bag count |
| `--color-dark` | `#2a2522` | Footer, navbar bag button |
| `--font-serif` | Playfair Display | Headings |
| `--font-sans` | Inter | Body text, UI labels |

---

## Data Layer

All book data is defined in `js/data.js` as a plain array. The `api` object exposes the following helpers:

```js
api.getAllBooks()           // returns all 14 books
api.getBookById(id)         // returns a single book by string ID
api.getBooksByGenre(genre)  // 'All' returns everything
api.getBestsellers()        // books with 'bestseller' badge
api.getNewArrivals()        // books with 'new' badge
api.getFeatured()           // first 5 books (homepage featured section)
```

To add a book, append an entry to the `books` array in `data.js`. The catalogue, filters, and genre counts update automatically.

---

## Browser Support

Targets modern evergreen browsers. The `<dialog>` light-dismiss fallback ensures compatibility with browsers that do not yet support the `closedby` attribute.
