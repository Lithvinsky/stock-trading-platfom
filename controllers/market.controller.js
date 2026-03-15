const marketData = require("../services/marketData.service");

exports.quote = async (req, res) => {
  try {
    const symbol = req.query.symbol || req.params.symbol;
    if (!symbol) return res.status(400).json({ error: "symbol required" });
    const data = await marketData.fetchQuote(symbol);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message || "Failed to fetch quote" });
  }
};

exports.profile = async (req, res) => {
  try {
    const symbol = req.query.symbol || req.params.symbol;
    if (!symbol) return res.status(400).json({ error: "symbol required" });
    const data = await marketData.fetchCompanyProfile(symbol);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message || "Failed to fetch profile" });
  }
};

exports.search = async (req, res) => {
  try {
    const q = req.query.q || req.query.query;
    if (!q) return res.status(400).json({ error: "q or query required" });
    const data = await marketData.fetchSymbolSearch(q);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message || "Search failed" });
  }
};

exports.candle = async (req, res) => {
  try {
    const { symbol, resolution, from, to } = req.query;
    if (!symbol || !from || !to) return res.status(400).json({ error: "symbol, from, to required" });
    const data = await marketData.fetchCandle(
      symbol,
      resolution || "D",
      parseInt(from, 10),
      parseInt(to, 10)
    );
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message || "Failed to fetch candle" });
  }
};

exports.news = async (req, res) => {
  try {
    const category = req.query.category || "general";
    const data = await marketData.fetchMarketNews(category);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message || "Failed to fetch news" });
  }
};

exports.companyNews = async (req, res) => {
  try {
    const symbol = req.query.symbol || req.params.symbol;
    if (!symbol) return res.status(400).json({ error: "symbol required" });
    const from = req.query.from;
    const to = req.query.to;
    const data = await marketData.fetchCompanyNews(symbol, from, to);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message || "Failed to fetch company news" });
  }
};
