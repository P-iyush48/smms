// db.js
// Connects the app to MongoDB using Mongoose.

const mongoose = require('mongoose');
const env = require('./env');

const connectDatabase = async () => {
  if (!env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not set. Add it to backend/.env');
  }

  await mongoose.connect(env.MONGODB_URI);
  console.log('✅ Connected to MongoDB');
};

module.exports = connectDatabase;