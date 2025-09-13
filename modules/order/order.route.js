const { Router } = require("express");
const { createOrder, getOrder } = require("./order.controller");
const router = Router();

router.post("/", createOrder);
router.get("/:phone", getOrder);

module.exports = router;