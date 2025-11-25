const express = require("express");
const {
  listBooks,
  findBookByIsbn,
  findBooksByAuthor,
  findBooksByTitle
} = require("../services/bookService");

const router = express.Router();

router.get("/", (req, res) => {
  return res.json({ books: listBooks() });
});

router.get("/isbn/:isbn", (req, res) => {
  const book = findBookByIsbn(req.params.isbn);
  if (!book) {
    return res.status(404).json({ message: "Book not found." });
  }
  return res.json(book);
});

router.get("/author/:author", (req, res) => {
  const matches = findBooksByAuthor(req.params.author);
  if (!matches.length) {
    return res.status(404).json({ message: "No books match that author." });
  }
  return res.json({ books: matches });
});

router.get("/title/:title", (req, res) => {
  const matches = findBooksByTitle(req.params.title);
  if (!matches.length) {
    return res.status(404).json({ message: "No books match that title." });
  }
  return res.json({ books: matches });
});

router.get("/:isbn/reviews", (req, res) => {
  const book = findBookByIsbn(req.params.isbn);
  if (!book) {
    return res.status(404).json({ message: "Book not found." });
  }
  return res.json({ isbn: book.isbn, reviews: book.reviews || {} });
});

module.exports = router;
