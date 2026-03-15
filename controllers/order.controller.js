const Order = require("../models/order");

exports.create = async (req, res) => {
  const { symbol, side, type, quantity, price } = req.body;
  if (!symbol || !side || !type || !quantity || quantity <= 0)
    return res.status(400).json({ error: "symbol, side, type and positive quantity required" });
  if (type === "limit" && (!price || price <= 0))
    return res.status(400).json({ error: "Price required for limit orders" });
  const order = await Order.create({
    user: req.user.id,
    symbol: symbol.toUpperCase(),
    side,
    type,
    quantity,
    price: type === "limit" ? price : null,
  });
  res.status(201).json(order);
};

exports.list = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
};

exports.cancel = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order || order.user.toString() !== req.user.id)
    return res.status(404).json({ error: "Order not found" });
  if (order.status !== "open") return res.status(400).json({ error: "Order cannot be cancelled" });
  order.status = "cancelled";
  await order.save();
  res.json(order);
};
