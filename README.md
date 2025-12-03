# EthioMarket – Full‑Stack MVP

Simple full‑stack marketplace MVP built with:

- Node.js + Express
- MongoDB + Mongoose
- Vanilla HTML/CSS/JS (served from Express)

## Features

- List products from MongoDB
- Add products to cart on the client
- Place an order → stored in MongoDB
- Basic REST API:
  - `GET /api/products`
  - `GET /api/products/:id`
  - `POST /api/products` (simple seed/admin)
  - `POST /api/orders`
  - `GET /api/orders`
  - `GET /api/health`

## Getting Started

### 1. Clone / Download

```bash
git clone <your-repo-url> ethiomarket
cd ethiomarket
```

Or download the ZIP and extract it.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

Create a `.env` file in the project root:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/ethiomarket
```

Or use your MongoDB Atlas URI.

### 4. Run the app

Development with auto‑reload:

```bash
npm run dev
```

Production style:

```bash
npm start
```

Visit:

```text
http://localhost:3000
```

### 5. Seed some products

Use curl, Postman, or any REST client:

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Wireless Bluetooth Headphones",
    "description": "Noise-cancelling, over-ear, 30h battery",
    "priceUsd": 39.99,
    "source": "Amazon",
    "category": "electronics"
  }'
```

Add a few products so the UI has something to show.

## Deploying

You can deploy this to Render, Railway, or any Node host:

- Build command: `npm install`
- Start command: `npm start`
- Environment variables:
  - `MONGODB_URI`
  - `PORT` (host usually provides this)

The same codebase is both:

- API backend (`/api/*`)
- Frontend (`/` served from `public/`)

## Notes / TODO

- Exchange rate is hard‑coded in `routes/orders.js`
- No auth or admin panel yet
- Orders are simple; extend schema for shipping, payment ref, etc.
