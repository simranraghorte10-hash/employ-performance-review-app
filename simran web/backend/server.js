const app = require('./src/app');
const connectDB = require('./src/config/db');

// Connect to database
connectDB();

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  server.close(async () => {
    if (global.__mongoServer__) {
      await global.__mongoServer__.stop();
    }
    process.exit(1);
  });
});

// Graceful shutdown on signals
const gracefulShutdown = () => {
  console.log('Shutting down server gracefully...');
  server.close(async () => {
    if (global.__mongoServer__) {
      await global.__mongoServer__.stop();
      console.log('In-memory MongoDB stopped.');
    }
    process.exit(0);
  });
};

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);
