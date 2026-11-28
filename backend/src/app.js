// app.js
// Configures the Express app. It does not start the server.

const express = require('express');
const cors = require('cors');
const env = require('./config/env');

const healthRoutes = require('./routes/healthRoutes');
const authRoutes = require('./routes/authRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const meRoutes = require('./routes/meRoutes');

const app = express();

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/me',meRoutes);

// These two must come AFTER all routes.
app.use(notFound);
app.use(errorHandler);

module.exports = app;