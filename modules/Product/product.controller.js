const mongoose = require("mongoose");
const Product = require("./product.model");

exports.createProduct = async (req, res) => {
  try {
    const { name, brand, category, price, description, stock, rating } =
      req.body;

    if (!name || !price || !stock || !category || rating === undefined) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    let imagePaths = [];
    if (req.files && req.files.length > 0) {
      imagePaths = req.files.map((file) => `uploads/images/${file.filename}`);
    } else if (req.file) {
      imagePaths = [`uploads/images/${req.file.filename}`];
    }
    const product = await Product.create({
      name,
      brand,
      category,
      price: Number(price),
      stock: Number(stock),
      rating,
      description,
      images: imagePaths,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .lean()
      .populate("brand", "name country")
      .populate("category", "name");
    res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getOneProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("brand", "name country")
      .populate("category", "name")
      .lean();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, brand, category, price, description, stock, rating } =
      req.body;

    // Find the product first
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Update fields if they are provided in the request
    if (name) product.name = name;
    if (brand) product.brand = new mongoose.Types.ObjectId(brand);
    if (category) product.category = new mongoose.Types.ObjectId(category);
    if (price) product.price = Number(price);
    if (description) product.description = description;
    if (stock) product.stock = Number(stock);
    if (rating) product.rating = Math.min(5, Math.max(0, Number(rating)));

    // Handle image updates
    if (req.files && req.files.length > 0) {
      // If multiple images are uploaded, replace all existing images
      product.images = req.files.map((file) => `/images/${file.filename}`);
    } else if (req.file) {
      // If single image is uploaded, replace the first image
      if (product.images && product.images.length > 0) {
        product.images[0] = `/images/${req.file.filename}`;
      } else {
        product.images = [`/images/${req.file.filename}`];
      }
    }

    const updatedProduct = await product.save();

    // Populate the updated product with brand and category details
    const populatedProduct = await Product.findById(updatedProduct._id)
      .populate("brand", "name country")
      .populate("category", "name")
      .lean();

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: populatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
