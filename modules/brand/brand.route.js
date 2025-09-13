const { Router } = require("express");
const { createBrand, getBrand, getOneBrand, updateBrand, deleteBrand } = require("./brand.controller");
const router = Router();

router.post("/", createBrand);
router.get("/", getBrand);
router.get("/:id", getOneBrand);
router.put("/:id", updateBrand);
router.delete("/:id", deleteBrand);

module.exports = router;
