
# Notes API Backend

A professional RESTful Notes API built using **Node.js, Express.js, MongoDB Atlas, and Mongoose**.

This backend project provides complete CRUD operations for managing notes and demonstrates core backend development concepts including REST API design, database integration, Mongoose modeling, and MVC architecture.

---

# Features

- Create new notes
- Retrieve all notes
- Retrieve a single note by ID
- Update existing notes
- Delete notes
- MongoDB Atlas cloud database integration
- Mongoose schema and model implementation
- Environment variable configuration
- MVC architecture structure
- RESTful API development
- API testing using Thunder Client

---

# Technologies Used

## Backend

- Node.js
- Express.js

## Database

- MongoDB Atlas
- Mongoose

## Tools

- Visual Studio Code
- Thunder Client
- npm
- Nodemon
- Git & GitHub

---

# Project Structure
```text

notes-api
│
├── config
│   └── db.js                  # MongoDB database connection
│
├── controllers
│   └── noteController.js      # Business logic for notes
│
├── models
│   └── Note.js                # Mongoose schema and model
│
├── routes
│   └── noteRoutes.js          # API route definitions
│
├── .env                       # Environment variables
├── .gitignore                 # Ignored files
├── package.json               # Project dependencies
├── package-lock.json
└── server.js                  # Application entry point
```

---

# Installation and Setup

## Clone Repository

bash
git clone <https://github.com/kashafsarfrazcs-dev/notes-api>


## Navigate to Project Folder

bash
cd notes-api


## Install Dependencies

bash
npm install


## Environment Configuration

Create a `.env` file in the project root:

env
PORT=5000

MONGO_URI=your_mongodb_connection_string


Replace `your_mongodb_connection_string` with your MongoDB Atlas connection string.

---

# Running the Application

Start development server:

bash
npm run dev


The server will run on:


http://localhost:5000


---

# API Endpoints

## Create Note

### POST


/notes


Request Body:

json
{
  "title": "Learn Backend",
  "content": "Building REST APIs with Express"
}


---

## Get All Notes

### GET


/notes


Returns all notes stored in MongoDB.

---

## Get Single Note

### GET


/notes/:id


Example:


/notes/688abc123


Returns a specific note using its MongoDB ID.

---

## Update Note

### PUT


/notes/:id


Request Body:

json
{
  "title": "Advanced Backend",
  "content": "Learning professional API development"
}


---

## Delete Note

### DELETE


/notes/:id


Deletes a note permanently from the database.

---

# Architecture
```text
This project follows MVC (Model-View-Controller) architecture.


Client Request
       |
       ↓
Routes
       |
       ↓
Controllers
       |
       ↓
Models
       |
       ↓
MongoDB Atlas

```
---

# MVC Components

## Model

Handles database structure using Mongoose schemas and models.

Example:


models/Note.js


---

## Controller

Contains the application logic for:

- Creating notes
- Reading notes
- Updating notes
- Deleting notes

Example:


controllers/noteController.js


---

## Routes

Defines API endpoints and connects requests with controllers.

Example:


routes/noteRoutes.js


---


# API Testing

The API was tested successfully using:

- Thunder Client

Tested operations:

- POST requests
- GET requests
- PUT requests
- DELETE requests

---

# Learning Outcomes

Through this project, I learned:

- Building RESTful APIs with Express.js
- Connecting backend applications with MongoDB Atlas
- Using Mongoose ODM
- Creating schemas and models
- Performing CRUD operations
- Structuring backend projects professionally
- Implementing MVC architecture
- Handling environment variables
- Testing APIs

---

# Future Improvements

Possible future enhancements:

- User authentication using JWT
- User-specific notes
- Search functionality
- Pagination
- Categories and tags
- Cloud deployment

---

# Author

**Kashaf Sarfraz**

Computer Science Student 


# Project Status

- Completed

- REST API Implemented

- MongoDB Integrated

- CRUD Operations Completed

- MVC Architecture Applied
