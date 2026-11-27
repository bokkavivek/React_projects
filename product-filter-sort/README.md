# Product Filter & Sort

A beginner-friendly React + Vite implementation of the st. School Challenge 1.

## Run locally

1. Install Node.js (LTS).
2. Open this project folder in VS Code.
3. Open the terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Features

- Product cards with category, rupee-formatted price, and rating
- Case-insensitive product-name search
- Category options generated from the product data
- Price ascending, price descending, and rating descending sort
- Result count and empty state
- Average price of visible products
- Clear filters button
- Responsive layout

## Main files

- `src/challenges/products.js` — the starter product array
- `src/App.jsx` — React state, derived filtering/sorting, and UI
- `src/index.css` — responsive styling

## Important learning points

- `map()` builds category options and renders product cards.
- `filter()` applies search and category conditions.
- `[...filtered].sort()` sorts a copy, so the original array is not mutated.
- `reduce()` calculates the average price.
- `key={product.id}` gives each rendered card a stable key.
- Only the three control values are stored in state; the visible product list is derived from them.
