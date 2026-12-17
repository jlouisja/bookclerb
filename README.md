# Book Club (MEAN stack)

A site showing the books our book club has read. The current year is shown by default in a 3-column grid; click a book to see its details in a popup, and use the top navbar to browse past years.

- `server/` – Node.js + Express + Mongoose API
- `client/` – Angular (standalone components)

## Prerequisites

Node.js 20+ and a local MongoDB (`mongod`) running on the default port.

## Setup & run

```bash
# 1. API
cd server
npm install
cp .env.example .env      # optional; defaults to mongodb://localhost:27017/bookclub
npm run seed              # loads sample books (replaces existing books)
npm run dev               # http://localhost:3000  (or `npm start`)

# 2. Client (in another terminal)
cd client
npm install
npm start                 # http://localhost:4200, proxies /api to localhost:3000
```

`MONGODB_URI` and `PORT` can be set via environment or `server/.env`.

## API

| Endpoint                   | Description                                 |
| -------------------------- | ------------------------------------------- |
| `GET /api/books?year=YYYY` | Books read in a year, sorted by `monthRead` |
| `GET /api/books/years`     | Distinct years with books, descending       |
| `GET /api/books/:id`       | A single book                               |

Book fields: `title, author, authorGender, authorNationality, authorRace, authorPreference, coverImageUrl, description, pages, genre, monthRead, yearRead, yearPublished, goodreadsRating, clubRating, clubNotes`.

Seed data is generated relative to the current year, so the default view always has books. Cover images load from Open Library.
