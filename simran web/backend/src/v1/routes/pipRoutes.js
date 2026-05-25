const express = require('express');
const { getPips, createPip } = require('../controllers/pipController');
const { protect } = require('../../middlewares/authMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getPips)
  .post(protect, createPip);

module.exports = router;
