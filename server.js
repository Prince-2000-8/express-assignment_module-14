const express = require("express");
const cookieParser = require("cookie-parser");
const logger = require("./middleware/logger");
const { getUser } = require("./controllers/userController");

const app = express();
const PORT = 3000;
// Route 3: Middleware
app.use(logger);

app.use(cookieParser());

// Route 1: Home Route
app.get("/", (req, res) => {
  res.json({ success: true, message: "Welcome to Express Server" });
});

// Route 2: User Route 
app.get("/user", getUser);

// Route 4: Cookie Route
app.get("/login", (req, res) => {
  res.cookie("user", "john");
  res.json({ success: true, message: "Cookie set" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
