const books = {
  "9780132350884": {
    isbn: "9780132350884",
    title: "Clean Code",
    author: "Robert C. Martin",
    genre: "Software Engineering",
    publishedYear: 2008,
    publisher: "Prentice Hall",
    reviews: {
      staff: {
        rating: 5,
        comment: "Required reading for maintainable code.",
        updatedAt: new Date().toISOString()
      }
    }
  },
  "9781491950296": {
    isbn: "9781491950296",
    title: "Learning React",
    author: "Alex Banks",
    genre: "Web Development",
    publishedYear: 2020,
    publisher: "O'Reilly Media",
    reviews: {}
  },
  "9781492078005": {
    isbn: "9781492078005",
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    genre: "Distributed Systems",
    publishedYear: 2017,
    publisher: "O'Reilly Media",
    reviews: {}
  },
  "9781617295850": {
    isbn: "9781617295850",
    title: "Node.js in Action",
    author: "Alex R. Young",
    genre: "Backend Development",
    publishedYear: 2017,
    publisher: "Manning Publications",
    reviews: {}
  },
  "9780134685991": {
    isbn: "9780134685991",
    title: "Effective Java",
    author: "Joshua Bloch",
    genre: "Programming",
    publishedYear: 2018,
    publisher: "Addison-Wesley",
    reviews: {}
  }
};

module.exports = { books };
