const mongoose = require('mongoose');

const PipSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  managerId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  areasOfImprovement: {
    type: String,
    required: [true, 'Please outline areas of improvement']
  },
  actionSteps: {
    type: String,
    required: [true, 'Please outline specific action steps']
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['Active', 'Successfully Completed', 'Failed'],
    default: 'Active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Pip', PipSchema);
