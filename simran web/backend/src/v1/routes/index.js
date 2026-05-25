const express = require('express');
const authRoutes = require('./authRoutes');
const goalRoutes = require('./goalRoutes');
const reviewRoutes = require('./reviewRoutes');
const userRoutes = require('./userRoutes');
const pipRoutes = require('./pipRoutes');

const router = express.Router();

// Mount routers
router.use('/auth', authRoutes);
router.use('/goals', goalRoutes);
router.use('/reviews', reviewRoutes);
router.use('/users', userRoutes);
router.use('/pips', pipRoutes);

module.exports = router;
