const Category = require("./category.model");

exports.createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name)
      res.status(400).json({ status: false, message: "Name is required" });

    const category = new Category({ name, description });
    const doc = await category.save();

    res.status(201).json({
      status: true,
      message: "Category created successfully",
      data: doc,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

exports.getCategory = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({
      status: true,
      message: "Categories fetched successfully",
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

exports.getOneCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);

    if (!category)
      return res
        .status(404)
        .json({ status: false, message: "Category not found" });

    res.status(200).json({
      status: true,
      message: "Category fetched successfully",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const category = await Category.findById(id);

    if (!category)
      return res
        .status(404)
        .json({ status: false, message: "Category not found" });

    category.name = name;
    category.description = description;

    const doc = await category.save();
    res.status(200).json({
      status: true,
      message: "Category updated successfully",
      data: doc,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id);

    if (!category)
      return res
        .status(404)
        .json({ status: false, message: "Category not found" });

    await category.deleteOne();
    res
      .status(200)
      .json({ status: true, message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};
