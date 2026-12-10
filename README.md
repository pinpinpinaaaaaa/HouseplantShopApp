# Paradise Nursery

*Where Green Meets Serenity.* A houseplant shop built with React and Redux Toolkit.

![React 18](https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white)
![Redux Toolkit 2](https://img.shields.io/badge/Redux_Toolkit-2-764abc?logo=redux&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages&logoColor=white)

**Live demo:** [LIVE_DEMO_URL](https://pinpinpinaaaaaa.github.io/HouseplantShopApp/)

## Screenshots

| Landing | Plants |
|---|---|
| ![Landing page with the shop name, description and Get Started button](docs/screenshots/landing.png) | ![Plants page with search, filters and plant cards](docs/screenshots/plants.png) |

| Plant detail | Cart |
|---|---|
| ![Peace Lily page with photo, price and care guide](docs/screenshots/detail.png) | ![Cart with two plants and the total](docs/screenshots/cart.png) |

| Checkout | Dark mode |
|---|---|
| ![Checkout form and order summary](docs/screenshots/checkout.png) | ![Plants page in dark mode](docs/screenshots/dark.png) |

<img src="docs/screenshots/mobile.png" alt="Plants page on a phone" width="260">

## Features

| Page | Route | What you can do |
|---|---|---|
| Landing | `/` | Read about the shop and press Get Started |
| About | `/about` | Read the company description |
| Plants | `/plants` | Browse 24 plants in 4 categories. Search by name, filter by category, sort by price or name |
| Plant detail | `/plants/:id` | See a larger photo and care guide (light, water, difficulty, pet-friendly) |
| Wishlist | `/wishlist` | See the plants you saved with the heart button |
| Cart | `/cart` | Change quantities, delete plants, see subtotals and the total |
| Checkout | `/checkout` | Fill in a validated form and review the order. No real payment is taken |
| Order confirmed | `/order-confirmed` | Get an order number. The cart is emptied |
| Not found | any other | Get a link back to the plants |

On every page except the landing page, the navbar shows the cart count and a dark mode button. Add to Cart turns off once a plant is in the cart. Small messages confirm cart and wishlist changes.

## Tech stack

- [React 18](https://react.dev) for the UI
- [Redux Toolkit](https://redux-toolkit.js.org) and React Redux for shared state
- [React Router 7](https://reactrouter.com) (`HashRouter`) for pages
- [Vite 8](https://vite.dev) for development and builds
- Plain CSS with CSS variables
- ESLint with the React and React Hooks rules

## Folder structure

```
├── docs/screenshots/       README images
├── public/                 logo and fallback plant image
└── src/
    ├── App.jsx             landing page and routes
    ├── AboutUs.jsx         company description
    ├── ProductList.jsx     plant listing and navbar
    ├── CartItem.jsx        cart page
    ├── CartSlice.jsx       cart: addItem, removeItem, updateQuantity, clearCart, selectors
    ├── WishlistSlice.js    wishlist state
    ├── ToastSlice.js       confirmation messages
    ├── store.js            Redux store and saving to localStorage
    ├── index.css           design tokens, dark mode and shared styles
    ├── components/         shared pieces, such as PlantCard and Layout
    ├── data/plants.js      all 24 plants
    ├── pages/              detail, wishlist, checkout, confirmation, 404
    └── utils/              formatting, storage, theme and page title
```

## How state works

1. Components dispatch actions, such as `addItem(plant)`, and read state with selectors.
2. `store.js` watches the store. When the cart or wishlist changes, it saves it to localStorage.
3. On startup, `store.js` loads the saved data. It ignores bad JSON, unknown plants and invalid quantities.

Only plant ids and quantities are saved. Names and prices always come from `data/plants.js`. Search, filter and sort settings live in the URL, so the Back button keeps them.

## Getting started

You need Node.js 20.19 or newer in the 20.x line, or 22.12 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with ESLint |
| `npm run deploy` | Build and publish to GitHub Pages |

## Accessibility

- Text contrast is at least 4.5:1 in light and dark mode.
- Every page has one `<h1>` and a `<main>`, and focus moves to the content when the page changes.
- Everything works with a keyboard, with visible focus and a skip button.
- Cart changes and messages are announced to screen readers.
- Form errors are linked to their fields, and focus moves to the first one.
- Animations turn off for visitors who prefer reduced motion.

## Roadmap

- Automated tests
- Plant photos hosted with the app
- Order history
- A real payment provider and backend

## Credits

- Photos from [Pixabay](https://pixabay.com) and [Unsplash](https://unsplash.com).
- Final project for Coursera's "Developing Front-End Apps with React".

## License

[MIT](LICENSE)
