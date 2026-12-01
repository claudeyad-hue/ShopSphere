# ShopSphere

ShopSphere is a frontend-only e-commerce demo built as an AKTU B.Tech 3rd-semester mini project. It demonstrates multi-page HTML, responsive CSS, vanilla JavaScript, DOM rendering, form validation, and browser LocalStorage. It is a learning project, not a connected store.

## Features

- Responsive homepage, shared navigation and footer.
- 24 catalog products across Electronics, Fashion, Home & Living, Accessories, and Beauty.
- Product search, category and price filters, availability filter, and price/rating sorting.
- Product details, stock-aware quantities, quick add-to-bag, and wishlist controls.
- Persistent cart and wishlist with quantity, discount, shipping, and total calculations.
- Validated demo checkout with Cash on Delivery or a payment simulation. No payment credentials are requested or processed.
- Demo order confirmation and order history.
- Newsletter demo state stored in the browser; no email is sent.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Browser LocalStorage
- Google Fonts and Unsplash images (external visual assets)

There is no backend, framework, package manager, database, build command, or install step.

## Project structure

```text
ShopSphere/
├── index.html
├── products.html
├── product-details.html
├── cart.html
├── checkout.html
├── wishlist.html
├── orders.html
├── css/
│   └── style.css
├── js/
│   ├── products.js
│   ├── storage.js
│   ├── app.js
│   ├── home.js
│   ├── listing.js
│   ├── details.js
│   ├── cart.js
│   ├── wishlist.js
│   ├── checkout.js
│   └── orders.js
├── .gitignore
└── README.md
```

## Run locally

Open this folder in VS Code and use **Open with Live Server** on the root `index.html`. The site can also be served by any static HTTP server. Product photos and fonts need an internet connection; the page structure and local demo flows run in the browser.

## GitHub

Create an empty repository in your GitHub account, then connect this project directory to that repository. Do not select options that create a README or license remotely because this project already has its own README. Keep `.env` files, credentials, and private data out of commits.

## Vercel static hosting

Import the GitHub repository into Vercel and use these settings:

| Setting | Value |
| --- | --- |
| Framework Preset | Other |
| Root Directory | `./` |
| Build Command | Leave empty |
| Output Directory | `./` |
| Install Command | Leave empty |

`index.html` is in the project root, so Vercel can serve the site as static files without a build step. The project does not need a `vercel.json` file for this layout.

## LocalStorage and privacy

The helper in `js/storage.js` stores namespaced JSON values for cart, wishlist, order history, demo delivery profile, and newsletter state. This data stays in the current browser profile and origin. A production Vercel domain has a separate LocalStorage area from localhost or Live Server, so demo data does not automatically transfer between them.

LocalStorage is editable by the user and is not secure authentication or server-side protection. Do not use real payment credentials or sensitive personal information in this demo. Checkout is simulated and does not contact a payment service.

## Limitations and future work

- Orders, inventory, fulfillment, customer profiles, and newsletter signups are demonstrations stored in the browser; there is no backend or real account system.
- Order statuses do not progress through a delivery workflow, and product details currently show one image per item.
- Images and fonts load from external services and may not appear offline.
- A real store would need a secure backend, server-validated inventory and prices, authenticated accounts, and a provider-hosted payment flow.
