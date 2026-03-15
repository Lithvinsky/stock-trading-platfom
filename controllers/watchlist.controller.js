const Watchlist = require("../models/Watchlist");

exports.get = async (req, res) => {
  let list = await Watchlist.findOne({ user: req.user.id });
  if (!list) list = await Watchlist.create({ user: req.user.id, symbols: [] });
  res.json(list);
};

exports.update = async (req, res) => {
  const { symbols, name } = req.body;
  let list = await Watchlist.findOne({ user: req.user.id });
  if (!list) list = await Watchlist.create({ user: req.user.id, symbols: [] });
  if (Array.isArray(symbols)) list.symbols = symbols.map((s) => String(s).toUpperCase());
  if (name != null) list.name = name;
  await list.save();
  res.json(list);
};

exports.addSymbol = async (req, res) => {
  const symbol = (req.body.symbol || req.params.symbol || "").toUpperCase();
  if (!symbol) return res.status(400).json({ error: "symbol required" });
  let list = await Watchlist.findOne({ user: req.user.id });
  if (!list) list = await Watchlist.create({ user: req.user.id, symbols: [] });
  if (!list.symbols.includes(symbol)) list.symbols.push(symbol);
  await list.save();
  res.json(list);
};

exports.removeSymbol = async (req, res) => {
  const symbol = (req.params.symbol || "").toUpperCase();
  if (!symbol) return res.status(400).json({ error: "symbol required" });
  let list = await Watchlist.findOne({ user: req.user.id });
  if (!list) return res.status(404).json({ error: "Watchlist not found" });
  list.symbols = list.symbols.filter((s) => s !== symbol);
  await list.save();
  res.json(list);
};
