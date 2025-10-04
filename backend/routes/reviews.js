const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { addOrUpdateReview, deleteReview } = require('../controllers/reviewController');

router.post('/:bookId', auth, addOrUpdateReview); // add/update review for a book
router.delete('/:id', auth, deleteReview); // delete a review by review id

module.exports = router;
