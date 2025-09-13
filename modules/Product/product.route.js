const { Router } = require("express");
const {
  createProduct,
  getProducts,
  getOneProduct,
  updateProduct,
  deleteProduct,
} = require("./product.controller");

const router = Router();
const multerMiddleware = require("../../middlewares/upload.middleware");
router.post(
  "/",
  multerMiddleware.uploadSingle,
  createProduct
);

router.post(
  "/multiple",
  multerMiddleware.uploadMultiple,
  createProduct
);

// Get all products
router.get("/", getProducts);

// Get a single product
router.get("/:id", getOneProduct);

// Update a product with a single image
router.put(
  "/:id",
  multerMiddleware.uploadSingle,
  updateProduct
);

// Delete a product
router.delete("/:id", deleteProduct);

module.exports = router;
