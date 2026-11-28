// server.js
// The entry point of the backend.
// It loads the .env file first, then starts the Express app.

require('dotenv').config();

const app = require('./app');
const env = require('./config/env');

app.listen(env.PORT, () => {
  console.log(`✅ SMMS backend running at http://localhost:${env.PORT}`);
});