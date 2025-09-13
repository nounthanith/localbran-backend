const Brand = require("./brand.model");

exports.createBrand = async (req, res) => {
  try {
    const { name, country, description } = req.body;

    if (!name || !country)
      res
        .status(400)
        .json({ status: false, message: "Name and country are required" });

    const brand = new Brand({ name, country, description });
    const doc = await brand.save();

    res.status(201).json({
      status: true,
      message: "Brand created successfully",
      data: doc,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

exports.getBrand = async (req, res) => {
  try {
    const brands = await Brand.find();
    res.status(200).json({
      status: true,
      message: "Brands fetched successfully",
      data: brands,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

exports.getOneBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const brand = await Brand.findById(id);

    if (!brand)
      return res
        .status(404)
        .json({ status: false, message: "Brand not found" });

    res.status(200).json({
      status: true,
      message: "Brand fetched successfully",
      data: brand,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

exports.updateBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, country, description } = req.body;

    const brand = await Brand.findById(id);

    if (!brand)
      return res
        .status(404)
        .json({ status: false, message: "Brand not found" });

    brand.name = name;
    brand.country = country;
    brand.description = description;

    const doc = await brand.save();
    res.status(200).json({
      status: true,
      message: "Brand updated successfully",
      data: doc,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

exports.deleteBrand = async (req, res) => {
  try {
    const { id } = req.params;

    const brand = await Brand.findById(id);

    if (!brand)
      return res
        .status(404)
        .json({ status: false, message: "Brand not found" });

    await brand.deleteOne();
    res.status(200).json({
      status: true,
      message: "Brand deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
