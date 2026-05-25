const express = require('express');
const { getPendingReviews, createReview } = require('../controllers/reviewController');
const { protect } = require('../../middlewares/authMiddleware');

const router = express.Router();

router.get('/pending', protect, getPendingReviews);
router.post('/', protect, createReview);

module.exports = router;
