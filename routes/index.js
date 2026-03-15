const router = require("express").Router();

const authRoutes = require("./auth.routes");
const portfolioRoutes = require("./portfolio.routes");
const orderRoutes = require("./order.routes");
const tradeRoutes = require("./trade.routes");
const marketRoutes = require("./market.routes");
const analyticsRoutes = require("./analytics.routes");
const watchlistRoutes = require("./watchlist.routes");

router.get("/health", (req, res) =>
  res.json({ status: "ok", timestamp: new Date().toISOString() })
);

router.use("/auth", authRoutes);
router.use("/portfolio", portfolioRoutes);
router.use("/orders", orderRoutes);
router.use("/trades", tradeRoutes);
router.use("/market", marketRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/watchlist", watchlistRoutes);

module.exports = router;
