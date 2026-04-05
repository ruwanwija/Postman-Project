# Student CRUD API

A simple student management system with REST APIs, built for **Postman API testing**.

## Features

- **Frontend**: Student form + data table with a premium dark UI
- **Backend**: Express.js REST API with 5 CRUD endpoints
- **Storage**: Local JSON file (auto-created on first run)
- **Validation**: Empty field prevention, unique Student ID enforcement

## Tech Stack

- **Runtime**: Node.js
- **Server**: Express.js
- **Frontend**: HTML, CSS, JavaScript (vanilla)
- **Storage**: JSON file (`students.json`)

## Project Structure

```
Postman/
├── server.js            # Express API server
├── package.json         # Dependencies and scripts
├── students.json        # Auto-generated data file
├── postman.md           # Postman testing guide
├── README.md            # This file
└── public/
    ├── index.html       # Frontend page
    ├── style.css        # Styles
    └── app.js           # Frontend logic
```

## Setup & Run

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)

### Steps

```bash
# 1. Navigate to the project folder
cd "e:\WUSL Demo\RAD\Postman"

# 2. Install dependencies
npm install

# 3. Start the server
npm start
```

The server will start at **http://localhost:3000**.

## API Endpoints

| Method   | Endpoint          | Description               |
| -------- | ----------------- | ------------------------- |
| `POST`   | `/students`       | Add a new student         |
| `GET`    | `/students`       | Fetch all students        |
| `GET`    | `/students/:id`   | Fetch one student by ID   |
| `PUT`    | `/students/:id`   | Update a student by ID    |
| `DELETE` | `/students/:id`   | Delete a student by ID    |

## Postman Testing

See [postman.md](./postman.md) for the complete testing guide with example requests and responses.
