// app.js
// Configures the Express app. It does not start the server.
// Separating the two makes testing easier later.

const express = require('express');
const cors = require('cors');
const env = require('./config/env');

const healthRoutes = require('./routes/healthRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// CORS: allows our React app (on a different port) to call this backend.
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);

// Lets Express read JSON from request bodies.
app.use(express.json());

// Routes
app.use('/api/health', healthRoutes);

// These two must come AFTER all routes.
app.use(notFound);
app.use(errorHandler);

module.exports = app;