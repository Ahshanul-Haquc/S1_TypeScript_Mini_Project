# Book Details API

A small Express and TypeScript API for retrieving book details by book ID.

## Run

```bash
npm install
npm run dev
```

The server listens on port `5000`.

## Retrieve a book

Send a `GET` request to `/api/books/:bookId`, replacing `:bookId` with the ID:

```http
GET /api/books/1
```

The response contains the book ID, name, price, author, and description. The sample data includes book IDs `1` and `2`; an unknown ID returns `404`.
