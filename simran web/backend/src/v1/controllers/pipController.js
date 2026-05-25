const Pip = require('../models/Pip');

// @desc    Get PIPs
// @route   GET /api/v1/pips
// @access  Private
exports.getPips = async (req, res, next) => {
  try {
    let pips;
    if (req.user.role === 'manager') {
      // Manager sees PIPs they assigned
      pips = await Pip.find({ managerId: req.user.id }).populate('employeeId', 'name designation');
    } else {
      // Employee sees their own PIPs
      pips = await Pip.find({ employeeId: req.user.id }).populate('managerId', 'name designation');
    }
    
    res.status(200).json({
      success: true,
      count: pips.length,
      data: pips
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create PIP (Manager only)
// @route   POST /api/v1/pips
// @access  Private (Managers only)
exports.createPip = async (req, res, next) => {
  try {
    if (req.user.role !== 'manager') {
      return res.status(403).json({ success: false, error: 'Only managers can create PIPs' });
    }

    req.body.managerId = req.user.id;

    const pip = await Pip.create(req.body);

    res.status(201).json({
      success: true,
      data: pip
    });
  } catch (error) {
    next(error);
  }
};
