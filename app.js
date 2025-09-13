const express = require("express");
dotenv = require("dotenv").config({ quiet: true });
const cors = require("cors");
const path = require("path");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: [
      "http://localhost:5173",  
      "https://localbran-backend.onrender.com",  
      "https://localbrand-frontend.vercel.app"   
    ],
    methods: "GET,POST,PUT,DELETE",
    credentials: true,
  })
);

app.get("/", (req, res) => res.send("Server running!!!"));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/category", require("./modules/category/category.route"));
app.use("/api/brand", require("./modules/brand/brand.route"));
app.use("/api/product", require("./modules/Product/product.route"));
app.use("/api/user", require("./modules/user/user.route"));
app.use("/api/order", require("./modules/order/order.route"));

module.exports = app;
