const mongoose = require('mongoose');
const User = require('./src/v1/models/User');
const Goal = require('./src/v1/models/Goal');
const Pip = require('./src/v1/models/Pip');
require('dotenv').config();

async function setupAccounts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB.");

    // Clear existing users just to have a clean slate for testing
    await User.deleteMany({});
    await Goal.deleteMany({});
    await Pip.deleteMany({});
    console.log("Database cleared for clean test accounts.");

    // Create Boss Account
    const boss = await User.create({
      employeeId: 'BOSS001',
      name: 'The Boss',
      email: 'boss@performx.com',
      password: 'password123',
      role: 'manager',
      department: 'Management',
      designation: 'CEO'
    });
    console.log("Created Boss Account: boss@performx.com / password123");

    // Create Employee Account
    const employee = await User.create({
      employeeId: 'EMP001',
      name: 'Simran (Employee)',
      email: 'employee@performx.com',
      password: 'password123',
      role: 'employee',
      department: 'Engineering',
      designation: 'Software Engineer'
    });
    console.log("Created Employee Account: employee@performx.com / password123");

    process.exit(0);
  } catch (error) {
    console.error("Error setting up accounts:", error);
    process.exit(1);
  }
}

setupAccounts();
