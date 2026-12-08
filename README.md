# React Advent Calendar

Small full-stack Advent calendar application built with React and Express.

## Description

The application displays 24 Advent calendar fields. The frontend sends a request to the server when a field is opened. The server verifies:

- whether the current month is December;
- whether the field number is valid;
- whether the field is available;
- whether the field has already been opened.

The React application does not choose awards. Awards are selected and returned by the server.

## Features

- 24 Advent calendar fields
- December and field availability validation
- Server-side award selection
- Server-side protection against reopening a field
- JSON file used for storing opened fields
- Error messages for invalid or unavailable fields
- Loading calendar state after React refresh

## Technologies

### Frontend

- React
- Vite
- JavaScript
- CSS
- Fetch API

### Backend

- Node.js
- Express
- CORS
- JSON file storage

## Project structure

```text
advent-calendar/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── server/
│       ├── server.js
│       ├── package.json
│       └── data/
│           └── calendar.json
├── public/
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/jlnMldnvc/react-advent-calendar.git
cd react-advent-calendar
```

Install frontend dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd server
npm install
```

## Running the project

Start the backend server:

```bash
cd server
node server.js
```

The server will run at:

```text
http://localhost:3000
```

Start the React application in another terminal:

```bash
cd advent-calendar
npm run dev
```

Open the frontend URL displayed by Vite, usually:

```text
http://localhost:5173
```

## API routes

### Server health

```http
GET /api/health
```

Response:

```json
{
  "status": "ok",
  "message": "Server is running"
}
```

### Open a calendar field

```http
POST /api/calendar/:fieldNumber/open
```

Example:

```http
POST /api/calendar/5/open
```

Successful response:

```json
{
  "success": true,
  "fieldNumber": 1,
  "award": "Chocolate"
}
```

Error response:

```json
{
  "success": false,
  "message": "This field is already open."
}
```

## Data storage

Opened fields are currently saved in:

```text
server/data/calendar.json
```

Each entry contains the field number, the awarded value, and the opening date.

JSON file storage is suitable for this small exercise and learning project. For a multi-user application or production use, the data should be moved to a database such as SQLite or PostgreSQL.

## Known limitations

- Data is shared between all users.
- Opened fields are not connected to individual accounts.
- JSON file storage is intended for simple learning purposes.
- The server currently allows fields from the 1st day through the current day. The rule can be changed to allow only today's field.

## Possible improvements

- Add a loading state for field clicks.
- Reload saved fields after browser refresh.
- Add user registration and login.
- Save openings by user.
- Replace JSON storage with SQLite or PostgreSQL.
- Add promotions or discount codes.
- Add automated tests.
