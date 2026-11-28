// server.js
// The entry point of the backend.
// It loads .env first, connects to MongoDB, then starts the Express app.

require('dotenv').config();

const app = require('./app');
const env = require('./config/env');
const connectDatabase = require('./config/db');

const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(env.PORT, () => {
      console.log(`✅ SMMS backend running at http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();