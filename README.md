# DORA

AI-powered stock prediction and analysis platform for S&P 100 companies.

LightGBM predictions · SHAP explainability · Multi-source sentiment · Groq AI narratives · TradingView charts.

## Features

- ML price forecasts (1-day, 7-day, 30-day) with confidence scores
- AI Market Intelligence with key drivers, news impact, and bottom line
- Technical indicators (RSI, MACD, Bollinger Bands, moving averages)
- Real-time quotes and news sentiment
- Watchlist with live updates
- Sankey financial-flow visualizations

## Tech Stack

- **Frontend:** Next.js 15, React, TypeScript, Tailwind, TradingView
- **Backend:** Node.js, Express, MongoDB
- **ML/AI:** Python, FastAPI, LightGBM, Groq (Llama), FinBERT/VADER sentiment
- **Data:** yfinance, Finnhub, RSS feeds

## Quick Start

### Backend
```
cd backend
npm install
# create backend/.env with FINNHUB_API_KEY, MONGODB_URI, JWT_SECRET_KEY
node src/server.js
```

### Frontend
```
npm install
npm run dev
```
Open http://localhost:3000

### ML backend (optional, for AI predictions/explanations)
```
pip install -r ml_backend/requirements-prod.txt
# create ml_backend/.env with GROQ_API_KEY, MONGODB_URI
python -m ml_backend.main
# populate data:
python -m ml_backend.scripts.run_pipeline --tickers AAPL MSFT
python -m ml_backend.scripts.generate_explanations --tickers AAPL MSFT
```

## License

AGPL-3.0
