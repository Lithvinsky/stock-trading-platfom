const router = require("express").Router();
const WatchlistController = require("../controllers/watchlist.controller");
const { auth } = require("../middleware/auth");

router.use(auth);
router.get("/", WatchlistController.get);
router.put("/", WatchlistController.update);
router.post("/symbols", WatchlistController.addSymbol);
router.delete("/symbols/:symbol", WatchlistController.removeSymbol);

module.exports = router;
