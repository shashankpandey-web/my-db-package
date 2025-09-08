const connectDB = require('./db');
const User = require('./models/User');
// Import other models here
// const Product = require('./models/Product'); 

module.exports = {
  connectDB,
  models: {
    User,
    // Product,
  },
};