const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createBook, updateBook, deleteBook, listBooks, getBookDetails
} = require('../controllers/bookController');

router.get('/', listBooks); // public, query: page, search, genre
router.post('/', auth, createBook);
router.get('/:id', getBookDetails);
router.put('/:id', auth, updateBook);
router.delete('/:id', auth, deleteBook);

module.exports = router;
