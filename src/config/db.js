
// Import the Mongoose library to connect and interact with MongoDB
const mongoose = require('mongoose');

// Define an asynchronous function to connect to the database
async function connectDB() {

  // Get the MongoDB connection URL from the environment variables
  const uri = process.env.MONGODB_URI;

  // Check whether the MongoDB connection URL is available
  if (!uri) {

    // Display an error if the MongoDB connection URL is missing
    throw new Error('MONGODB_URI is not set. Copy .env.example to .env and set it.');
  }

  // Connect to MongoDB using the provided connection URL
  await mongoose.connect(uri);

  // Display a success message after connecting to MongoDB
  console.log('MongoDB connected');
}

// Export the connectDB function so it can be used in other files
module.exports = connectDB;
