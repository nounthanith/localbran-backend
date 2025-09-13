const { default: mongoose } = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    shippingAddress: [
      {
        name: {
          type: String,
          require: true,
          trim: true,
        },
        phone: {
          type: String,
          require: true,
          trim: true,
        },
        address: {
          type: String,
          require: true,
          trim: true,
        },
        province: {
          type: String,
          require: true,
        },
        note: {
          type: String,
        },
      },
    ],
    items:[
        {
            product: {
                type:mongoose.Schema.Types.ObjectId,
                ref:"Product",
                required:true
            },
            quantity:{
                type:Number,
                required:true,
                default:1
            },
            amount:{
                type:Number,
                required:true
            }
        }
    ]
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model("Order", orderSchema);
module.exports = Order;
