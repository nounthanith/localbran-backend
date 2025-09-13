const { Router } = require("express");
const { createCategory, getCategory, getOneCategory, updateCategory, deleteCategory } = require("./category.controller");
const router = Router();

router.post("/", createCategory);
router.get("/", getCategory);
router.get("/:id", getOneCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

module.exports = router;
