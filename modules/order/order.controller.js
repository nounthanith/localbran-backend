const Order = require("./order.model");

exports.createOrder = async (req, res) => {
  try {
    const { shippingAddress, items } = req.body;
    if (!shippingAddress || !items) {
      return res.status(400).json({
        success: false,
        message: "Shipping address and items are required",
      });
    }
    const order = await Order.create({ shippingAddress, items });
    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getOrder = async (req, res) => {
  try {
    const { phone } = req.params; // Get phone from URL parameters

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: "Phone number is required",
      });
    }

    const orders = await Order.find({ "shippingAddress.phone": phone })
      .populate({
        path: "items.product",
        select: "name price images",
      })
      .sort({ createdAt: -1 }) // Sort by newest first
      .lean();

    // Calculate total amount for each order
    const ordersWithTotals = orders.map((order) => ({
      ...order,
      totalAmount: order.items.reduce((total, item) => {
        return total + item.amount * item.quantity;
      }, 0),
    }));

    return res.status(200).json({
      success: true,
      message:
        orders.length > 0 ? "Orders fetched successfully" : "No orders found",
      data: ordersWithTotals,
    });
  } catch (error) {
    console.error("Error in getOrder:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error occurred while fetching orders",
    });
  }
};
