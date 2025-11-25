const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const bookRoutes = require("./routes/books");
const authRoutes = require("./routes/auth");
const asyncRoutes = require("./routes/async");

const PORT = process.env.PORT || 3000;
const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  return res.json({
    message: "Bookstore API is online. Use /books, /register, /login, /async routes to complete the coursework.",
    assignmentSteps: 14
  });
});

app.use("/books", bookRoutes);
app.use("/async", asyncRoutes);
app.use("/", authRoutes);

app.use((req, res) => {
  return res.status(404).json({ message: "Route not found." });
});

app.listen(PORT, () => {
  console.log(`Bookstore API listening on port ${PORT}`);
});
