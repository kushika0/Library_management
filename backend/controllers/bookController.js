const Book = require("../models/Book");

exports.addBook = async (req, res, next) => {
  try {
    const book = await Book.create(req.body);
    res.json(book);
  } catch (error) {
    next(error);
  }
};

exports.getBooks = async (req, res, next) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    next(error);
  }
};
