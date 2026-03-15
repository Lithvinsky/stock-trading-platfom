# Stock Trading Platform — Backend

Node.js + Express + MongoDB backend for an online stock trading platform. Market data is fetched with **axios** from **Finnhub** only.

**Repository:** [github.com/Lithvinsky/stock-trading-platfom](https://github.com/Lithvinsky/stock-trading-platfom)

## Stack

- **Node.js** — runtime  
- **Express.js** — API server  
- **MongoDB** + **Mongoose** — database and ODM  
- **axios** — HTTP client for Finnhub API  
- **bcrypt** — password hashing  
- **jsonwebtoken** — JWT auth  

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy env example and set variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env`:
   - `PORT` — server port (default 3000)
   - `MONGODB_URI` — MongoDB connection string
   - `JWT_SECRET` — secret for signing JWTs
   - `FINNHUB_API_KEY` — API key from [Finnhub](https://finnhub.io/register)

3. Start the server:
   ```bash
   npm start
   ```

## API Overview

Base URL: `http://localhost:3000/api`

### Public

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| POST | `/auth/register` | Register (name, email, password, optional role) |
| POST | `/auth/login` | Login (email, password) → returns `token` |
| GET | `/market/quote?symbol=AAPL` | Real-time quote (Finnhub) |
| GET | `/market/profile?symbol=AAPL` | Company profile (Finnhub) |
| GET | `/market/search?q=apple` | Symbol search (Finnhub) |
| GET | `/market/candle?symbol=AAPL&from=&to=&resolution=D` | OHLC candles (Finnhub) |
| GET | `/market/news?category=general` | Market news (Finnhub) |
| GET | `/market/company-news?symbol=AAPL` | Company news (Finnhub) |

### Protected (send `Authorization: Bearer <token>`)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/portfolio` | Get portfolio (cash + holdings) |
| POST | `/portfolio/deposit` | Deposit cash (body: `{ amount }`) |
| POST | `/portfolio/withdraw` | Withdraw cash (body: `{ amount }`) |
| GET | `/orders` | List user orders |
| POST | `/orders` | Create order (symbol, side, type, quantity, price for limit) |
| POST | `/orders/:id/cancel` | Cancel open order |
| GET | `/trades` | List user trades |
| GET | `/analytics/portfolio-summary` | Portfolio summary with live prices |
| GET | `/analytics/trade-history` | Trade history |
| GET | `/watchlist` | Get watchlist |
| PUT | `/watchlist` | Update watchlist (symbols, name) |
| POST | `/watchlist/symbols` | Add symbol (body: `{ symbol }`) |
| DELETE | `/watchlist/symbols/:symbol` | Remove symbol |

## Market data (Finnhub)

All market data is fetched with **axios** from Finnhub:

- Quote, company profile, symbol search  
- Candles (OHLC)  
- General and company news  

Set `FINNHUB_API_KEY` in `.env`. Get a free key at [finnhub.io](https://finnhub.io/register).
