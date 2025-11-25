const express = require("express");
const bcrypt = require("bcryptjs");
const { users } = require("../data/users");
const { findBookByIsbn } = require("../services/bookService");
const { generateToken, authenticate } = require("../utils/auth");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required." });
  }

  const existing = users.find((user) => user.username === username);
  if (existing) {
    return res.status(409).json({ message: "Username already exists." });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  users.push({ username, password: hashedPassword });

  return res.status(201).json({ message: "User registered successfully." });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.find((entry) => entry.username === username);

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const token = generateToken(username);
  return res.json({ message: "Login successful.", token });
});

router.put("/review/:isbn", authenticate, (req, res) => {
  const { isbn } = req.params;
  const { review = "", rating = 5 } = req.body;
  const book = findBookByIsbn(isbn);

  if (!book) {
    return res.status(404).json({ message: "Book not found." });
  }

  if (!review.trim()) {
    return res.status(400).json({ message: "Review text cannot be empty." });
  }

  const normalizedRating = Math.min(Math.max(Number(rating) || 0, 1), 5);
  book.reviews = book.reviews || {};
  book.reviews[req.user.username] = {
    comment: review.trim(),
    rating: normalizedRating,
    updatedAt: new Date().toISOString()
  };

  return res.json({
    message: "Review added or updated successfully.",
    reviews: book.reviews
  });
});

router.delete("/review/:isbn", authenticate, (req, res) => {
  const { isbn } = req.params;
  const book = findBookByIsbn(isbn);

  if (!book) {
    return res.status(404).json({ message: "Book not found." });
  }

  if (!book.reviews || !book.reviews[req.user.username]) {
    return res.status(404).json({ message: "No review from this user to delete." });
  }

  delete book.reviews[req.user.username];

  return res.json({ message: "Review removed successfully.", reviews: book.reviews });
});

module.exports = router;
