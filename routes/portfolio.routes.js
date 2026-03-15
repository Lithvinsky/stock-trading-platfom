const router = require("express").Router();
const PortfolioController = require("../controllers/portfolio.controller");
const { auth } = require("../middleware/auth");

router.use(auth);
router.get("/", PortfolioController.get);
router.post("/deposit", PortfolioController.deposit);
router.post("/withdraw", PortfolioController.withdraw);

module.exports = router;
