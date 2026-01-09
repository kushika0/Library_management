const Issue = require("../models/Issue");
const Book = require("../models/Book");

exports.issueBook = async (req, res, next) => {
  try {
    const { bookId, memberId } = req.body;

    const book = await Book.findById(bookId);
    if (!book || book.quantity <= 0) {
      return res.status(400).json({ msg: "Book not available" });
    }

    book.quantity -= 1;
    await book.save();

    const issue = await Issue.create({
      bookId,
      memberId,
      issueDate: new Date(),
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });

    res.json(issue);
  } catch (error) {
    next(error);
  }
};
