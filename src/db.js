const mongoose = require('mongoose');

const connectDB = () => {
  // Check if the DB_URI is provided
  if (!process.env.DB_URI) {
    console.error('FATAL ERROR: DB_URI environment variable is not defined.');
    process.exit(1); // Exit the entire application
  }

  mongoose.connect(process.env.DB_URI)
    .then(() => console.log('Common DB Package: MongoDB Connected...'))
    .catch(err => {
      console.error('MongoDB Connection Error:', err.message);
      process.exit(1);
    });
};

module.exports = connectDB;