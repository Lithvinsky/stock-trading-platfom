const router = require("express").Router();
const AnalyticsController = require("../controllers/analytics.controller");
const { auth } = require("../middleware/auth");

router.use(auth);
router.get("/portfolio-summary", AnalyticsController.portfolioSummary);
router.get("/trade-history", AnalyticsController.tradeHistory);

module.exports = router;
