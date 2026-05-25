const mongoose = require('mongoose');
const User = require('./src/v1/models/User');
require('dotenv').config();

async function restore() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Recreate sahil's account as an employee
    await User.create({
      employeeId: 'SAHIL01',
      name: 'Sahil Usare',
      email: 'sahilusare0009@gmail.com',
      password: 'password123',
      role: 'employee',
      department: 'Engineering',
      designation: 'Developer'
    });

    console.log("Restored sahilusare0009@gmail.com");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

restore();
