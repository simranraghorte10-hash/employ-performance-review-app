const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const errorHandler = require('./middlewares/errorHandler');
const v1Routes = require('./v1/routes');

// Load env vars
dotenv.config();

const app = express();

// Security Middlewares
app.use(helmet()); // Set security headers
app.use(cors()); // Enable CORS

// Rate limiting (disabled for dev)
// const limiter = rateLimit({
//   windowMs: 10 * 60 * 1000, // 10 mins
//   max: 100 // limit each IP to 100 requests per windowMs
// });
// app.use(limiter);

// Body parser
app.use(express.json());

// Mount routers
app.use('/api/v1', v1Routes);

// Custom error handler
app.use(errorHandler);

module.exports = app;
