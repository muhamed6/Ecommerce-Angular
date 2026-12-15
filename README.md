# Ecommerce Angular

An Angular storefront with product and category browsing, product detail pages, and account registration and login flows.

## Features

- Product and category data loaded from the configured API.
- Homepage product cards and category carousels.
- Product detail route at `/details/:id`.
- Registration and authentication routes protected by route guards.
- Responsive storefront layout and shared navigation.

## Requirements

- Node.js and npm
- Angular CLI compatible with the version in `package.json`

## Run locally

Install dependencies and start the Angular development server:

```bash
npm install
npm start
```

Then open `http://localhost:4200/` in your browser.

## Build

```bash
npm run build
```

## Tests

```bash
npm test
```

The app reads its API base URL from `src/app/core/environments/environment.ts`.
