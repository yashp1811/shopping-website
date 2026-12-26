# Shopping Website

A minimal storefront: an Express server exposes a product API, and a vanilla JavaScript page renders the products and a shopping cart with a running total.

## Tech stack

Node.js, Express, HTML/CSS/JavaScript, with an optional MongoDB data module

## Getting started

```bash
git clone https://github.com/yashp1811/shopping-website.git
cd shopping-website
npm install
npm start
```

Open <http://localhost:3000>. Set `PORT` to use a different port.

## Project structure

```
frontend/      Page, styles and cart logic
server.js      Static file server and GET /api/products
mongodb.js     MongoDB helpers for listing and inserting products
```

## Current scope

- Products come from a sample list in `server.js`. The helpers in `mongodb.js` are not connected to the API yet.
- The cart lives in the page, so it resets on refresh. There is no checkout.

## License

[MIT](LICENSE)
