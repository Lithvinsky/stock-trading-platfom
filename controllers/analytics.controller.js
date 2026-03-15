const Portfolio = require("../models/Portfolio");
const Trade = require("../models/Trade");
const marketData = require("../services/marketData.service");

exports.portfolioSummary = async (req, res) => {
  let portfolio = await Portfolio.findOne({ user: req.user.id });
  if (!portfolio) portfolio = await Portfolio.create({ user: req.user.id });
  const holdings = portfolio.holdings || [];
  let totalEquity = portfolio.cashBalance || 0;
  const positions = [];
  for (const h of holdings) {
    try {
      const quote = await marketData.fetchQuote(h.symbol);
      const currentPrice = quote.c != null ? quote.c : h.averageCost;
      const value = (h.quantity || 0) * currentPrice;
      totalEquity += value;
      positions.push({ symbol: h.symbol, quantity: h.quantity, averageCost: h.averageCost, currentPrice, value, pnl: value - (h.quantity || 0) * (h.averageCost || 0) });
    } catch (_) {
      const value = (h.quantity || 0) * (h.averageCost || 0);
      totalEquity += value;
      positions.push({ symbol: h.symbol, quantity: h.quantity, averageCost: h.averageCost, currentPrice: null, value, pnl: null });
    }
  }
  res.json({ cashBalance: portfolio.cashBalance, totalEquity, positions, currency: portfolio.currency });
};

exports.tradeHistory = async (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 50;
  const trades = await Trade.find({ user: req.user.id }).sort({ executedAt: -1 }).limit(limit);
  res.json(trades);
};
