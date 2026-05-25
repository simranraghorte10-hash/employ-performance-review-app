const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/performx_dev';
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(`Could not connect to MongoDB at ${uri}. Starting MongoMemoryServer...`);
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();

      const conn = await mongoose.connect(mongoUri);
      console.log(`MongoDB Connected (In-Memory): ${conn.connection.host}`);

      global.__mongoServer__ = mongoServer;

      // Seed default accounts if database is empty
      const User = require('../v1/models/User');
      const count = await User.countDocuments();
      if (count === 0) {
        console.log('Seeding default database accounts...');
        await User.create({
          employeeId: 'BOSS001',
          name: 'The Boss',
          email: 'boss@performx.com',
          password: 'password123',
          role: 'manager',
          department: 'Management',
          designation: 'CEO'
        });
        await User.create({
          employeeId: 'EMP001',
          name: 'Simran (Employee)',
          email: 'employee@performx.com',
          password: 'password123',
          role: 'employee',
          department: 'Engineering',
          designation: 'Software Engineer'
        });
        console.log('Seeding completed successfully!');
      }
    } catch (memError) {
      console.error(`Failed to start MongoMemoryServer: ${memError.message}`);
      console.error(`Original Error: ${error.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
