const express = require("express");
const {
  getBooksWithCallback,
  getBookByIsbnPromise,
  getBooksByAuthorPromise,
  getBooksByTitlePromise
} = require("../services/bookService");

const router = express.Router();

router.get("/books", (req, res) => {
  getBooksWithCallback((error, books) => {
    if (error) {
      return res.status(500).json({ message: "Unable to load books." });
    }
    return res.json({ books, strategy: "callback" });
  });
});

router.get("/books/isbn/:isbn", async (req, res) => {
  try {
    const book = await getBookByIsbnPromise(req.params.isbn);
    return res.json({ book, strategy: "promise" });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
});

router.get("/books/author/:author", async (req, res) => {
  try {
    const books = await getBooksByAuthorPromise(req.params.author);
    return res.json({ books, strategy: "promise" });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
});

router.get("/books/title/:title", async (req, res) => {
  try {
    const books = await getBooksByTitlePromise(req.params.title);
    return res.json({ books, strategy: "promise" });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
});

module.exports = router;
