const mongoose = require('mongoose');
const User = require('./src/v1/models/User');
require('dotenv').config();

async function updateRoles() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const result = await User.updateMany({}, { role: 'manager' });
    console.log(`Successfully updated ${result.modifiedCount} users to manager role.`);
    process.exit(0);
  } catch (error) {
    console.error("Error updating roles:", error);
    process.exit(1);
  }
}

updateRoles();
