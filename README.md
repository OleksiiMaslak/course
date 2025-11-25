# Bookstore Course API

Backend used to complete the **Developing Back-End Apps with Node.js and Express**. The API exposes classic bookstore endpoints plus dedicated async/promise demonstrations so you can take the requested screenshots.

## Prerequisites

- Node.js 18+
- npm 9+

## Setup

```bash
npm install
npm run dev # or npm start
```

The server listens on `http://localhost:3000` by default.

## Endpoints

| Task | HTTP | Route | Notes |
| --- | --- | --- | --- |
| 1 | GET | `/books` | Returns every book in stock. |
| 2 | GET | `/books/isbn/:isbn` | Look up a single book by ISBN. |
| 3 | GET | `/books/author/:author` | Exact author match (case-insensitive). |
| 4 | GET | `/books/title/:title` | Exact title match. |
| 5 | GET | `/books/:isbn/reviews` | Lists all reviews for the book. |
| 6 | POST | `/register` | Body `{ "username", "password" }`. |
| 7 | POST | `/login` | Returns JWT token for the registered user. |
| 8 | PUT | `/review/:isbn` | Auth header `Bearer <token>`, body `{ review, rating }`. |
| 9 | DELETE | `/review/:isbn` | Removes the authenticated user's review. |
| 10 | GET | `/async/books` | Uses an async callback to send all books. |
| 11 | GET | `/async/books/isbn/:isbn` | Promise-based ISBN lookup. |
| 12 | GET | `/async/books/author/:author` | Promise-based author search. |
| 13 | GET | `/async/books/title/:title` | Promise-based title search. |
| 14 | N/A | Push this project to your GitHub account and submit the URL. |

## Testing Quickly with curl

```bash
# Task 6
curl -X POST http://localhost:3000/register -H "Content-Type: application/json" -d '{"username":"student","password":"secret"}'

# Task 7
curl -X POST http://localhost:3000/login -H "Content-Type: application/json" -d '{"username":"student","password":"secret"}'
# Save the token from the response as TOKEN

# Task 8 (Add or update review)
curl -X PUT http://localhost:3000/review/9780132350884 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"review":"Great reference!","rating":5}'

# Task 9 (Delete review)
curl -X DELETE http://localhost:3000/review/9780132350884 \
  -H "Authorization: Bearer TOKEN"
```


