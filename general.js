const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

const BASE_URL = "http://localhost:5000";

// Helper to get all books asynchronously via Axios
const getAllBooksAsync = async () => {
  const response = await axios.get(`${BASE_URL}/`);
  return response.data;
};

// Task 10: Get the book list available in the shop using async/await with Axios
public_users.get('/', async function (req, res) {
  try {
    const allBooks = await getAllBooksAsync();
    return res.status(200).json(allBooks);
  } catch (err) {
    return res.status(500).json({ message: "Error retrieving books", error: err.message });
  }
});

// Task 11: Get book details based on ISBN using async/await with Axios
public_users.get('/isbn/:isbn', async function (req, res) {
  const isbn = req.params.isbn;
  try {
    const response = await axios.get(`${BASE_URL}/`);
    const book = response.data[isbn];
    if (book) {
      return res.status(200).json(book);
    }
    return res.status(404).json({ message: `Book with ISBN ${isbn} not found` });
  } catch (err) {
    return res.status(500).json({ message: "Error retrieving book by ISBN", error: err.message });
  }
});

// Task 12: Get book details based on author using async/await with Axios
public_users.get('/author/:author', async function (req, res) {
  const author = req.params.author;
  try {
    const response = await axios.get(`${BASE_URL}/`);
    const allBooks = response.data;
    const matchingBooks = [];

    Object.keys(allBooks).forEach((isbn) => {
      if (allBooks[isbn].author.toLowerCase() === author.toLowerCase()) {
        matchingBooks.push({
          isbn,
          title: allBooks[isbn].title,
          reviews: allBooks[isbn].reviews,
        });
      }
    });

    return res.status(200).json({ booksbyauthor: matchingBooks });
  } catch (err) {
    return res.status(500).json({ message: "Error retrieving books by author", error: err.message });
  }
});

// Task 13: Get all books based on title using async/await with Axios
public_users.get('/title/:title', async function (req, res) {
  const title = req.params.title;
  try {
    const response = await axios.get(`${BASE_URL}/`);
    const allBooks = response.data;
    const matchingBooks = [];

    Object.keys(allBooks).forEach((isbn) => {
      if (allBooks[isbn].title.toLowerCase() === title.toLowerCase()) {
        matchingBooks.push({
          isbn,
          author: allBooks[isbn].author,
          reviews: allBooks[isbn].reviews,
        });
      }
    });

    return res.status(200).json({ booksbytitle: matchingBooks });
  } catch (err) {
    return res.status(500).json({ message: "Error retrieving books by title", error: err.message });
  }
});

// Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.status(200).json(books[isbn].reviews);
  }
  return res.status(404).json({ message: `Book with ISBN ${isbn} not found` });
});

module.exports.general = public_users;
