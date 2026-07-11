require('dotenv').config();

const express = require("express");
const connectDB = require("./configs/database");

const productRoutes = require("./routes/productRoutes");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use("/api", productRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("SHOPRITE API is running");
});

const PORT = process.env.PORT || 8080;

app.listen(8080, () => {
    console.log(`Server running on port ${PORT}`);
});