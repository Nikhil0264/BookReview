const Review = require('../models/Review');
const Book = require('../models/Book');

exports.addOrUpdateReview = async (req, res, next) => {
  try {
    const { bookId } = req.params;
    const { rating, reviewText } = req.body;
    if (!rating || rating < 1 || rating > 5) return res.status(400).json({ msg: 'Invalid rating' });

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ msg: 'No such book' });

    // either create or update existing review by this user for this book
    const filter = { bookId, userId: req.user._id };
    const update = { rating, reviewText };
    const options = { upsert: true, new: true, setDefaultsOnInsert: true };
    const review = await Review.findOneAndUpdate(filter, update, options);
    res.json(review);
  } catch (err) { next(err); }
};

exports.deleteReview = async (req, res, next) => {
  try {
    const { id } = req.params; // review id
    const review = await Review.findById(id);
    if (!review) return res.status(404).json({ msg: 'Review not found' });
    if (!review.userId.equals(req.user._id)) return res.status(403).json({ msg: 'Not allowed' });

    await review.remove();
    res.json({ msg: 'Deleted' });
  } catch (err) { next(err); }
};
