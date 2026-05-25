const Review = require('../models/Review');

// @desc    Get pending reviews for the logged-in user to complete
// @route   GET /api/v1/reviews/pending
// @access  Private
exports.getPendingReviews = async (req, res, next) => {
  try {
    // Reviews where the current user is the reviewer and status is pending
    const reviews = await Review.find({ reviewerId: req.user.id, status: 'Pending' })
      .populate('employeeId', 'name designation department')
      .sort('-createdAt');
      
    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new review assignment (e.g., HR or Manager assigns it)
// @route   POST /api/v1/reviews
// @access  Private
exports.createReview = async (req, res, next) => {
  try {
    const review = await Review.create(req.body);
    res.status(201).json({
      success: true,
      data: review
    });
  } catch (error) {
    next(error);
  }
};
