const { books } = require("../data/books");

const normalize = (value = "") => value.trim().toLowerCase();

const listBooks = () => Object.values(books);

const findBookByIsbn = (isbn) => books[isbn];

const findBooksByAuthor = (author) => {
  const target = normalize(author);
  return listBooks().filter((book) => normalize(book.author) === target);
};

const findBooksByTitle = (title) => {
  const target = normalize(title);
  return listBooks().filter((book) => normalize(book.title) === target);
};

const getBooksWithCallback = (callback) => {
  setTimeout(() => {
    try {
      callback(null, listBooks());
    } catch (error) {
      callback(error);
    }
  }, 150);
};

const getBookByIsbnPromise = (isbn) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const book = findBookByIsbn(isbn);
      if (!book) {
        reject(new Error(`Book with ISBN ${isbn} not found.`));
      } else {
        resolve(book);
      }
    }, 150);
  });

const getBooksByAuthorPromise = (author) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const matches = findBooksByAuthor(author);
      if (!matches.length) {
        reject(new Error(`No books found for author ${author}.`));
      } else {
        resolve(matches);
      }
    }, 150);
  });

const getBooksByTitlePromise = (title) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const matches = findBooksByTitle(title);
      if (!matches.length) {
        reject(new Error(`No books found with title ${title}.`));
      } else {
        resolve(matches);
      }
    }, 150);
  });

module.exports = {
  books,
  listBooks,
  findBookByIsbn,
  findBooksByAuthor,
  findBooksByTitle,
  getBooksWithCallback,
  getBookByIsbnPromise,
  getBooksByAuthorPromise,
  getBooksByTitlePromise
};
