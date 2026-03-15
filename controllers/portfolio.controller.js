const Portfolio = require("../models/Portfolio");

exports.get = async (req, res) => {
  let portfolio = await Portfolio.findOne({ user: req.user.id });
  if (!portfolio) portfolio = await Portfolio.create({ user: req.user.id });
  res.json(portfolio);
};

exports.deposit = async (req, res) => {
  const { amount } = req.body;
  if (!amount || amount <= 0) return res.status(400).json({ error: "Invalid amount" });
  let portfolio = await Portfolio.findOne({ user: req.user.id });
  if (!portfolio) portfolio = await Portfolio.create({ user: req.user.id });
  portfolio.cashBalance += amount;
  await portfolio.save();
  res.json(portfolio);
};

exports.withdraw = async (req, res) => {
  const { amount } = req.body;
  if (!amount || amount <= 0) return res.status(400).json({ error: "Invalid amount" });
  let portfolio = await Portfolio.findOne({ user: req.user.id });
  if (!portfolio) portfolio = await Portfolio.create({ user: req.user.id });
  if (portfolio.cashBalance < amount)
    return res.status(400).json({ error: "Insufficient funds" });
  portfolio.cashBalance -= amount;
  await portfolio.save();
  res.json(portfolio);
};
