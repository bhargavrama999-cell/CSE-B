const express = require("express");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");
const connectDB = require("./config/db");

const app = express();

// DB Connection
connectDB();

// Middleware
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
// Routes
app.use("/", require("./routes/employeeRoutes"));

// Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
