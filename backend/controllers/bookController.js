const Book = require('../models/Book');
const Review = require('../models/Review');
const mongoose = require('mongoose');

exports.createBook = async (req, res, next) => {
  try {
    const { title, author, description, genre, year } = req.body;
    const book = new Book({ title, author, description, genre, year, addedBy: req.user._id });
    await book.save();
    res.status(201).json(book);
  } catch (err) { next(err); }
};

exports.updateBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ msg: 'Book not found' });
    if (!book.addedBy.equals(req.user._id)) return res.status(403).json({ msg: 'Not allowed' });

    Object.assign(book, req.body);
    await book.save();
    res.json(book);
  } catch (err) { next(err); }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ msg: 'Book not found' });
    if (!book.addedBy.equals(req.user._id)) return res.status(403).json({ msg: 'Not allowed' });

    await book.remove();
    // optional: remove related reviews
    await Review.deleteMany({ bookId: id });
    res.json({ msg: 'Deleted' });
  } catch (err) { next(err); }
};

// Pagination: 5 per page, optional search/filter via query
exports.listBooks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;

    const query = {};
    if (req.query.search) {
      const q = req.query.search;
      query.$or = [
        { title: new RegExp(q, 'i') },
        { author: new RegExp(q, 'i') }
      ];
    }
    if (req.query.genre) query.genre = req.query.genre;

    const total = await Book.countDocuments(query);
    const books = await Book.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean();

    // optionally fetch average ratings for these books
    const bookIds = books.map(b => b._id);
    const ratings = await Review.aggregate([
      { $match: { bookId: { $in: bookIds.map(id => mongoose.Types.ObjectId(id)) } } },
      { $group: { _id: '$bookId', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } }
    ]);

    const ratingsMap = {};
    ratings.forEach(r => ratingsMap[r._id.toString()] = { avgRating: r.avgRating, count: r.count });

    const result = books.map(b => ({
      ...b,
      avgRating: ratingsMap[b._id.toString()] ? Number(ratingsMap[b._id.toString()].avgRating.toFixed(2)) : null,
      reviewsCount: ratingsMap[b._id.toString()] ? ratingsMap[b._id.toString()].count : 0
    }));

    res.json({ data: result, page, totalPages: Math.ceil(total / limit), total });
  } catch (err) { next(err); }
};

exports.getBookDetails = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id).populate('addedBy', 'name email');
    if (!book) return res.status(404).json({ msg: 'Book not found' });

    const reviews = await Review.find({ bookId: id }).populate('userId', 'name');
    const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) : 0;

    res.json({ book, reviews, averageRating: Number(avg.toFixed(2)), reviewCount: reviews.length });
  } catch (err) { next(err); }
};
