const router = require("express").Router();
const MarketController = require("../controllers/market.controller");

router.get("/quote/:symbol", MarketController.quote);
router.get("/quote", MarketController.quote);
router.get("/profile/:symbol", MarketController.profile);
router.get("/profile", MarketController.profile);
router.get("/search", MarketController.search);
router.get("/candle", MarketController.candle);
router.get("/news", MarketController.news);
router.get("/company-news/:symbol", MarketController.companyNews);
router.get("/company-news", MarketController.companyNews);

module.exports = router;
