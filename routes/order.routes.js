const router = require("express").Router();
const OrderController = require("../controllers/order.controller");
const { auth } = require("../middleware/auth");

router.use(auth);
router.get("/", OrderController.list);
router.post("/", OrderController.create);
router.post("/:id/cancel", OrderController.cancel);

module.exports = router;
